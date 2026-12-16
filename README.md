# Portofolio Ridho Prasetyo

Portofolio statis dengan Astro. Daftar proyek dan halaman detail dibangun dari Markdown.

## Menjalankan secara lokal

```sh
npm install
npm run dev -- --background
```

Gunakan `npm run astro -- dev status`, `npm run astro -- dev logs`, dan `npm run astro -- dev stop` untuk mengelola server. Jalankan `npm run build` untuk menghasilkan situs statis di `dist/`.

## Publikasi di Cloudflare Workers

Pastikan zona `mhmmdrdhprstyo.web.id` aktif di akun Cloudflare yang digunakan untuk deploy. Konfigurasi `wrangler.jsonc` menetapkan `hello.mhmmdrdhprstyo.web.id` sebagai Custom Domain dan menyajikan folder `dist/` sebagai Static Assets.

```sh
npm run build
npx wrangler deploy
```

## Menambahkan proyek

Buat file seperti `src/content/projects/aplikasi-inventaris.md`. Nama file menjadi bagian dari URL, misalnya `/proyek/aplikasi-inventaris/`.

```md
---
title: Aplikasi Inventaris
description: Ringkasan singkat yang tampil di kartu proyek.
category: Inventaris
kind: internal
technologies: [Laravel, MySQL]
order: 5
---

Jelaskan tujuan proyek dan kontribusi Anda di sini.

## Fitur utama

- Tulis fitur yang ingin Anda tampilkan.
```

- Pilih `kind: internal` untuk sistem perusahaan atau `kind: business` untuk aplikasi bisnis.
- Nilai `order` yang lebih kecil tampil lebih awal. Jika tidak diisi, nilainya 100.
- Untuk menampilkan tangkapan layar pada kartu dan halaman detail, simpan gambar di dekat file Markdown dan tambahkan `cover` ke frontmatter.

```yaml
cover:
  src: ./inventaris.png
  alt: Dasbor aplikasi inventaris
```

Perbarui alamat email dan URL profil di `src/data/contact.ts`.
