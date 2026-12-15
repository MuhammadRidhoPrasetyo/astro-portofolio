---
title: Family Tree
description: Aplikasi web pribadi untuk mendokumentasikan silsilah keluarga lintas generasi, melengkapi profil anggota, dan berbagi pohon keluarga dengan akses yang dapat diatur.
category: Silsilah keluarga / Beta terbatas
kind: personal
technologies: [Nuxt, Vue, Vue Flow, PostgreSQL, Drizzle ORM, Better Auth]
order: 6
accent: '#6ee7b7'
glow: '#1d5043'
cover:
  src: ../../assets/projects/nuxt-family-tree/tampilan-berbagi.webp
  alt: Pohon Keluarga Wisesa dengan sepuluh anggota fiktif dalam tiga generasi.
gallery:
  - src: ../../assets/projects/nuxt-family-tree/pohon-keluarga.webp
    alt: Kanvas pohon keluarga dengan kartu anggota, garis pasangan dan orang tua–anak, kontrol zoom, serta minimap.
    title: Pohon keluarga interaktif
    caption: Tiga generasi Keluarga Wisesa fiktif ditampilkan di kanvas yang dapat digeser dan diperbesar.
  - src: ../../assets/projects/nuxt-family-tree/biodata-anggota.webp
    alt: Panel edit Maya Wisesa menampilkan tab biodata, kolom nama, dan pilihan untuk menambah relasi keluarga.
    title: Biodata dan relasi anggota
    caption: Pengguna membuka kartu anggota untuk melengkapi biodata atau menambahkan orang tua, pasangan, saudara, dan anak.
  - src: ../../assets/projects/nuxt-family-tree/privasi-kolaborasi.webp
    alt: Pengaturan privasi silsilah di samping formulir undangan kolaborator dengan pilihan peran.
    title: Privasi dan kolaborasi
    caption: Pemilik silsilah memilih informasi yang ditampilkan dan mengundang kolaborator berdasarkan perannya.
  - src: ../../assets/projects/nuxt-family-tree/tampilan-berbagi.webp
    alt: Pohon Keluarga Wisesa dalam tampilan hanya lihat, dengan kanvas interaktif dan tanpa panel pengeditan.
    title: Tampilan melalui tautan berbagi
    caption: Penerima tautan dapat mengikuti cabang pohon keluarga tanpa harus masuk ke aplikasi.
---

Saya membuat Family Tree untuk mendokumentasikan silsilah keluarga saya dengan jelas. Saya ingin keluarga punya satu tempat untuk melihat siapa terhubung dengan siapa, menelusuri cabang antargenerasi, dan menyimpan biodata serta cerita singkat yang memberi konteks pada setiap nama. Saya juga menjumpai layanan silsilah serupa yang berbayar. Itu mendorong saya untuk membuat aplikasi sendiri agar keluarga bisa mengelola arsip silsilah tanpa berlangganan layanan tersebut.

Semua nama dan hubungan yang tampil dalam galeri adalah data fiktif.

## Membangun arsip silsilah

Saya mulai dengan membuat ruang silsilah dan menambahkan satu anggota sebagai titik awal. Dari kartu anggota tersebut, saya bisa menambahkan orang tua, pasangan, saudara, atau anak. Saat menambahkan saudara, aplikasi menautkan orang tua yang sudah tercatat pada anggota asal. Saat menambahkan anak, pengguna juga dapat memilih pasangan yang tercatat sebagai orang tua kedua. Dengan begitu, cabang keluarga bisa dilengkapi sedikit demi sedikit ketika informasinya tersedia.

Setiap anggota memiliki profil yang dapat memuat nama lengkap dan panggilan, tempat dan tanggal lahir, status hidup, serta tempat dan tanggal wafat jika relevan. Profil juga bisa dilengkapi pekerjaan, pendidikan, foto, biografi singkat, dan informasi kontak. Data yang belum diketahui dapat dibiarkan kosong. Formulir dibagi ke dalam beberapa tab agar pengguna bisa membuka bagian yang perlu diperbarui langsung dari kartu anggota.

## Menelusuri pohon antargenerasi

Kanvas menampilkan anggota sebagai kartu, dengan garis yang membedakan relasi pasangan dari hubungan orang tua dan anak. Pengguna dapat menggeser dan memperbesar kanvas, memosisikan seluruh pohon agar muat di layar, atau memakai minimap untuk berpindah ke cabang lain. Aplikasi memberi posisi awal pada kartu yang belum ditata dan menyimpan posisi kartu yang digeser saat pengeditan.

Tampilan kartu bisa disesuaikan untuk satu pohon atau untuk anggota tertentu. Ada kartu klasik, mode ringkas, profil detail, dan tampilan memorial. Pengguna dapat memilih apakah kartu memperlihatkan foto, nama panggilan, dan informasi kelahiran, serta apakah warna kartu dibedakan berdasarkan jenis kelamin. Untuk menyimpan salinan visual, aplikasi menyediakan ekspor PNG yang menggambar kartu dan garis relasi berdasarkan posisi di pohon, termasuk bagian di luar area layar yang sedang terlihat.

## Berkolaborasi dan mengatur privasi

- **Undangan berdasarkan peran.** Pemilik dapat mengundang pengguna sebagai **Editor** untuk membantu memperbarui anggota dan relasi, atau **Viewer** untuk melihat silsilah. Peran dan akses kolaborator bisa ditinjau kembali dari daftar anggota aktif dan undangan yang menunggu respons.
- **Pengaturan informasi yang terlihat.** Pemilik bisa mengatur apakah anggota yang masih hidup, informasi kelahiran dan wafat, serta kontak diperlihatkan kepada Viewer. Aturan ini diterapkan ketika server menyiapkan data anggota untuk peran tersebut.
- **Tautan berbagi.** Pemilik dapat membuat tautan hanya lihat yang berlaku satu jam, dua jam, atau tanpa batas waktu, lalu mencabutnya jika perlu. Penerima tautan bisa menelusuri kanvas tanpa akun. Tampilan ini mengikuti pengaturan untuk anggota yang masih hidup serta tanggal lahir dan wafat. Kontak dan catatan pribadi dikeluarkan dari respons halaman berbagi.
- **Log aktivitas.** Aplikasi mencatat perubahan seperti penambahan, pembaruan, dan penghapusan anggota sehingga pengguna yang memiliki akses ke silsilah dapat meninjau riwayat pembaruan.

## Cara aplikasi menyimpan dan menampilkan data

Saya membangun antarmuka dengan Nuxt 4, Vue 3, Nuxt UI, dan TypeScript. Vue Flow menangani interaksi pada kanvas. Editor dan tampilan berbagi memakai logika tata letak yang sama untuk mengubah anggota dan relasinya menjadi kartu dan garis. Tampilan berbagi memeriksa pembaruan ketika halaman aktif dan menggunakan versi pohon untuk meminta data baru hanya saat ada perubahan.

PostgreSQL menyimpan data keluarga, profil anggota, hubungan orang tua–anak, dan pasangan dalam tabel yang terpisah. Pemisahan ini memungkinkan satu profil terhubung ke beberapa relasi tanpa menyalin biodatanya. Preferensi tampilan, undangan, dan peran pengguna disimpan tersendiri. Drizzle ORM menangani kueri dan migrasi skema. Endpoint Nitro memvalidasi masukan dengan Zod, sementara Better Auth mengelola login dan sesi. Server memeriksa peran pengguna pada silsilah sebelum mengizinkan tindakan sesuai hak aksesnya.

Kanvas mengambil data yang diperlukan untuk menggambar pohon, lalu memuat biodata lengkap saat pengguna membuka satu kartu. Ketika pengguna mengunggah foto, server mengecilkan dan mengonversinya ke WebP untuk kartu anggota. Unggahan disimpan sementara dan dikaitkan dengan profil ketika perubahan disimpan. Media dapat disimpan di penyimpanan lokal pada Node.js atau di Cloudflare R2 ketika aplikasi berjalan di Cloudflare Workers.

Pengujian otomatis di proyek mencakup masa berlaku dan pencabutan tautan, penyaringan data yang boleh tampil melalui tautan, serta pembentukan diagram dari posisi kartu dan relasi keluarga.

## Penggunaan saat ini dan rencana open source

Saat ini saya menggunakan Family Tree secara pribadi dan sedang mengujinya bersama beberapa orang. Akses masih terbatas pada akun yang disiapkan admin. Tahap ini memberi saya kesempatan meninjau alur yang paling sering dipakai, mulai dari mencatat anggota hingga mengatur siapa yang dapat melihat informasi keluarga.

Saya berencana membuka kode sumbernya agar orang lain bisa mempelajari, menjalankan, dan menyesuaikan aplikasi untuk silsilah mereka sendiri. Rencana tersebut mencakup kode aplikasi dan data demo, sementara arsip keluarga saya tetap privat.
