export interface City {
  id: number;
  slug: string;
  name: string;
  shortName: string;
  province: string;
  tagline: string;
  description: string;
  editorialGuide: string;
  bestSeason: string;
  culinaryHighlights: string[];
  image: string;
  lat: number;
  lng: number;
}

export interface Destination {
  id: number;
  cityId: number;
  name: string;
  description: string;
  fullArticle: string;
  category: 'Alam' | 'Budaya';
  openHours: string;
  ticketPrice: number;
  photo: string;
  lat: number;
  lng: number;
  rating: number;
  reviewCount: number;
  durationEstimate: string;
  highlights: string[];
}

export interface TourGuide {
  id: number;
  destinationId: number;
  cityId: number;
  name: string;
  phone: string;
  rate: number;
  specialty: string;
  languages: string[];
  rating: number;
  experienceYears: number;
}

export const cities: City[] = [
  {
    id: 3,
    slug: 'bali',
    name: 'Bali',
    shortName: 'Bali',
    province: 'Bali',
    tagline: 'Pulau Dewata dengan harmoni pantai, pura tebing, dan budaya hidup',
    description: 'Pulau dengan pantai indah, budaya unik, dan kuliner khas.',
    editorialGuide:
      'Bali selalu punya cara membuat setiap kunjungan terasa baru. Dari tebing kapur dramatis di Uluwatu hingga ketenangan sawah di Ubud, pulau ini memadukan tradisi Hindu Bali yang kental dengan fasilitas wisata kelas dunia.',
    bestSeason: 'April – Oktober (Musim Kemarau)',
    culinaryHighlights: ['Ayam Betutu', 'Sate Lilit', 'Babi Guling / Nasi Campur Bali'],
    image: './assets/images/bali.jpg',
    lat: -8.4095,
    lng: 115.1889,
  },
  {
    id: 4,
    slug: 'yogyakarta',
    name: 'Yogyakarta',
    shortName: 'Jogja',
    province: 'DI Yogyakarta',
    tagline: 'Jantung budaya Jawa, candi megah, dan pesona alam Merapi',
    description:
      'Kota yang terkenal dengan budaya dan situs bersejarahnya, seperti Candi Borobudur dan Prambanan.',
    editorialGuide:
      'Yogyakarta menawarkan perpaduan langka antara warisan sejarah Nusantara dan keramahan kota pelajar. Pagi hari Anda bisa menyaksikan matahari terbit di candi bersejarah, lalu sore menikmati suasana hangat angkringan di pusat kota.',
    bestSeason: 'Mei – September',
    culinaryHighlights: ['Gudeg Yu Djum', 'Sate Klathak', 'Bakpia Pathok'],
    image: './assets/images/jogja.jpg',
    lat: -7.7956,
    lng: 110.3695,
  },
  {
    id: 2,
    slug: 'bandung',
    name: 'Bandung',
    shortName: 'Bandung',
    province: 'Jawa Barat',
    tagline: 'Kota Kembang berhawa sejuk dengan arsitektur art-deco & kawah vulkanik',
    description:
      'Kota dengan udara sejuk dan destinasi wisata alam serta budaya yang kaya.',
    editorialGuide:
      'Dikelilingi pegunungan Priangan, Bandung menjadi pelarian favorit untuk menikmati udara sejuk, wisata sejarah Konferensi Asia Afrika, hingga petualangan alam di kawasan Lembang dan Tangkuban Perahu.',
    bestSeason: 'Juni – September',
    culinaryHighlights: ['Batagor', 'Mie Kocok Bandung', 'Surabi Oncom'],
    image: './assets/images/bandung.jpg',
    lat: -6.9175,
    lng: 107.6191,
  },
  {
    id: 1,
    slug: 'jakarta',
    name: 'Jakarta',
    shortName: 'Jakarta',
    province: 'DKI Jakarta',
    tagline: 'Metropolis dinamis dengan jejak kolonial Kota Tua & rekreasi pesisir',
    description:
      'Ibu kota negara Indonesia, terkenal dengan gedung-gedung tinggi dan pusat perbelanjaan.',
    editorialGuide:
      'Sebagai pusat bisnis dan budaya modern, Jakarta juga menyimpan sisi sejarah yang kuat di kawasan Kota Tua serta wisata keluarga di pesisir utara Ancol—semuanya terhubung mudah oleh MRT, LRT, dan TransJakarta.',
    bestSeason: 'Mei – September',
    culinaryHighlights: ['Kerak Telor', 'Soto Betawi', 'Gado-Gado Bonbin'],
    image: './assets/images/jakarta.jpg',
    lat: -6.2088,
    lng: 106.8456,
  },
  {
    id: 5,
    slug: 'malang',
    name: 'Malang',
    shortName: 'Malang',
    province: 'Jawa Timur',
    tagline: 'Kota apel berudara sejuk, gerbang menuju megahnya Gunung Bromo',
    description: 'Kota di Jawa Timur yang terkenal dengan wisata alam dan sejarahnya.',
    editorialGuide:
      'Malang dan Batu adalah kombinasi sempurna bagi pencinta wisata alam maupun taman hiburan keluarga. Dari udara dingin puncak Bromo hingga wahana edukatif di Jatim Park, semua bisa dijangkau dalam satu perjalanan.',
    bestSeason: 'April – Oktober',
    culinaryHighlights: ['Bakso President', 'Rawon Nguling', 'Orem-Orem'],
    image: './assets/images/malang.jpg',
    lat: -7.9666,
    lng: 112.6326,
  },
];

export const destinations: Destination[] = [
  {
    id: 1,
    cityId: 1,
    name: 'Pantai Ancol',
    description: 'Pantai yang terletak di Jakarta Utara, cocok untuk liburan keluarga.',
    fullArticle:
      'Kawasan rekreasi pesisir terpadu di utara Jakarta dengan jalur jogging tepi laut, dermaga kayu, serta akses dekat ke Dunia Fantasi dan Sea World.',
    category: 'Alam',
    openHours: '08:00 - 18:00',
    ticketPrice: 100000,
    photo: './assets/images/ancol.jpg',
    lat: -6.1225,
    lng: 106.8315,
    rating: 4.5,
    reviewCount: 412,
    durationEstimate: '3–4 Jam',
    highlights: ['Pantai Pasir Putih', 'Jalur Sepeda Pesisir', 'Kuliner Tepi Laut'],
  },
  {
    id: 2,
    cityId: 1,
    name: 'Kota Tua',
    description:
      'Area bersejarah di Jakarta dengan banyak bangunan kolonial Belanda.',
    fullArticle:
      'Pusat sejarah Batavia abad ke-17 yang dipenuhi museum ikonik seperti Museum Fatahillah, kafe klasik, dan penyewaan sepeda ontel warna-warni.',
    category: 'Budaya',
    openHours: '24 Jam',
    ticketPrice: 400000,
    photo: './assets/images/kotu.jpg',
    lat: -6.1352,
    lng: 106.8133,
    rating: 4.7,
    reviewCount: 530,
    durationEstimate: '2–3 Jam',
    highlights: ['Taman Fatahillah', 'Museum Sejarah Jakarta', 'Sepeda Ontel'],
  },
  {
    id: 4,
    cityId: 2,
    name: 'Tangkuban Perahu',
    description: 'Gunung berapi yang masih aktif dengan pemandangan yang indah.',
    fullArticle:
      'Terkenal dengan legenda Sangkuriang, kawah Ratu yang megah ini dapat dicapai langsung dengan kendaraan hingga bibir kawah di tengah udara sejuk Lembang.',
    category: 'Alam',
    openHours: '08:00 - 17:00',
    ticketPrice: 200000,
    photo: './assets/images/sangkuriang.jpg',
    lat: -6.7596,
    lng: 107.6098,
    rating: 4.7,
    reviewCount: 388,
    durationEstimate: '2–3 Jam',
    highlights: ['Kawah Ratu', 'Kawah Domas', 'Udara Pegunungan Sejuk'],
  },
  {
    id: 5,
    cityId: 2,
    name: 'Museum Asia Afrika',
    description:
      'Museum yang menyimpan sejarah penting tentang Konferensi Asia Afrika.',
    fullArticle:
      'Berlokasi di Gedung Merdeka Jalan Asia Afrika, museum ini merekam momen bersejarah Konferensi Asia Afrika 1955 dengan koleksi foto dan ruang sidang asli.',
    category: 'Budaya',
    openHours: '09:00 - 16:00',
    ticketPrice: 30000,
    photo: './assets/images/asiafrika.jpg',
    lat: -6.9211,
    lng: 107.6096,
    rating: 4.8,
    reviewCount: 274,
    durationEstimate: '1–2 Jam',
    highlights: ['Gedung Merdeka', 'Diorama KAA 1955', 'Jalan Braga Dekat'],
  },
  {
    id: 7,
    cityId: 3,
    name: 'Pantai Pandawa',
    description: 'Pantai indah di Bali yang dikelilingi tebing-tebing tinggi.',
    fullArticle:
      'Tersembunyi di balik tebing kapur besar yang dipahat patung Pandawa Lima, pantai ini memiliki ombak tenang yang ideal untuk bermain kano dan berenang.',
    category: 'Alam',
    openHours: '07:00 - 18:00',
    ticketPrice: 100000,
    photo: './assets/images/pandawa.jpg',
    lat: -8.8453,
    lng: 115.1872,
    rating: 4.8,
    reviewCount: 615,
    durationEstimate: '2–3 Jam',
    highlights: ['Tebing Kapur Ikonik', 'Kano & Paddleboard', 'Pasir Putih'],
  },
  {
    id: 8,
    cityId: 3,
    name: 'Uluwatu',
    description:
      'Pura yang terletak di tebing dengan pemandangan laut yang menakjubkan.',
    fullArticle:
      'Pura Luhur Uluwatu berdiri megah di tepi tebing setinggi 70 meter menghadap Samudra Hindia, terkenal dengan pertunjukan Tari Kecak saat matahari terbenam.',
    category: 'Budaya',
    openHours: '06:00 - 18:00',
    ticketPrice: 30000,
    photo: './assets/images/uluwatu.jpg',
    lat: -8.8291,
    lng: 115.0849,
    rating: 4.9,
    reviewCount: 842,
    durationEstimate: '2–3 Jam',
    highlights: ['Pura Tepi Tebing', 'Tari Kecak Sunset', 'Panorama Samudra'],
  },
  {
    id: 10,
    cityId: 4,
    name: 'Candi Borobudur',
    description:
      'Candi Buddha terbesar dan terkenal yang terletak di Magelang, dekat Yogyakarta.',
    fullArticle:
      'Situs Warisan Dunia UNESCO abad ke-9 ini memiliki ribuan panel relief dan puluhan stupa batu yang memukau, terutama saat kabut pagi menyelimuti Bukit Menoreh.',
    category: 'Budaya',
    openHours: '06:00 - 17:00',
    ticketPrice: 50000,
    photo: './assets/images/borobudur.jpg',
    lat: -7.6079,
    lng: 110.2038,
    rating: 4.9,
    reviewCount: 950,
    durationEstimate: '3 Jam',
    highlights: ['Warisan Dunia UNESCO', 'Relief Bersejarah', 'Taman Lumbini'],
  },
  {
    id: 11,
    cityId: 4,
    name: 'Gunung Merapi',
    description:
      'Gunung berapi yang aktif dan populer untuk pendakian dan wisata alam di Yogyakarta.',
    fullArticle:
      'Nikmati petualangan Lava Tour menggunakan jip 4x4 menyusuri lereng Merapi, mengunjungi Bunker Kaliadem dan Museum Sisa Hartaku.',
    category: 'Alam',
    openHours: '24 Jam',
    ticketPrice: 100000,
    photo: './assets/images/merapi.jpg',
    lat: -7.5407,
    lng: 110.4457,
    rating: 4.8,
    reviewCount: 510,
    durationEstimate: '3–4 Jam',
    highlights: ['Lava Tour Jeep', 'Bunker Kaliadem', 'Panorama Puncak'],
  },
  {
    id: 13,
    cityId: 5,
    name: 'Gunung Bromo',
    description:
      'Gunung berapi yang terkenal dengan keindahan matahari terbitnya.',
    fullArticle:
      'Salah satu lanskap vulkanik paling ikonik di dunia dengan lautan pasir luas, Bukit Teletubbies, dan pemandangan sunrise dari Penanjakan.',
    category: 'Alam',
    openHours: '03:00 - 17:00',
    ticketPrice: 200000,
    photo: './assets/images/bromo.jpg',
    lat: -7.9425,
    lng: 112.953,
    rating: 4.9,
    reviewCount: 780,
    durationEstimate: 'Half Day (Dini Hari)',
    highlights: ['Sunrise Penanjakan', 'Lautan Pasir', 'Kawah Bromo'],
  },
  {
    id: 14,
    cityId: 5,
    name: 'Jatim Park 2',
    description:
      'Taman hiburan dengan berbagai atraksi menarik dan edukatif.',
    fullArticle:
      'Menggabungkan Batu Secret Zoo dan Museum Satwa dalam satu kawasan modern di Kota Batu, sangat cocok untuk liburan edukatif bersama keluarga.',
    category: 'Budaya',
    openHours: '08:00 - 17:00',
    ticketPrice: 120000,
    photo: './assets/images/jatimpark.jpg',
    lat: -7.8888,
    lng: 112.5296,
    rating: 4.8,
    reviewCount: 620,
    durationEstimate: '4–5 Jam',
    highlights: ['Batu Secret Zoo', 'Museum Satwa', 'Eco Green Park'],
  },
];

export const tourGuides: TourGuide[] = [
  {
    id: 1,
    destinationId: 1,
    cityId: 1,
    name: 'Rudi Santoso',
    phone: '081234567890',
    rate: 100000,
    specialty: 'Wisata Keluarga & Pesisir Jakarta',
    languages: ['Indonesia', 'Inggris'],
    rating: 4.8,
    experienceYears: 5,
  },
  {
    id: 2,
    destinationId: 2,
    cityId: 1,
    name: 'Lina Aulia',
    phone: '081234567891',
    rate: 120000,
    specialty: 'Sejarah Batavia & Heritage Walk',
    languages: ['Indonesia', 'Inggris'],
    rating: 4.9,
    experienceYears: 6,
  },
  {
    id: 4,
    destinationId: 4,
    cityId: 2,
    name: 'Andri Setiawan',
    phone: '081234567893',
    rate: 150000,
    specialty: 'Wisata Alam Lembang & Geologi',
    languages: ['Indonesia', 'Sunda'],
    rating: 4.8,
    experienceYears: 7,
  },
  {
    id: 5,
    destinationId: 5,
    cityId: 2,
    name: 'Siti Nurhaliza',
    phone: '081234567894',
    rate: 150000,
    specialty: 'Sejarah & Kuliner Kota Bandung',
    languages: ['Indonesia', 'Inggris'],
    rating: 4.9,
    experienceYears: 4,
  },
  {
    id: 7,
    destinationId: 7,
    cityId: 3,
    name: 'Wayan Sujana',
    phone: '081234567896',
    rate: 200000,
    specialty: 'Pantai Bali Selatan & Hidden Gems',
    languages: ['Indonesia', 'Inggris', 'Bali'],
    rating: 4.9,
    experienceYears: 8,
  },
  {
    id: 8,
    destinationId: 8,
    cityId: 3,
    name: 'Made Prabawa',
    phone: '081234567897',
    rate: 200000,
    specialty: 'Budaya Pura & Fotografi Sunset',
    languages: ['Indonesia', 'Inggris'],
    rating: 4.9,
    experienceYears: 9,
  },
  {
    id: 10,
    destinationId: 10,
    cityId: 4,
    name: 'Dian Prasetyo',
    phone: '081234567899',
    rate: 200000,
    specialty: 'Sejarah Candi & Arsitektur Jawa',
    languages: ['Indonesia', 'Inggris', 'Jawa'],
    rating: 4.9,
    experienceYears: 10,
  },
  {
    id: 11,
    destinationId: 11,
    cityId: 4,
    name: 'Joko Sulistyo',
    phone: '081234567900',
    rate: 200000,
    specialty: 'Petualangan Merapi & Pendakian',
    languages: ['Indonesia', 'Jawa'],
    rating: 4.8,
    experienceYears: 7,
  },
  {
    id: 13,
    destinationId: 13,
    cityId: 5,
    name: 'Agus Hermawan',
    phone: '081234567902',
    rate: 300000,
    specialty: 'Sunrise Bromo & Jeep Expedition',
    languages: ['Indonesia', 'Inggris'],
    rating: 4.9,
    experienceYears: 11,
  },
  {
    id: 14,
    destinationId: 14,
    cityId: 5,
    name: 'Rina Saputri',
    phone: '081234567903',
    rate: 150000,
    specialty: 'Wisata Edukasi & Keluarga Batu',
    languages: ['Indonesia'],
    rating: 4.7,
    experienceYears: 4,
  },
];
