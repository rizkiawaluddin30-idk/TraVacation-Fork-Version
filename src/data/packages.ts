import { ReviewItem } from '../context/TravelStoreContext';

export interface ItineraryStep {
  day: string;
  title: string;
  detail: string;
}

export interface TravelPackage {
  slug: string;
  title: string;
  category: 'Pantai' | 'Gunung' | 'Budaya' | 'Event';
  quotaLeft: number;
  accessToMeetingPoint: string[];
  summary: string;
  editorialIntro: string[];
  location: string;
  highlights: string[];
  itinerary: ItineraryStep[];
  included: string[];
  excluded: string[];
  tips: string[];
  price: number;
  image: string;
  lat: number;
  lng: number;
  city: string;
  duration: string;
  rating: number;
  reviewCount: number;
  badge: string;
  meetingPoint: string;
  bestTime: string;
  defaultReviews: ReviewItem[];
}

export const packages: TravelPackage[] = [
  {
    slug: 'mandalika',
    title: 'Tiket Weekend Sirkuit Mandalika',
    category: 'Event',
    quotaLeft: 8,
    accessToMeetingPoint: [
      'Shuttle bus resmi dari Bandara Internasional Lombok (LOP) ke KEK Mandalika (~25 menit).',
      'Tersedia area parkir terpadu dengan feeder gratis menuju gerbang tribun.',
    ],
    summary:
      'Nikmati akhir pekan dengan menyaksikan balap motor internasional di Sirkuit Pertamina Mandalika dengan pemandangan pantai eksotis.',
    editorialIntro: [
      'Sirkuit Internasional Pertamina Mandalika bukan sekadar lintasan balap kelas dunia—lokasinya yang berhadapan langsung dengan garis pantai Lombok Tengah menjadikannya salah satu sirkuit dengan panorama terindah di kalender motorsport internasional.',
      'Paket akhir pekan ini dirancang untuk penonton yang ingin menikmati atmosfer paddock, sesi kualifikasi, hingga race day tanpa pusing memikirkan akses transportasi lokal dan titik masuk tribun.',
    ],
    location:
      'Kawasan Ekonomi Khusus (KEK) Mandalika, Pujut, Lombok Tengah, Nusa Tenggara Barat — sekitar 25 menit dari Bandara Internasional Zainuddin Abdul Madjid.',
    highlights: [
      'Akses tribun utama dengan sudut pandang tikungan ikonik.',
      'Area festival kuliner, live music, dan booth suvenir resmi.',
      'Pemandangan langsung perbukitan hijau dan Pantai Kuta Mandalika.',
    ],
    itinerary: [
      {
        day: 'Hari 1 · Sabtu',
        title: 'Free Practice & Kualifikasi',
        detail:
          'Penukaran e-ticket di gerbang utama pukul 09.00 WITA, dilanjutkan sesi latihan bebas, kualifikasi, dan jelajah area UMKM Mandalika.',
      },
      {
        day: 'Hari 2 · Minggu',
        title: 'Race Day & Podium Celebration',
        detail:
          'Pintu tribun dibuka pukul 08.00 WITA. Saksikan balapan utama, seremoni podium, dan sunset santai di Pantai Tanjung Aan.',
      },
    ],
    included: [
      'Tiket masuk tribun 2 hari (Sabtu & Minggu)',
      'Shuttle bus resmi dari area parkir ke gerbang sirkuit',
      'Akses zona festival & merchandise village',
    ],
    excluded: [
      'Tiket pesawat menuju Lombok',
      'Penginapan & makan pribadi',
      'Upgrade akses VIP Paddock',
    ],
    tips: [
      'Bawa topi, kacamata hitam, dan sunscreen karena cuaca pesisir cukup terik.',
      'Gunakan sepatu yang nyaman untuk berjalan dari area shuttle ke tribun.',
    ],
    price: 250000,
    image: './assets/destination1.jpg',
    lat: -8.8955,
    lng: 116.3046,
    city: 'Lombok',
    duration: '2 Hari 1 Malam',
    rating: 4.8,
    reviewCount: 142,
    badge: 'Event Spesial',
    meetingPoint: 'Gerbang Utama KEK Mandalika',
    bestTime: 'Oktober – Maret',
    defaultReviews: [
      {
        id: 'rev-m1',
        author: 'Dimas Pratama',
        rating: 5,
        comment:
          'Atmosfernya pecah banget! Shuttle-nya rapi dan view dari tribun langsung ke laut.',
        date: '14 Okt 2025',
      },
      {
        id: 'rev-m2',
        author: 'Nadia Kusuma',
        rating: 5,
        comment:
          'Penukaran tiket cepat, cuma saran bawa jas hujan tipis buat jaga-jaga.',
        date: '22 Sep 2025',
      },
    ],
  },
  {
    slug: 'dewata',
    title: 'Desa Budaya Dewata',
    category: 'Budaya',
    quotaLeft: 6,
    accessToMeetingPoint: [
      'Penjemputan langsung di lobi hotel area Kuta, Seminyak, Sanur, atau Ubud.',
      'Untuk tamu dari Bandara Ngurah Rai, tersedia opsi jemputan tambahan.',
    ],
    summary:
      'Jelajahi sisi autentik Bali: tari tradisional, kerajinan perak, sawah terasering Ubud, hingga makan malam sunset.',
    editorialIntro: [
      'Di balik ramainya beach club di Seminyak dan Canggu, Bali menyimpan denyut budaya yang hidup di desa-desa adat kawasan Gianyar dan Ubud. Tur ini mengajak Anda melambat dan merasakan langsung keseharian masyarakat Bali.',
      'Dipandu oleh pemandu lokal berpengalaman, Anda akan mengunjungi sanggar tari, bengkel ukir tradisional, pura bersejarah, hingga menutup hari dengan hidangan khas Bali di tepi pantai.',
    ],
    location:
      'Kawasan Ubud, Tegalalang, & Jimbaran, Bali — penjemputan tersedia dari area Kuta, Seminyak, Sanur, dan Ubud.',
    highlights: [
      'Pertunjukan Tari Barong & Keris di desa adat.',
      'Jalan santai di terasering sawah Tegalalang & workshop kerajinan.',
      'Makan malam seafood romantis saat matahari terbenam di Jimbaran.',
    ],
    itinerary: [
      {
        day: '08.30 WITA',
        title: 'Penjemputan & Desa Seni Batubulan',
        detail:
          'Driver dan guide menjemput di hotel, lalu menyaksikan pertunjukan Tari Barong.',
      },
      {
        day: '12.00 WITA',
        title: 'Ubud & Terasering Tegalalang',
        detail:
          'Makan siang dengan pemandangan lembah hijau dan eksplorasi pasar seni Ubud.',
      },
      {
        day: '17.30 WITA',
        title: 'Sunset Dinner Jimbaran',
        detail:
          'Menutup perjalanan dengan makan malam di tepi pantai sebelum diantar kembali ke hotel.',
      },
    ],
    included: [
      'Transportasi AC pribadi + BBM & driver',
      'Tiket masuk seluruh objek wisata & pertunjukan tari',
      '1x makan siang & 1x makan malam sunset',
      'Tour guide lokal berbahasa Indonesia/Inggris',
    ],
    excluded: [
      'Pengeluaran pribadi & oleh-oleh',
      'Tip sukarela untuk guide/driver',
    ],
    tips: [
      'Gunakan pakaian sopan (atau kain sarung yang disediakan) saat memasuki area pura.',
      'Siapkan kamera dengan baterai penuh untuk spot foto di Tegalalang.',
    ],
    price: 2093300,
    image: './assets/destination2.jpg',
    lat: -8.5069,
    lng: 115.2625,
    city: 'Bali',
    duration: '1 Hari Penuh',
    rating: 4.9,
    reviewCount: 218,
    badge: 'Terlaris',
    meetingPoint: 'Lobi Hotel (Kuta / Seminyak / Ubud)',
    bestTime: 'April – Oktober',
    defaultReviews: [
      {
        id: 'rev-d1',
        author: 'Aulia Rahman',
        rating: 5,
        comment:
          'Guidenya ramah banget dan pengetahuannya soal budaya Bali dalem. Worth every penny!',
        date: '03 Nov 2025',
      },
      {
        id: 'rev-d2',
        author: 'Kevin Wijaya',
        rating: 5,
        comment:
          'Cocok buat yang baru pertama ke Bali bareng keluarga. Jadwalnya santai tapi padat.',
        date: '19 Okt 2025',
      },
    ],
  },
  {
    slug: 'komodo',
    title: 'Sailing Pulau Komodo',
    category: 'Pantai',
    quotaLeft: 4,
    accessToMeetingPoint: [
      'Berjarak 10 menit menggunakan taksi bandara/ojek online dari Bandara Komodo (LBJ) ke Pelabuhan Labuan Bajo.',
      'Tersedia penjemputan gratis dari hotel area pusat Labuan Bajo pukul 08.30 WITA.',
    ],
    summary:
      'Berlayar menyusuri Taman Nasional Komodo, snorkeling di Pink Beach, trekking Pulau Padar, dan bertemu komodo langsung.',
    editorialIntro: [
      'Labuan Bajo adalah gerbang menuju salah satu keajaiban alam paling dramatis di Indonesia. Dengan kapal phinisi modern, Anda akan berlayar melintasi perairan biru jernih Taman Nasional Komodo.',
      'Setiap perhentian menawarkan pengalaman berbeda: mendaki puncak Pulau Padar saat fajar, berenang bersama ikan tropis di Pink Beach, hingga berjalan berdampingan dengan komodo di habitat aslinya bersama ranger resmi.',
    ],
    location:
      'Pelabuhan Labuan Bajo, Manggarai Barat, Nusa Tenggara Timur (Taman Nasional Komodo).',
    highlights: [
      'Sunrise trekking di puncak ikonik Pulau Padar.',
      'Snorkeling di Pink Beach & Manta Point.',
      'Trekking aman bersama ranger di Pulau Komodo / Rinca.',
    ],
    itinerary: [
      {
        day: 'Hari 1',
        title: 'Pulau Kelor & Pulau Kalong',
        detail:
          'Berkumpul di Pelabuhan Labuan Bajo pukul 09.30 WITA, berlayar ke Pulau Kelor untuk snorkeling dan menikmati sunset ribuan kelelawar di Pulau Kalong.',
      },
      {
        day: 'Hari 2',
        title: 'Pulau Padar, Pink Beach & Komodo',
        detail:
          'Trekking pagi di Pulau Padar, lanjut bermain air di Pink Beach, lalu bertemu komodo di Pulau Komodo.',
      },
      {
        day: 'Hari 3',
        title: 'Taka Makassar & Kembali ke Bajo',
        detail:
          'Snorkeling terakhir di Taka Makassar dan Manta Point sebelum sandar kembali di Labuan Bajo.',
      },
    ],
    included: [
      'Kabin AC kapal phinisi 3H2M',
      'Makan 3x sehari + kopi/teh & snack di kapal',
      'Peralatan snorkeling & pelampung',
      'Dokumentasi drone & kamera underwater',
    ],
    excluded: [
      'Tiket pesawat ke Labuan Bajo (LBJ)',
      'Tiket masuk Taman Nasional Komodo (bayar di lokasi)',
    ],
    tips: [
      'Bawa obat anti-mabuk laut jika baru pertama kali menginap di atas kapal.',
      'Gunakan sunblock yang ramah terumbu karang (reef-safe).',
    ],
    price: 3223800,
    image: './assets/destination3.jpg',
    lat: -8.5892,
    lng: 119.4917,
    city: 'Labuan Bajo',
    duration: '3 Hari 2 Malam',
    rating: 4.9,
    reviewCount: 305,
    badge: 'Bucket List',
    meetingPoint: 'Pelabuhan Labuan Bajo',
    bestTime: 'Mei – September',
    defaultReviews: [
      {
        id: 'rev-k1',
        author: 'Siti Rahma',
        rating: 5,
        comment:
          'Kapalnya bersih, makanannya enak, dan kru kapal sangat membantu saat snorkeling.',
        date: '28 Okt 2025',
      },
    ],
  },
  {
    slug: 'pulau-pari',
    title: 'Sehari di Pulau Pari',
    category: 'Pantai',
    quotaLeft: 12,
    accessToMeetingPoint: [
      'Naik TransJakarta Koridor 5 atau KRL menuju Stasiun Jakarta Kota, lanjut ojek online ke Dermaga 16 Marina Ancol.',
      'Kumpul di Dermaga 16 pukul 07.00 WIB untuk registrasi kapal cepat.',
    ],
    summary:
      'Escape singkat dari hiruk-pikuk Jakarta ke pantai pasir putih, air jernih, dan snorkeling di Kepulauan Seribu.',
    editorialIntro: [
      'Tidak perlu cuti panjang atau tiket pesawat untuk menikmati laut biru jernih. Hanya sekitar 1,5 jam perjalanan kapal cepat dari Dermaga Marina Ancol, Pulau Pari menawarkan ketenangan pulau tropis.',
      'Dengan Pantai Pasir Perawan yang terkenal dangkal dan tenang, trip satu hari ini pas untuk pekerja maupun mahasiswa Jabodetabek yang butuh penyegaran akhir pekan.',
    ],
    location:
      'Pulau Pari, Kepulauan Seribu Selatan, DKI Jakarta — keberangkatan dari Dermaga Marina Ancol.',
    highlights: [
      'Hopping island & snorkeling di Bintang Rama.',
      'Bersantai di Pantai Pasir Perawan & bersepeda keliling pulau.',
      'Dokumentasi foto bawah air menggunakan kamera aksi.',
    ],
    itinerary: [
      {
        day: '07.30 WIB',
        title: 'Keberangkatan dari Marina Ancol',
        detail:
          'Registrasi peserta dan perjalanan speedboat menuju Pulau Pari.',
      },
      {
        day: '10.00 WIB',
        title: 'Snorkeling & Hopping Island',
        detail:
          'Menjelajahi spot terumbu karang dan makan siang ikan bakar khas pulau.',
      },
      {
        day: '15.00 WIB',
        title: 'Pantai Pasir Perawan & Pulang',
        detail:
          'Bersepeda santai menikmati sore sebelum kapal kembali ke Jakarta pukul 16.00 WIB.',
      },
    ],
    included: [
      'Tiket kapal cepat PP Marina Ancol – Pulau Pari',
      'Alat snorkeling & kapal jelajah',
      '1x makan siang & sewa sepeda',
    ],
    excluded: [
      'Tiket masuk kawasan Ancol',
      'Pengeluaran pribadi di pulau',
    ],
    tips: [
      'Datang minimal 30 menit sebelum kapal berangkat agar tidak tertinggal.',
      'Siapkan baju ganti dan dry bag untuk menyimpan ponsel.',
    ],
    price: 180000,
    image: './assets/destination4.jpg',
    lat: -5.8576,
    lng: 106.6186,
    city: 'Jakarta',
    duration: '1 Hari (One Day Trip)',
    rating: 4.7,
    reviewCount: 189,
    badge: 'Hemat Akhir Pekan',
    meetingPoint: 'Dermaga 16 Marina Ancol',
    bestTime: 'April – November',
    defaultReviews: [
      {
        id: 'rev-p1',
        author: 'Fajar Nugroho',
        rating: 5,
        comment:
          'Murah meriah tapi berasa liburan jauh! Airnya bening banget pas pagi.',
        date: '11 Nov 2025',
      },
    ],
  },
  {
    slug: 'merbabu',
    title: 'Trip Pendakian Gunung Merbabu',
    category: 'Gunung',
    quotaLeft: 5,
    accessToMeetingPoint: [
      'Dari Stasiun Solo Balapan atau Terminal Boyolali, lanjut travel/shuttle menuju Basecamp Selo (~1,5 jam).',
      'Tersedia koordinasi carpool sesama peserta open-trip dari Yogyakarta & Solo.',
    ],
    summary:
      'Nikmati sabana luas dan lautan awan Gunung Merbabu via jalur Suwanting atau Selo dengan logistik lengkap.',
    editorialIntro: [
      'Gunung Merbabu (3.145 mdpl) dikenal sebagai salah satu gunung dengan jalur sabana terindah di Pulau Jawa. Dari pos ke pos, pendaki disuguhi padang rumput keemasan dan siluet gagah Gunung Merapi di seberangnya.',
      'Paket pendakian ini sudah mengatur perizinan simaksi, tenda, porter tim, hingga makanan hangat di camp sehingga Anda bisa fokus menikmati perjalanan dengan aman.',
    ],
    location:
      'Taman Nasional Gunung Merbabu, Jawa Tengah (Basecamp Selo, Boyolali).',
    highlights: [
      'Pemandangan sabana 1 & sabana 2 yang ikonik.',
      'Golden sunrise dari Puncak Kenteng Songo (3.142 mdpl).',
      'Logistik makan hangat, tenda, dan pemandu gunung bersertifikat.',
    ],
    itinerary: [
      {
        day: 'Hari 1',
        title: 'Basecamp Selo – Pos 3 Sabana 1',
        detail:
          'Briefing, cek perlengkapan, dan pendakian santai selama 5–6 jam menuju area camp Sabana 1.',
      },
      {
        day: 'Hari 2',
        title: 'Summit Attack & Turun Basecamp',
        detail:
          'Pendakian puncak pukul 03.30 WIB untuk mengejar sunrise, sarapan di camp, lalu turun kembali ke basecamp.',
      },
    ],
    included: [
      'Simaksi resmi Taman Nasional Gunung Merbabu',
      'Tenda, matras, & perlengkapan masak tim',
      'Makan 3x selama pendakian + air mineral',
      'Guide & porter logistik',
    ],
    excluded: [
      'Sleeping bag & jaket pribadi',
      'Transportasi menuju Basecamp Selo',
    ],
    tips: [
      'Lakukan latihan kardio ringan 2 minggu sebelum mendaki.',
      'Wajib membawa jaket windproof, sarung tangan, dan headlamp.',
    ],
    price: 450000,
    image: './assets/destination5.jpg',
    lat: -7.4547,
    lng: 110.4404,
    city: 'Jawa Tengah',
    duration: '2 Hari 1 Malam',
    rating: 4.9,
    reviewCount: 164,
    badge: 'Favorit Alam',
    meetingPoint: 'Basecamp Merbabu Selo, Boyolali',
    bestTime: 'Mei – September',
    defaultReviews: [
      {
        id: 'rev-mb1',
        author: 'Rizky Ramadhan',
        rating: 5,
        comment:
          'Makanannya enak banget di atas gunung, tendanya juga kokoh meski angin kencang.',
        date: '02 Okt 2025',
      },
    ],
  },
];

export function formatRupiah(amount: number): string {
  return `IDR ${amount.toLocaleString('id-ID')}`;
}
