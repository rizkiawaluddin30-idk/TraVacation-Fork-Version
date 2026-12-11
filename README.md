# TraVacation — Curated Open-Trip & Tour Guide Marketplace

Platform kurasi paket wisata (**Open-Trip**) dan pemandu lokal (**Tour Guide**) di Indonesia, dibangun dengan **Vite + React + TypeScript** (tema *Dark Ocean Premium*).

> Proyek ini merupakan hasil refactor terstruktur dari tugas kuliah Pemrograman Web (PHP + MySQL). Kode asli versi kuliah tetap tersimpan pada tag [`v1-legacy`](../../tree/v1-legacy).

## Business Process Model (BPM)

1. **Discovery:** Traveler mencari dan memfilter paket open-trip di Katalog Paket (`/paket`), halaman Kota (`/kota/:slug`), atau Peta Trip (`/peta`).
2. **Evaluasi:** Membaca artikel editorial, itinerary harian, fasilitas *Include/Exclude*, akses menuju *Meeting Point*, serta ulasan traveler lain.
3. **Pemesanan:** Memilih tanggal keberangkatan, jumlah peserta, kode promo (`SIGMA10` / `LIBURAN20`), dan metode pembayaran simulasi.
4. **Konfirmasi & E-Ticket:** Pesanan tersimpan di `localStorage` dengan kode booking (`TV-2026-XXXX`) dan dapat dikelola di **Profil → Pesanan Saya**.
5. **Pasca-Trip:** Traveler dapat menulis ulasan & rating pada paket wisata atau membatalkan pesanan yang belum berjalan.

## Use Case Utama

- **UC-01 Eksplorasi & Filter Katalog Paket** (`/paket`, `/peta`)
- **UC-02 Detail Paket & Panduan Kota + Tour Guide** (`/paket/:slug`, `/kota/:slug`)
- **UC-03 Pemesanan Paket & Tour Guide + E-Ticket** (`localStorage`)
- **UC-04 Kelola Pesanan, Wishlist & Profil** (`/profil`)
- **UC-05 Ulasan & Rating Traveler** (`/paket/:slug`)
- **UC-06 Bantuan (FAQ & Help Center)** (`/faq`, `/help-center`)

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

## Build & Deploy

```bash
npm run build
```

Auto-deploy ke GitHub Pages dikonfigurasi melalui `.github/workflows/deploy.yml` setiap kali push ke branch `main`.
