# Yora Fresh Food

Gunakan Node 22.12+ dan jalankan `npm ci`, lalu `npm run dev`. Perintah `npm run build` menghasilkan situs statis di `dist/`. Unggah hanya isi folder itu ke hosting.

Sumber katalog adalah ekspor Master Product Yora Fresh Food. Instal openpyxl dan jalankan `python scripts/import.py "/lokasi/master.xlsx"` dari akar proyek lalu bangun ulang. Judul singkat dan kategori dipetakan berdasarkan urutan ID yang diverifikasi saat impor. Perbarui pemetaan ketika daftar produk berubah. Data stok berupa status pada saat ekspor. Entri etalase grosir khusus dikecualikan dari katalog. CSV di assets hanya indeks lama dari percakapan.

Simpan foto tanpa bingkai di public/foto/ dengan nama ID produk diikuti .webp lalu bangun ulang. Tanpa foto lokal, beranda menggunakan ilustrasi dan katalog menampilkan daftar harga tanpa foto. PNG, JPG dan JPEG juga didukung.
