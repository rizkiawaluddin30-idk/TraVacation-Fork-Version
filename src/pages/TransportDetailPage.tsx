import { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { formatRupiah } from '../data/packages';
import { getTransportByCity, transportCities } from '../data/transport';

export function TransportDetailPage() {
  const [selectedCity, setSelectedCity] = useState<string>('Semua');

  const citiesToRender =
    selectedCity === 'Semua' ? [...transportCities] : [selectedCity];

  return (
    <>
      <Navbar />
      <main className="page-main container" style={{ maxWidth: 960 }}>
        <h1 style={{ textAlign: 'center', marginBottom: 24 }}>
          Rekomendasi Transportasi
        </h1>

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
          const items = getTransportByCity(city);
          return (
            <section key={city} style={{ marginBottom: 36 }}>
              <h2 style={{ textAlign: 'center', marginBottom: 12 }}>{city}</h2>
              <div style={{ overflowX: 'auto' }}>
                <table
                  style={{
                    width: '100%',
                    borderCollapse: 'collapse',
                    backgroundColor: '#1c2a48',
                    borderRadius: 10,
                    overflow: 'hidden',
                  }}
                >
                  <thead>
                    <tr style={{ backgroundColor: '#2c3e50' }}>
                      <th style={{ padding: 12 }}>Nama Transportasi</th>
                      <th style={{ padding: 12 }}>Jenis</th>
                      <th style={{ padding: 12 }}>Deskripsi</th>
                      <th style={{ padding: 12 }}>Harga</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((t) => (
                      <tr
                        key={`${city}-${t.id}`}
                        style={{
                          backgroundColor: '#34495e',
                          borderBottom: '1px solid rgba(255,255,255,0.12)',
                        }}
                      >
                        <td style={{ padding: 12, fontWeight: 500 }}>
                          {t.name}
                        </td>
                        <td style={{ padding: 12, textAlign: 'center' }}>
                          {t.type}
                        </td>
                        <td style={{ padding: 12 }}>{t.description}</td>
                        <td
                          style={{
                            padding: 12,
                            textAlign: 'center',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {t.price === 0 ? 'Gratis' : formatRupiah(t.price)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          );
        })}
      </main>
      <Footer />
    </>
  );
}
