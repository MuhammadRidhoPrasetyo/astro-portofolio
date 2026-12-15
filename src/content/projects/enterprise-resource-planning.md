---
title: Enterprise Resource Planning
description: Sistem ERP internal untuk membantu pengelolaan data dan kegiatan operasional perusahaan.
category: Sistem internal perusahaan
kind: internal
technologies: [Laravel, Livewire, MySQL]
order: 1
accent: '#60a5fa'
glow: '#203e67'
illustration:
  label: ERP / Ringkasan
  title: Ringkasan operasional
  metrics: [Modul, Data, Aktivitas]
  variant: chart
---

# ERP PT Cahaya Fajar Kaltim

ERP PT Cahaya Fajar Kaltim adalah aplikasi web internal yang menghubungkan pengadaan barang dan jasa, persediaan, administrasi SDM, dan pekerjaan lapangan. Tim gudang dan pengadaan menggunakan ERP untuk menindaklanjuti permintaan dari tiap bagian. Tim SDM mengelola kehadiran, lembur, dan usulan penerimaan karyawan, sementara petugas lapangan mencatat patroli dan inspeksi aset melalui ponsel.

## Kontribusi saya

### Permintaan barang dan jasa, pengadaan, dan persediaan

Saya mengembangkan formulir pengajuan barang dan jasa berbasis Livewire, termasuk alur persetujuan dan riwayat perubahan. Pada pengajuan barang, pengguna dapat menyimpan draf, lalu wajib mengisi skala prioritas tiap item sebelum mengajukan formulir. Tim pengadaan dapat melihat prioritas tersebut saat menindaklanjuti permintaan.

Saya juga mengembangkan revisi permintaan barang oleh gudang dan pembatalan permintaan pengadaan barang atau jasa. Revisi mencatat perubahan kuantitas atau penghapusan item dan menyesuaikan stok jika pengeluaran barang sudah tercatat. Saat membatalkan permintaan pengadaan, sistem memeriksa keberadaan dokumen lanjutan, lalu menyimpan alasan pembatalan, pengguna, dan perubahan status dalam satu transaksi database.

### Kehadiran dan persetujuan lembur

Saya mengembangkan pengelolaan mesin absensi, pengambilan log dari layanan cloud, dan tampilan rekap kehadiran untuk tim SDM. Pada modul lembur, saya mengembangkan formulir pengajuan dan layanan persetujuan bertahap. Sistem memeriksa kewenangan pemberi persetujuan pada tahap yang sedang berjalan dan mengirim notifikasi ke tahap berikutnya setelah transaksi database berhasil disimpan.

### Usulan penerimaan karyawan

Saya turut mengembangkan integrasi dengan Recruitment KEP Group dari sisi ERP, termasuk validasi data kandidat yang diterima melalui API dan halaman peninjauan usulan berbasis Livewire. Tim SDM dapat meninjau biodata, dokumen, hasil tes dan wawancara, serta pemeriksaan kesehatan awal sebelum memproses persetujuan usulan.

### Patroli keamanan dan inspeksi aset

Saya mengembangkan antarmuka patroli untuk ponsel. Petugas memindai kode QR di titik patroli, lalu sistem memeriksa jarak perangkat dari titik tersebut sesuai pengaturan pos. Rekap Excel mengikuti frekuensi yang ditetapkan untuk setiap titik, misalnya setiap putaran, sekali per shift, atau sekali per hari, sehingga pengawas dapat melihat titik yang terlewat.

Pada modul inspeksi aset, saya mengembangkan penjadwalan berkala, daftar periksa yang bisa dikonfigurasi, dan pencatatan temuan dari ponsel. Tim dapat meninjau riwayat inspeksi per aset dan mengirim ringkasan hasil ke grup WhatsApp yang ditautkan ke program monitoring.

## Teknologi dan pengujian

![PHP](https://img.shields.io/badge/PHP-20232a?logo=php&logoColor=B8B9E4)
![Laravel 11](https://img.shields.io/badge/Laravel-11-20232a?logo=laravel&logoColor=FF776B)
![Livewire 3](https://img.shields.io/badge/Livewire-3-20232a?logo=livewire&logoColor=FF8AB4)
![Bootstrap](https://img.shields.io/badge/Bootstrap-20232a?logo=bootstrap&logoColor=C4A4FF)
![MySQL](https://img.shields.io/badge/MySQL-20232a?logo=mysql&logoColor=74B6E4)
![Vite](https://img.shields.io/badge/Vite-20232a?logo=vite&logoColor=BD9BFF)
![PHPUnit 10](https://img.shields.io/badge/PHPUnit-10-20232a?logo=php&logoColor=B8B9E4)

Aplikasi menggunakan PHP, Laravel 11, Eloquent, dan MySQL. Fitur bisnis disusun dengan Laravel Modules. Antarmuka menggunakan Blade, Livewire 3, dan Bootstrap, dengan Vite untuk membangun aset frontend. Hak akses dikelola dengan Spatie Laravel Permission. Pengujian fitur dengan PHPUnit mencakup validasi prioritas per item, konsistensi stok saat revisi permintaan barang, penolakan pembatalan jika dokumen lanjutan sudah dibuat, dan urutan persetujuan lembur.
