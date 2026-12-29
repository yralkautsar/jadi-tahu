"""Merekam semua kalimat aplikasi ke public/suara. Cara pakainya ada di README.md di folder ini."""

import re
import subprocess
import sys
from collections.abc import Callable
from pathlib import Path

import numpy as np
import soundfile

ROOT = Path(__file__).resolve().parents[2]
LOUDNESS = 0.1
SMALL = "nol satu dua tiga empat lima enam tujuh delapan sembilan sepuluh sebelas".split()

Reader = Callable[[str], tuple[np.ndarray, int]]


def number_in_words(n: int) -> str:
    if n < 12:
        return SMALL[n]
    if n < 20:
        return f"{SMALL[n - 10]} belas"
    return f"{SMALL[n // 10]} puluh {SMALL[n % 10] if n % 10 else ''}".strip()


def spoken(text: str) -> str:
    words = re.sub(r"\d+", lambda match: number_in_words(int(match[0])), text)
    return words if words[-1] in ".!?" else f"{words}."


def clip_name(text: str) -> str:
    """FNV-1a, sama dengan clipName di resources/js/lib/speech.ts."""
    value = 0x811C9DC5
    for byte in text.encode():
        value = ((value ^ byte) * 0x01000193) & 0xFFFFFFFF
    return f"{value:08x}"


def all_texts() -> list[str]:
    commands = (["cargo", "run", "-q", "--example", "kalimat"], ["node", "tools/suara/halaman.ts"])
    lines = "\n".join(
        subprocess.run(command, cwd=ROOT, check=True, capture_output=True, text=True, encoding="utf-8").stdout
        for command in commands
    )
    return sorted({line for line in lines.splitlines() if line})


def supertonic(folder: Path) -> Reader:
    import sherpa_onnx

    files = (
        "duration_predictor.int8.onnx",
        "text_encoder.int8.onnx",
        "vector_estimator.int8.onnx",
        "vocoder.int8.onnx",
        "tts.json",
        "unicode_indexer.bin",
        "voice.bin",
    )
    model = sherpa_onnx.OfflineTtsModelConfig(
        num_threads=2,
        supertonic=sherpa_onnx.OfflineTtsSupertonicModelConfig(*(str(folder / name) for name in files)),
    )
    engine = sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=model, max_num_sentences=10))
    settings = sherpa_onnx.GenerationConfig()
    settings.sid = 0  # F1
    settings.speed = 0.92
    settings.num_steps = 12
    settings.silence_scale = 1.0
    settings.extra = {"lang": "id"}

    def read(text: str) -> tuple[np.ndarray, int]:
        audio = engine.generate(spoken(text), settings)
        return np.array(audio.samples, dtype=np.float32), audio.sample_rate

    return read


def tidy(samples: np.ndarray, rate: int) -> np.ndarray:
    """Buang hening di ujung, lalu samakan kerasnya dengan rekaman lain."""
    level = np.abs(samples)
    loud = np.flatnonzero(level > 0.02 * level.max())
    edge = int(rate * 0.06)
    samples = samples[max(loud[0] - edge, 0) : loud[-1] + edge]
    level = np.abs(samples)
    gain = LOUDNESS / np.sqrt(np.mean(samples[level > 0.05 * level.max()] ** 2))
    return samples * min(gain, 0.95 / level.max())


def save(path: Path, samples: np.ndarray, rate: int) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    soundfile.write(path, samples, rate, format="MP3", bitrate_mode="VARIABLE", compression_level=0.8)


def record_all(read: Reader, folder: Path) -> None:
    texts = all_texts()
    wanted = {clip_name(text): text for text in texts}
    assert len(wanted) == len(texts), "Dua kalimat punya nama berkas yang sama"

    for old in folder.glob("*.mp3"):
        if old.stem not in wanted:
            old.unlink()

    missing = {name: text for name, text in wanted.items() if not (folder / f"{name}.mp3").exists()}
    print(f"{len(wanted)} kalimat, {len(missing)} belum direkam", flush=True)

    for number, (name, text) in enumerate(missing.items(), 1):
        samples, rate = read(text)
        save(folder / f"{name}.mp3", tidy(samples, rate), rate)
        print(f"{number}/{len(missing)} {text}", flush=True)


if __name__ == "__main__":
    record_all(supertonic(Path(sys.argv[1])), ROOT / "public/suara/f1")
