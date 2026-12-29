# PRD: Jadi Tahu

> Revisi 29 Desember 2026.

## 1. Tujuan

Anak kelas 1 SD berlatih konsep dasar lewat cerita pendek dan benda yang bisa disentuh. Hafalan tidak cukup untuk menjawab, karena angka berganti setiap main.

Pengguna pertama: satu keluarga. Belum ada rencana rilis umum.

## 2. Pengguna

- Anak kelas 1 (6-7 tahun). Belum tentu lancar membaca, jadi setiap soal dan petunjuk punya tombol dengar.
- Orang tua. Mendaftar, melihat laporan, mengatur profil anak.

## 3. Cakupan sekarang

Dua pelajaran, 3 babak per topik, 2 situasi soal per babak. Bahasa Indonesia menyusul.

### Matematika
| Topik | Babak 1 | Babak 2 | Babak 3 |
|---|---|---|---|
| Menghitung | sampai 5 | sampai 10 | 10 dan satuan, sampai 19 |
| Membandingkan | dua kelompok | tiga kelompok, pasangan satu-satu | selisih, menyamakan |
| Menambah | sampai 5 | sampai 10, bagian yang kurang | melewati 10, pasangan 10 |
| Mengurangi | dari 5-6 | dari 10 | dari 16, melewati 10 |
| Bentuk dan Pola | nama bentuk, segitiga | pola gambar, jumlah sisi | pola angka, segi empat |

### Bahasa Inggris

Untuk anak yang belum pernah belajar bahasa Inggris. Mendengar dulu, tulisan Inggris hanya pendamping. Tidak ada penilaian ucapan lewat mikrofon.

| Topik | Babak 1 | Babak 2 | Babak 3 |
|---|---|---|---|
| Animals | cat, dog, fish, duck, rabbit, cow | elephant, giraffe, zebra, penguin, turtle, butterfly | bird, owl, bat, whale, octopus, capybara, "I see a ..." |
| Colors | red, blue, yellow, green | orange, purple, pink, brown, black, white | warna dan benda, "a red ball" |
| Numbers | one sampai five | six sampai ten | jumlah benda, "three ducks" |
| Describing Animals | big, small | bagian badan, "It has wings." | teka-teki dan ciri, "It can fly." |

## 4. Fitur

### F1. Akun orang tua
- Daftar dengan email, kata sandi, nama panggilan anak, PIN 4 angka, dan persetujuan wali.
- Hanya akun pertama yang bisa dibuat. `REGISTRATION_OPEN=true` membuka pendaftaran.
- Login bertahan setelah browser ditutup.
- Lupa kata sandi: jalankan perintah `akun:sandi`. Belum ada email reset.

### F2. Pilih babak
- Pelajaran dipilih lewat dua tombol di atas nama topik.
- Setiap topik punya satu tempat bergambar dengan 3 siluet stiker, satu per babak. Babak 1 terbuka sejak awal.
- Tombol di bawah layar memindahkan anak ke tempat lain. Titiknya menunjukkan babak yang selesai.
- Babak berikutnya terbuka setelah babak sebelumnya selesai.
- Status: "Terkunci", "Main", "Lanjutkan", atau "Main lagi".

### F3. Kuis
- Satu babak berisi 6 soal: pilihan ganda atau memindahkan benda (seret, ketuk, atau keyboard).
- Babak Bahasa Inggris dibuka dengan layar Kenalan: gambar, kata, dan arti yang dipakai di babak itu.
- Kartu bertulisan Inggris dibunyikan dulu saat disentuh. Jawaban baru dikirim lewat tombol "Sudah pas".
- Benda di soal bisa disentuh untuk dihitung. Di Bahasa Inggris hitungannya memakai bahasa Inggris.
- Umpan balik dinilai di perangkat, jadi langsung muncul. Server menilai ulang dan menyimpan.
- Jawaban salah memunculkan petunjuk. Anak boleh mencoba lagi tanpa batas.
- Tingkat soal mengikuti babak. Setelah dua soal berturut-turut butuh bantuan, soal berikutnya lebih mudah. Dua kali benar langsung mengembalikan tingkatnya, dan tidak pernah melewati babak.
- Babak yang ditinggal bisa dilanjutkan.

### F4. Stiker
- Babak yang selesai membuka satu stiker. Matematika punya 15 stiker hewan, Bahasa Inggris 12 stiker makanan.
- Stiker diberikan karena babak selesai, tanpa melihat skor.
- Isi stiker: nama, gambar, dan fakta. Stiker makanan bernama Inggris dengan arti Indonesia. Sumbernya di `docs/stiker.md`.
- Mengulang babak memberi angka baru, tanpa stiker baru.
- Album menampilkan semua stiker. Saat stiker dibuka, Si Tahu meminta anak menceritakan ciri-cirinya.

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

Uji Bahasa Inggris ke anak. Catat soal yang salah dipahami, bukan hanya yang salah dijawab. Minta guru SD memeriksa soal di `docs/bank-soal.md`.
