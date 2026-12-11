export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: '1. Apa tujuan utama dari website ini?',
    answer:
      'Website ini menyediakan informasi destinasi wisata di Indonesia. Berisi banyak rekomendasi untuk membantu Anda merencanakan liburan yang menyenangkan.',
  },
  {
    question: '2. Bagaimana cara menggunakan kalkulator wisata?',
    answer:
      'Kalkulator wisata dapat diakses melalui menu "Kalkulator Wisata". Anda dapat menghitung estimasi biaya perjalanan dengan mengisi jarak untuk menghitung konsumsi bahan bakar kendaraan.',
  },
  {
    question: '3. Apakah semua destinasi wisata memiliki tour guide?',
    answer:
      'Tidak semua destinasi memiliki tour guide. Kami hanya menampilkan informasi tour guide yang tersedia berdasarkan destinasi tertentu.',
  },
  {
    question: '4. Bagaimana cara melihat peta destinasi wisata?',
    answer:
      'Anda dapat melihat peta destinasi wisata melalui menu "Peta" di bagian atas halaman. Peta tersebut membantu menemukan lokasi destinasi yang ingin dikunjungi.',
  },
  {
    question: '5. Apakah saya bisa menghubungi tim support?',
    answer:
      'Ya, Anda dapat menghubungi tim support melalui menu "Support" di header. Dengan mengakses Help Center Anda dapat menghubungi kami selama jam operasional.',
  },
];
