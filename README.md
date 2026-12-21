# Yora Fresh Food

Aplikasi menggunakan React 19, TypeScript, dan Vite dengan prarender HTML untuk `/` dan `/katalog/`. Gunakan Node.js 24 dan jalankan `npm ci`, lalu `npm run dev`. Perintah `npm run build` menghasilkan situs statis di `dist/`. Unggah hanya isi folder itu ke hosting.

Sumber katalog adalah ekspor Master Product Yora Fresh Food. Instal openpyxl dan jalankan `python scripts/import.py "/lokasi/master.xlsx"` dari akar proyek sebelum inisialisasi database pertama. Judul singkat dan kategori dipetakan berdasarkan urutan ID yang diverifikasi saat impor. Perbarui pemetaan ketika daftar produk berubah. Data stok berupa status pada saat ekspor. Entri etalase grosir khusus dikecualikan dari katalog. CSV di assets hanya indeks lama dari percakapan.

Simpan foto tanpa bingkai di public/foto/ dengan nama ID produk diikuti .webp lalu bangun ulang. Tanpa foto lokal, beranda menggunakan ilustrasi dan katalog menampilkan daftar harga tanpa foto. PNG, JPG dan JPEG juga didukung.

## Database dan pengelola lokal

Gunakan Node.js 24 dan jalankan `npm ci`, lalu `npm run admin`. Buka http://127.0.0.1:4322 di komputer yang sama. Pilih produk sumber dan varian untuk mengubah harga, status ketersediaan atau foto. Simpan foto produk sebagai gambar umum atau pilih foto khusus varian. Pengelola ini hanya untuk komputer lokal. Jangan memublikasikan port admin.

Database `storage/yora.sqlite` dibuat dari `src/master.json` saat pertama kali dijalankan. Setelah itu perubahan master tidak otomatis menimpa database. Simpan cadangan file SQLite setelah menghentikan admin. File tersebut memuat data privat dan foto asli, sehingga tidak disertakan di Git atau di situs publik. Gunakan salinan database terbaru di mesin build. Tanpa salinan ini, build baru menggunakan data awal.

Jalankan `npm run build` setelah mengubah data. Publikasikan hanya folder `dist`. Untuk udang, katalog menggabungkan produk sumber dan memprioritaskan harga terendah yang tersedia untuk jenis, ukuran dan berat yang sama.

## Pemeriksaan dan hosting

Jalankan `npm test` untuk memeriksa tipe, membuat situs, dan memeriksa hasil publik. Gunakan `npm run preview` untuk menguji hasil build. Aktifkan HTTPS. Jika hosting tidak mendukung berkas `_headers`, terapkan aturan di `public/_headers` melalui konfigurasi hosting. Folder `docs/preview` berisi pratinjau lama sebelum migrasi React.

Admin lokal menggunakan Node.js dan hanya boleh dijalankan pada komputer pribadi tepercaya. Tidak ada login multi-pengguna. Jangan membuka akses jaringan ke admin atau server pengembangan. Arsip sumber mencakup data internal. Bagikan hanya hasil build publik.

## Hostinger

Pilih cabang `hostinger` di hPanel untuk situs statis. Cabang ini berisi hasil build yang siap dipasang di direktori web kosong. Cabang `main` berisi kode sumber dan alat lokal. Setelah mengubah katalog, jalankan `npm test` dan perbarui cabang `hostinger` dengan isi `dist/` termasuk `.htaccess`.
