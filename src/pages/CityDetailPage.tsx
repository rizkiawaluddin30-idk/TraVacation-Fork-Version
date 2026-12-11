import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Phone } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { cities, destinations, tourGuides } from '../data/cities';
import { formatRupiah } from '../data/packages';

export function CityDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const city = cities.find((c) => c.slug === slug);

  const cityDestinations = city
    ? destinations.filter((d) => d.cityId === city.id)
    : [];
  const cityGuides = city
    ? tourGuides.filter((g) => g.cityId === city.id)
    : [];

  return (
    <>
      <Navbar />
      <main className="page-main container" style={{ maxWidth: 960 }}>
        {!city ? (
          <div className="content-card" style={{ textAlign: 'center' }}>
            <h1>Kota tidak ditemukan</h1>
            <Link to="/" className="btn-primary">
              Kembali ke Beranda
            </Link>
          </div>
        ) : (
          <>
            <Link
              to="/"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                marginBottom: 16,
                color: '#cbd5e1',
              }}
            >
              <ArrowLeft size={16} /> Kembali ke Beranda
            </Link>

            <h1 style={{ textAlign: 'center', marginBottom: 8 }}>
              Rekomendasi Destinasi Wisata di {city.name}
            </h1>
            <p
              style={{
                textAlign: 'center',
                color: '#c8d2e0',
                marginBottom: 28,
              }}
            >
              {city.province} — {city.description}
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: 20,
                marginBottom: 36,
              }}
            >
              {cityDestinations.map((dest) => (
                <div
                  key={dest.id}
                  className="content-card"
                  style={{ textAlign: 'center', padding: 18 }}
                >
                  <img
                    src={dest.photo}
                    alt={dest.name}
                    style={{
                      width: '100%',
                      height: 190,
                      objectFit: 'cover',
                      borderRadius: 8,
                      marginBottom: 12,
                    }}
                  />
                  <h3 style={{ margin: '6px 0' }}>{dest.name}</h3>
                  <p style={{ fontSize: 14, color: '#c8d2e0' }}>
                    {dest.description}
                  </p>
                  <p style={{ fontSize: 14, margin: '6px 0' }}>
                    <strong>Kategori:</strong> {dest.category}
                  </p>
                  <p style={{ fontSize: 14, margin: '6px 0' }}>
                    <strong>Jam Operasional:</strong> {dest.openHours}
                  </p>
                  <p style={{ fontSize: 14, margin: '6px 0' }}>
                    <strong>Harga Tiket:</strong>{' '}
                    {formatRupiah(dest.ticketPrice)}
                  </p>
                </div>
              ))}
            </div>

            <h2 style={{ textAlign: 'center', marginBottom: 16 }}>
              Hubungi Tour Guide Rekomendasi
            </h2>
            <div className="content-card" style={{ textAlign: 'center' }}>
              {cityGuides.length === 0 ? (
                <p>Tidak ada tour guide yang tersedia.</p>
              ) : (
                cityGuides.map((guide, index) => (
                  <div key={guide.id} style={{ padding: '10px 0' }}>
                    <p style={{ margin: '4px 0', fontWeight: 700 }}>
                      {guide.name}
                    </p>
                    <p style={{ margin: '4px 0', fontSize: 14 }}>
                      <Phone
                        size={14}
                        style={{ verticalAlign: 'middle', marginRight: 6 }}
                      />
                      <a href={`tel:${guide.phone}`}>{guide.phone}</a> · Tarif:{' '}
                      {formatRupiah(guide.rate)}
                    </p>
                    {index < cityGuides.length - 1 && (
                      <hr
                        style={{
                          border: 'none',
                          borderTop: '1px solid rgba(255,255,255,0.2)',
                          marginTop: 12,
                        }}
                      />
                    )}
                  </div>
                ))
              )}
            </div>
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
