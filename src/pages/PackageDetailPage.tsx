import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { formatRupiah, packages } from '../data/packages';

export function PackageDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const pkg = packages.find((p) => p.slug === slug);

  return (
    <>
      <Navbar />
      <main className="page-main container" style={{ maxWidth: 900 }}>
        {!pkg ? (
          <div className="content-card" style={{ textAlign: 'center' }}>
            <h1>Paket tidak ditemukan</h1>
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

            <div style={{ textAlign: 'center', marginBottom: 24 }}>
              <h1 style={{ marginBottom: 16 }}>{pkg.title}</h1>
              <img
                src={pkg.image}
                alt={pkg.title}
                style={{
                  borderRadius: 12,
                  margin: '0 auto',
                  maxHeight: 440,
                  width: '100%',
                  objectFit: 'cover',
                }}
              />
            </div>

            <div className="content-card">
              <p>
                <strong>{pkg.summary}</strong>
              </p>

              <h2 style={{ marginTop: 24 }}>Lokasi</h2>
              <p>{pkg.location}</p>

              <h2 style={{ marginTop: 24 }}>Highlight Acara</h2>
              <ul>
                {pkg.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <h2 style={{ marginTop: 24, textAlign: 'center' }}>Harga Tiket</h2>
              <div
                style={{
                  background: '#ffffff',
                  color: '#0d1c34',
                  fontWeight: 700,
                  fontSize: 20,
                  padding: '14px 28px',
                  borderRadius: 8,
                  width: 'fit-content',
                  margin: '12px auto 0',
                }}
              >
                Mulai dari: {formatRupiah(pkg.price)}
              </div>
            </div>
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
