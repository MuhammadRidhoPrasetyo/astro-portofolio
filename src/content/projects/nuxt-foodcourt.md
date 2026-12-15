---
title: Foodcourt Desa
description: Saya membangun prototipe foodcourt untuk desa saya dengan pemesanan lewat QR meja, satu keranjang lintas gerai, kasir untuk pedagang, dan dasbor untuk pengelola.
category: Kuliner lokal / Prototipe
kind: personal
technologies: [Nuxt 4, Vue 3, Nuxt UI, TypeScript, PostgreSQL, Drizzle ORM]
order: 7
accent: '#fda4af'
glow: '#562d3d'
cover:
  src: ../../assets/projects/nuxt-foodcourt/katalog-menu.webp
  alt: Katalog Food Court Nusantara untuk meja A01 dengan pilihan gerai dan menu rekomendasi.
gallery:
  - src: ../../assets/projects/nuxt-foodcourt/katalog-menu.webp
    alt: Halaman menu meja A01 dengan filter gerai dan kategori serta kartu hidangan yang menampilkan harga.
    title: Katalog dari QR meja
    caption: Setelah memindai QR meja, pengunjung bisa memilih gerai, mencari menu, dan melihat harga dari satu halaman.
  - src: ../../assets/projects/nuxt-foodcourt/keranjang-pelanggan.webp
    alt: Keranjang meja A01 berisi nasi ayam, kopi susu, dan bakso dari tiga gerai berbeda.
    title: Keranjang lintas gerai
    caption: Pengunjung mengirim satu pesanan dari beberapa gerai dan bisa meninjau kembali pilihan serta jumlahnya sebelum memesan.
  - src: ../../assets/projects/nuxt-foodcourt/kasir-tenant.webp
    alt: Panel kasir gerai menampilkan katalog, keranjang transaksi baru, dan pilihan metode pembayaran.
    title: Kasir gerai
    caption: Pedagang bisa mencatat pesanan langsung di kasir atau beralih ke daftar pesanan yang masuk dari pelanggan.
  - src: ../../assets/projects/nuxt-foodcourt/detail-pesanan.webp
    alt: Detail pesanan gerai dengan nomor meja, estimasi siap, pilihan status, daftar item, dan bagian tagihan untuk gerai.
    title: Detail pesanan gerai
    caption: Pedagang melihat item yang harus disiapkan, mengubah statusnya, dan meninjau bagian tagihan untuk gerainya.
  - src: ../../assets/projects/nuxt-foodcourt/dashboard-pengelola.webp
    alt: Dasbor pengelola menampilkan ringkasan pesanan, grafik penjualan harian, dan gerai dengan penjualan terbanyak.
    title: Dasbor pengelola
    caption: Transaksi simulasi dari QR meja dan kasir muncul dalam ringkasan dan grafik penjualan.
  - src: ../../assets/projects/nuxt-foodcourt/pengaturan-meja.webp
    alt: Formulir meja A01 dengan area, kapasitas, status aktif, pratinjau QR, dan tombol penggantian token.
    title: Pengelolaan QR meja
    caption: Pengelola mengatur nomor, area, dan kapasitas meja, kemudian membuka QR untuk dicetak atau memperbarui tautannya.
---

Saya memulai proyek ini atas inisiatif sendiri untuk membantu tempat makan dengan beberapa gerai di desa saya. Saya membuat sistem ini secara gratis untuk pengelola foodcourt dan para pedagang. Saya ingin pengunjung yang datang bersama bisa melihat pilihan dari setiap gerai, memesan dari meja yang sama, dan mengirim pesanannya sekaligus. Di balik satu keranjang itu, tiap pedagang perlu tahu menu mana yang harus disiapkan dan berapa nilai tagihan untuk gerainya.

Saya sempat menawarkan sistem ini satu kali. Usulan tersebut ditolak karena ada kekhawatiran bahwa masyarakat setempat belum siap memakai sistem pemesanan digital. Proyek ini kemudian saya dokumentasikan sebagai prototipe pribadi. Tangkapan layar diambil dari instalasi lokal dengan gerai fiktif, foto ilustrasi menu, dan transaksi simulasi.

## Pengalaman pengunjung

Pengunjung memindai kode QR di meja untuk membuka katalog di ponsel. Aplikasi mengenali nomor meja dari tautan tersebut. Pengunjung bisa mencari hidangan berdasarkan nama, menyaring menu menurut kategori atau gerai, lalu membuka detail untuk melihat harga, estimasi waktu penyiapan, dan pilihan tambahan. Katalog menampilkan menu yang disetujui dan tersedia dari gerai yang sedang buka serta menerima pesanan daring.

Pengunjung bisa mencampur makanan dan minuman dari beberapa gerai dalam satu keranjang. Setiap item memiliki jumlah, pilihan tambahan, dan catatan tersendiri, misalnya sambal dipisah. Pengunjung dapat mengirim pesanan sebagai tamu. Riwayat pesanan tamu tersimpan di peramban yang digunakan untuk memesan. Pelanggan yang masuk dengan akun dapat melihat riwayat dari server serta menggunakan voucher yang memenuhi syarat atau menukar poin pada menu yang mendukungnya.

## Satu pesanan, beberapa gerai

Satu pesanan dari QR meja menggunakan satu nomor pesanan dan tetap terhubung ke meja asal. Server mengelompokkan item untuk menentukan bagian pesanan dan tagihan yang perlu ditangani masing-masing pedagang. Pada contoh di galeri, nasi ayam dengan ekstra sambal masuk ke Nasi Ayam Makmur, kopi ke Kopi Senja, dan bakso ke Bakso Pak Darto. Pelanggan melihat subtotal Rp67.000 dan biaya layanan Rp3.350 dalam satu ringkasan. Server menghitung ulang harga dan pilihan tambahan, menerapkan diskon yang memenuhi syarat, lalu mengalokasikan biaya layanan ke tagihan gerai bila aktif.

Saat pesanan masuk, dasbor gerai dapat menerima notifikasi melalui Server-Sent Events. Pedagang membuka rincian pesanannya untuk melihat catatan, estimasi siap, dan status pembayaran pada gerainya. Setelah mengonfirmasi pembayaran, pedagang dapat memperbarui status item, misalnya dari dikonfirmasi ke diproses lalu siap. Dengan pembaruan per gerai, sistem dapat mencatat bahwa minuman sudah siap sementara makanan masih diproses.

## Kasir dan operasional pedagang

Saya juga membuat kasir untuk pengunjung yang ingin tetap memesan langsung. Pedagang bisa mencari menu dari gerainya, menambah item, dan mencatat pesanan. Halaman yang sama menyediakan mode untuk memproses pesanan yang sudah dikirim pelanggan.

Panel pedagang mencakup pengaturan kategori, menu, pilihan tambahan, jam operasional, dan status buka gerai. Pedagang dapat melihat laporan serta mengatur aturan perolehan poin berdasarkan nilai belanja. Pelanggan memiliki saldo poin yang dapat bertambah dari pembelian di gerai yang mengikuti program. Saat transaksi kasir dikaitkan dengan akun pelanggan, sistem dapat mengirim undangan untuk memberi ulasan melalui notifikasi akun.

## Pembayaran di gerai

Pada tahap prototipe, pelanggan yang memesan lewat QR meja tetap membayar tunai langsung ke masing-masing gerai sesuai tagihannya. Pedagang mencatat pembayaran di kasir, lalu sistem menghitung kembalian dari jumlah yang diterima. Opsi QRIS di panel kasir tersedia untuk pencatatan manual.

Saya berencana menambahkan integrasi *payment gateway* agar pelanggan bisa membayar secara digital dari aplikasi dan status pembayaran dapat diperbarui otomatis setelah transaksi dikonfirmasi.

## Panel pengelola foodcourt

- **Meja dan QR.** Pengelola mencatat nomor, lokasi, dan kapasitas meja. Setiap meja memiliki tautan pemesanan yang dapat dicetak sebagai QR. Kode bisa diganti bila pengelola perlu memperbarui tautan meja.
- **Katalog dan akses.** Pengelola meninjau menu yang diajukan gerai, mengatur akun staf, dan menetapkan izin melalui peran.
- **Penjualan dan transaksi.** Dasbor merangkum tren harian, menu dan gerai yang paling banyak dibeli, status pesanan, dan kanal pemesanan. Panel juga menyediakan halaman untuk meninjau pesanan, ulasan, serta catatan pencairan dana gerai.
- **Voucher dan saldo poin.** Pengelola dapat meninjau pemakaian voucher dan riwayat perubahan poin, termasuk penyesuaian saldo pelanggan.

## Implementasi teknis

Saya menggunakan Nuxt 4, Vue 3, Nuxt UI, dan TypeScript untuk antarmuka pengunjung, pedagang, serta pengelola. Endpoint Nitro memvalidasi masukan dengan Zod. Nuxt Auth Utils menangani sesi staf, sementara akun pelanggan memakai alur masuk tersendiri. Server mengaitkan akun pedagang dengan gerainya saat menampilkan dan memperbarui pesanan.

PostgreSQL menyimpan pesanan utama, item, pilihan tambahan, pembayaran, dan pembagian tagihan per gerai dalam tabel yang saling terhubung. Drizzle ORM menangani kueri dan migrasi. Saat pesanan dikirim, server menyimpan rincian pesanan, pemakaian voucher, dan pembagian tagihan dalam satu transaksi basis data. Struktur ini mendukung ringkasan lintas gerai untuk pengelola dan rincian per gerai untuk pedagang.

## Pelajaran dari pengajuan pertama

Penolakan itu membuat saya melihat bahwa pemesanan digital juga mengubah kebiasaan pengunjung, cara pedagang menerima pesanan, dan pekerjaan pengelola. Jika ada kesempatan untuk mencoba lagi, saya akan mulai dari satu gerai dan beberapa meja. Pengunjung tetap bisa memesan seperti biasa, sementara pedagang yang bersedia bisa mendampingi pengunjung yang ingin mencoba QR. Saya ingin melihat langsung bagian mana yang perlu dijelaskan dan apakah alur ini membantu pedagang saat melayani pesanan.
