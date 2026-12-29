# Merekam suara

Jalankan ini setelah mengubah soal, petunjuk, atau stiker. Hanya kalimat baru yang direkam, dan rekaman yang tidak dipakai lagi dihapus.

Suaranya Maya dari Libra TTS, gaya `warm` dan tempo `slow`. Suara yang sama membaca bahasa Indonesia dan Inggris.

1. Pasang alatnya: `git clone https://github.com/ekambrar100/Libra-TTS`, lalu `pip install "./Libra-TTS[onnx]" soundfile`
2. Dari folder proyek: `python tools/suara/rekam.py`

Model sekitar 1,7 GB diunduh dari Hugging Face saat pertama dijalankan. Butuh Rust dan Node, karena daftar kalimat diambil langsung dari kode.

Teks Inggris diawali `en:` di kode, supaya dibaca dengan ucapan Inggris.

Kalau suaranya diganti, pakai nama folder baru di `rekam.py` dan `speech.ts`. Dengan begitu tablet tidak memutar rekaman lama dari cache.
