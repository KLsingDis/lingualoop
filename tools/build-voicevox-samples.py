"""在本机用 VOICEVOX Core 0.17.3 重建试听页的六条日语样音。"""
import argparse
import json
import subprocess
from pathlib import Path

from voicevox_core.blocking import Onnxruntime, OpenJtalk, Synthesizer, VoiceModelFile

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "samples" / "compare"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("runtime", type=Path, help="VOICEVOX ONNX Runtime 动态库")
    parser.add_argument("dictionary", type=Path, help="Open JTalk UTF-8 词典目录")
    parser.add_argument("model", type=Path, help="VOICEVOX 0.vvm")
    args = parser.parse_args()
    runtime = Onnxruntime.load_once(filename=str(args.runtime.resolve()))
    dictionary = OpenJtalk(str(args.dictionary.resolve()))
    synth = Synthesizer(runtime, dictionary, acceleration_mode="CPU", cpu_num_threads=3)
    with VoiceModelFile.open(str(args.model)) as model:
        synth.load_voice_model(model)
    for style, credit in [(2, "四国めたん"), (10, "雨晴はう")]:
        for index, (unit, section, task, key) in enumerate([
            ("01-cafe", "practice", "listen", "source"),
            ("05-booking", None, None, None),
            ("03-directions", "retest", "speak", "model"),
        ], 1):
            source = ROOT / "lessons" / f"ja-{unit}.json"
            lesson = json.loads(source.read_text(encoding="utf8"))
            line = lesson[section][task][key] if section else lesson["example"].split("—")[0].strip()
            query = synth.create_audio_query(line, style)
            query.speed_scale = 0.96
            print(credit, line, query.kana)
            subprocess.run([
                "ffmpeg", "-loglevel", "error", "-y", "-i", "-", "-metadata",
                f"artist=VOICEVOX:{credit}", "-b:a", "96k", str(OUTPUT / f"v{style}-{index}.mp3")
            ], input=synth.synthesis(query, style), check=True)


if __name__ == "__main__":
    main()
