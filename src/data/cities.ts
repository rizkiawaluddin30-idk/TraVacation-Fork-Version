export interface City {
  id: number;
  slug: string;
  name: string;
  shortName: string;
  province: string;
  description: string;
  image: string;
  lat: number;
  lng: number;
}

export interface Destination {
  id: number;
  cityId: number;
  name: string;
  description: string;
  category: 'Alam' | 'Budaya';
  openHours: string;
  ticketPrice: number;
  photo: string;
  lat: number;
  lng: number;
}

export interface TourGuide {
  id: number;
  destinationId: number;
  cityId: number;
  name: string;
  phone: string;
  rate: number;
}

export const cities: City[] = [
  {
    id: 3,
    slug: 'bali',
    name: 'Bali',
    shortName: 'Bali',
    province: 'Bali',
    description: 'Pulau dengan pantai indah, budaya unik, dan kuliner khas.',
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
    description:
      'Kota yang terkenal dengan budaya dan situs bersejarahnya, seperti Candi Borobudur dan Prambanan.',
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
    description:
      'Kota dengan udara sejuk dan destinasi wisata alam serta budaya yang kaya.',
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
    description:
      'Ibu kota negara Indonesia, terkenal dengan gedung-gedung tinggi dan pusat perbelanjaan.',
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
    description: 'Kota di Jawa Timur yang terkenal dengan wisata alam dan sejarahnya.',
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
    category: 'Alam',
    openHours: '08:00 - 18:00',
    ticketPrice: 100000,
    photo: './assets/images/ancol.jpg',
    lat: -6.1225,
    lng: 106.8315,
  },
  {
    id: 2,
    cityId: 1,
    name: 'Kota Tua',
    description:
      'Area bersejarah di Jakarta dengan banyak bangunan kolonial Belanda.',
    category: 'Budaya',
    openHours: '24 Jam',
    ticketPrice: 400000,
    photo: './assets/images/kotu.jpg',
    lat: -6.1352,
    lng: 106.8133,
  },
  {
    id: 4,
    cityId: 2,
    name: 'Tangkuban Perahu',
    description: 'Gunung berapi yang masih aktif dengan pemandangan yang indah.',
    category: 'Alam',
    openHours: '08:00 - 17:00',
    ticketPrice: 200000,
    photo: './assets/images/sangkuriang.jpg',
    lat: -6.7596,
    lng: 107.6098,
  },
  {
    id: 5,
    cityId: 2,
    name: 'Museum Asia Afrika',
    description:
      'Museum yang menyimpan sejarah penting tentang Konferensi Asia Afrika.',
    category: 'Budaya',
    openHours: '09:00 - 16:00',
    ticketPrice: 30000,
    photo: './assets/images/asiafrika.jpg',
    lat: -6.9211,
    lng: 107.6096,
  },
  {
    id: 7,
    cityId: 3,
    name: 'Pantai Pandawa',
    description: 'Pantai indah di Bali yang dikelilingi tebing-tebing tinggi.',
    category: 'Alam',
    openHours: '07:00 - 18:00',
    ticketPrice: 100000,
    photo: './assets/images/pandawa.jpg',
    lat: -8.8453,
    lng: 115.1872,
  },
  {
    id: 8,
    cityId: 3,
    name: 'Uluwatu',
    description:
      'Pura yang terletak di tebing dengan pemandangan laut yang menakjubkan.',
    category: 'Budaya',
    openHours: '06:00 - 18:00',
    ticketPrice: 30000,
    photo: './assets/images/uluwatu.jpg',
    lat: -8.8291,
    lng: 115.0849,
  },
  {
    id: 10,
    cityId: 4,
    name: 'Candi Borobudur',
    description:
      'Candi Buddha terbesar dan terkenal yang terletak di Magelang, dekat Yogyakarta.',
    category: 'Budaya',
    openHours: '06:00 - 17:00',
    ticketPrice: 50000,
    photo: './assets/images/borobudur.jpg',
    lat: -7.6079,
    lng: 110.2038,
  },
  {
    id: 11,
    cityId: 4,
    name: 'Gunung Merapi',
    description:
      'Gunung berapi yang aktif dan populer untuk pendakian dan wisata alam di Yogyakarta.',
    category: 'Alam',
    openHours: '24 Jam',
    ticketPrice: 100000,
    photo: './assets/images/merapi.jpg',
    lat: -7.5407,
    lng: 110.4457,
  },
  {
    id: 13,
    cityId: 5,
    name: 'Gunung Bromo',
    description:
      'Gunung berapi yang terkenal dengan keindahan matahari terbitnya.',
    category: 'Alam',
    openHours: '03:00 - 17:00',
    ticketPrice: 200000,
    photo: './assets/images/bromo.jpg',
    lat: -7.9425,
    lng: 112.953,
  },
  {
    id: 14,
    cityId: 5,
    name: 'Jatim Park 2',
    description:
      'Taman hiburan dengan berbagai atraksi menarik dan edukatif.',
    category: 'Budaya',
    openHours: '08:00 - 17:00',
    ticketPrice: 120000,
    photo: './assets/images/jatimpark.jpg',
    lat: -7.8888,
    lng: 112.5296,
  },
];

export const tourGuides: TourGuide[] = [
  { id: 1, destinationId: 1, cityId: 1, name: 'Rudi Santoso', phone: '081234567890', rate: 100000 },
  { id: 2, destinationId: 2, cityId: 1, name: 'Lina Aulia', phone: '081234567891', rate: 120000 },
  { id: 4, destinationId: 4, cityId: 2, name: 'Andri Setiawan', phone: '081234567893', rate: 150000 },
  { id: 5, destinationId: 5, cityId: 2, name: 'Siti Nurhaliza', phone: '081234567894', rate: 150000 },
  { id: 7, destinationId: 7, cityId: 3, name: 'Wayan Sujana', phone: '081234567896', rate: 200000 },
  { id: 8, destinationId: 8, cityId: 3, name: 'Made Prabawa', phone: '081234567897', rate: 200000 },
  { id: 10, destinationId: 10, cityId: 4, name: 'Dian Prasetyo', phone: '081234567899', rate: 200000 },
  { id: 11, destinationId: 11, cityId: 4, name: 'Joko Sulistyo', phone: '081234567900', rate: 200000 },
  { id: 13, destinationId: 13, cityId: 5, name: 'Agus Hermawan', phone: '081234567902', rate: 300000 },
  { id: 14, destinationId: 14, cityId: 5, name: 'Rina Saputri', phone: '081234567903', rate: 150000 },
];
