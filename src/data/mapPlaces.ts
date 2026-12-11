import { cities, destinations } from './cities';
import { formatRupiah, packages } from './packages';

export type PlaceCategory = 'wisata' | 'hotel' | 'restoran';

export interface MapPlace {
  id: string;
  name: string;
  city: string;
  category: PlaceCategory;
  description: string;
  lat: number;
  lng: number;
  image?: string;
  priceLabel?: string;
  link?: string;
}

const wisataDestinations: MapPlace[] = destinations.map((d) => {
  const city = cities.find((c) => c.id === d.cityId);
  return {
    id: `dest-${d.id}`,
    name: d.name,
    city: city?.name ?? 'Indonesia',
    category: 'wisata',
    description: d.description,
    lat: d.lat,
    lng: d.lng,
    image: d.photo,
    priceLabel: formatRupiah(d.ticketPrice),
    link: city ? `#/kota/${city.slug}` : undefined,
  };
});

const wisataPackages: MapPlace[] = packages.map((p) => ({
  id: `pkg-${p.slug}`,
  name: p.title,
  city: p.city,
  category: 'wisata',
  description: p.summary,
  lat: p.lat,
  lng: p.lng,
  image: p.image,
  priceLabel: formatRupiah(p.price),
  link: `#/paket/${p.slug}`,
}));

const hotelsAndRestaurants: MapPlace[] = [
  {
    id: 'hotel-jkt',
    name: 'Hotel Indonesia Kempinski',
    city: 'Jakarta',
    category: 'hotel',
    description: 'Hotel ikonik di kawasan Bundaran HI, pusat Kota Jakarta.',
    lat: -6.1956,
    lng: 106.8229,
    priceLabel: 'Mulai IDR 2.400.000/malam',
  },
  {
    id: 'hotel-bdg',
    name: 'The Trans Luxury Hotel Bandung',
    city: 'Bandung',
    category: 'hotel',
    description: 'Hotel bintang 5 yang terhubung dengan Trans Studio Bandung.',
    lat: -6.9255,
    lng: 107.6365,
    priceLabel: 'Mulai IDR 1.850.000/malam',
  },
  {
    id: 'hotel-bali',
    name: 'The Mulia Resort Nusa Dua',
    city: 'Bali',
    category: 'hotel',
    description: 'Resor tepi pantai mewah di kawasan Nusa Dua, Bali.',
    lat: -8.8172,
    lng: 115.2216,
    priceLabel: 'Mulai IDR 3.900.000/malam',
  },
  {
    id: 'hotel-jogja',
    name: 'Hotel Tentrem Yogyakarta',
    city: 'Yogyakarta',
    category: 'hotel',
    description: 'Hotel elegan bernuansa budaya Jawa di pusat Yogyakarta.',
    lat: -7.7736,
    lng: 110.3687,
    priceLabel: 'Mulai IDR 1.600.000/malam',
  },
  {
    id: 'hotel-mlg',
    name: 'Hotel Tugu Malang',
    city: 'Malang',
    category: 'hotel',
    description: 'Hotel butik bersejarah dengan koleksi seni antik Nusantara.',
    lat: -7.9775,
    lng: 112.6339,
    priceLabel: 'Mulai IDR 1.350.000/malam',
  },
  {
    id: 'resto-jkt',
    name: 'Cafe Batavia Kota Tua',
    city: 'Jakarta',
    category: 'restoran',
    description: 'Restoran klasik di gedung kolonial menghadap Taman Fatahillah.',
    lat: -6.1345,
    lng: 106.8128,
    priceLabel: 'Rata-rata IDR 150.000/orang',
  },
  {
    id: 'resto-bdg',
    name: 'Braga Permai',
    city: 'Bandung',
    category: 'restoran',
    description: 'Restoran legendaris di Jalan Braga sejak era kolonial.',
    lat: -6.9178,
    lng: 107.6095,
    priceLabel: 'Rata-rata IDR 95.000/orang',
  },
  {
    id: 'resto-bali',
    name: 'Bebek Bengil Ubud',
    city: 'Bali',
    category: 'restoran',
    description: 'Restoran khas Bali terkenal dengan menu bebek goreng renyah.',
    lat: -8.5162,
    lng: 115.2653,
    priceLabel: 'Rata-rata IDR 140.000/orang',
  },
  {
    id: 'resto-jogja',
    name: 'Gudeg Yu Djum Wijilan',
    city: 'Yogyakarta',
    category: 'restoran',
    description: 'Kuliner gudeg legendaris khas Yogyakarta di kawasan Wijilan.',
    lat: -7.8045,
    lng: 110.3672,
    priceLabel: 'Rata-rata IDR 45.000/orang',
  },
  {
    id: 'resto-mlg',
    name: 'Toko Oen Malang',
    city: 'Malang',
    category: 'restoran',
    description: 'Restoran dan kedai es krim klasik bernuansa tempo dulu.',
    lat: -7.9794,
    lng: 112.6305,
    priceLabel: 'Rata-rata IDR 75.000/orang',
  },
];

export const mapPlaces: MapPlace[] = [
  ...wisataDestinations,
  ...wisataPackages,
  ...hotelsAndRestaurants,
];
