"""从课程里的假名原文构建本地教学音频，不让分词器猜测单字的读法。"""
import io
import wave
import numpy as np
import json
import subprocess
import sys
from pathlib import Path

from voicevox_core.blocking import Onnxruntime, OpenJtalk, Synthesizer, VoiceModelFile

root = Path(__file__).resolve().parents[1]
out = root / 'data/sounds'
out.mkdir(exist_ok=True)
synth = Synthesizer(Onnxruntime.load_once(filename=sys.argv[1]), OpenJtalk(sys.argv[2]),
                    acceleration_mode='CPU', cpu_num_threads=2)
with VoiceModelFile.open(sys.argv[3]) as model:
    synth.load_voice_model(model)

# 同一读音共用音频。显式指定长音和现代日语中同音的假名。
def kana(text):
    result = ''.join(chr(ord(c) + 96) if 'ぁ' <= c <= 'ん' else c for c in text)
    result = result.replace('ヲ', 'オ').replace('ヂ', 'ジ').replace('ヅ', 'ズ')
    for old, new in [('ョウ', 'ョオ'), ('ゾウ', 'ゾオ'), ('コウ', 'コオ'),
                     ('ケー', 'ケエ'), ('ビー', 'ビイ')]:
        result = result.replace(old, new)
    return result


def generate(text):
    sound = kana(text)
    path = out / ('ja-' + '-'.join(f'{ord(c):x}' for c in sound) + '.mp3')
    query = synth.create_audio_query_from_kana(sound + "'", 2)
    single = len(query.accent_phrases[0].moras) == 1
    if path.exists() and '--missing' in sys.argv and not (single and '--singles' in sys.argv):
        return path
    if single:
        # 单拍单独合成时易变成气声或丢失浊音。两侧加有停顿的引导音，只保留中段。
        query = synth.create_audio_query_from_kana("カ'、" + sound + "'、カ'", 2)
        query.accent_phrases[1].moras[0].vowel_length = .26
        for ap in query.accent_phrases:
            if ap.pause_mora:
                ap.pause_mora["vowel_length"] = .36
        with wave.open(io.BytesIO(synth.synthesis(query, 2))) as wav:
            samples = np.frombuffer(wav.readframes(wav.getnframes()), '<i2')
        middle = samples[int(len(samples) * .27):int(len(samples) * .71)]
        active = np.flatnonzero(np.abs(middle.astype(float)) > 300)
        if len(active) < 200:
            raise ValueError('无法定位独立音拍 ' + sound)
        middle = middle[max(0, active[0] - 1800):active[-1] + 3000]
        middle = (middle * (24000 / np.max(np.abs(middle.astype(float))))).astype('<i2')
        raw = io.BytesIO()
        with wave.open(raw, 'wb') as out_wav:
            out_wav.setparams((1, 2, 24000, 0, 'NONE', 'NONE'))
            out_wav.writeframes(middle.tobytes())
        content = raw.getvalue()
    else:
        query.speed_scale = .95
        query.pre_phoneme_length = .065
        query.post_phoneme_length = .12
        content = synth.synthesis(query, 2)
    subprocess.run(['ffmpeg','-v','error','-y','-i','-', '-metadata','artist=VOICEVOX:四国めたん',
                    '-b:a','96k',str(path)], input=content, check=True)
    print(text, sound, flush=True)
    return path


def texts(unit):
    for s, _ in unit['phrases']:
        yield s
    for info in unit.get('sounds', {}).values():
        yield info['word']
        yield info['compare']
    yield unit['exampleAudio']
    for part in ['practice', 'retest']:
        yield unit[part]['listen']['source']
        yield unit[part]['speak']['model']


jp = {}
cache = {}
for file in sorted((root / 'lessons').glob('ja-*.json')):
    unit = json.loads(file.read_text(encoding='utf8'))
    if unit['level'] != '零基础':
        continue
    for line in texts(unit):
        for text in line.split('、'):
            key = kana(text)
            if key not in cache:
                cache[key] = generate(text).relative_to(root).as_posix()
            jp[text] = cache[key]

en = json.loads((root / 'tools/english-sounds.json').read_text(encoding='utf8'))
bank = {'en-GB': {key: f'data/sounds/en-{i:03}.mp3' for i, key in enumerate(en)}, 'ja-JP': jp}
(root / 'data/sounds.js').write_text('window.SOUNDS = ' + json.dumps(bank, ensure_ascii=False, indent=2) + ';\n', encoding='utf8')
