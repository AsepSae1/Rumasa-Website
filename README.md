# Rumasa Landing Page

Website ini merupakan landing page interaktif yang memungkinkan pengguna memilih desain produk, melakukan konfigurasi, dan mengirimkan data ke WhatsApp serta Google Spreadsheet.

## Fitur Utama

- Pemilihan desain produk oleh pengguna
- Konfigurasi desain yang dipilih
- Form input data pengguna
- membuat draf pesan WhatsApp dari data tipe desain yang dipilih terakhir untuk user
- Penyimpanan data ke Google Spreadsheet

## Alur Penggunaan

1. Pengguna memilih desain produk dari beberapa pilihan gambar.
2. Pengguna menekan tombol **Konfigurasi** untuk melihat detail pilihan.
3. Setelah itu pengguna menekan **Cek Harga**.
4. Sistem akan membuat draf pesan untuk user:
   - Tipe Desain yang dipilih terakhir untuk setiap lantainya
5. Pengguna mengisi form data (nama, kontak, dll).
6. Sistem akan mengirimkan:
   - Data form pengguna
   - Tipe Desain yang dipilih terakhir untuk setiap lantainya
7. Data dikirim ke:
   - Google Spreadsheet untuk penyimpanan data

## Integrasi Sistem

Website ini terintegrasi dengan:

- Google Apps Script untuk memproses data form
- Google Sheets sebagai database sederhana
- WhatsApp API untuk pengiriman pesan

## Teknologi yang Digunakan

- HTML
- CSS
- JavaScript
- Nginx
- Docker

## Struktur Project

|-assets/
|-  |-css
|-  |-images/
|-  |-  |-desain
|-  |-  |-hero
|-  |-  |-icon
|-  |-  |-Logo
|-  |-  |-Populer
|-  |-  |-sitemap
|-  |-  |-Speksifikasi
|-  |-js
|-Dockerfile
|-index.html
|-nginx.conf
|-README
|-LICENSE


## Deployment

Project ini dapat dideploy menggunakan:

- Docker
- Dokploy
- Nginx Web Server

Repository ini digunakan sebagai source code untuk deployment pada server VPS.

## Tujuan Project

Website ini dibuat untuk membantu proses pengumpulan calon pelanggan (lead generation) melalui landing page yang terhubung langsung dengan WhatsApp dan Google Spreadsheet.

## License

The source code in this project is licensed under the MIT License.

All images, graphics, and design assets are the property of Rumasa
and may not be used without permission.