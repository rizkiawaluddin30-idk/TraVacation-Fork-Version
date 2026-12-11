import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  Calculator,
  Camera,
  Home,
  Hotel,
  MapPin,
  Search,
  Utensils,
} from 'lucide-react';
import { MapPlace, mapPlaces, PlaceCategory } from '../data/mapPlaces';

type FilterType = 'all' | PlaceCategory;

const categoryColors: Record<PlaceCategory, string> = {
  wisata: '#0ea5e9',
  hotel: '#10b981',
  restoran: '#f59e0b',
};

export function MapPage() {
  const [searchParams] = useSearchParams();
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const markerMapRef = useRef<Record<string, L.CircleMarker>>({});

  const [filter, setFilter] = useState<FilterType>('all');
  const [query, setQuery] = useState(() => searchParams.get('q') ?? '');

  const filteredPlaces = useMemo(() => {
    const q = query.trim().toLowerCase();
    return mapPlaces.filter((place) => {
      const matchCat = filter === 'all' || place.category === filter;
      const matchQuery =
        !q ||
        place.name.toLowerCase().includes(q) ||
        place.city.toLowerCase().includes(q) ||
        place.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [filter, query]);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current).setView([-7.25, 110.5], 6);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    markersLayerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      markersLayerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const layer = markersLayerRef.current;
    if (!layer) return;
    layer.clearLayers();
    markerMapRef.current = {};

    filteredPlaces.forEach((place) => {
      const marker = L.circleMarker([place.lat, place.lng], {
        radius: 9,
        fillColor: categoryColors[place.category],
        color: '#ffffff',
        weight: 2,
        opacity: 1,
        fillOpacity: 0.92,
      });

      const detailBtn = place.link
        ? `<a href="${place.link}" style="display:inline-block;margin-top:8px;color:#0284c7;font-weight:600;text-decoration:none;">Lihat Detail →</a>`
        : '';

      const popupHtml = `
        <div style="color:#0f172a;min-width:200px;font-family:Inter,sans-serif;">
          <strong style="font-size:14px;">${place.name}</strong>
          <div style="font-size:12px;color:#475569;margin:2px 0 6px;">${place.city} · ${place.category.toUpperCase()}</div>
          <div style="font-size:12.5px;line-height:1.45;">${place.description}</div>
          ${place.priceLabel ? `<div style="margin-top:6px;font-weight:600;font-size:12px;color:#0284c7;">${place.priceLabel}</div>` : ''}
          ${detailBtn}
        </div>
      `;
      marker.bindPopup(popupHtml);
      marker.addTo(layer);
      markerMapRef.current[place.id] = marker;
    });

    if (searchParams.get('q') && filteredPlaces.length > 0 && mapRef.current) {
      const first = filteredPlaces[0];
      mapRef.current.flyTo([first.lat, first.lng], 12, { duration: 0.8 });
      markerMapRef.current[first.id]?.openPopup();
    }
  }, [filteredPlaces, searchParams]);

  const focusPlace = (place: MapPlace) => {
    if (!mapRef.current) return;
    mapRef.current.flyTo([place.lat, place.lng], 13, { duration: 0.7 });
    markerMapRef.current[place.id]?.openPopup();
  };

  return (
    <div style={{ display: 'flex', width: '100vw', height: '100vh', overflow: 'hidden' }}>
      {/* Left Explorer Sidebar */}
      <aside
        style={{
          width: 340,
          backgroundColor: '#0b1628',
          borderRight: '1px solid rgba(148,163,184,0.16)',
          display: 'flex',
          flexDirection: 'column',
          zIndex: 1001,
          flexShrink: 0,
        }}
      >
        <div
          style={{
            padding: 16,
            borderBottom: '1px solid rgba(148,163,184,0.16)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <strong style={{ fontSize: 16 }}>Peta Eksplorasi</strong>
          <div style={{ display: 'flex', gap: 10 }}>
            <Link to="/" title="Beranda" className="icon-badge-btn">
              <Home size={17} />
            </Link>
            <Link to="/kalkulator" title="Kalkulator" className="icon-badge-btn">
              <Calculator size={17} />
            </Link>
          </div>
        </div>

        <div style={{ padding: 14, borderBottom: '1px solid rgba(148,163,184,0.12)' }}>
          <div style={{ position: 'relative', marginBottom: 10 }}>
            <Search
              size={16}
              color="#94a3b8"
              style={{ position: 'absolute', left: 12, top: 11 }}
            />
            <input
              type="text"
              className="input-field"
              style={{ paddingLeft: 36 }}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && filteredPlaces[0]) {
                  focusPlace(filteredPlaces[0]);
                }
              }}
              placeholder="Cari lokasi atau kota..."
            />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {(
              [
                { key: 'all', label: 'Semua', icon: null },
                { key: 'wisata', label: 'Wisata', icon: <Camera size={13} /> },
                { key: 'hotel', label: 'Hotel', icon: <Hotel size={13} /> },
                { key: 'restoran', label: 'Restoran', icon: <Utensils size={13} /> },
              ] as const
            ).map((pill) => (
              <button
                key={pill.key}
                type="button"
                className={`city-tab ${filter === pill.key ? 'active' : ''}`}
                style={{
                  padding: '6px 10px',
                  fontSize: 12,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                }}
                onClick={() => setFilter(pill.key)}
              >
                {pill.icon}
                {pill.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: 10 }}>
          {filteredPlaces.map((place) => (
            <button
              key={place.id}
              type="button"
              onClick={() => focusPlace(place)}
              style={{
                width: '100%',
                textAlign: 'left',
                backgroundColor: '#112240',
                border: '1px solid rgba(148,163,184,0.14)',
                borderRadius: 10,
                padding: 12,
                marginBottom: 8,
                cursor: 'pointer',
                color: '#f8fafc',
                fontFamily: 'inherit',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 4,
                }}
              >
                <strong style={{ fontSize: 14 }}>{place.name}</strong>
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    backgroundColor: categoryColors[place.category],
                    flexShrink: 0,
                  }}
                />
              </div>
              <div style={{ fontSize: 12, color: '#94a3b8' }}>
                <MapPin size={11} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                {place.city}
                {place.priceLabel ? ` · ${place.priceLabel}` : ''}
              </div>
            </button>
          ))}
        </div>
      </aside>

      {/* Map Canvas */}
      <div ref={mapContainerRef} style={{ flex: 1, height: '100%' }} />
    </div>
  );
}
