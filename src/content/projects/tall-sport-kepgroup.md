---
title: KEP Group Sport
description: Platform kompetisi olahraga internal KEP Group untuk mencatat aktivitas karyawan, menghitung skor, dan menampilkan klasemen peserta.
category: Kompetisi olahraga karyawan
kind: internal
technologies: [Laravel, Livewire, Filament, MySQL]
order: 5
accent: '#e9ad73'
glow: '#61353d'
gallery:
  - src: ../../assets/projects/kepgroup-sport/beranda.webp
    alt: Beranda KEP Group Sport menampilkan cabang jalan kaki, lari, dan bersepeda serta tanggal kompetisi.
    title: Beranda kompetisi
    caption: Beranda menampilkan cabang olahraga dan jadwal kompetisi serta menyediakan akses ke pendaftaran peserta.
  - src: ../../assets/projects/kepgroup-sport/klasemen-bulanan.webp
    alt: Klasemen dengan filter kompetisi, cabang, dan bulan, diikuti podium tiga besar dan daftar peringkat peserta.
    title: Klasemen bulanan
    caption: Podium dan daftar peringkat menampilkan nama, unit, dan skor ilustratif.
  - src: ../../assets/projects/kepgroup-sport/pendaftaran.webp
    alt: Formulir pendaftaran karyawan dengan kolom nama, NIK, perusahaan, email, dan kata sandi.
    title: Pendaftaran peserta
    caption: Karyawan membuat akun dan menunggu verifikasi admin sebelum mengikuti kompetisi.
illustration:
  label: KEP Group Sport / Klasemen
  title: Peringkat peserta
  metrics: [Cabang, Periode, Poin]
  variant: table
---

KEP Group Sport mengelola kompetisi jalan kaki, lari, dan bersepeda untuk karyawan. Peserta mengirim rekaman aktivitas dan mengikuti perolehan poinnya. Panitia mengatur cabang olahraga, periode, dan ketentuan penilaian. Klasemen publik menampilkan podium dan daftar peringkat bulanan yang bisa disaring berdasarkan kompetisi, cabang olahraga, dan bulan.

## Alur peserta dan panitia

1. **Pendaftaran.** Karyawan mendaftar dengan data kepegawaiannya. Setelah admin memverifikasi NIK dan perusahaan, peserta dapat mendaftar pada cabang olahraga yang tersedia.
2. **Pencatatan aktivitas.** Peserta mengunggah berkas GPX yang berisi rekaman rute dan waktu aktivitas. Aplikasi memproses unggahan di latar belakang, membaca jarak dan durasi, lalu menentukan periode kompetisi berdasarkan waktu aktivitas. Peserta juga dapat menyertakan tautan aktivitas Strava.
3. **Validasi dan penilaian.** Aktivitas yang valid diproses berdasarkan batas sesi dan jarak yang ditetapkan untuk kompetisi. Aktivitas yang perlu diperiksa dapat ditinjau oleh panitia. Peserta dapat melihat apakah suatu aktivitas masuk perhitungan beserta keterangannya.
4. **Klasemen dan rekap.** Peserta dapat membuka klasemen mingguan atau bulanan untuk melihat rincian poin dan riwayat sesi. Panitia dapat mengunduh rekap skor dalam format Excel.

## Cara skor dihitung

Aplikasi menyimpan jarak dan durasi asli dari GPX serta nilai yang diakui untuk penilaian. Jika jarak yang diakui dibatasi, durasinya disesuaikan secara proporsional sehingga pace aktivitas tetap konsisten. Aturan kompetisi dapat membatasi sesi per cabang atau menerapkan satu kuota gabungan lintas cabang.

Skor mingguan merangkum komponen seperti jarak, konsistensi, dan pace atau kecepatan sesuai cabang olahraganya. Salah satu komponennya adalah waktu setara, yaitu perkiraan durasi untuk menempuh jarak acuan dengan laju rata-rata dari sesi yang diakui. Skor bulanan per cabang dihitung dari rata-rata skor mingguan yang tercatat pada bulan tersebut.

Klasemen publik menampilkan tiga peserta dengan poin bulanan tertinggi dan daftar hingga peringkat ke-25. Jika poinnya sama, jarak yang diakui menjadi pembeda berikutnya. Pengunjung dapat mencari nama peserta dalam daftar tersebut.

## Teknologi dan pengujian

Laravel 13 menangani aturan kompetisi, pemrosesan GPX di antrean, dan penghitungan skor. Portal peserta dan klasemen dibangun dengan Livewire 4, Flux UI, dan Tailwind CSS. Panitia menggunakan panel Filament 5 untuk mengelola kompetisi dan penilaian. Data aplikasi disimpan di MySQL.

Proyek ini memiliki pengujian Pest untuk pembacaan GPX, penentuan periode berdasarkan zona waktu, penerapan batas aktivitas, perhitungan ulang setelah aktivitas dihapus, filter klasemen, dan ekspor skor.

Foto atlet dalam tangkapan layar ditampilkan dengan pemotongan, efek monokrom, dan gradasi sesuai tampilan aplikasi. [Agus Prayogo oleh GarminDMI (CC BY-SA 4.0)](https://commons.wikimedia.org/wiki/File:Agus_Prayogo.jpg), [Triyaningsih oleh Miho (CC BY-SA 3.0)](https://commons.wikimedia.org/wiki/File:Triyaningsih.jpg), [Robi Syianturi dari RM.id](https://rm.id/baca-berita/etalase-bisnis/227268/asics-indonesia-dukung-atlet-lari-robi-syianturi-di-gold-coast-australia-2024).
