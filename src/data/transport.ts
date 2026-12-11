export interface TransportItem {
  id: number;
  type: string;
  name: string;
  description: string;
  price: number;
  city: string;
  photo: string;
}

export const transportCities = [
  'Jakarta',
  'Bandung',
  'Bali',
  'Yogyakarta',
  'Malang',
] as const;

export const transports: TransportItem[] = [
  {
    id: 1,
    type: 'Bus',
    name: 'TransJakarta',
    description:
      'Transportasi umum dengan jalur khusus yang menghubungkan berbagai area di Jakarta.',
    price: 3500,
    city: 'Jakarta',
    photo: './assets/images/transjakarta.jpg',
  },
  {
    id: 2,
    type: 'Angkutan Umum',
    name: 'JakLingko',
    description:
      'Layanan transportasi terintegrasi di Jakarta yang mencakup berbagai moda seperti mikrolet, angkot, dan bus kecil.',
    price: 0,
    city: 'Jakarta',
    photo: './assets/images/jaklingko.jpg',
  },
  {
    id: 3,
    type: 'Ojek Online',
    name: 'Gojek, Grab, dll',
    description:
      'Layanan ojek online yang mudah dipesan melalui aplikasi, sangat praktis untuk berkeliling kota.',
    price: 20000,
    city: 'All',
    photo: './assets/images/gojek.jpg',
  },
  {
    id: 4,
    type: 'KRL Commuter Line',
    name: 'Kereta Commuter Line',
    description:
      'Kereta rel listrik yang menghubungkan Jakarta dengan kota-kota di sekitarnya seperti Bogor, Depok, Tangerang, dan Bekasi.',
    price: 5000,
    city: 'Jakarta',
    photo: './assets/images/commuterline.jpg',
  },
  {
    id: 5,
    type: 'MRT Jakarta',
    name: 'MRT Jakarta',
    description:
      'Moda Raya Terpadu yang menghubungkan wilayah selatan dan pusat Jakarta.',
    price: 14000,
    city: 'Jakarta',
    photo: './assets/images/mrt.jpg',
  },
  {
    id: 6,
    type: 'LRT Jakarta',
    name: 'LRT Jakarta',
    description:
      'Light Rail Transit yang melayani rute Kelapa Gading - Velodrome.',
    price: 5000,
    city: 'Jakarta',
    photo: './assets/images/lrt.jpg',
  },
  {
    id: 7,
    type: 'Kereta Api',
    name: 'KAI (Kereta Api Indonesia)',
    description:
      'Kereta api antarkota yang menghubungkan Jakarta dengan berbagai kota besar di Indonesia seperti Bandung, Surabaya, dan Yogyakarta.',
    price: 150000,
    city: 'All',
    photo: './assets/images/kai.jpg',
  },
  {
    id: 9,
    type: 'Angkot',
    name: 'Angkot Bandung',
    description:
      'Transportasi umum yang menjangkau banyak area di dalam kota Bandung.',
    price: 5000,
    city: 'Bandung',
    photo: './assets/images/angkotbdg.jpg',
  },
  {
    id: 10,
    type: 'Rental Kendaraan',
    name: 'Rental Kendaraan Bandung',
    description:
      'Layanan sewa mobil dan motor untuk memudahkan perjalanan wisata di Bandung.',
    price: 300000,
    city: 'Bandung',
    photo: './assets/images/rentkbdg.jpg',
  },
  {
    id: 11,
    type: 'Kereta Api Lokal',
    name: 'Kereta Api Bandung Raya',
    description:
      'Kereta api lokal yang melayani rute Bandung - Padalarang - Cicalengka.',
    price: 5000,
    city: 'Bandung',
    photo: './assets/images/commuterlinebandung.jpeg',
  },
  {
    id: 12,
    type: 'Trans Metro Bandung',
    name: 'TMB',
    description:
      'Bus rapid transit dengan rute yang menghubungkan beberapa area utama di Bandung.',
    price: 5000,
    city: 'Bandung',
    photo: './assets/images/transmetrobandung.jpg',
  },
  {
    id: 13,
    type: 'Bus Wisata',
    name: 'Bandros',
    description:
      'Bus wisata keliling Bandung yang melewati tempat bersejarah dan ikon kota. Rp20.000 untuk sekali jalan dan Rp40.000 untuk tiket terusan.',
    price: 20000,
    city: 'Bandung',
    photo: './assets/images/bandros.jpg',
  },
  {
    id: 14,
    type: 'Bus',
    name: 'Sarbagita',
    description:
      'Bus yang menghubungkan area Bali bagian selatan dengan rute yang luas.',
    price: 3500,
    city: 'Bali',
    photo: './assets/images/sarbagita.jpg',
  },
  {
    id: 15,
    type: 'Taksi',
    name: 'Bali Taxi',
    description:
      'Layanan taksi yang tersedia di berbagai lokasi wisata di Bali.',
    price: 100000,
    city: 'Bali',
    photo: './assets/images/bluebird.jpg',
  },
  {
    id: 16,
    type: 'Rental Kendaraan',
    name: 'Rental Kendaraan Bali',
    description:
      'Layanan sewa mobil dan motor untuk menjelajahi Bali secara mandiri.',
    price: 50000,
    city: 'Bali',
    photo: './assets/images/rentkbl.jpg',
  },
  {
    id: 17,
    type: 'Bus',
    name: 'Trans Metro Dewata',
    description:
      'Keliling Denpasar, Tabanan, Ubud, Gianyar, Sukawati, Banjar Tegal Jaya, dan Sanur dengan Bus Trans Metro Dewata.',
    price: 0,
    city: 'Bali',
    photo: './assets/images/tmd.jpg',
  },
  {
    id: 19,
    type: 'Bus',
    name: 'Trans Jogja',
    description:
      'Bus BRT dengan rute yang mencakup berbagai tempat wisata dan pusat kota Yogyakarta.',
    price: 4000,
    city: 'Yogyakarta',
    photo: './assets/images/tji.jpg',
  },
  {
    id: 20,
    type: 'Kereta Api Lokal',
    name: 'Prameks',
    description:
      'Kereta api lokal yang menghubungkan Yogyakarta dan Solo dengan tarif terjangkau.',
    price: 8000,
    city: 'Yogyakarta',
    photo: './assets/images/kai.jpg',
  },
  {
    id: 21,
    type: 'Becak',
    name: 'Becak Jogja',
    description: 'Transportasi tradisional untuk menikmati kota secara santai.',
    price: 20000,
    city: 'Yogyakarta',
    photo: './assets/images/becak.jpg',
  },
  {
    id: 23,
    type: 'DAMRI',
    name: 'Bus DAMRI',
    description:
      'Layanan bus pemerintah yang melayani rute ke bandara dan kota-kota terdekat.',
    price: 10000,
    city: 'All',
    photo: './assets/images/damri.jpg',
  },
  {
    id: 24,
    type: 'Angkot',
    name: 'Angkot Malang',
    description:
      'Transportasi umum dengan rute yang menjangkau berbagai tempat di Malang.',
    price: 5000,
    city: 'Malang',
    photo: './assets/images/angkotmlg.jpg',
  },
  {
    id: 25,
    type: 'Rental Kendaraan',
    name: 'Rental Kendaraan Malang',
    description:
      'Layanan sewa mobil dan motor untuk memudahkan kunjungan ke destinasi wisata.',
    price: 300000,
    city: 'Malang',
    photo: './assets/images/rentkmlg.jpg',
  },
  {
    id: 26,
    type: 'Bus Wisata',
    name: 'Macyto (Malang City Tour)',
    description:
      'Bus wisata 2 tingkat gratis yang beroperasi di akhir pekan untuk tur keliling Kota Malang.',
    price: 0,
    city: 'Malang',
    photo: './assets/images/macito.jpg',
  },
  {
    id: 27,
    type: 'Kereta Api Lokal',
    name: 'Penataran',
    description:
      'Kereta api lokal yang melayani rute Malang - Surabaya dengan biaya terjangkau.',
    price: 12000,
    city: 'Malang',
    photo: './assets/images/kai.jpg',
  },
  {
    id: 28,
    type: 'Bus',
    name: 'Trans Malang',
    description:
      'Bus rapid transit yang melayani area dalam kota Malang.',
    price: 5000,
    city: 'Malang',
    photo: './assets/images/kwansan.jpg',
  },
  {
    id: 29,
    type: 'DAMRI',
    name: 'Bus DAMRI Malang',
    description:
      'Bus umum pemerintah yang melayani rute jarak jauh di Malang.',
    price: 10000,
    city: 'Malang',
    photo: './assets/images/damri.jpg',
  },
];

export function getTransportByCity(city: string): TransportItem[] {
  return transports.filter((t) => t.city === city || t.city === 'All');
}
