export interface TravelPackage {
  slug: string;
  title: string;
  summary: string;
  location: string;
  highlights: string[];
  price: number;
  image: string;
  lat: number;
  lng: number;
  city: string;
}

export const packages: TravelPackage[] = [
  {
    slug: 'mandalika',
    title: 'Tiket Weekend Sirkuit Mandalika',
    summary:
      'Nikmati akhir pekan dengan menyaksikan balap motor internasional Grand Prix Pertamina Indonesia di Sirkuit Pertamina Mandalika.',
    location:
      'Sirkuit Pertamina Mandalika, terletak di kawasan Mandalika, Nusa Tenggara Barat, merupakan destinasi balap internasional yang menjadi kebanggaan Indonesia. Dengan pemandangan pantai eksotis dan fasilitas berkelas dunia, Sirkuit Mandalika menawarkan pengalaman unik bagi pecinta motorsport.',
    highlights: [
      'Balapan Grand Prix Pertamina Indonesia.',
      'Pengalaman menonton dari tribun dengan pemandangan pantai.',
      'Stand makanan dan suvenir eksklusif.',
    ],
    price: 250000,
    image: './assets/destination1.jpg',
    lat: -8.8955,
    lng: 116.3046,
    city: 'Lombok',
  },
  {
    slug: 'dewata',
    title: 'Desa Budaya Dewata',
    summary:
      'Punya rencana ke Bali, tapi belum yakin destinasi mana saja yang mau kamu datangi? Ikut tur ini, Yuk! Tanpa repot, kamu akan diantar menjelajahi cantiknya Pulau Dewata.',
    location:
      'Desa Budaya Dewata terletak di Bali, yang menawarkan pengalaman budaya yang kaya dan pemandangan alam yang memukau. Nikmati suasana tradisional Bali, dengan berbagai kegiatan seni, tari, dan kerajinan tangan yang dapat Anda nikmati.',
    highlights: [
      'Tur budaya Bali, mencakup seni tari dan kerajinan tangan.',
      'Wisata alam dengan pemandangan sawah terasering dan pegunungan Bali.',
      'Pengalaman makan malam khas Bali dengan pemandangan sunset.',
    ],
    price: 2093300,
    image: './assets/destination2.jpg',
    lat: -8.5069,
    lng: 115.2625,
    city: 'Bali',
  },
  {
    slug: 'komodo',
    title: 'Sailing Pulau Komodo',
    summary:
      'Yuk, menjelajahi pulau Komodo di Labuan Bajo. Di sana kamu akan diajak snorkeling melihat keindahan terumbu karangnya yang masih alami, menikmati sunset yang menakjubkan, dan melihat secara langsung Komodo, di Pulau Komodo!',
    location:
      'Pulau Komodo terletak di Labuan Bajo, Nusa Tenggara Timur. Terkenal dengan keberadaan komodo, serta terumbu karang yang indah, pulau ini menawarkan pengalaman luar biasa bagi para penyelam, pecinta alam, dan para petualang yang ingin menikmati keindahan alam yang luar biasa.',
    highlights: [
      'Snorkeling di perairan jernih dengan terumbu karang yang indah.',
      'Melihat komodo secara langsung di Pulau Komodo.',
      'Menikmati pemandangan sunset yang memukau di Labuan Bajo.',
    ],
    price: 3223800,
    image: './assets/destination3.jpg',
    lat: -8.5892,
    lng: 119.4917,
    city: 'Labuan Bajo',
  },
  {
    slug: 'pulau-pari',
    title: 'Sehari di Pulau Pari',
    summary:
      'Buat kamu orang Jabodetabek yang jenuh sama perkotaan, yuk nyeberang sebentar ke Pulau Pari! Kamu bisa menikmati pantai berpasir putih, air laut yang jernih, sampai kenalan sama penghuni laut di sana. Yuk, ikutan!',
    location:
      'Pulau Pari, terletak di Kepulauan Seribu, DKI Jakarta, adalah destinasi yang sempurna untuk escape dari hiruk-pikuk perkotaan. Dengan keindahan pantai berpasir putih dan air laut yang jernih, pulau ini menjadi tempat yang pas untuk relaksasi dan menikmati alam.',
    highlights: [
      'Menikmati pantai berpasir putih dan air laut jernih.',
      'Snorkeling dan menjelajahi keindahan bawah laut.',
      'Mengunjungi penangkaran ikan dan menikmati keindahan alam sekitar.',
    ],
    price: 180000,
    image: './assets/destination4.jpg',
    lat: -5.8576,
    lng: 106.6186,
    city: 'Jakarta',
  },
  {
    slug: 'merbabu',
    title: 'Trip Pendakian Gunung Merbabu',
    summary:
      'Yuk, jelajahi Gunung Merbabu untuk lihat keindahan dan hirup udara segar pegunungan sambil mendaki! Perjalanan ini dijamin bikin kamu nyaman karena urusan transportasi dan makan sudah diatur. Kamu tinggal menikmati suasana dan pengalamannya. Yuk, pesan sekarang!',
    location:
      'Gunung Merbabu, yang terletak di Jawa Tengah, merupakan salah satu gunung yang populer untuk pendakian di Indonesia. Dengan pemandangan alam yang memukau dan udara pegunungan yang sejuk, Merbabu menawarkan pengalaman pendakian yang memuaskan bagi para pencinta alam.',
    highlights: [
      'Perjalanan pendakian dengan pemandangan spektakuler sepanjang jalur.',
      'Menikmati udara segar pegunungan dan panorama alam dari puncak.',
      'Transportasi dan makan sudah diatur, jadi kamu tinggal fokus menikmati perjalanan.',
    ],
    price: 450000,
    image: './assets/destination5.jpg',
    lat: -7.4547,
    lng: 110.4404,
    city: 'Jawa Tengah',
  },
];

export function formatRupiah(amount: number): string {
  return `IDR ${amount.toLocaleString('id-ID')}`;
}
