---
title: Website Rekrutmen
description: Website untuk mengelola lowongan kerja, data pelamar, dan proses rekrutmen perusahaan.
category: SDM / Rekrutmen
kind: internal
technologies: [Laravel, Filament, MySQL]
order: 2
accent: '#94afff'
glow: '#2c3f69'
gallery:
  - src: ../../assets/projects/recruitment/beranda.webp
    alt: Beranda bertajuk Karier di KEP Group dengan foto pembangkit dan tombol Jelajahi lowongan.
    title: Beranda karier
    caption: Halaman awal yang mengarahkan kandidat ke daftar lowongan KEP Group.
  - src: ../../assets/projects/recruitment/lowongan.webp
    alt: Halaman Lowongan kerja dengan panel filter dan tab Aktif serta Berakhir.
    title: Pencarian lowongan
    caption: Kandidat bisa mencari berdasarkan posisi, level jabatan, jenis kontrak, dan jenis pekerjaan.
  - src: ../../assets/projects/recruitment/masuk.webp
    alt: Formulir masuk dengan tombol Masuk dengan Google serta kolom email dan kata sandi.
    title: Masuk kandidat
    caption: Kandidat bisa masuk dengan akun Google atau menggunakan email dan kata sandi.
illustration:
  label: Rekrutmen / Pelamar
  title: Daftar pelamar
  metrics: [Lowongan, Pelamar, Seleksi]
  variant: table
---

# Recruitment KEP Group

Recruitment KEP Group adalah aplikasi web untuk mengelola rekrutmen, mulai dari publikasi lowongan hingga pengiriman data kandidat ke ERP. Kandidat dapat melengkapi profil, melamar, mengerjakan tes, dan mengikuti perkembangan lamaran. Tim HR, pewawancara, dan petugas pemeriksaan kesehatan awal menggunakan panel Filament untuk menjalankan tahapan seleksi.

[Kunjungi portal Recruitment KEP Group](https://recruitment.kepgroup.id/) · [Lihat lowongan](https://recruitment.kepgroup.id/jobs)

## Kontribusi saya

### Lamaran dan pelacakan tahap seleksi

Saya mengembangkan halaman lowongan, profil kandidat, dan alur pengajuan lamaran. Sebelum menyimpan lamaran, server memeriksa status lowongan, kelengkapan profil, dokumen wajib, dan aturan pengajuan ulang. Saat lamaran dibuat, sistem menyimpan salinan data seperti riwayat pendidikan dan pekerjaan sehingga HR bisa melihat informasi yang tercatat saat kandidat melamar, meski profilnya kemudian berubah. Kandidat menerima pembaruan jadwal dan hasil yang telah dipublikasikan melalui kotak masuk di portal.

### Paket tes dan pengerjaan IST

Saya mengembangkan paket yang dapat menggabungkan tes umum, PAPI Kostick, DISC, Kraepelin, dan IST. HR dapat mengatur urutan pengerjaan, menandai komponen wajib, serta menugaskan tes ulang untuk satu komponen atau satu paket sambil mempertahankan riwayat percobaan sebelumnya.

Pada IST, server menyimpan versi soal yang dipilih untuk setiap percobaan. Kandidat dapat melanjutkan pengerjaan dengan soal yang sama saat bank soal diperbarui. Server juga memeriksa tenggat setiap subtes dan menghitung nilai berdasarkan soal yang tersimpan pada percobaan tersebut.

### Penilaian wawancara

Saya mengembangkan formulir penilaian untuk beberapa pewawancara dalam satu sesi. Sistem menghitung skor menggunakan skala dan bobot tiap kriteria, lalu merata-ratakan nilai para pewawancara. Proses hitung ulang berjalan dalam satu transaksi database agar perubahan dapat dibatalkan seluruhnya jika ada kriteria atau skala yang tidak valid.

### Dokumen privat dan integrasi ERP

Saya mengimplementasikan penyimpanan privat untuk dokumen kandidat dan bukti verifikasi pendidikan. Portal memeriksa izin pengguna melalui policy Laravel sebelum menyajikan berkas. Untuk ERP, aplikasi mengirim data kandidat sebagai JSON dan menyediakan URL bertanda tangan yang terikat pada versi berkas. Sistem mencatat pengiriman sebagai berhasil setelah ERP mengembalikan respons HTTP 2xx.

## Teknologi dan pengujian

![PHP](https://img.shields.io/badge/PHP-20232a?logo=php&logoColor=B8B9E4)
![Laravel 12](https://img.shields.io/badge/Laravel-12-20232a?logo=laravel&logoColor=FF776B)
![Livewire 4](https://img.shields.io/badge/Livewire-4-20232a?logo=livewire&logoColor=FF8AB4)
![Flux UI 2](https://img.shields.io/badge/Flux_UI-2-20232a?logo=livewire&logoColor=FF8AB4)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-20232a?logo=tailwindcss&logoColor=38BDF8)
![Filament 5](https://img.shields.io/badge/Filament-5-20232a?logo=filament&logoColor=FBBF24)
![MySQL](https://img.shields.io/badge/MySQL-20232a?logo=mysql&logoColor=74B6E4)
![PHPUnit 11](https://img.shields.io/badge/PHPUnit-11-20232a?logo=php&logoColor=B8B9E4)

Aplikasi memakai PHP dan Laravel 12 dengan Eloquent dan MySQL. Portal kandidat menggunakan Blade, Livewire 4, Flux UI, dan Tailwind CSS 4, sementara panel staf menggunakan Filament 5 dan Filament Shield untuk mengelola izin. Pengujian fitur dengan PHPUnit mencakup urutan paket dan tes ulang, perubahan bank soal saat IST berlangsung, kontrol akses dokumen privat, serta penghitungan ulang skor wawancara.
