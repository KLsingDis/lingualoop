"""为英式音素和例词生成本地发音。只在内存中读取模型的逐音素时长。"""
import ctypes as ct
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


# 单音使用显式音素输入，避免短文本模型补出多余的音节。
if len(sys.argv) > 5:
    sys.path.append(sys.argv[5])
import espeakng_loader as loader

engine = ct.CDLL(loader.get_library_path())
rate = engine.espeak_Initialize(2, 0, bytes(Path(loader.get_data_path()).parent), 0)
if rate <= 0 or engine.espeak_SetVoiceByName(b'en') != 0:
    raise RuntimeError('英式音素引擎初始化失败')
engine.espeak_SetParameter(1, 86, 0)
chunks = []


@ct.CFUNCTYPE(ct.c_int, ct.POINTER(ct.c_short), ct.c_int, ct.c_void_p)
def capture(samples, count, events):
    if samples and count:
        chunks.append(ct.string_at(samples, count * 2))
    return 0


engine.espeak_SetSynthCallback(capture)


def phoneme(key, phones):
    chunks.clear()
    text = ('[[_: ' + phones + ']]').encode('ascii')
    if engine.espeak_Synth(text, len(text) + 1, 0, 1, 0, 0x101, None, None):
        raise RuntimeError(key)
    raw = np.frombuffer(b''.join(chunks), '<i2').astype(float)
    active = np.flatnonzero(np.abs(raw) > 100)
    sound = raw[max(0, active[0] - 100):active[-1] + 100]
    # 浊塞音需要后接音才能触发释放，仅留起音。
    if phones in ('b@', 'd@', 'g@', 'dZ@'):
        sound = sound[:int(rate * (.14 if phones == 'dZ@' else .085))]
    return sound


def encode(index, key, sample, hz):
    if len(sample) < 480 or not np.isfinite(sample).all() or max(abs(sample)) < .001:
        raise ValueError(key)
    sample[:48] *= np.linspace(0, 1, 48)
    sample[-220:] *= np.linspace(1, 0, 220)
    # 按发声段均方根校准音量，软限幅保留峰值余量。
    level = np.sqrt(np.mean(sample**2))
    gain = .25 if key in ('/s/', '/ʃ/', '/f/', '/θ/', '/h/') else .31
    sample = .89 * np.tanh(sample * (gain / level))
    if key in ('/p/', '/b/', '/t/', '/d/', '/k/', '/ɡ/', '/tʃ/', '/dʒ/'):
        # 塞音与塞擦音间隔示范三遍，避免人为拖长爆破声。
        gap = np.zeros(int(hz * .39))
        sample = np.concatenate([sample, gap, sample, gap, sample])
    out = np.pad(sample, (int(hz * .18), int(hz * .52)))
    target = OUT / f'en-{index:03}.mp3'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(hz), '-i', '-',
                    '-ar', '24000', '-b:a', '96k', str(target)], input=out.astype('<f4').tobytes(), check=True)


def synthesize(job):
    index, (key, (phones, length, left, right)) = job
    cache = CACHE / f'en-{index}.npz'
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
    encode(index, key, sample, 24000)


# eSpeak NG 使用共享回调，必须依序生成单音。
with ThreadPoolExecutor(4) as pool:
    words = []
    for index, (key, entry) in enumerate(table.items()):
        if key.startswith('/'):
            encode(index, key, phoneme(key, entry), rate)
        else:
            words.append((index, (key, entry)))
    list(pool.map(synthesize, words))
