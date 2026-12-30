# Schema database

PostgreSQL di Supabase. Sumber aslinya `database/migrations`. Kalau dokumen ini berbeda dengan migrasi, migrasi yang benar.

```mermaid
erDiagram
  users ||--o{ children : punya
  children ||--o{ quiz_sessions : memainkan
  quiz_sessions ||--|{ quiz_questions : berisi

  users {
    bigint id PK
    varchar email UK
    varchar password
    varchar pin
    varchar remember_token
  }
  children {
    bigint id PK
    bigint user_id FK
    varchar name
  }
  quiz_sessions {
    bigint id PK
    bigint child_id FK
    varchar topic
    smallint level
    timestamp finished_at
  }
  quiz_questions {
    bigint id PK
    bigint quiz_session_id FK
    smallint position
    smallint level
    jsonb content
    int wrong_attempts
    int elapsed_ms
    timestamp answered_at
  }
```

Keempat tabel ini juga punya `created_at` dan `updated_at`. Semua waktu disimpan dalam UTC tanpa zona, dan browser mengubahnya ke jam setempat.

Menghapus `users` ikut menghapus anaknya. Menghapus `children` ikut menghapus babak dan soalnya. Data yang terhapus tidak bisa dikembalikan dari aplikasi.

## users

Akun orang tua.

| Kolom | Tipe | Catatan |
|---|---|---|
| `email` | varchar(255) | unik, disimpan huruf kecil |
| `password` | varchar(255) | hash |
| `pin` | varchar(255) | hash dari 4 angka |
| `remember_token` | varchar(100) | boleh kosong. Membuat login bertahan setelah browser ditutup. |

## children

| Kolom | Tipe | Catatan |
|---|---|---|
| `user_id` | bigint | pemilik, ada index |
| `name` | varchar(30) | nama panggilan |

## quiz_sessions

Satu baris per babak yang dimainkan. Mengulang babak membuat baris baru.

| Kolom | Tipe | Catatan |
|---|---|---|
| `child_id` | bigint | index gabungan dengan `topic` |
| `topic` | varchar(40) | slug dari `Topic` di `src/quiz/question.rs`, misalnya `menghitung` atau `greetings`. `animals`, `colors`, `numbers`, dan `describing-animals` sudah pensiun, tetapi barisnya tetap dipakai untuk stiker dan laporan. |
| `level` | smallint | nomor babak, 1 sampai 3 |
| `finished_at` | timestamp | kosong selama babak belum selesai |

- Babak yang belum selesai dilanjutkan, jadi paling banyak ada satu per anak, topik, dan babak. Aturan ini dijaga `quiz_sessions::store` dengan mengunci baris anak. Database tidak punya constraint untuk itu.
- Mengganti slug topik butuh migrasi yang mengubah baris lama.

## quiz_questions

Satu baris per soal yang pernah tampil. Baris berikutnya dibuat setelah soal sekarang dijawab benar.

| Kolom | Tipe | Catatan |
|---|---|---|
| `quiz_session_id` | bigint | unik bersama `position` |
| `position` | smallint | urutan, 1 sampai 6 |
| `level` | smallint | tingkat soal. Bisa lebih rendah dari babaknya kalau anak sedang kesulitan. |
| `content` | jsonb | soal lengkap beserta kuncinya |
| `wrong_attempts` | integer | jumlah jawaban salah, mulai dari 0 |
| `elapsed_ms` | integer | waktu dari soal tampil sampai benar, paling lama 10 menit |
| `answered_at` | timestamp | kosong selama belum dijawab benar |

### Isi `content`

```json
{
  "template": "describing-1a",
  "prompt": "Dengarkan. Hewan mana yang cocok?",
  "hint": "Artinya dia besar dan punya belalai panjang.",
  "listen": "It is big. It has a long trunk.",
  "after": null,
  "scene": { "kind": "none" },
  "interaction": {
    "kind": "choice",
    "cards": [
      { "kind": "picture", "picture": { "thing": "giraffe", "paint": null, "small": false, "with": null }, "word": "giraffe" },
      { "kind": "picture", "picture": { "thing": "elephant", "paint": null, "small": false, "with": null }, "word": "elephant" }
    ],
    "correct": 1
  }
}
```

Contoh ini dipotong jadi dua kartu.

| Bagian | Nilai |
|---|---|
| `template` | topik, tingkat, lalu `a`, `b`, atau `c` |
| `listen` | teks Inggris yang dibacakan. `null` di Matematika. |
| `after` | teks Inggris yang dibacakan setelah jawabannya benar, kalau berbeda dari `listen` |
| `scene.kind` | `none`, `groups`, `rows`, `sequence`, `shape`, `object`, `picture`, `talk` |
| `interaction.kind` | `choice`, `fill`, `sort`, `gather`, `arrange` |

Soal lama harus tetap bisa dibaca setelah kode berubah. Field baru butuh `#[serde(default)]`, dan nama yang diganti butuh `#[serde(alias = "...")]`.

## Nilai yang dihitung

Tidak ada tabel untuk skor atau stiker.

| Nilai | Cara menghitung |
|---|---|
| Benar langsung | `answered_at` terisi dan `wrong_attempts = 0` |
| Stiker terbuka | ada `quiz_sessions` dengan topik dan `level` itu yang `finished_at`-nya terisi |
| Babak terbuka | babak 1, atau babak sebelumnya pernah selesai |

## Tabel framework

| Tabel | Isi |
|---|---|
| `sessions` | login yang aktif. Menyimpan alamat IP dan nama browser. |
| `cache`, `cache_locks` | hitungan percobaan PIN dan data sementara lain |
| `migrations` | daftar migrasi yang sudah jalan |

## Migrasi

| Berkas | Isi |
|---|---|
| `0001_01_01_000000_create_users_table` | `users` |
| `0001_01_01_000001_create_sessions_table` | `sessions` |
| `0001_01_01_000002_create_cache_table` | `cache`, `cache_locks` |
| `2026_12_28_000001_create_children_table` | `children` |
| `2026_12_28_000002_create_quiz_sessions_table` | `quiz_sessions` |
| `2026_12_28_000003_create_quiz_questions_table` | `quiz_questions` |
| `2026_12_28_000004_enable_row_level_security` | Row Level Security untuk semua tabel di atas |
| `2026_12_28_000005_start_rounds_at_one` | mengisi `quiz_sessions.level` lama dengan 1 |

Menambah migrasi:

1. Buat berkas baru di `database/migrations`. Jangan mengubah berkas yang sudah jalan.
2. Tabel baru harus mengaktifkan Row Level Security sendiri. Migrasi `000004` hanya mengurus tabel yang sudah ada saat itu.
3. Coba di komputer: `cargo run -- migrate`.
4. Push, lalu jalankan workflow "Migrasi database" di GitHub.
5. Perbarui dokumen ini.
