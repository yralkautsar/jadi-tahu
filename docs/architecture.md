# Arsitektur

- Server: Laravel Rust 0.7 (Axum, Tokio), masih beta. Baca [panduan upgrade](https://github.com/laravel/rust-framework/blob/0.x/docs/upgrade.md) sebelum naik versi.
- Halaman: Inertia, React, TypeScript, Tailwind 4
- Database: Postgres di Supabase. Login ditangani Laravel, jadi Auth dan Data API Supabase tidak dipakai.
- Hosting: Vercel, dari `Dockerfile`, region Singapore

Tabel dan kolom ada di [schema.md](schema.md), tampilan di [design.md](design.md), alur layar di [feature-map.md](feature-map.md).

## Gambaran besar

```mermaid
flowchart LR
  tablet[Browser anak] -->|HTTPS| vercel[Container di Vercel]
  vercel -->|transaction pooler| db[(Postgres Supabase)]
  push[Push ke main] --> ci[GitHub Actions: CI]
  push --> vercel
  tombol[Run workflow] --> migrasi[GitHub Actions: Migrasi] -->|session pooler| db
```

Satu container melayani halaman, API, gambar, dan suara. Vercel tidak menunggu CI, jadi jalankan test sebelum push. Migrasi tidak ikut jalan saat deploy.

## Folder

| Folder | Isi |
|---|---|
| `src/quiz` | bank soal, penilaian, tingkat kesulitan. Tidak menyentuh database. |
| `src/http/handlers` | satu berkas per halaman atau sumber data |
| `src/http/middleware` | kunci area orang tua, data bersama Inertia |
| `src/models` | tabel sebagai struct |
| `src/console` | perintah `akun:sandi` |
| `resources/js/pages` | halaman |
| `resources/js/quiz` | gambar soal dan cara menjawab |
| `resources/js/components` | gambar SVG dan tombol |
| `resources/js/lib` | tempat topik, stiker, suara, antrean jawaban |
| `public/suara/maya` | rekaman MP3 |
| `tools/suara` | perekam suara |

## Alamat

| Alamat | Isi | Syarat |
|---|---|---|
| `/masuk`, `/daftar` | login dan pendaftaran | belum masuk |
| `/main` | pilih anak. Langsung lanjut kalau anaknya satu. | masuk |
| `/main/{anak}` | pilih pelajaran, topik, babak | masuk |
| `/main/{anak}/stiker` | album | masuk |
| `POST /main/{anak}/{topik}/{babak}` | mulai atau lanjutkan babak | masuk |
| `/kuis/{babak}` | soal | masuk |
| `POST /kuis/{babak}/jawaban` | kirim jawaban | masuk |
| `/orangtua/pin` | isi atau ganti PIN | masuk |
| `/orangtua` | laporan dan profil anak | masuk dan PIN |

## Satu jawaban

```mermaid
sequenceDiagram
  participant H as Halaman
  participant S as Server
  participant D as Database
  H->>H: Nilai sendiri, langsung tampilkan hasil
  H->>S: Kirim jawaban
  S->>D: Kunci babak, baca soalnya
  S->>S: Nilai ulang
  alt Salah
    S->>D: Tambah hitungan salah
  else Benar
    S->>D: Simpan waktu, buat soal berikutnya atau tutup babak
  end
  S-->>H: Progres dan soal berikutnya
```

- Kunci jawaban ikut dikirim ke halaman supaya hasilnya muncul tanpa menunggu internet. Anak yang membuka alat pengembang browser bisa melihatnya. Untuk latihan di rumah, itu bisa diterima.
- Jawaban dikirim berurutan. Kalau internet putus, jawaban menunggu di halaman dan bisa dikirim lagi.
- Mengirim jawaban benar dua kali tidak mengubah apa pun.
- Setelah dua soal berturut-turut butuh bantuan, tingkat soal turun. Dua kali benar langsung menaikkannya lagi. Aturannya di `src/quiz/difficulty.rs`.

## Bank soal

`src/quiz/bank.rs` membuat soal Matematika dari 30 template dengan angka acak. Folder `src/quiz/english` membuat soal Bahasa Inggris dari 45 template, satu berkas per topik. Matematika punya 2 template per babak, Bahasa Inggris 3. `tests/bank.rs` mencari ulang jawaban dari kalimat soal, suara, dan gambarnya.

Menambah template:
1. Tulis fungsinya di `bank.rs` atau berkas topiknya di `english`, lalu daftarkan di `mathematics` atau `generate`.
2. Tambahkan pemeriksaan jawabannya di `the_key_agrees_with_the_story` atau `the_other_english_keys_agree_with_what_is_heard`.
3. Kalau bentuk soalnya baru, ubah `src/quiz/question.rs` dan `resources/js/types.ts` bersamaan.

Kalimat Inggris yang ditulis tangan ada di daftar `const` di atas setiap berkas topik. Menambah satu baris di daftar itu sudah cukup untuk menambah soal.

Topik yang pensiun tetap ada di `Topic::ALL`, karena babak lamanya masih tersimpan. `Topic::playable()` hanya berisi topik yang bisa dimainkan. Alamat kuis topik pensiun menjawab 404.

Pelajaran sebuah topik ditentukan `Topic::subject` di server dan `PLACES` di `resources/js/lib/places.ts`.

## Stiker

Server hanya mengirim babak mana yang selesai. Nama dan fakta ada di `resources/js/lib/stickers.ts`. Gambarnya di `animals.tsx` dan `foods.tsx` dalam `resources/js/components`. Orang di soal Bahasa Inggris digambar di `people.tsx`.

## Suara

Setiap kalimat yang diucapkan punya satu MP3 di `public/suara/maya`. Teks Inggris diawali `en:` dan direkam utuh. Nama berkasnya hash dari kalimat itu, jadi halaman bisa mencarinya tanpa daftar. `resources/js/lib/speech.ts` memutarnya. Kalau rekaman gagal dimuat, suara bawaan perangkat dipakai.

Teks soal berasal dari `bank.rs` dan folder `english`, teks halaman dari `resources/js/lib/spoken.ts`. Setelah mengubahnya, rekam ulang dengan `tools/suara`. `tests/speech.rs` gagal kalau ada soal yang belum direkam.

## Keamanan

- Setiap query anak dan babak dibatasi ke pemilik akun.
- Pendaftaran tertutup setelah akun pertama. `REGISTRATION_OPEN=true` membukanya.
- PIN: 5 percobaan per 10 menit. Area orang tua terkunci lagi setelah 15 menit atau begitu halaman main dibuka.
- Kata sandi dan PIN disimpan sebagai hash.
- Row Level Security aktif di semua tabel tanpa policy, supaya Data API Supabase tidak bisa membaca apa pun.
- Rahasia hanya lewat environment variable. Daftarnya di `README.md`.

## Batas yang diketahui

- Reset kata sandi lewat email belum ada. Pengelola menjalankan `akun:sandi`.
- Undangan untuk keluarga lain belum ada.
- Latihan butuh internet. Halaman tidak bisa dibuka saat offline.
