# PRD: Jadi Tahu

> Revisi 28 Desember 2026.

## 1. Tujuan

Anak kelas 1 SD berlatih konsep dasar lewat cerita pendek dan benda yang bisa disentuh. Hafalan tidak cukup untuk menjawab, karena angka berganti setiap main.

Pengguna pertama: satu keluarga. Belum ada rencana rilis umum.

## 2. Pengguna

- Anak kelas 1 (6-7 tahun). Belum tentu lancar membaca, jadi setiap soal dan petunjuk punya tombol dengar.
- Orang tua. Mendaftar, melihat laporan, mengatur profil anak.

## 3. Cakupan sekarang

Matematika, 5 topik, 3 babak per topik, 30 situasi soal. Bahasa Indonesia dan Bahasa Inggris menyusul setelah Matematika diuji ke anak.

| Topik | Babak 1 | Babak 2 | Babak 3 |
|---|---|---|---|
| Menghitung | sampai 5 | sampai 10 | 10 dan satuan, sampai 19 |
| Membandingkan | dua kelompok | tiga kelompok, pasangan satu-satu | selisih, menyamakan |
| Menambah | sampai 5 | sampai 10, bagian yang kurang | melewati 10, pasangan 10 |
| Mengurangi | dari 5-6 | dari 10 | dari 16, melewati 10 |
| Bentuk dan Pola | nama bentuk, segitiga | pola gambar, jumlah sisi | pola angka, segi empat |

## 4. Fitur

### F1. Akun orang tua
- Daftar dengan email, kata sandi, nama panggilan anak, PIN 4 angka, dan persetujuan wali.
- Hanya akun pertama yang bisa dibuat. `REGISTRATION_OPEN=true` membuka pendaftaran.
- Login bertahan setelah browser ditutup.
- Lupa kata sandi: jalankan perintah `akun:sandi`. Belum ada email reset.

### F2. Pilih babak
- Setiap topik punya satu tempat bergambar dengan 3 hewan, satu hewan per babak. Babak 1 terbuka sejak awal.
- Tombol di bawah layar memindahkan anak ke tempat lain. Titiknya menunjukkan babak yang selesai.
- Babak berikutnya terbuka setelah babak sebelumnya selesai.
- Status: "Terkunci", "Main", "Lanjutkan", atau "Main lagi".

### F3. Kuis
- Satu babak berisi 6 soal: pilihan ganda atau memindahkan benda (seret, ketuk, atau keyboard).
- Benda di soal bisa disentuh untuk dihitung.
- Umpan balik dinilai di perangkat, jadi langsung muncul. Server menilai ulang dan menyimpan.
- Jawaban salah memunculkan petunjuk. Anak boleh mencoba lagi tanpa batas.
- Tingkat soal mengikuti babak. Setelah dua soal berturut-turut butuh bantuan, soal berikutnya lebih mudah. Dua kali benar langsung mengembalikan tingkatnya, dan tidak pernah melewati babak.
- Babak yang ditinggal bisa dilanjutkan.

### F4. Stiker
- Babak yang selesai membuka satu stiker hewan. Semuanya 15.
- Stiker diberikan karena babak selesai, tanpa melihat skor.
- Isi stiker: nama, gambar, dan fakta tentang ciri hewan. Sumbernya di `docs/stiker.md`.
- Mengulang babak memberi angka baru, tanpa stiker baru.
- Album menampilkan semua stiker. Saat stiker dibuka, Si Tahu meminta anak menceritakan ciri-ciri hewannya.

### F5. Laporan orang tua
- Dikunci PIN. Terbuka paling lama 15 menit, dan terkunci lagi begitu area anak dibuka.
- Ukuran utama: soal yang benar langsung pada percobaan pertama.
- Isi: topik yang paling perlu ditemani, hasil per topik, 8 babak terakhir beserta waktunya.
- Data disegarkan setiap 15 detik.

## 5. Tidak dibuat

- Video, narasi panjang, multiplayer, papan peringkat
- Pembayaran, ekspor PDF, analitik guru
- Aplikasi native
- Login nomor telepon (butuh OTP SMS berbayar)

## 6. Sebelum menambah mapel

Uji Matematika ke anak. Catat soal yang salah dipahami, bukan hanya yang salah dijawab. Minta guru SD memeriksa 30 soal di `docs/bank-soal.md`.
