# AGENTS.md: Jadi Tahu

Website latihan Matematika dan Bahasa Inggris untuk anak kelas 1 SD. `CLAUDE.md` mengimpor file ini.

## Perintah

- Jalankan: `npm run dev` (server di http://localhost:8000)
- Migrasi: `cargo run -- migrate`
- Test: `cargo test` (butuh Postgres lokal)
- Lint: `cargo clippy --all-targets -- -D warnings`, `npm run check`, `npm run types:check`
- Format: `cargo fmt`, `npm run check:fix`

## Struktur

- `src/quiz/`: bank soal, penilaian, aturan naik turun tingkat. Tidak menyentuh database.
- `src/http/handlers/`: satu file per halaman atau sumber data
- `src/models/`, `database/migrations/`
- `resources/js/lib/stickers.ts`: nama dan fakta stiker. Gambarnya di `animals.tsx` dan `foods.tsx` dalam `resources/js/components`.
- `resources/js/lib/places.ts`: tempat setiap topik. Gambarnya di `resources/js/components/Scene.tsx`.
- `resources/js/pages/`: halaman. `resources/js/quiz/`: gambar soal dan cara menjawab.

## Aturan

- Baca `docs/PRD.md` sebelum menambah fitur. Jangan menambah di luar cakupan.
- Jangan ubah stack tanpa persetujuan.
- Baca `docs/design.md` sebelum mengubah tampilan.
- Baca `docs/schema.md` sebelum mengubah database atau isi `content`. Perbarui setelah menambah migrasi.
- Catat perubahan yang terasa oleh pengguna di `CHANGELOG.md`, bagian "Belum dirilis".
- Kalimat yang dibacakan harus punya rekaman. Lihat `tools/suara/README.md`.
- Validasi input di server. Batasi query ke pemilik akun.
- Hindari `.unwrap()` di luar test.
- Secret hanya lewat environment variable.
- Tipe soal ditulis dua kali: `src/quiz/question.rs` dan `resources/js/types.ts`. Ubah keduanya.
- Fakta stiker baru harus punya sumber di `docs/stiker.md`.
- Jangan hapus test supaya build hijau.

## Framework

Laravel Rust masih baru. Jangan menebak API dari Laravel PHP. Pakai skill `writing-laravel-rust-apps` di `.agents/skills/` untuk membaca dokumen versi yang terpasang.

Audit kualitas: `.claude/skills/ponytail-audit/SKILL.md`.
