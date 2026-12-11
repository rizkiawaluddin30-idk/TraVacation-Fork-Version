import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Calculator, Camera, Home, Hotel, Search, Utensils } from 'lucide-react';
import { mapPlaces, PlaceCategory } from '../data/mapPlaces';

type FilterType = 'all' | PlaceCategory;

const categoryColors: Record<PlaceCategory, string> = {
  wisata: '#007bff',
  hotel: '#10b981',
  restoran: '#f59e0b',
};

export function MapPage() {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  const [filter, setFilter] = useState<FilterType>('all');
  const [query, setQuery] = useState('');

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

    filteredPlaces.forEach((place) => {
      const marker = L.circleMarker([place.lat, place.lng], {
        radius: 9,
        fillColor: categoryColors[place.category],
        color: '#ffffff',
        weight: 2,
        opacity: 1,
        fillOpacity: 0.9,
      });

      const popupHtml = `
        <div style="color:#0d1c34;min-width:180px;">
          <strong style="font-size:14px;">${place.name}</strong>
          <div style="font-size:12px;color:#475569;margin:2px 0 6px;">${place.city} · ${place.category.toUpperCase()}</div>
          <div style="font-size:12px;line-height:1.4;">${place.description}</div>
        </div>
      `;
      marker.bindPopup(popupHtml);
      marker.addTo(layer);
    });
  }, [filteredPlaces]);

  const handleSearch = () => {
    if (!mapRef.current || filteredPlaces.length === 0) return;
    const first = filteredPlaces[0];
    mapRef.current.flyTo([first.lat, first.lng], 12, { duration: 0.8 });
  };

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh' }}>
      <div
        ref={mapContainerRef}
        style={{ width: '100%', height: '100%' }}
      />

      {/* Floating Search & Filter Pills */}
      <div
        style={{
          position: 'absolute',
          top: 16,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 1000,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          maxWidth: '90vw',
        }}
      >
        <div
          style={{
            display: 'flex',
            backgroundColor: '#ffffff',
            borderRadius: 999,
            overflow: 'hidden',
            boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          }}
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="Cari lokasi atau kota..."
            style={{
              border: 'none',
              outline: 'none',
              padding: '10px 16px',
              width: 230,
              fontSize: 14,
              color: '#0d1c34',
            }}
          />
          <button
            type="button"
            onClick={handleSearch}
            aria-label="Cari"
            style={{
              border: 'none',
              backgroundColor: '#ffffff',
              padding: '0 14px',
              cursor: 'pointer',
              color: '#0d1c34',
            }}
          >
            <Search size={18} />
          </button>
        </div>

        {(
          [
            { key: 'all', label: 'Semua', icon: null },
            {
              key: 'wisata',
              label: 'Destinasi Wisata',
              icon: <Camera size={14} />,
            },
            { key: 'hotel', label: 'Hotel', icon: <Hotel size={14} /> },
            {
              key: 'restoran',
              label: 'Restoran',
              icon: <Utensils size={14} />,
            },
          ] as const
        ).map((pill) => (
          <button
            key={pill.key}
            type="button"
            onClick={() => setFilter(pill.key)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '9px 14px',
              borderRadius: 999,
              border: 'none',
              cursor: 'pointer',
              fontSize: 13,
              fontWeight: 500,
              backgroundColor: filter === pill.key ? '#0d1c34' : '#ffffff',
              color: filter === pill.key ? '#ffffff' : '#0d1c34',
              boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
            }}
          >
            {pill.icon}
            {pill.label}
          </button>
        ))}
      </div>

      {/* Right Compact Sidebar */}
      <aside
        style={{
          position: 'fixed',
          right: 0,
          top: 0,
          height: '100%',
          width: 56,
          backgroundColor: '#0d1c34',
          zIndex: 1001,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          paddingTop: 20,
          gap: 20,
          boxShadow: '-4px 0 12px rgba(0,0,0,0.25)',
        }}
      >
        <Link to="/" title="Beranda" style={{ color: '#ffffff' }}>
          <Home size={24} />
        </Link>
        <Link
          to="/kalkulator"
          title="Kalkulator Wisata"
          style={{ color: '#ffffff' }}
        >
          <Calculator size={24} />
        </Link>
      </aside>
    </div>
  );
}
