# Alur aplikasi

```mermaid
flowchart TD
  start([Buka website]) --> akun{Sudah masuk?}
  akun -->|Belum| daftar[Daftar atau masuk]
  akun -->|Sudah| anak{Lebih dari satu anak?}
  daftar --> anak
  anak -->|Ya| pilih[Siapa yang main?]
  anak -->|Tidak| babak[Pilih babak]
  pilih --> babak
  babak --> inggris{Bahasa Inggris?}
  inggris -->|Ya| kenalan[Kenalan dengan katanya] --> soal[Soal]
  inggris -->|Tidak| soal
  soal --> cek{Benar?}
  cek -->|Belum| petunjuk[Petunjuk] --> soal
  cek -->|Ya| simpan[Simpan jawaban]
  simpan --> enam{Soal ke-6?}
  enam -->|Belum| soal
  enam -->|Ya| stiker[Buka stiker] --> babak
  babak --> pin[PIN orang tua] --> laporan[Laporan dan pengaturan]
  babak --> album[Album stiker] --> babak
  laporan --> anak
```
