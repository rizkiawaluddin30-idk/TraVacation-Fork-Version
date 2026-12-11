import { cities, destinations } from './cities';
import { formatRupiah, packages } from './packages';

export type PlaceCategory = 'paket' | 'destinasi';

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

const paketPlaces: MapPlace[] = packages.map((p) => ({
  id: `pkg-${p.slug}`,
  name: p.title,
  city: p.city,
  category: 'paket',
  description: p.summary,
  lat: p.lat,
  lng: p.lng,
  image: p.image,
  priceLabel: formatRupiah(p.price),
  link: `#/paket/${p.slug}`,
}));

const destinasiPlaces: MapPlace[] = destinations.map((d) => {
  const city = cities.find((c) => c.id === d.cityId);
  return {
    id: `dest-${d.id}`,
    name: d.name,
    city: city?.name ?? 'Indonesia',
    category: 'destinasi',
    description: d.description,
    lat: d.lat,
    lng: d.lng,
    image: d.photo,
    priceLabel: formatRupiah(d.ticketPrice),
    link: city ? `#/kota/${city.slug}` : undefined,
  };
});

export const mapPlaces: MapPlace[] = [...paketPlaces, ...destinasiPlaces];
