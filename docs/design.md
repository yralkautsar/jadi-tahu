# Design system

Token ada di `resources/css/app.css`. Jangan menulis warna baru di komponen, kecuali di dalam gambar SVG.

## Arah

Dunia bergambar datar, dengan rasa ramai dan hangat seperti aplikasi anak Educa Studio. Tokoh, logo, dan gambar mereka tidak ditiru. Tidak ada gradasi, kilau, atau 3D.

Setiap topik tinggal di satu tempat, dan setiap tempat berisi tiga stiker: hewan di Matematika, makanan di Bahasa Inggris. Siluetnya terlihat dulu, gambarnya terbuka setelah babak selesai.

## Warna

| Token | Nilai | Dipakai untuk |
|---|---|---|
| `tinta` | #14284b | semua teks, garis, tombol dengar |
| `jalan` | #0b7a3b | tombol maju, tanda benar |
| `jalan-tua` | #075728 | tepi bawah tombol maju |
| `besi` | #44566f | jawaban salah, tepi bawah tombol putih |
| `henti` | #b52a19 | pesan error, tombol hapus |
| `kabut` | #e9f6fc | latar album |
| `langit` | #bde6f7 | jendela stiker di album |
| `kayu` | #8a5a3b | kotak isi sepuluh, keranjang |
| `neutral-*` | abu-abu | area orang tua |

Putih di atas `jalan` 5,4:1. Putih di atas `henti` 6,3:1.

## Huruf

| Token | Font | Dipakai untuk |
|---|---|---|
| `font-sans` | Andika | kalimat soal, fakta, petunjuk |
| `font-display` | Baloo 2 | judul, angka, kata Inggris, tombol |
| `font-report` | Inter | area orang tua |

Andika dirancang untuk pembaca pemula: huruf a dan g-nya sama dengan tulisan tangan.

## Tempat

| Topik | Tempat | Warna langit | Kontras teks |
|---|---|---|---|
| Menghitung | Tiga pulau | `pulau` #a9dff5 | 10,1:1 |
| Membandingkan | Padang rumput | `padang` #ffd977 | 10,8:1 |
| Menambah | Hutan | `hutan` #a5dc90 | 9,2:1 |
| Mengurangi | Laut | `laut` #6cc3f0 | 7,5:1 |
| Bentuk dan Pola | Hutan malam | `malam` #b3a6e8 | 6,6:1 |
| Describing Animals | Kebun buah | `kebun` #ffc9d6 | 10,2:1 |
| Introductions | Dapur | `dapur` #ffc48f | 9,4:1 |
| Greetings | Kedai | `kedai` #c9d8ff | 10,3:1 |
| Shapes | Kebun sayur | `ladang` #cfe88a | 10,8:1 |
| Family | Pantai | `pantai` #86dfd2 | 9,4:1 |

- Gambarnya di `resources/js/components/Scene.tsx`. Versi `calm` hanya langit dan tanah, dipakai saat ada soal supaya anak fokus.
- Hewan dan makanan ditaruh di tempat yang cocok. Di Tiga pulau, penguin berdiri di es dan komodo di pasir.
- Nama di atas gambar memakai utilitas `huruf-besar`. Teks lain duduk di kotak putih atau langsung di `tinta`.
- Hanya babak berikutnya yang bergerak naik turun.

## Si Tahu

Maskot berbentuk tahu putih, di `resources/js/components/SiTahu.tsx`.

- Bertanya: saat soal tampil dan saat meminta anak bercerita.
- Berpikir: di samping petunjuk.
- Senang: saat jawaban benar dan stiker terbuka.
- Tidak pernah sedih atau kecewa. Tidak menjelaskan pelajaran.
- Berjalan di enam kotak progres, satu kotak per soal.

## Area anak

- Latar kuis memakai tempat yang sama dengan topiknya, supaya anak tahu sedang di mana.
- Teks di atas gambar selalu `tinta`.
- `jalan` (hijau tua) hanya untuk tombol maju dan tanda benar. Jawaban salah memakai `besi`, tanpa merah.
- Tombol utama minimal 64px. Target lain minimal 44px. Pengecualian: kelereng berjajar pada layar ponsel, 25px.
- Ukuran layar yang diuji: 1024×768, 768×1024, 375×720, 740×360. Varian CSS `pendek` mengatur ponsel yang dipegang mendatar.
- Satu radius kartu (20px), satu radius tombol (16px). Tepi bawah tombol turun saat ditekan.
- Gerak hanya sebagai respons: angka muncul, kartu salah bergoyang, Si Tahu melangkah, stiker terbuka. Mati jika perangkat meminta gerak dikurangi.

## Bahasa Inggris

- Mendengar dulu. Teks Inggris tampil sebagai pendamping, di sebelah tombol dengar.
- Setiap babak dibuka layar Kenalan: gambar, kata Inggris, arti Indonesia. Paling banyak 6 kartu.
- Kartu kata dan kartu arti berbunyi saat disentuh. Anak menekan "Sudah pas" untuk menjawab.
- Percakapan memakai balon bicara. Kalimat yang harus dicari ditandai `?`, lalu terisi setelah jawabannya benar.
- Kalimat yang harus disusun tidak ditampilkan. Anak hanya mendengarnya sampai susunannya benar.
- Rani, Budi, Sari, dan Dimas memakai nama di bajunya. Anggota keluarga dibedakan lewat ukuran badan, rambut, dan kacamata.
- Di ponsel, kartu dengan teks panjang disusun ke bawah.
- Kata Inggris muncul di kartu gambar setelah jawabannya benar.
- Instruksi dan petunjuk tetap berbahasa Indonesia.

## Stiker

- Setiap pelajaran punya tema stiker sendiri. Matematika memakai hewan, Bahasa Inggris memakai makanan.
- Gambar datar tanpa garis tepi. Tepi putih dari utilitas `stiker` di CSS.
- Babak terbuka: siluet gelap. Babak terkunci: siluet abu-abu dan gembok.
- Ciri yang disebut di fakta harus terlihat di gambar kalau bisa digambar.
- Fakta: dua kalimat, kata sehari-hari.

## Area orang tua

Monokrom, Inter, garis tipis `neutral-200`. Warna hanya untuk tombol hapus dan pesan error.

## Teks

- Kalimat soal maksimal 10 kata.
- Salah disebut "Belum pas", disertai petunjuk.
- Angka hasil hanya tampil di laporan orang tua.
