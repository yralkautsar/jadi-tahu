# Changelog

Perubahan yang terasa oleh anak, orang tua, atau pengelola. Versi terbaru di atas. Nomornya mengikuti [Semantic Versioning](https://semver.org/lang/id/).

Tulis perubahan baru di "Belum dirilis". Saat dirilis, ganti judulnya dengan nomor versi dan tanggal, lalu buat tag Git dengan nomor yang sama.

## Belum dirilis

Belum ada.

## 1.3.0 (30 Desember 2026)

### Ditambah
- Lima topik Bahasa Inggris yang lebih sulit: Describing Animals, Introductions, Greetings, Shapes, dan Family. Masing-masing 3 babak dengan 3 jenis soal.
- Bentuk soal baru: menyusun kata jadi kalimat, melengkapi percakapan, dan memilih arti.
- 15 stiker makanan baru.
- `CHANGELOG.md` dan `docs/schema.md`.

### Diubah
- Topik Animals, Colors, Numbers, dan Describing Animals yang lama tidak bisa dimainkan lagi. Stiker yang sudah didapat tetap ada di album, dan hasilnya tetap ada di laporan orang tua.
- Gambar soal berdampingan dengan teksnya, supaya jawaban terlihat tanpa menggulir di tablet.
- `docs/architecture.md`, `docs/design.md`, dan `AGENTS.md` disesuaikan dengan pelajaran Bahasa Inggris.

## 1.2.0 (29 Desember 2026)

### Ditambah
- Pelajaran Bahasa Inggris: Animals, Colors, Numbers, dan Describing Animals. Masing-masing 3 babak.
- Layar Kenalan sebelum soal Bahasa Inggris. Anak mendengar kata yang dipakai di babak itu.
- Kartu kata Inggris berbunyi saat disentuh, sebelum jawabannya dikirim.
- 12 stiker makanan.
- Tombol untuk pindah pelajaran. Album dan laporan orang tua dipisah per pelajaran.

### Diubah
- Suara diganti ke Maya dari Libra TTS, gaya hangat dan pelan. Rekamannya sekarang per kalimat.
- Kata "Tambah" di tiga soal diganti, karena kurang jelas saat dibacakan.

### Diperbaiki
- Soal menambah jeruk sampai 12 tidak keluar lagi. Petunjuknya berbunyi "11, 12, sampai 12".

### Dihapus
- Rekaman suara F1 dari Supertonic.

## 1.1.0 (29 Desember 2026)

### Ditambah
- Rekaman suara untuk soal, petunjuk, dan stiker. Perangkat tanpa suara bawaan juga bisa membacakannya.
- Workflow GitHub "Migrasi database".

### Diubah
- Tombol setelah stiker sekarang berbunyi "Lanjut ke babak 2", tanpa nama topik.

### Dihapus
- Pesan "Alat ini belum punya suara Bahasa Indonesia" di area orang tua.

## 1.0.0 (28 Desember 2026)

Rilis pertama.

- Pelajaran Matematika: 5 topik, 3 babak per topik, 30 template soal.
- 15 stiker hewan dengan fakta, dan album stiker.
- Si Tahu, maskot berbentuk tahu.
- Akun orang tua, beberapa profil anak, PIN, dan laporan belajar.
