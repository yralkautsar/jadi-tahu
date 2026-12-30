"""Merekam semua kalimat aplikasi ke public/suara. Cara pakainya ada di README.md di folder ini."""

import os
import re
import subprocess
from concurrent.futures import ProcessPoolExecutor
from functools import cache
from pathlib import Path

import numpy as np
import soundfile
from libra_tts import LibraTTS

ROOT = Path(__file__).resolve().parents[2]
FOLDER = ROOT / "public/suara/maya"
ENGLISH = "en:"
LOUDNESS = 0.1
SMALL = "nol satu dua tiga empat lima enam tujuh delapan sembilan sepuluh sebelas".split()

# Pengambilan pertama kalimat ini kurang jelas, jadi dipakai pengambilan yang lain.
TAKES = {
    "en:giraffe": 2,
    "en:owl": 6,
    "en:How": 1,
    "en:The": 2,
    "en:Thank you very ...": 1,
    "en:Goodbye, Sari!": 4,
    "Artinya penyu.": 1,
    "Cari yang artinya ungu.": 1,
    "Cari yang artinya ini nenekku, dia sudah tua.": 2,
    "Ceritakan ciri-ciri kacang tanah.": 2,
    "Kakek memberi 1 apel lagi.": 5,
    "Kakek memberi 2 apel lagi.": 3,
    "Kakek memberi 3 apel lagi.": 3,
    "Kakek memberi 4 apel lagi.": 1,
}

# Kata yang salah ucap kalau ditulis biasa. Kanan: tulisan yang dibaca Maya.
SPELLINGS = {
    "en:Shapes": "shapes.",
    "en:Thank": "Thaank.",
    "en:thank": "Thaank.",
}


def number_in_words(n: int) -> str:
    if n < 12:
        return SMALL[n]
    if n < 20:
        return f"{SMALL[n - 10]} belas"
    if n < 100:
        return f"{SMALL[n // 10]} puluh {SMALL[n % 10] if n % 10 else ''}".strip()
    return f"{SMALL[n // 100]} ratus {number_in_words(n % 100) if n % 100 else ''}".strip()


def spoken(sentence: str) -> str:
    """Kalimat Indonesia dibaca dengan angka dalam huruf, dan selalu ditutup tanda baca."""
    if sentence in SPELLINGS:
        return SPELLINGS[sentence]
    words = sentence.removeprefix(ENGLISH)
    if not sentence.startswith(ENGLISH):
        words = re.sub(r"\d+", lambda match: number_in_words(int(match[0])), words)
    return words if words[-1] in ".!?" else f"{words}."


def sentences(text: str) -> list[str]:
    """Sama dengan `sentences` di resources/js/lib/speech.ts."""
    if text.startswith(ENGLISH):
        return [text]
    return [part.strip() for part in re.findall(r"[^.!?]+[.!?]*", text)]


def clip_name(sentence: str) -> str:
    """FNV-1a, sama dengan `clipName` di resources/js/lib/speech.ts."""
    value = 0x811C9DC5
    for byte in sentence.encode():
        value = ((value ^ byte) * 0x01000193) & 0xFFFFFFFF
    return f"{value:08x}"


def all_sentences() -> list[str]:
    commands = (["cargo", "run", "-q", "--example", "kalimat"], ["node", "tools/suara/halaman.ts"])
    lines = "\n".join(
        subprocess.run(command, cwd=ROOT, check=True, capture_output=True, text=True, encoding="utf-8").stdout
        for command in commands
    )
    return sorted({sentence for line in lines.splitlines() for sentence in sentences(line)})


@cache
def engine() -> LibraTTS:
    return LibraTTS(backend="onnx", threads=1)


def tidy(samples: np.ndarray, rate: int) -> np.ndarray:
    """Buang hening di ujung, lalu samakan kerasnya dengan rekaman lain."""
    level = np.abs(samples)
    loud = np.flatnonzero(level > 0.02 * level.max())
    edge = int(rate * 0.06)
    samples = samples[max(loud[0] - edge, 0) : loud[-1] + edge]
    level = np.abs(samples)
    gain = LOUDNESS / np.sqrt(np.mean(samples[level > 0.05 * level.max()] ** 2))
    return samples * min(gain, 0.95 / level.max())


def record(sentence: str) -> str:
    language = "en" if sentence.startswith(ENGLISH) else "id"
    samples = engine().synthesize(
        spoken(sentence), voice="maya", style="warm", pace="slow", lang=language, seed=TAKES.get(sentence, 0)
    )
    rate = engine().sample_rate
    clip = FOLDER / f"{clip_name(sentence)}.mp3"
    soundfile.write(clip, tidy(samples, rate), rate, format="MP3", bitrate_mode="VARIABLE", compression_level=0.8)
    return sentence


def main() -> None:
    wanted = {clip_name(sentence): sentence for sentence in all_sentences()}
    FOLDER.mkdir(parents=True, exist_ok=True)

    for old in FOLDER.glob("*.mp3"):
        if old.stem not in wanted:
            old.unlink()

    missing = [sentence for name, sentence in wanted.items() if not (FOLDER / f"{name}.mp3").exists()]
    print(f"{len(wanted)} kalimat, {len(missing)} belum direkam", flush=True)

    with ProcessPoolExecutor(os.cpu_count()) as pool:
        for number, sentence in enumerate(pool.map(record, missing), 1):
            print(f"{number}/{len(missing)} {sentence}", flush=True)


if __name__ == "__main__":
    main()
