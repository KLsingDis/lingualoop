"""为英式音素和例词生成本地发音。只在内存中读取模型的逐音素时长。"""
import json
import subprocess
import sys
import zipfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np
import onnxruntime as ort
try:
    from onnx.onnx_ml_pb2 import ModelProto, NodeProto
except ModuleNotFoundError:
    from onnx_ml_pb2 import ModelProto, NodeProto

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'data' / 'sounds'
CACHE = Path(sys.argv[4])
CACHE.mkdir(exist_ok=True)
OUT.mkdir(exist_ok=True)
vocab = json.loads(Path(sys.argv[2]).read_text(encoding='utf8'))['vocab']
with zipfile.ZipFile(sys.argv[3]) as z:
    style = np.frombuffer(z.read('bf_emma/data/0'), '<f4').reshape(-1, 256)

# 短输入会产生额外音节。用相同的左右语境引导模型，单独导出中间音段。
model = ModelProto()
model.ParseFromString(Path(sys.argv[1]).read_bytes())
graph = model.graph
name = '/encoder/Gather_output_0'
duration = next(x for x in graph.value_info if x.name == name)
graph.output.add().CopyFrom(duration)
minimum = graph.input.add()
minimum.CopyFrom(duration)
minimum.name = 'duration_min'
i = next(i for i, n in enumerate(graph.node) if n.output[0] == name)
graph.node[i].output[0] = 'predicted'
graph.node.insert(i + 1, NodeProto(op_type='Max', input=['predicted', 'duration_min'], output=[name]))
options = ort.SessionOptions()
options.intra_op_num_threads = 1
session = ort.InferenceSession(model.SerializeToString(), options)
table = json.loads((ROOT / 'tools/english-sounds.json').read_text(encoding='utf8'))


def synthesize(job):
    index, (key, (phones, length, left, right)) = job
    cache = CACHE / f'en-{index}.npz'
    target = OUT / f'en-{index:03}.mp3'
    prefix = 'wˈɜːd. '
    ids = [vocab[c] for c in prefix + phones + '. wˈɜːd.']
    a = 1 + len(prefix)
    b = a + len(phones)
    signature = f'{phones}:{length}'
    if cache.exists():
        with np.load(cache) as record:
            if str(record['key']) == signature:
                wave, dur = record['wave'], record['dur']
            else:
                raise ValueError(f'请换用空缓存目录：{cache}')
    else:
        mins = np.zeros(len(ids) + 2, dtype=np.int64)
        mins[a - 2] = mins[b] = 9
        mins[a + int(phones.startswith('ˈ'))] = length
        wave, dur = session.run(None, {
            'tokens': np.array([[0, *ids, 0]], np.int64),
            'style': style[len(ids) - 1].reshape(1, 256),
            'speed': np.array([.92], np.float32),
            'duration_min': mins,
        })
        np.savez(cache, wave=wave, dur=dur, key=signature)
    if wave.size != 600 * sum(dur):
        raise ValueError('模型的时长单位不同')
    start = int((dur[:a].sum() + left) * 600)
    end = int((dur[:b].sum() + right) * 600)
    sample = wave.flatten()[start:end]
    if len(sample) < 480 or not np.isfinite(sample).all() or max(abs(sample)) < .001:
        raise ValueError(key)
    sample[:96] *= np.linspace(0, 1, 96)
    sample[-180:] *= np.linspace(1, 0, 180)
    out = np.pad(sample * (.79 / max(abs(sample))), (1440, 3600))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', '24000', '-i', '-',
                    '-b:a', '96k', str(target)], input=out.astype('<f4').tobytes(), check=True)
    print(index, key, len(sample) / 24000, flush=True)


with ThreadPoolExecutor(4) as pool:
    list(pool.map(synthesize, enumerate(table.items())))
