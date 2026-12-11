import { useState } from 'react';
import { Search } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { formatRupiah } from '../data/packages';
import { getTransportByCity, transportCities } from '../data/transport';

export function TransportDetailPage() {
  const [selectedCity, setSelectedCity] = useState<string>('Semua');
  const [query, setQuery] = useState('');

  const citiesToRender =
    selectedCity === 'Semua' ? [...transportCities] : [selectedCity];
  const q = query.trim().toLowerCase();

  return (
    <>
      <Navbar />
      <main className="page-main container" style={{ maxWidth: 1020 }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <h1 style={{ marginBottom: 8 }}>Panduan Transportasi Lokal</h1>
          <p style={{ color: '#94a3b8', margin: 0 }}>
            Bandingkan tarif dan jenis transportasi umum maupun sewa kendaraan
            di tiap kota.
          </p>
        </div>

        <div
          style={{
            maxWidth: 420,
            margin: '0 auto 20px',
            position: 'relative',
          }}
        >
          <Search
            size={17}
            color="#94a3b8"
            style={{ position: 'absolute', left: 14, top: 12 }}
          />
          <input
            type="text"
            className="input-field"
            style={{ paddingLeft: 40 }}
            placeholder="Cari nama atau jenis transportasi..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="city-tabs" style={{ justifyContent: 'center' }}>
          <button
            type="button"
            className={`city-tab ${selectedCity === 'Semua' ? 'active' : ''}`}
            onClick={() => setSelectedCity('Semua')}
          >
            Semua Kota
          </button>
          {transportCities.map((city) => (
            <button
              key={city}
              type="button"
              className={`city-tab ${selectedCity === city ? 'active' : ''}`}
              onClick={() => setSelectedCity(city)}
            >
              {city}
            </button>
          ))}
        </div>

        {citiesToRender.map((city) => {
          const items = getTransportByCity(city).filter(
            (t) =>
              !q ||
              t.name.toLowerCase().includes(q) ||
              t.type.toLowerCase().includes(q) ||
              t.description.toLowerCase().includes(q)
          );
          if (items.length === 0) return null;

          return (
            <section key={city} style={{ marginBottom: 36 }}>
              <h2 style={{ marginBottom: 14 }}>{city}</h2>
              <div className="transport-grid">
                {items.map((t) => (
                  <div
                    key={`${city}-${t.id}`}
                    className="content-card"
                    style={{
                      padding: 16,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 10,
                    }}
                  >
                    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                      <img
                        src={t.photo}
                        alt={t.name}
                        style={{
                          width: 60,
                          height: 60,
                          borderRadius: 10,
                          objectFit: 'cover',
                        }}
                      />
                      <div>
                        <h4 style={{ margin: '0 0 4px', fontSize: 16 }}>
                          {t.name}
                        </h4>
                        <span
                          style={{
                            fontSize: 12,
                            padding: '2px 8px',
                            borderRadius: 999,
                            backgroundColor: '#0b1628',
                            color: '#38bdf8',
                          }}
                        >
                          {t.type}
                        </span>
                      </div>
                    </div>
                    <p
                      style={{
                        margin: 0,
                        fontSize: 13.5,
                        color: '#cbd5e1',
                        flex: 1,
                      }}
                    >
                      {t.description}
                    </p>
                    <div
                      style={{
                        fontWeight: 700,
                        color: t.price === 0 ? '#10b981' : '#38bdf8',
                        fontSize: 14,
                      }}
                    >
                      {t.price === 0 ? 'Gratis' : formatRupiah(t.price)}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </main>
      <Footer />
    </>
  );
}
