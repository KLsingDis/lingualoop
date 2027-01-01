"""用 Kokoro v1.0 ONNX、音色库和 config.json 离线构建课程音频。"""
import json
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np
import onnxruntime as ort


def main(model, voices, config, *flags):
    root = Path(__file__).resolve().parents[1]
    output = root / "data" / "audio"
    output.mkdir(exist_ok=True)
    vocab = json.loads(Path(config).read_text(encoding="utf8"))["vocab"]
    lines = json.loads((root / "tools/pronunciations.json").read_text(encoding="utf8"))
    second = set()
    for path in (root / "lessons").glob("ja-*.json"):
        lesson = json.loads(path.read_text(encoding="utf8"))
        if not lesson.get("track") and lesson["level"] == "入门":
            second.add(lesson["retest"]["listen"]["source"])
    options = ort.SessionOptions()
    options.intra_op_num_threads = 1
    session = ort.InferenceSession(model, options, providers=["CPUExecutionProvider"])
    with np.load(voices) as bank:
        styles = {key: bank[key] for key in ("af_heart", "jf_tebukuro", "jf_gongitsune")}

    def synthesize(job):
        path, speaker, speed, phones = job
        ids = [vocab[p] for p in phones]
        wave = session.run(None, {
            "tokens": np.array([[0, *ids, 0]], dtype=np.int64),
            "style": styles[speaker][len(ids) - 1].reshape(1, 256),
            "speed": np.array([speed], dtype=np.float32),
        })[0].flatten()
        peak = np.abs(wave).max()
        if not np.isfinite(peak) or peak < 0.01:
            raise ValueError(path)
        subprocess.run([
            "ffmpeg", "-loglevel", "error", "-y", "-f", "f32le", "-ar", "24000",
            "-i", "-", "-b:a", "96k", str(path)
        ], input=(wave * (0.86 / peak)).astype("<f4").tobytes(), check=True)
        print(path.name, round(len(wave) / 24000, 2), flush=True)

    library, jobs = {}, []
    for locale, table in lines.items():
        library[locale] = {}
        for index, (text, phones) in enumerate(table.items()):
            speaker = "af_heart" if locale == "en-US" else (
                "jf_gongitsune" if text in second else "jf_tebukuro")
            path = output / f"{locale}-{index:02}.mp3"
            library[locale][text] = path.relative_to(root).as_posix()
            if "--missing" in flags and path.exists():
                continue
            jobs.append((path, speaker, 0.88 if locale == "en-US" else 1.0, phones))
    with ThreadPoolExecutor(4) as pool:
        list(pool.map(synthesize, jobs))
    manifest = json.dumps(library, ensure_ascii=False, indent=2)
    (root / "data" / "voices.js").write_text("window.VOICES = " + manifest + ";\n", encoding="utf8")


if __name__ == "__main__":
    main(*sys.argv[1:])

