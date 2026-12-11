# TraVacation (Fork & Refactor Edition)

Portal informasi wisata Indonesia yang awalnya dibuat sebagai tugas kuliah Pemrograman Web (PHP + MySQL), kini di-refactor menjadi aplikasi **Vite + React + TypeScript** yang responsif, ringan, dan siap di-deploy ke GitHub Pages — tanpa menghilangkan tampilan dark-navy dan fitur intinya.

## Before vs After

- **Versi Kuliah (`v1-legacy` tag):** 26+ file `.php` dengan CSS/JS inline yang di-copy-paste di tiap halaman, 5 file `dw*.php` duplikat per kota, 5 file paket wisata duplikat, gambar `home4.jpg` 5,2 MB, dan layout dengan margin hardcoded (`225px` / `550px`).
- **Versi Refactor (`main`):** Single-Page Application berbasis komponen React + TypeScript, data terstruktur di `src/data/`, aset gambar terkompresi di `public/assets/`, peta interaktif menggunakan **Leaflet**, serta simulasi autentikasi berbasis `localStorage`.

> Untuk melihat kode asli tugas kuliahnya, cek tag [`v1-legacy`](../../tree/v1-legacy).

## Fitur Utama

- **Beranda:** Hero slider otomatis, carousel paket wisata rekomendasi, tab rekomendasi transportasi per kota, dan grid destinasi pilihan.
- **Detail Paket & Kota:** Halaman dinamis `/paket/:slug` dan `/kota/:slug` lengkap dengan daftar tour guide.
- **Peta Interaktif (`/peta`):** Peta Leaflet dengan pencarian lokasi dan filter kategori (*Destinasi Wisata*, *Hotel*, *Restoran*).
- **Kalkulator Wisata (`/kalkulator`):** Hitung estimasi kebutuhan & biaya BBM untuk Motor (30 km/L) atau Mobil (10 km/L).
- **Support:** Halaman **FAQ** accordion dan **Help Center** chat interaktif.
- **Akun & Profil:** Login, Signup, Edit Profil (termasuk upload foto), dan Hapus Akun (simulasi `localStorage`, akun demo: `demo@travacation.id` / `demo1234`).

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

## Build & Deploy

```bash
npm run build
```

Workflow GitHub Actions sudah tersedia di `.github/workflows/deploy.yml` untuk auto-deploy ke GitHub Pages setiap kali push ke branch `main`.
