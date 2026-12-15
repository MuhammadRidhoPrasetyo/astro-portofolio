---
title: Website Psikotes
description: Aplikasi psikotes berbasis web untuk mendukung pelaksanaan tes dan pengelolaan hasil tes di perusahaan.
category: SDM / Psikotes
kind: internal
technologies: [Laravel, Filament, MySQL]
order: 3
accent: '#c1abfc'
glow: '#493566'
illustration:
  label: Psikotes / Ujian
  title: Halaman psikotes
  metrics: [Sesi, Progres, Hasil]
  variant: question
---

# Sistem Tes Karyawan KEP Group

Sistem Tes Karyawan KEP Group adalah aplikasi web untuk menyelenggarakan asesmen internal. Tim SDM menggunakan panel admin untuk mengelola data karyawan, menyusun rangkaian tes, menentukan jadwal, dan meninjau hasil. Karyawan masuk dengan ID karyawan dan token, lalu mengerjakan tes yang ditugaskan tanpa perlu membuat akun.

## Kontribusi saya

### Penjadwalan sesi dan akses peserta

Saya mengembangkan alur untuk menyusun satu sesi dari beberapa jenis tes, termasuk DISC, Kraepelin, IST, dan psikotes berbasis aspek. Tim SDM dapat menentukan urutan tes dan menerbitkan token per peserta. Saat karyawan masuk, aplikasi mencocokkan token dengan ID karyawan serta memeriksa jadwal, masa berlaku token, dan batas percobaan sesi. Tim SDM juga dapat mengirim token dan jadwal melalui WhatsApp dari panel admin.

### Pengerjaan IST dan Kraepelin

Saya mengembangkan alur IST yang menampilkan petunjuk, materi hafalan pada subtes yang memerlukannya, dan batas waktu per subtes. Sistem menyimpan jawaban selama pengerjaan dan menghitung skor per subtes. Pada Kraepelin, aplikasi menyimpan susunan angka untuk setiap percobaan dan memulihkan posisi berdasarkan jawaban yang sudah tersimpan. Penilaian Kraepelin memperhitungkan kecepatan, ketepatan, dan kestabilan pengerjaan.

### Penilaian DISC dan psikotes berbasis aspek

Saya mengimplementasikan perhitungan skor DISC dari pilihan yang paling dan paling tidak menggambarkan peserta. Panel admin menampilkan kedua skor dan selisihnya pada setiap dimensi DISC. Untuk psikotes berbasis aspek, saya mengembangkan pemetaan bobot dari opsi jawaban ke karakteristik. Aplikasi menyimpan skor mentah dan skor skala per karakteristik dan aspek agar penilai bisa meninjau rincian hasil.

### Impor data karyawan

Saya menambahkan alur impor CSV untuk memasukkan data karyawan secara massal. Admin dapat mengunduh templat dari panel, mengunggah berkas yang sudah diisi, dan melihat jumlah baris yang berhasil diimpor atau dilewati karena ID karyawan duplikat.

## Teknologi dan pengujian

![PHP](https://img.shields.io/badge/PHP-20232a?logo=php&logoColor=B8B9E4)
![Laravel 12](https://img.shields.io/badge/Laravel-12-20232a?logo=laravel&logoColor=FF776B)
![Livewire 4](https://img.shields.io/badge/Livewire-4-20232a?logo=livewire&logoColor=FF8AB4)
![Flux UI 2](https://img.shields.io/badge/Flux_UI-2-20232a?logo=livewire&logoColor=FF8AB4)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-20232a?logo=tailwindcss&logoColor=38BDF8)
![Filament 5](https://img.shields.io/badge/Filament-5-20232a?logo=filament&logoColor=FBBF24)
![Pest 4](https://img.shields.io/badge/Pest-4-20232a)

Aplikasi menggunakan PHP dan Laravel 12 dengan Eloquent. Portal peserta dibangun dengan Blade, Livewire 4, Flux UI 2, dan Tailwind CSS 4. Panel admin menggunakan Filament 5 dan Filament Shield untuk mengelola peran dan izin. Repositori menggunakan Pest 4 untuk pengujian otomatis, termasuk pemeriksaan respons halaman masuk peserta.
