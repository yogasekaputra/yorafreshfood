# Yora Fresh Food

Situs React 18, JSX, Tailwind CSS, Lucide dan Vite 7. Express merender katalog dari MySQL 8 dengan React di server. Muat ulang halaman setelah mengubah foto, harga atau stok. SQLite hanya dipakai untuk impor lama.

## Lokal

Gunakan Node.js 22.13+ dan npm ci. Salin .env.example ke .env hanya jika belum ada. Sediakan database MySQL khusus Yora dengan izin terbatas sesuai database/README.md. Atur DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASSWORD. DB_PUBLIC_KEY dapat menunjuk ke berkas kunci publik tepercaya untuk autentikasi MySQL lokal.

Pada komputer Windows yang sudah disiapkan, MySQL portabel berada di storage/mysql-local dan memakai port 34306. Jika MySQL belum berjalan, jalankan ./scripts/mysql-local.ps1 dari PowerShell. Folder ini tidak ada di Git. Jangan menjalankan dua proses pada direktori data yang sama.

1. Impor SQL final ke database kosong sesuai [panduan MySQL](database/README.md). Aplikasi tidak membuat tabel otomatis. SQLite lama hanya untuk arsip.
2. Jalankan npm test untuk build dan pengujian, lalu npm start. Untuk mengembangkan situs gunakan npm run dev sebagai pengganti npm start.
3. Buka http://127.0.0.1:5173/ atau /katalog/.
4. npm run test:local memeriksa halaman publik dan memastikan rute admin tidak aktif.

## Hosting Node.js

Gunakan branch main dan entry server/index.js. Instal dengan npm ci, jalankan npm run build lalu npm start. Jangan publikasikan folder proyek atau menggunakan branch statis lama. Gunakan NODE_ENV=production dan APP_ORIGIN sesuai domain HTTPS. Teruskan header Host asli dan atur PORT melalui hosting. Jangan unggah .env atau storage.

## Katalog dan testimoni

Gunakan [panduan impor dan pemulihan](database/README.md). Data MySQL menjadi sumber situs yang dijalankan dengan npm start. Build statis memakai snapshot publik tanpa identitas pembeli.

## Beranda dan katalog

Beranda menampilkan sepuluh produk dengan jumlah terjual tertinggi menurut src/data/shopeeSales.json, dari 37 ID pada salinan halaman Produk Yora Fresh Food Shopee. Angka 2RB+ dan 1RB+ dicatat sebagai batas bawah. Katalog lengkap ada di /katalog/. Keranjang menyimpan ID dan jumlah dalam tab, harga dibaca kembali dari katalog. Admin mengonfirmasi ketersediaan melalui WhatsApp. Carousel menampilkan maksimal sepuluh ulasan bintang lima yang disetujui berdasarkan waktu terbaru. Satu cuplikan berlabel berasal dari halaman 57 ekspor Seller Centre.
