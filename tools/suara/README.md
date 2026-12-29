# Merekam suara

Jalankan ini setelah mengubah soal, petunjuk, atau stiker. Hanya teks baru yang direkam, dan rekaman yang tidak dipakai lagi dihapus.

1. Pasang alatnya: `pip install sherpa-onnx soundfile numpy`
2. Unduh `sherpa-onnx-supertonic-3-tts-int8-2026-05-11.tar.bz2` dari rilis `tts-models` di https://github.com/k2-fsa/sherpa-onnx/releases, lalu ekstrak.
3. Dari folder proyek: `python tools/suara/rekam.py <folder hasil ekstrak>`

Butuh Rust dan Node, karena daftar teks diambil langsung dari kode.

Kalau suaranya diganti, pakai nama folder baru di `rekam.py` dan `speech.ts`. Dengan begitu tablet tidak memutar rekaman lama dari cache.
