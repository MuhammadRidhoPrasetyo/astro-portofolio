---
title: Sistem Bengkel Multi-toko
description: Aplikasi pengelolaan bengkel yang mendukung kebutuhan operasional beberapa toko dalam satu sistem.
category: Otomotif / Multi-toko
kind: business
technologies: [Laravel, Inertia.js, Vue.js, Nuxt UI, SQLite]
order: 4
accent: '#f1bc79'
glow: '#614831'
gallery:
  - src: ../../assets/projects/pos-bengkel/portal.webp
    alt: Portal POS Bengkel dengan tiga pilihan untuk membuka dasbor admin, kasir, dan formulir SPK.
    title: Portal utama
    caption: Pengguna memilih ruang kerja admin, kasir, atau penerimaan servis sesuai hak aksesnya.
  - src: ../../assets/projects/pos-bengkel/spk-servis.webp
    alt: Formulir SPK baru dengan panel data kendaraan dan pelanggan, kolom diagnosis, serta bagian suku cadang dan jasa.
    title: Penerimaan servis
    caption: Petugas mencatat kendaraan, keluhan, dan hasil diagnosis, lalu merinci kebutuhan suku cadang dan jasa.
  - src: ../../assets/projects/pos-bengkel/kasir.webp
    alt: Terminal kasir dengan katalog suku cadang dan tombol impor SPK di kiri serta keranjang dan panel pembayaran di kanan.
    title: Terminal kasir
    caption: Kasir bisa memilih suku cadang dari katalog atau mengimpor rincian SPK untuk diproses di keranjang.
  - src: ../../assets/projects/pos-bengkel/dashboard.webp
    alt: Dasbor admin dengan ringkasan arus kas, transaksi POS, antrean servis, dan panel peringatan stok per cabang.
    title: Dasbor admin
    caption: Pemilik memantau arus kas, antrean servis, dan barang yang perlu diisi ulang dari satu halaman.
illustration:
  label: Bengkel / Ringkasan toko
  title: Pengelolaan toko
  metrics: [Toko, Produk, Aktivitas]
  variant: table
---

# POS Bengkel

**Aplikasi kasir dan manajemen operasional bengkel berbasis web.** POS Bengkel menghubungkan penerimaan kendaraan, pekerjaan mekanik, penjualan suku cadang, stok gudang, pembayaran, dan retur dalam satu aplikasi yang mendukung beberapa cabang.

Satu kunjungan ke bengkel bisa menghasilkan beberapa catatan. Petugas servis menerima keluhan dan mencatat kendaraan. Mekanik menambahkan pekerjaan serta suku cadang yang diperlukan. Kasir mengambil rincian pekerjaan untuk membuat nota dan mencatat pembayaran. Ketika nota disimpan, aplikasi juga memproses stok dan menghubungkan transaksi kembali ke surat perintah kerja (SPK). Jika pelanggan kembali untuk mengajukan retur, petugas bisa merujuk ke nota yang sama untuk melihat barang, jumlah, dan nilai penjualannya.

[Alur operasional](#alur-operasional-dari-kendaraan-masuk-sampai-pembayaran) · [Fitur](#fitur-dan-aturan-bisnis) · [Tantangan teknis](#empat-tantangan-teknis) · [Arsitektur](#arsitektur-aplikasi) · [Pengujian](#bukti-pengujian) · [Demo](#skenario-demo)

## Masalah yang ditangani

Penjualan suku cadang di bengkel punya konteks yang lebih luas daripada jumlah barang dan harga. Varian dengan nama serupa bisa cocok untuk model kendaraan yang berbeda. Harga bisa berbeda antar cabang. Gudang dapat memiliki barang dengan harga beli yang berubah dari satu pembelian ke pembelian berikutnya. Di ruang servis, staf perlu tahu apakah kendaraan baru datang, sedang dikerjakan, menunggu suku cadang, atau sudah siap diproses di kasir.

Pemisahan pekerjaan itu terlihat ketika satu nota perlu dikoreksi. Jika pelanggan mengembalikan barang dalam kondisi baik, stok bisa tersedia lagi untuk dijual. Barang rusak harus tetap tercatat di gudang karantina. Tukar garansi perlu mengurangi stok barang pengganti. Pembatalan nota servis menambah satu konsekuensi lagi karena SPK perlu kembali tersedia bagi kasir.

POS Bengkel menghubungkan dokumen yang terlibat dalam pekerjaan tersebut. SPK dapat menjadi sumber item nota, baris nota dapat terhubung dengan batch persediaan, dan dokumen retur menyimpan rujukan ke baris nota asal. Hubungan ini memberi petugas titik awal untuk menelusuri mengapa jumlah stok atau catatan kas berubah.

## Siapa yang menggunakan aplikasi

| Pengguna | Pekerjaan di aplikasi |
| --- | --- |
| Pemilik atau pengelola | Melihat ringkasan kas, transaksi, dan stok, mengatur cabang serta hak akses, dan membuka laporan kinerja staf. |
| Admin cabang | Mengelola data operasional seperti produk, pembelian, gudang, lokasi rak, dan dokumen stok sesuai izin yang diberikan. |
| Petugas penerimaan servis | Mencatat pelanggan, kendaraan, dan keluhan, membuat SPK, serta memperbarui perkembangan pekerjaan. |
| Mekanik | Melihat konteks pekerjaan melalui ruang kerja servis sesuai akses. Nama mekanik bisa ditautkan ke item jasa agar pekerjaan dapat ditelusuri dalam laporan. |
| Kasir | Mencari barang atau memindai barcode, menarik SPK ke keranjang, menyimpan nota, mencatat pembayaran lanjutan, dan mencetak bukti transaksi. |

Petugas penerimaan dan petugas inventaris adalah fungsi operasional. Role bawaan yang ditetapkan seeder mencakup `owner`, `admin`, `kasir`, dan `mekanik`. Aplikasi juga mengenali `super-admin` untuk akses lintas cabang. [Role dan permission bawaan](database/seeders/UserRolePermissionSeeder.php) · [Model pengguna](app/Models/User.php)

## Alur operasional dari kendaraan masuk sampai pembayaran

Skenario berikut memakai nama dan angka ilustratif. Seorang pelanggan membawa motor dengan keluhan rem berbunyi ke Cabang Utama. Pemeriksaan menghasilkan dua item yang perlu ditagihkan, yaitu satu set kampas rem dan satu jasa pemasangan.

1. **Check-in.** Petugas membuat SPK berisi identitas dan kontak pelanggan, nomor polisi, informasi kendaraan, odometer, serta keluhan. Untuk pelanggan terdaftar, aplikasi dapat menautkan kendaraan berdasarkan pelanggan dan nomor polisi, sehingga data kendaraan bisa dipakai kembali pada kunjungan berikutnya.
2. **Pemeriksaan dan pengerjaan.** Petugas menulis diagnosis, menambahkan kampas rem sebagai item `part` dan jasa pemasangan sebagai item `labor`, lalu menugaskan mekanik pada baris jasa. SPK menyimpan estimasi biaya dari rincian pekerjaan. Kanban membantu petugas mengikuti antrean, pekerjaan yang sedang berjalan, dan kendaraan yang siap diproses.
3. **Serah terima ke kasir.** Saat pekerjaan siap, kasir membuka daftar SPK di terminal POS dan memilih SPK dari cabang yang sedang dilayani. Rincian barang dan jasa masuk ke keranjang bersama konteks pelanggan.
4. **Checkout.** Misalnya, harga kampas rem Rp80.000 dan jasa Rp35.000. Dengan potongan nota Rp5.000 dan tanpa pajak, totalnya Rp110.000. Pembayaran awal Rp50.000 tercatat sebagai pembayaran sebagian dengan sisa Rp60.000. Baris barang memicu pemrosesan stok. Baris jasa membawa nilai jasa ke nota. Ketika nota tersimpan, SPK berstatus `invoiced` dan menyimpan rujukan transaksi.
5. **Pelunasan.** Kasir membuka nota yang sama untuk menerima sisa pembayaran. Aplikasi mencatat riwayat pembayaran, memperbarui total yang sudah diterima, dan menetapkan status lunas ketika tagihan terpenuhi. Halaman cetak menyediakan nota yang dapat dicetak melalui browser.
6. **Layanan purnajual.** Jika kampas rem dikembalikan, kasir memulai retur dari nota asli. Kondisi barang menentukan apakah varian masuk kembali ke stok biasa atau ke gudang karantina. Untuk penukaran garansi, petugas memilih gudang asal barang pengganti dan aplikasi mengurangi stoknya.

<div class="project-diagram" tabindex="0" role="region" aria-label="Alur operasional bengkel">

![Diagram alur dari check-in dan SPK ke kasir, pembayaran, stok, dan retur](../../assets/projects/bengkel-alur-operasional.svg)

</div>

Perubahan status pekerjaan dan status pembayaran berjalan pada dua dokumen. `Invoiced` pada SPK berarti pekerjaan telah masuk ke nota. Nota mempunyai status pembayaran tersendiri, termasuk `unpaid`, `partial`, dan `paid`, sehingga petugas dapat membuka tagihan yang masih tersisa dari dokumen penjualan. [Penyimpanan SPK](app/Services/ServiceOrderService.php) · [Checkout dan pelunasan](app/Services/TransactionService.php) · [Pemrosesan retur](app/Services/SalesReturnService.php)

## Fitur dan aturan bisnis

### Portal, cabang, dan hak akses

Setelah masuk, pengguna menemukan portal yang mengarahkan mereka ke ruang kerja kasir, servis, dan pengelolaan sesuai hak akses. Aplikasi menyediakan manajemen akun, role, dan permission, serta pengaturan profil dan kata sandi. Izin dibedakan menurut tindakan. Melihat daftar retur, membuat retur, dan mencetak buktinya memakai permission yang berbeda. Widget tertentu juga memiliki izin tersendiri karena dapat menampilkan informasi keuangan atau nilai penjualan.

Satu pengguna dapat ditugaskan ke beberapa cabang. Pengguna dengan beberapa penugasan bisa mengganti cabang aktif dari konteks sesi. Data seperti transaksi, pekerjaan servis, dan stok pada gudang mengikuti cabang yang relevan. Sebagian master data mendukung nilai global agar dapat digunakan bersama, misalnya katalog, harga, atau diskon yang tersedia pada lebih dari satu cabang. Harga aktif cabang dapat menggantikan harga global untuk varian yang sama di POS. [Portal](resources/js/Pages/Portal.vue) · [Konteks cabang](app/Services/StoreContext.php) · [Pengaturan pengguna](app/Services/UserService.php) · [Rute web](routes/web.php)

### Katalog produk, varian, harga, dan kompatibilitas

Produk menyimpan informasi umum seperti nama, merek, kategori, satuan, dan jenis item. Varian menyimpan identitas yang dipakai dalam transaksi seperti SKU, barcode, nama untuk nota, harga bawaan, serta kombinasi atribut. Atribut produk dapat menggambarkan ukuran atau spesifikasi. Satu varian dapat ditautkan ke beberapa model kendaraan agar staf dapat mencari berdasarkan kecocokan suku cadang. SKU dapat dihasilkan saat varian dibuat jika SKU belum diisi.

Halaman detail produk mengelompokkan informasi umum, varian, stok, harga, dan diskon. Pengguna dapat menambahkan foto pada produk atau varian. POS menampilkan gambar varian ketika tersedia dan memakai gambar produk sebagai cadangan. Produk dan varian dapat dinonaktifkan. Data yang sudah memiliki hubungan dengan riwayat transaksi mendapat perlindungan penghapusan pada alur terkait.

Harga jual dapat ditetapkan secara global atau untuk cabang tertentu. Perubahan harga dicatat pada riwayat harga. Katalog kasir memprioritaskan harga cabang yang aktif, lalu harga global, lalu harga jual bawaan varian. Diskon dapat berupa nominal atau persentase. Checkout juga dapat menyimpan diskon pada baris item dan tambahan diskon untuk keseluruhan keranjang.

Untuk pekerjaan administrasi, aplikasi menyediakan template impor CSV, opsi melewati SKU yang sudah ada, dan ekspor varian berupa CSV. Daftar varian juga memiliki tampilan cetak yang dapat disimpan sebagai PDF dari dialog browser. [Model varian](app/Models/ProductVariant.php) · [Detail produk](resources/js/Pages/products/show.vue) · [Riwayat harga](app/Services/ProductPriceService.php) · [Katalog POS](app/Http/Resources/PosCatalogVariantResource.php) · [Impor CSV](app/Services/ProductImportService.php) · [Ekspor CSV](app/Services/ProductExportService.php) · [Tampilan cetak varian](resources/js/Pages/product-variants/print.vue)

### Pembelian, gudang, rak, dan stok

Admin mencatat pembelian dari pemasok, termasuk item, jumlah, harga beli, diskon, dan lokasi penerimaan. Penyimpanan pembelian membuat batch yang membawa jumlah awal, sisa jumlah, biaya per unit, dan tanggal penerimaan. Alur yang sama memperbarui stok dan mencatat mutasi masuk. Jika kategori pengeluaran tersedia, pembelian juga menghasilkan catatan kas keluar.

Gudang merupakan unit penyimpanan yang terkait dengan cabang. Lokasi di dalam gudang dapat membentuk hierarki, misalnya area, rak, dan tingkat. Varian yang sama dapat memiliki posisi stok di beberapa lokasi. Staf dapat memulai pencatatan stok varian di gudang atau rak tertentu, menyetel ambang stok minimum, dan memakai pencarian varian untuk memilih produk pada formulir stok.

| Dokumen | Situasi penggunaan | Dampak saat diposting |
| --- | --- | --- |
| Penyesuaian stok | Petugas perlu mencatat penambahan atau pengurangan stok dengan alasan operasional. | Sistem memperbarui stok dan mencatat mutasi sesuai arah perubahan. |
| Transfer stok | Barang dipindahkan dari satu gudang atau lokasi penyimpanan ke tujuan lain. | Persediaan berkurang di asal dan bertambah di tujuan. Mutasi keluar dan masuk merujuk ke dokumen transfer yang sama. |
| Stock opname | Petugas membandingkan stok sistem dengan jumlah fisik. | Sistem menerapkan selisih hasil hitung dan mencatat pergerakan persediaannya. |

Ketiga dokumen menyimpan status `draft`, `posted`, atau `cancelled`. Draft memberi ruang untuk memeriksa item sebelum persediaan berubah. Stock opname menyimpan angka stok sistem, hasil hitung fisik, dan selisih per baris. Daftar stok untuk lembar hitung dapat dimuat bertahap per gudang. [Pembelian](app/Services/PurchaseService.php) · [Penyiapan stok](app/Services/ProductStockService.php) · [Penyesuaian](app/Services/StockAdjustmentService.php) · [Transfer](app/Services/StockTransferService.php) · [Stock opname](app/Services/StockOpnameService.php)

### Ruang kerja servis dan layar antrean

SPK menyimpan identitas pelanggan, kontak, kendaraan, waktu masuk, keluhan, diagnosis, estimasi biaya, dan rincian pekerjaan. Petugas dapat memilih pelanggan dari master data atau mengisi identitas langsung pada SPK. Relasi ke kendaraan pelanggan membantu mengingat data kendaraan, sementara informasi kendaraan dan pelanggan yang dipakai ketika pekerjaan dibuat ikut tersimpan pada SPK.

Kanban memperlihatkan antrean check-in, pengerjaan, unit yang menunggu suku cadang, dan kendaraan siap. Perubahan status dapat disertai perubahan penugasan mekanik pada item jasa. Pesanan yang telah dibuatkan nota dan pesanan yang dibatalkan dapat dikenali dari status dokumennya. Tampilan TV membantu ruang tunggu mengikuti antrean dan perkembangan pekerjaan. Halaman itu menerima pembaruan melalui event dan memiliki pemuatan ulang berkala. [Ruang kerja servis](resources/js/Pages/services/index.vue) · [Layar antrean](resources/js/Pages/services/display.vue) · [Pengelolaan status](app/Http/Controllers/ServiceOrderController.php)

### Kasir, pembayaran, dan cetak

Kasir dapat membuka transaksi langsung, mencari barang lewat nama atau SKU, memindai barcode, menyaring kategori dan kecocokan kendaraan, atau mengambil SPK untuk mengisi keranjang. Nota menyimpan kuantitas, harga, diskon, pajak bila diisi, jumlah diterima, dan kembalian. Jenis item membedakan suku cadang dan jasa, sehingga biaya pekerjaan dapat ditagihkan pada nota yang sama dengan barang.

Metode pembayaran dikelola sebagai master data. Checkout menyimpan pembayaran awal jika ada. Pembayaran lanjutan tercatat sebagai entri terpisah dengan waktu, jumlah, metode, dan petugas. Riwayat tersebut membuat satu nota dengan beberapa pembayaran tetap bisa dibaca dari detail transaksi. Kasir dapat mencetak nota melalui halaman khusus. Modul printer menyediakan daftar konfigurasi printer per cabang dan menyiapkan data uji cetak. [Terminal kasir](resources/js/Pages/transactions/create.vue) · [Validasi checkout](app/Http/Requests/StoreTransactionRequest.php) · [Detail transaksi](resources/js/Pages/transactions/show.vue) · [Cetak nota](resources/js/Pages/transactions/print.vue) · [Konfigurasi printer](app/Http/Controllers/PrinterController.php)

### Void, refund, dan tukar garansi

| Tindakan | Perubahan persediaan | Dampak pada nota dan kas |
| --- | --- | --- |
| Void nota | Stok barang serta kuantitas pada batch yang tercatat dikembalikan. | Nota menyimpan status `void`, alasan jika diisi, petugas, dan waktu. SPK terkait dapat kembali ke `ready`. Jika dana sudah diterima, aplikasi mencatat pengeluaran untuk pengembalian dana. |
| Retur dengan refund | Barang baik dapat kembali menjadi stok jual. Barang rusak masuk ke gudang karantina cabang. | Dokumen retur menautkan kembali item ke nota asli dan mencatat dana yang dikembalikan. Jumlah retur dibatasi berdasarkan kuantitas yang sudah pernah diretur. |
| Tukar garansi | Barang yang masuk diproses menurut kondisinya. Stok suku cadang pengganti berkurang di gudang pengganti. | Dokumen merekam penggantian dengan nilai refund nol. Sistem memeriksa ketersediaan stok barang pengganti. |

Gudang karantina memberi lokasi untuk barang rusak dan menjaga agar persediaan tersebut tidak muncul sebagai stok jual di POS. Retur memiliki halaman detail dan bukti cetak sendiri, sehingga pengguna dapat membuka nota asli sekaligus melihat dokumen pengembaliannya. [Void transaksi](app/Services/TransactionService.php) · [Refund dan penggantian barang](app/Services/SalesReturnService.php) · [Cetak retur](resources/js/Pages/sales-returns/print.vue)

### Arus kas, dasbor, dan laporan staf

Arus kas menyimpan penerimaan dan pengeluaran dengan kategori, tanggal, cabang, nominal, serta petugas. Pembayaran awal saat checkout, pembelian, dan pengembalian dana dapat menghasilkan entri yang merujuk ke dokumen asal. Pelunasan berikutnya tercatat pada riwayat pembayaran nota. Petugas juga dapat membuat catatan kas manual. Dasbor menampilkan ringkasan kas, transaksi, dan stok sesuai izin pengguna. Peringatan persediaan membedakan stok habis, stok di bawah minimum, dan stok yang mendekati minimum.

Laporan staf memiliki filter tanggal dan cakupan cabang. Untuk kasir, laporan merangkum jumlah transaksi, total penjualan, dan nilai rata-rata transaksi. Untuk mekanik, laporan menghitung item pekerjaan, jumlah SPK yang ditangani, nilai jasa, dan rata-rata nilai per pekerjaan. Halaman ringkasan menyediakan detail transaksi atau pekerjaan per staf, sehingga pengelola bisa melihat catatan yang membentuk angka tersebut. [Arus kas](app/Http/Controllers/CashFlowController.php) · [Dasbor](app/Http/Controllers/DashboardController.php) · [Perhitungan laporan](app/Http/Controllers/StaffPerformanceReportController.php) · [Halaman laporan](resources/js/Pages/reports/staff-performance.vue)

### Backup dan pemulihan SQLite

Halaman pengaturan database mendukung unduh salinan SQLite, riwayat backup, dan pemulihan dari unggahan atau backup yang tersedia. Unggahan besar dapat dikirim dalam beberapa bagian. Pekerjaan pemulihan disiapkan di area sementara dan dijalankan lewat proses CLI terpisah, sementara browser meminta status untuk menampilkan progres.

Proses tersebut memeriksa integritas sumber, menyiapkan migrasi pada salinan yang akan digunakan, dan membuat backup database aktif sebelum pemulihan. Dengan snapshot melalui mekanisme backup SQLite, salinan juga dapat memperhitungkan perubahan yang masih tersimpan di WAL. Pengaturan database menyediakan reset data transaksi dengan opsi yang dapat dipilih dan backup pendahuluan. Untuk diagnosis masalah, Log Viewer memiliki otorisasi khusus untuk role `owner`. [Pemulihan SQLite](app/Services/DatabaseRestoreService.php) · [Pengaturan database](resources/js/Pages/settings/database.vue) · [Reset data transaksi](app/Services/ResetTransactionDataService.php) · [Otorisasi Log Viewer](app/Providers/AppServiceProvider.php)

## Empat tantangan teknis

### 1. Menelusuri biaya barang setelah terjadi penjualan dan retur

Stok saat ini menjawab berapa unit yang tersedia. Biaya barang terjual harus mengikuti riwayat bahan yang dibeli. Karena itu, pembelian menyimpan batch dengan kuantitas awal, sisa kuantitas, dan biaya per unit. POS memproses batch menggunakan FIFO (*first in, first out*), dengan prioritas tanggal penerimaan paling lama dan waktu pembuatan sebagai pengurutan berikutnya. Baris penjualan menyimpan alokasi ke batch beserta jumlah dan biaya unitnya.

Contoh sederhana. Gudang membeli dua unit pada biaya Rp35.000 per unit, kemudian tiga unit pada biaya Rp40.000. Penjualan tiga unit memakai dua unit dari batch pertama dan satu unit dari batch kedua. Biaya yang tercatat pada item menjadi **Rp110.000**, yaitu `2 × Rp35.000 + 1 × Rp40.000`. Batch kedua masih memiliki dua unit. Jika nota dibatalkan, rujukan pada `transaction_item_batches` memungkinkan aplikasi mengembalikan kuantitas yang dipakai pada batch terkait.

Penyimpanan nota, item, pengurangan stok, alokasi batch, dan penautan SPK berada dalam transaksi database yang sama pada checkout. Selain saldo stok, sistem menyimpan mutasi masuk dan keluar yang merujuk ke dokumen asal. Dengan cara itu, petugas dapat melihat saldo hari ini dan menelusuri aktivitas yang mengubah saldo tersebut. [Alokasi FIFO dan void](app/Services/TransactionService.php) · [Model alokasi batch](app/Models/TransactionItemBatch.php) · [Model mutasi](app/Models/InventoryMovement.php)

### 2. Memperluas akses cabang sambil mempertahankan akun yang sudah ada

Model awal memiliki satu `store_id` pada akun pengguna. Ketika satu staf perlu bekerja di beberapa bengkel, skema menambahkan tabel penghubung `store_user`. Migrasi menyalin penugasan lama ke tabel penghubung. Akun yang sudah digunakan tetap memiliki cabang asalnya setelah migrasi, dan pengelola dapat menambah atau mencabut penugasan tanpa membuat akun baru untuk setiap cabang.

Hubungan pengguna dengan cabang menentukan cakupan data. Sesi menentukan cabang yang aktif dalam antarmuka. Permission menentukan tindakan yang dapat dijalankan. Ketiganya bertemu saat staf mengganti cabang, membuka dokumen, atau ikut berlangganan channel realtime. Server memeriksa keanggotaan cabang untuk channel privat `store.{storeId}`, sehingga konteks siaran mengikuti pembagian akses operasional. Skenario pengujiannya mencakup penugasan beberapa cabang, pencabutan akses, pembacaan data POS dan servis, serta migrasi akun lama. [Migrasi keanggotaan](database/migrations/2026_12_08_024520_create_store_user_table.php) · [Pemilihan cabang aktif](app/Services/StoreContext.php) · [Otorisasi channel](routes/channels.php) · [Pengujian akses cabang](tests/Feature/MultiStoreAccessTest.php)

### 3. Menjaga katalog kasir cepat dibuka dan layak dicari

Terminal POS perlu memuat nama barang, variasi, foto, harga cabang, diskon, kompatibilitas kendaraan, dan stok jual. Setiap data tambahan membuat pembukaan katalog lebih berat ketika jumlah produk bertambah. Implementasi membatasi muatan katalog menjadi **48 varian per halaman** dan menyediakan informasi apakah halaman berikutnya tersedia. Query memilih kolom yang diperlukan terminal dan menghitung stok jual di database berdasarkan cabang dan gudang. Pelanggan serta rincian SPK tersedia lewat endpoint yang diminta saat kasir membutuhkannya.

Scan barcode atau SKU memakai pencarian kecocokan langsung di katalog aktif. Dengan begitu, kasir dapat menemukan barang yang belum muncul pada halaman katalog yang terbuka. Jika kode persis belum ditemukan, pencarian cadangan hanya mengembalikan barang bila hasilnya tunggal. Untuk lembar stock opname, *cursor pagination* memuat stok gudang per **200 baris**. Migrasi menambahkan indeks untuk akses katalog aktif, lookup varian per produk, dan query stok gudang. Satu pengujian POS memakai **5.000 produk sintetis** untuk memeriksa ukuran halaman dan pemindaian di luar halaman pertama. [Query katalog dan scan](app/Http/Controllers/TransactionController.php) · [Paginasi opname](app/Services/StockOpnameService.php) · [Indeks katalog dan stok](database/migrations/2026_12_01_011710_add_catalog_and_warehouse_stock_indexes.php) · [Skenario 5.000 produk](tests/Feature/TransactionPOSTest.php)

### 4. Menangani gangguan komunikasi dan pemulihan data

Layar antrean dan terminal kasir dapat terbuka pada perangkat yang berbeda saat SPK atau stok berubah. Aplikasi mengirim `ServiceOrderUpdated` dan `ProductStockChanged` melalui Laravel Reverb. Antarmuka mendengarkan event lewat Laravel Echo dan memuat ulang data yang terkait. Publikasi event pada alur inti seperti pembuatan SPK memakai penanganan kegagalan tersendiri. Operasi SPK tetap dapat selesai saat server Reverb tidak dapat dijangkau, dan layar antrean mempunyai pemuatan ulang berkala untuk membaca perubahan dari server.

Pemulihan database berukuran besar juga mempunyai pekerjaan yang terpisah dari respons halaman. Browser mengirim file per bagian dan menampilkan progres. Proses CLI melakukan verifikasi dan persiapan di salinan sementara sebelum menerapkan hasil pemulihan. Riwayat backup menyediakan salinan database yang aktif sebelum proses tersebut. Pengujian mencakup file di atas dua megabita, database korup, proses yang gagal mulai, dan verifikasi bahwa worker memakai database SQLite yang sama dengan proses web. [Event servis](app/Events/ServiceOrderUpdated.php) · [Event stok](app/Events/ProductStockChanged.php) · [Tes saat Reverb gagal](tests/Feature/ReverbBroadcastingResilienceTest.php) · [Tes pemulihan](tests/Feature/DatabaseBackupTest.php)

## Arsitektur aplikasi

POS Bengkel memakai stack VILT, yaitu Vue, Inertia, Laravel, dan Tailwind CSS. Browser menampilkan halaman Vue yang menerima data awal melalui respons Inertia. Interaksi yang perlu mengambil data secara bertahap, seperti pencarian katalog, lookup pelanggan atau SPK, dan pemuatan lembar opname, memakai respons JSON dari aplikasi Laravel yang sama. Vite mengompilasi aset frontend dan Nuxt UI menyediakan komponen antarmuka.

Rute menerima permintaan, Form Request memvalidasi input pada alur yang menggunakannya, dan controller mengatur alur respons. Repository menyusun query yang dipakai kembali pada beberapa modul. Service menangani pekerjaan yang mengubah lebih dari satu entitas, seperti checkout, posting transfer, dan retur. Model Eloquent menjaga relasi data dan resource menyiapkan bentuk data yang dipakai halaman.

<div class="project-diagram" tabindex="0" role="region" aria-label="Arsitektur aplikasi bengkel">

![Diagram hubungan antara antarmuka Vue, Laravel, SQLite, dan pembaruan realtime melalui Reverb](../../assets/projects/bengkel-arsitektur-aplikasi.svg)

</div>

| Lapisan | Teknologi dan pemakaian |
| --- | --- |
| Backend | Laravel 13, PHP, Eloquent, Form Request, dan Inertia Laravel 3. Dipakai untuk alur HTTP, validasi, aturan bisnis, dan akses database. |
| Frontend | Vue 3.5, Inertia Vue 3, Nuxt UI 4, Tailwind CSS 4, dan Vite 8. Halaman terbagi antara portal, dasbor, ruang kerja servis, terminal kasir, dan tampilan cetak. |
| Autentikasi dan izin | Laravel Fortify dan Spatie Laravel Permission 8. Mengelola autentikasi, permission per tindakan, dan role yang dipakai aplikasi. |
| Database | SQLite menjadi konfigurasi bawaan. Tabel domain menggunakan migrasi dan relasi Eloquent. Entitas bisnis utama memakai UUID dan beberapa model memakai *soft delete*. |
| Realtime | Laravel Reverb 1 dan Laravel Echo 2. Mengirim pembaruan stok dan perubahan SPK ke perangkat yang terhubung. |
| Media | Spatie Media Library 11 menyimpan foto produk dan varian serta menyediakan gambar thumbnail pada alur yang menggunakannya. |
| Runtime dan operasi | Konfigurasi Docker Compose menyediakan profil FrankenPHP dengan Octane serta profil PHP-FPM dengan Nginx. Reverb dan queue worker memiliki layanan sendiri. Proyek juga memiliki jalur pengembangan dengan Laravel Herd. |
| Pengujian | Pest 4 dan PHPUnit. Konfigurasi pengujian utama memakai SQLite *in-memory*, dengan skenario backup yang memakai file SQLite sementara. |

[Dependensi PHP](composer.lock) · [Dependensi frontend](package-lock.json) · [Konfigurasi Vite](vite.config.js) · [Konfigurasi Docker](docker-compose.yml) · [Konfigurasi pengujian](phpunit.xml)

### Peta data untuk membaca satu transaksi

| Pertanyaan | Data yang terkait |
| --- | --- |
| Siapa yang boleh mengelola cabang ini? | `users`, `stores`, `store_user`, serta tabel role dan permission. |
| Varian apa yang dijual dan di mana stoknya? | `products`, `product_variants`, `product_stocks`, `warehouses`, dan `warehouse_locations`. Model kendaraan ditautkan ke varian melalui `product_variant_vehicles`. |
| Dari mana barang diterima dan berapa biayanya? | `purchases` dan `purchase_items` mencatat pembelian. `inventory_batches` menyimpan kuantitas dan biaya per unit. `inventory_movements` memberi riwayat pergerakan yang merujuk ke dokumen sumber. |
| Kendaraan apa yang dikerjakan dan siapa mekaniknya? | `service_orders` menyimpan SPK, `customer_vehicles` menyimpan kendaraan pelanggan, dan `service_order_items` menyimpan rincian barang atau jasa beserta penugasan mekanik. |
| Apa yang ditagihkan, kapan dibayar, dan dari batch mana barang diambil? | `transactions` menjadi induk nota. `transaction_items` menyimpan rincian, `transaction_payment_attempts` menyimpan pembayaran, dan `transaction_item_batches` menautkan item ke batch terkait. |
| Apa yang dikembalikan pelanggan? | `sales_returns` menyimpan dokumen retur, dan `sales_return_items` merujuk kembali ke baris transaksi asal. `cash_flows` mengaitkan penerimaan atau pengeluaran dengan dokumen sesuai alurnya. |

Nomor dokumen memudahkan kasir dan admin menyebut sebuah nota atau SPK tanpa menyalin UUID. `DocumentSequenceService` membuat nomor menurut jenis dokumen dan cabang. Pola bawaan menyertakan kode cabang, prefiks, periode, dan nomor urut, misalnya `UTAMA/WO/202612/0001` untuk SPK atau `UTAMA/TRX/202612/0001` untuk nota pada data ilustrasi. Konfigurasi mendukung format yang berbeda serta reset harian, bulanan, tahunan, atau kelanjutan urutan. [Migrasi domain](database/migrations/2026_07_03_111841_create_pos_domain_tables.php) · [Penomoran dokumen](app/Services/DocumentSequenceService.php)

## Perjalanan pengembangan

| Periode | Perkembangan yang tercatat di Git |
| --- | --- |
| Juli 2026 | Pekerjaan dimulai dari struktur pengelolaan master data dan hak akses. Pada akhir bulan, proyek sudah memiliki katalog, harga dan stok per cabang, pembelian, SPK, serta POS yang bisa memproses penjualan retail dan servis. |
| Agustus 2026 | Cakupan inventaris berkembang dari pencatatan stok ke dokumen penyesuaian dan transfer. Penomoran dokumen, arus kas, serta dasbor peringatan stok membantu menata hasil transaksi harian. |
| Oktober sampai November 2026 | Aplikasi menambahkan stock opname, pembaruan antrean dengan Reverb, dan operasional purnajual melalui retur. Pengelolaan katalog diperluas dengan kompatibilitas kendaraan dan impor serta ekspor CSV. |
| Desember 2026 | Fokus bergeser ke penggunaan katalog yang lebih besar, pencarian varian pada formulir gudang, pemulihan file SQLite besar, dan akses satu akun ke beberapa cabang. |

Urutan ini menunjukkan bagaimana cakupan proyek bertambah. Setelah katalog, SPK, dan checkout terhubung, pengembangan bisa menangani pekerjaan setelah transaksi seperti penghitungan fisik, retur barang, serta pencabutan akses cabang saat penugasan staf berubah.

## Bukti pengujian

| Skenario | Perilaku yang diperiksa | Rujukan |
| --- | --- | --- |
| Checkout retail dan servis | Stok berkurang, SPK tertaut ke transaksi, jumlah yang melebihi stok ditolak, dan daftar katalog tetap dibatasi pada kumpulan 5.000 produk. | [TransactionPOSTest](tests/Feature/TransactionPOSTest.php) |
| Pembayaran sebagian | Nota dapat menerima pembayaran lanjutan dan menghitung kembalian jika jumlah yang diserahkan melebihi sisa tagihan. | [TransactionPOSTest](tests/Feature/TransactionPOSTest.php) |
| FIFO dan void | Biaya barang mengikuti batch FIFO dan pembatalan mengembalikan stok serta batch pada skenario yang diuji. | [TransactionPOSTest](tests/Feature/TransactionPOSTest.php) · [TransactionVoidTest](tests/Feature/TransactionVoidTest.php) |
| Retur dan karantina | Barang baik dapat direstok, barang rusak terpisah dari stok jual, dan tukar garansi mengurangi barang pengganti. | [SalesReturnTest](tests/Feature/SalesReturnTest.php) |
| Multi-cabang | Pengguna bisa diberi atau dicabut akses cabang, cabang aktif dapat diganti, dan channel privat mengikuti penugasan. | [MultiStoreAccessTest](tests/Feature/MultiStoreAccessTest.php) · [PosAndServiceStoreScopeTest](tests/Feature/PosAndServiceStoreScopeTest.php) |
| Dokumen persediaan | Penyesuaian, transfer, dan opname menerapkan perubahan persediaan setelah posting. Skenario opname juga meliputi pembatalan dan pemuatan halaman berikutnya. | [StockAdjustmentDocumentTest](tests/Feature/StockAdjustmentDocumentTest.php) · [StockTransferDocumentTest](tests/Feature/StockTransferDocumentTest.php) · [StockOpnameDocumentTest](tests/Feature/StockOpnameDocumentTest.php) |
| Servis dan realtime | Tampilan TV dan perubahan status tersedia. Operasi servis tetap tersimpan ketika Reverb gagal dijangkau. | [ServiceOrderKanbanTest](tests/Feature/ServiceOrderKanbanTest.php) · [ReverbBroadcastingResilienceTest](tests/Feature/ReverbBroadcastingResilienceTest.php) |
| Pemulihan SQLite | File valid dapat dipulihkan dengan progres dan salinan pendahuluan. File rusak atau proses pemulihan yang gagal tidak mengganti database aktif pada skenario yang diuji. | [DatabaseBackupTest](tests/Feature/DatabaseBackupTest.php) |
| Laporan dan widget | Perhitungan kasir dan mekanik mengikuti tanggal yang dipilih. Akses laporan serta widget diperiksa menggunakan permission. | [StaffPerformanceReportTest](tests/Feature/StaffPerformanceReportTest.php) · [WidgetPermissionTest](tests/Feature/WidgetPermissionTest.php) |

Penyusunan studi kasus ini disertai satu kali eksekusi suite lengkap pada **PHP 8.5.11** dan **Pest 4.7.8**. Hasilnya **187 tes lulus dengan 1.910 assertion**. Perintah berikut menjalankan suite dari direktori proyek. Lingkungan tes menggunakan konfigurasi di `phpunit.xml`.

```bash
php vendor/bin/pest --compact
```

## Skenario demo

Demo dapat memakai satu pelanggan, satu kendaraan, dan satu suku cadang dengan dua batch pembelian. Gunakan data contoh agar nama, nomor telepon, dan nomor polisi pada layar dapat dibagikan di portofolio.

| Urutan | Tampilan | Hal yang diperlihatkan |
| --- | --- | --- |
| 1 | Detail varian | Tunjukkan SKU, barcode, kecocokan kendaraan, harga, dan saldo varian di cabang atau gudang yang dipilih. |
| 2 | Form penerimaan dan SPK | Masukkan kendaraan dan keluhan. Tambahkan satu jasa, satu suku cadang, dan petugas yang mengerjakan jasa tersebut. |
| 3 | Kanban dan layar antrean | Buka kedua tampilan di jendela berbeda. Perbarui status pekerjaan dan perlihatkan perubahan pada layar antrean. |
| 4 | Terminal POS | Ambil SPK dari daftar. Pindai barang tambahan atau tunjukkan pencarian barcode. Simpan pembayaran awal dan buka detail nota. |
| 5 | Detail nota dan stok | Tunjukkan alokasi batch pada item, saldo stok yang berubah, riwayat pembayaran, dan tampilan cetak. Catat pelunasan dari nota yang sama. |
| 6 | Retur barang rusak atau tukar garansi | Buka nota asal, pilih barang, lalu perlihatkan perubahan stok karantina dan stok pengganti jika melakukan penukaran. |
| 7 | Laporan dan akses cabang | Buka detail pekerjaan mekanik atau transaksi kasir. Ganti cabang aktif pada akun yang memiliki beberapa penugasan untuk memperlihatkan perubahan konteks. |

**Cuplikan yang paling informatif untuk halaman portofolio** adalah terminal POS dengan keranjang SPK, kanban servis berdampingan dengan layar antrean, detail nota yang memperlihatkan pembayaran dan batch, serta retur yang memperlihatkan gudang karantina. Keempat cuplikan tersebut menunjukkan pekerjaan yang dilakukan pengguna dan perubahan data yang dihasilkan.

## Ringkasan untuk kartu portofolio

> POS Bengkel adalah aplikasi kasir dan operasional bengkel multi-cabang dengan Laravel 13, Vue 3, dan Inertia. Aplikasi menghubungkan surat perintah kerja dan antrean servis dengan kasir, pembayaran bertahap, dan persediaan suku cadang. Alokasi batch FIFO, retur dengan gudang karantina, serta laporan kasir dan mekanik memberi staf cara untuk menelusuri pekerjaan dan perubahan stok dari dokumen asalnya.

## Ringkasan untuk CV

- POS bengkel full-stack dengan Laravel, Vue, dan Inertia, mencakup SPK, kasir, persediaan, pembayaran bertahap, dan retur multi-cabang.
- Persediaan berbasis batch FIFO dengan riwayat mutasi, stock opname, transfer gudang, dan karantina barang rusak.
- Kanban dan layar antrean realtime dengan Laravel Reverb, serta pengujian Pest untuk transaksi, akses cabang, dan pemulihan SQLite.
