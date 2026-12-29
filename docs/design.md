# Design system

Token ada di `resources/css/app.css`. Jangan menulis warna baru di komponen, kecuali di dalam gambar SVG.

## Arah

Dunia bergambar datar, dengan rasa ramai dan hangat seperti aplikasi anak Educa Studio. Tokoh, logo, dan gambar mereka tidak ditiru. Tidak ada gradasi, kilau, atau 3D.

Setiap topik tinggal di satu tempat, dan setiap tempat berisi tiga stiker: hewan di Matematika, makanan di Bahasa Inggris. Siluetnya terlihat dulu, gambarnya terbuka setelah babak selesai.

## Tempat

| Topik | Tempat | Warna langit |
|---|---|---|
| Menghitung | Tiga pulau | `pulau` |
| Membandingkan | Padang rumput | `padang` |
| Menambah | Hutan | `hutan` |
| Mengurangi | Laut | `laut` |
| Bentuk dan Pola | Hutan malam | `malam` |
| Animals | Kebun buah | `kebun` |
| Colors | Kebun sayur | `ladang` |
| Numbers | Dapur | `dapur` |
| Describing Animals | Pantai | `pantai` |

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
- Teks selalu `tinta` (#14284B). Kontras di atas langit 6,6:1 sampai 10,7:1.
- `jalan` (hijau tua) hanya untuk tombol maju dan tanda benar. Jawaban salah memakai `besi`, tanpa merah.
- Font soal: Andika, dirancang untuk pembaca pemula. Judul dan angka: Baloo 2.
- Tombol utama minimal 64px. Target lain minimal 44px. Pengecualian: kelereng berjajar pada layar ponsel, 25px.
- Satu radius kartu (20px), satu radius tombol (16px). Tepi bawah tombol turun saat ditekan.
- Gerak hanya sebagai respons: angka muncul, kartu salah bergoyang, Si Tahu melangkah, stiker terbuka. Mati jika perangkat meminta gerak dikurangi.

## Stiker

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
