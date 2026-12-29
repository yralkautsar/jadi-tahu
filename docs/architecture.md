# Arsitektur

- Laravel Rust 0.7 (Axum, Tokio), masih beta. Baca `docs/upgrade.md` di crate sebelum naik versi.
- Inertia, React, TypeScript, Tailwind 4
- Supabase dipakai sebagai Postgres saja. Login ditangani Laravel.
- Deploy ke Vercel lewat `Dockerfile`

## Data

- `users`: email, kata sandi, PIN (keduanya hash)
- `children`: nama panggilan, milik satu `user`
- `quiz_sessions`: satu babak yang dimainkan. Menyimpan topik, `level` (nomor babak, 1 sampai 3), waktu selesai.
- `quiz_questions`: satu soal yang pernah tampil. `content` menyimpan soal lengkap, supaya riwayat tetap benar walau bank soal berubah. `level` di sini tingkat soalnya, bisa lebih rendah dari babaknya.

Skor dihitung dari `quiz_questions`, tidak disimpan terpisah. Stiker juga: babak yang pernah selesai berarti stikernya terbuka.

## Bank soal

`src/quiz/bank.rs` membuat soal dari 30 template dengan angka acak. `tests/bank.rs` menghitung ulang jawaban dari kalimat soal dan gambarnya.

Menambah template:
1. Tulis fungsinya di `bank.rs`, lalu daftarkan di `generate`.
2. Tambahkan perhitungan jawabannya di `the_key_agrees_with_the_story`.

## Stiker

Server hanya mengirim babak mana yang selesai. Nama, fakta, dan gambar hewan ada di `resources/js/lib/stickers.ts` dan `resources/js/components/animals.tsx`.

## Suara

Setiap teks yang diucapkan punya satu MP3 di `public/suara/f1`. Nama berkasnya hash dari teks itu, jadi halaman bisa mencarinya tanpa daftar. `resources/js/lib/speech.ts` memutarnya. Kalau rekaman gagal dimuat, suara bawaan perangkat dipakai.

Teks soal berasal dari `bank.rs`, teks halaman dari `resources/js/lib/spoken.ts`. Setelah mengubahnya, rekam ulang dengan `tools/suara`. `tests/speech.rs` gagal kalau ada soal yang belum direkam.

## Keamanan

- Setiap query anak dan babak dibatasi ke pemilik akun.
- PIN: 5 percobaan per 10 menit.
- Row Level Security aktif di semua tabel tanpa policy, supaya Data API Supabase tidak bisa membaca apa pun. Migrasi yang menambah tabel harus mengaktifkannya juga.
