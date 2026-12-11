export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: '1. Bagaimana cara memesan paket Open-Trip atau Tour Guide?',
    answer:
      'Pilih paket wisata di halaman Paket Wisata atau pilih Tour Guide di halaman Kota Tujuan. Tentukan tanggal keberangkatan, jumlah peserta, metode pembayaran, lalu klik Konfirmasi untuk langsung mendapatkan E-Ticket.',
  },
  {
    question: '2. Apakah ada kode promo yang bisa digunakan?',
    answer:
      'Ya! Gunakan kode SIGMA10 untuk diskon 10% atau LIBURAN20 untuk diskon 20% pada halaman detail paket sebelum menyelesaikan pemesanan.',
  },
  {
    question: '3. Bagaimana cara menuju Meeting Point?',
    answer:
      'Setiap halaman detail paket dilengkapi bagian "Akses Menuju Meeting Point" yang menjelaskan rute transportasi umum maupun titik jemput resmi.',
  },
  {
    question: '4. Apakah semua destinasi wisata memiliki Tour Guide lokal?',
    answer:
      'Kami menyediakan daftar Tour Guide lokal terkurasi di tiap kota tujuan (Jakarta, Bandung, Bali, Yogyakarta, dan Malang) yang bisa langsung dipesan.',
  },
  {
    question: '5. Bagaimana cara melihat lokasi paket dan destinasi di Peta?',
    answer:
      'Buka menu "Peta Trip" di navigasi atas untuk melihat persebaran seluruh Paket Open-Trip dan Destinasi Kota lengkap dengan filter kategori.',
  },
  {
    question: '6. Bisakah saya membatalkan pesanan yang sudah dibuat?',
    answer:
      'Bisa. Buka menu Profil → Pesanan Saya, lalu klik tombol "Batalkan" pada pesanan yang berstatus terkonfirmasi.',
  },
];
