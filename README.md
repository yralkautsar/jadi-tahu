# Jadi Tahu

Latihan Matematika kelas 1 SD. Anak menyelesaikan babak berisi 6 soal dan membuka stiker hewan. Orang tua melihat laporannya.

## Jalankan di VS Code

Butuh Rust 1.99+, Node.js 22.18+, dan PostgreSQL.

1. Pasang [Rust](https://rustup.rs), [Node.js](https://nodejs.org), dan PostgreSQL. Di Mac, [Postgres.app](https://postgresapp.com) paling mudah.
2. Di VS Code: File, Open Folder, pilih folder ini.
3. Terima ekstensi yang disarankan: rust-analyzer dan Tailwind CSS.
4. Buka Terminal, New Terminal. Jalankan perintah ini sekali saja:

```shell
cp .env.example .env          # sesuaikan DATABASE_URL
cargo run -- key:generate
cargo run -- migrate          # membuat database kalau belum ada
npm install
```

5. Tekan Cmd+Shift+B (Windows: Ctrl+Shift+B) untuk menjalankan aplikasi. Sama dengan `npm run dev`.

Buka http://localhost:8000. Kompilasi pertama perlu beberapa menit.

Untuk mencoba dari tablet di Wi-Fi yang sama:

```shell
npm run build
SERVER_HOST=0.0.0.0 APP_URL=http://IP-KOMPUTER:8000 cargo run
```

## Deploy ke Vercel dan Supabase

1. Buat project Supabase di region Singapore. Ambil dua connection string dari tombol Connect:
   - Session pooler (port 5432) untuk migrasi
   - Transaction pooler (port 6543) untuk aplikasi
2. Jalankan migrasi dari komputer:

   ```shell
   DATABASE_URL="<session pooler>" cargo run -- migrate --force
   ```

3. Buat kunci produksi: `cargo run -- key:generate --show`
4. Import repo ini di Vercel. `vercel.json` menyuruh Vercel memakai `Dockerfile` dan region Singapore.
5. Isi environment variable:

   | Nama | Nilai |
   |---|---|
   | `APP_NAME` | Jadi Tahu |
   | `APP_KEY` | hasil langkah 3 |
   | `APP_URL` | alamat https dari Vercel |
   | `APP_LOCALE` | id |
   | `DATABASE_URL` | transaction pooler, ditambah `?statement_cache_capacity=0` |
   | `DB_MAX_CONNECTIONS` | 3 |
   | `SESSION_DRIVER` | database |
   | `SESSION_LIFETIME` | 10080 |
   | `CACHE_STORE` | database |

6. Buka alamatnya dan langsung daftar. Pendaftaran tertutup setelah akun pertama.

Region Vercel dan Supabase harus sama. Ubah `regions` di `vercel.json` kalau Supabase kamu di tempat lain.

## Lupa kata sandi

```shell
DATABASE_URL="<session pooler>" cargo run -- akun:sandi email@kamu.com
```

Lupa PIN: tekan "Lupa PIN" di halaman PIN, lalu isi kata sandi akun.
