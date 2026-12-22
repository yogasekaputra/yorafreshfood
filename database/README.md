# Impor produksi Yora Fresh Food

Gunakan MySQL 8 dengan utf8mb4. File storage/import/yora-production.private.sql berisi skema dan data. File database/schema.sql hanya berisi struktur tabel. Impor salah satunya sesuai kebutuhan. File privat berisi identitas pembeli dan nomor pesanan. Simpan di lokasi privat, di luar web root dan Git. Nilai dalam format heksadesimal tetap dapat dibaca, sehingga file harus dilindungi seperti data asli.

1. Cadangkan database dan konfigurasi lama. Buat database tujuan KOSONG dan pilih di phpMyAdmin. Impor yora-production.private.sql satu kali menggunakan akun migrasi dengan CREATE, REFERENCES, INSERT dan SELECT. Jangan memakai database aktif. DDL MySQL dapat tersimpan walau terjadi kesalahan. Jika gagal, periksa pesan dan ulangi di database kosong yang baru.
2. Periksa jumlah baris dengan database/verify.sql. Akun aplikasi memerlukan SELECT pada products, variants, product_images, import_metadata, customer_reviews dan photos. Gunakan akun hanya baca. Tidak diperlukan akses ke review_private. Hindari hak global.
3. Siapkan .env server sesuai .env.example. Isi DB_NAME dengan nama database baru, gunakan akun aplikasi dan rahasia khusus produksi. Jangan unggah storage, salinan HTML, JSON pelanggan atau .env lokal ke web root. Aktifkan HTTPS untuk situs. Untuk server database jarak jauh gunakan koneksi privat atau TLS terverifikasi.
4. Jalankan npm ci, npm test, npm run test:import dan npm start. Tes impor membandingkan data dengan snapshot 22 Desember 2026 sebelum ada perubahan data. Pastikan seluruh public/produk dari versi ini ikut dalam build. Database menyimpan URL dan lokasi WebP, bukan isi file foto katalog. Foto unggahan admin tersimpan di photos.
5. Uji akses situs dahulu. Untuk kembali, pulihkan versi aplikasi dan konfigurasi DB_NAME sebelumnya secara bersamaan. Jangan mengimpor ulang snapshot untuk memperbaiki perubahan data.

## Memperbarui file SQL dari sumber

Gunakan dari folder proyek. Perintah ini membuat artefak di komputer pengembang. Tidak ada koneksi produksi. Jangan mengganti snapshot pada database yang sudah dipakai berjualan.

    node scripts/photos.js ../master_product_yora_fresh_food.json
    npm run prepare:products -- ../master_product_yora_fresh_food.json
    npm run prepare:sql -- ..
    npm test

Sumber mencakup master_product_yora_fresh_food.json, yora_customer_reviews.json dan yora_customer_reviews_anonymous.json. Profil dan jam layanan berasal dari bagian toko di yora-fresh-food-shopee.json. Harga dari cuplikan toko lama tidak dipakai. Kategori, nama pendek dan privasi mengikuti src/master.json. File anonim diperiksa terhadap file lengkap untuk mencegah duplikat. Statistik penilaian mencakup seluruh toko, tetapi baru 15 teks ulasan dari halaman 57 tersedia. Dari enam komentar terpotong, satu ditampilkan sebagai cuplikan berlabel dan lima tetap privat. Untuk database lama gunakan publish-review-excerpt.sql sekali. Tindakan republish disimpan dalam products.extra dan tidak dijalankan. Data DTS, dimensi dan ketentuan pembelian tersimpan per varian, termasuk detail asli pada variants.extra. Angka stok berasal dari ekspor terakhir. Pesanan WhatsApp tidak otomatis mengurangi stok.
