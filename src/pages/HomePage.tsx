import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Compass,
  Heart,
  MapPin,
  Search,
  Star,
  Ticket,
  Users,
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { heroSlides } from '../data/heroSlides';
import { formatRupiah, packages } from '../data/packages';
import { cities, destinations } from '../data/cities';
import { useTravelStore } from '../context/TravelStoreContext';

export function HomePage() {
  const navigate = useNavigate();
  const { isWishlisted, toggleWishlist } = useTravelStore();

  const [slideIndex, setSlideIndex] = useState(0);
  const [pkgIndex, setPkgIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const matchedPackages = packages
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) || p.city.toLowerCase().includes(q)
      )
      .map((p) => ({
        label: p.title,
        sub: `Paket · ${p.city}`,
        to: `/paket/${p.slug}`,
      }));
    const matchedCities = cities
      .filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.province.toLowerCase().includes(q)
      )
      .map((c) => ({
        label: c.name,
        sub: `Kota · ${c.province}`,
        to: `/kota/${c.slug}`,
      }));
    const matchedDestinations = destinations
      .filter((d) => d.name.toLowerCase().includes(q))
      .map((d) => {
        const city = cities.find((c) => c.id === d.cityId);
        return {
          label: d.name,
          sub: `Destinasi · ${city?.name ?? ''}`,
          to: city ? `/kota/${city.slug}` : '/peta',
        };
      });
    return [...matchedPackages, ...matchedCities, ...matchedDestinations].slice(
      0,
      6
    );
  }, [searchQuery]);

  const maxPkgIndex = Math.max(0, packages.length - 3);

  const handleSearchSubmit = () => {
    if (searchResults.length > 0) {
      navigate(searchResults[0].to);
    } else if (searchQuery.trim()) {
      navigate(`/peta?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <>
      <Navbar transparent />

      <section className="hero-slider">
        <div
          className="hero-track"
          style={{ transform: `translateX(-${slideIndex * 100}%)` }}
        >
          {heroSlides.map((slide) => (
            <div className="hero-slide" key={slide.label}>
              <img src={slide.image} alt={slide.label} />
              <div className="hero-overlay" />
            </div>
          ))}
        </div>

        <div className="hero-content">
          <div className="hero-eyebrow">
            <Compass size={15} /> Jelajah Nusantara ·{' '}
            {heroSlides[slideIndex].label}
          </div>
          <h1 className="hero-title">
            Jelajahi Keindahan Indonesia Tanpa Ribet
          </h1>
          <p className="hero-subtitle">
            Temukan paket wisata kurasi, rekomendasi transportasi lokal, tour
            guide terpercaya, dan kalkulator biaya perjalanan dalam satu tempat.
          </p>

          <div className="hero-search-wrap">
            <div className="hero-search-box">
              <Search size={18} color="#94a3b8" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearchSubmit()}
                placeholder="Cari destinasi, kota, atau paket (mis. Bali, Komodo, Bromo)..."
              />
              <button
                type="button"
                className="btn-primary"
                onClick={handleSearchSubmit}
              >
                Cari
              </button>
            </div>

            {searchFocused && searchResults.length > 0 && (
              <div className="hero-search-dropdown">
                {searchResults.map((item) => (
                  <Link
                    key={`${item.to}-${item.label}`}
                    to={item.to}
                    className="hero-search-item"
                  >
                    <strong>{item.label}</strong>
                    <span style={{ fontSize: 12, color: '#94a3b8' }}>
                      {item.sub}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="hero-nav">
          {heroSlides.map((slide, idx) => (
            <button
              key={slide.label}
              type="button"
              className={`hero-pill ${slideIndex === idx ? 'active' : ''}`}
              onClick={() => setSlideIndex(idx)}
            >
              {slide.label}
            </button>
          ))}
        </div>
      </section>

      <main className="container">
        <section className="stats-strip">
          <div className="stat-card">
            <div className="stat-icon">
              <Compass size={20} />
            </div>
            <div>
              <div className="stat-value">5 Paket</div>
              <div className="stat-label">Open-Trip Terkurasi</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <MapPin size={20} />
            </div>
            <div>
              <div className="stat-value">5 Kota</div>
              <div className="stat-label">Destinasi Populer</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <Users size={20} />
            </div>
            <div>
              <div className="stat-value">10 Guide</div>
              <div className="stat-label">Pemandu Lokal Resmi</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <Star size={20} />
            </div>
            <div>
              <div className="stat-value">4.8 ★</div>
              <div className="stat-label">Kepuasan Traveler</div>
            </div>
          </div>
        </section>

        <section className="section-block">
          <div className="section-header">
            <div>
              <h2 className="section-title">Rekomendasi Paket Wisata</h2>
              <p className="section-subtitle">
                Pengalaman pilihan lengkap dengan itinerary, fasilitas, dan
                pemesanan instan.
              </p>
            </div>
            <Link to="/paket" className="btn-secondary">
              Lihat Semua Paket →
            </Link>
          </div>

          <div className="carousel-wrapper">
            <div className="carousel-viewport">
              <div
                className="carousel-track"
                style={{
                  transform: `translateX(-${pkgIndex * (100 / 3)}%)`,
                }}
              >
                {packages.map((pkg) => {
                  const wishId = `pkg:${pkg.slug}`;
                  const saved = isWishlisted(wishId);
                  return (
                    <div className="package-card" key={pkg.slug}>
                      <div className="package-card-inner">
                        <div className="package-img-wrap">
                          <Link to={`/paket/${pkg.slug}`}>
                            <img src={pkg.image} alt={pkg.title} />
                          </Link>
                          <span className="card-badge">{pkg.badge}</span>
                          <button
                            type="button"
                            className={`wishlist-btn ${saved ? 'active' : ''}`}
                            aria-label="Simpan ke Wishlist"
                            onClick={() => toggleWishlist(wishId)}
                          >
                            <Heart
                              size={16}
                              fill={saved ? 'currentColor' : 'none'}
                            />
                          </button>
                        </div>

                        <Link
                          to={`/paket/${pkg.slug}`}
                          className="package-card-body"
                        >
                          <div className="package-meta-row">
                            <span>
                              {pkg.city} · {pkg.duration}
                            </span>
                            <span className="rating-pill">
                              <Star size={13} fill="currentColor" />{' '}
                              {pkg.rating}
                            </span>
                          </div>
                          <h3>{pkg.title}</h3>
                          <p>{pkg.summary}</p>
                          <div className="package-price-row">
                            <span className="package-price">
                              {formatRupiah(pkg.price)}
                            </span>
                            <span style={{ fontSize: 12, color: '#94a3b8' }}>
                              Lihat Detail →
                            </span>
                          </div>
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              className="carousel-btn prev"
              aria-label="Sebelumnya"
              disabled={pkgIndex === 0}
              onClick={() => setPkgIndex((p) => Math.max(0, p - 1))}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              className="carousel-btn next"
              aria-label="Berikutnya"
              disabled={pkgIndex >= maxPkgIndex}
              onClick={() => setPkgIndex((p) => Math.min(maxPkgIndex, p + 1))}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </section>

        <section className="section-block">
          <div className="section-header">
            <div>
              <h2 className="section-title">Cara Kerja Open-Trip</h2>
              <p className="section-subtitle">
                Tiga langkah mudah merencanakan liburan bersama TraVacation.
              </p>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: 18,
            }}
          >
            <div className="content-card">
              <div className="stat-icon" style={{ marginBottom: 12 }}>
                <CalendarCheck size={20} />
              </div>
              <h3 style={{ margin: '0 0 6px', fontSize: 17 }}>
                1. Pilih Paket & Jadwal
              </h3>
              <p style={{ margin: 0, fontSize: 14, color: '#94a3b8' }}>
                Bandingkan itinerary, cek sisa kuota, dan pilih tanggal
                keberangkatan yang sesuai.
              </p>
            </div>

            <div className="content-card">
              <div className="stat-icon" style={{ marginBottom: 12 }}>
                <Ticket size={20} />
              </div>
              <h3 style={{ margin: '0 0 6px', fontSize: 17 }}>
                2. Pesan & Terima E-Ticket
              </h3>
              <p style={{ margin: 0, fontSize: 14, color: '#94a3b8' }}>
                Gunakan kode promo, pilih metode pembayaran, dan simpan E-Ticket
                langsung di Pesanan Saya.
              </p>
            </div>

            <div className="content-card">
              <div className="stat-icon" style={{ marginBottom: 12 }}>
                <Users size={20} />
              </div>
              <h3 style={{ margin: '0 0 6px', fontSize: 17 }}>
                3. Berangkat Bersama Guide
              </h3>
              <p style={{ margin: 0, fontSize: 14, color: '#94a3b8' }}>
                Ikuti panduan akses menuju Meeting Point dan nikmati perjalanan
                bersama pemandu lokal.
              </p>
            </div>
          </div>
        </section>

        <section className="section-block">
          <div className="section-header">
            <div>
              <h2 className="section-title">Destinasi Pilihan</h2>
              <p className="section-subtitle">
                Eksplorasi panduan kota, spot wisata, kuliner, dan tour guide
                lokal.
              </p>
            </div>
          </div>

          <div className="cities-grid">
            {cities.map((city) => {
              const count = destinations.filter(
                (d) => d.cityId === city.id
              ).length;
              return (
                <Link
                  to={`/kota/${city.slug}`}
                  className="city-portrait-card"
                  key={city.slug}
                >
                  <img src={city.image} alt={city.name} />
                  <div className="city-portrait-label">
                    <strong>{city.shortName}</strong>
                    <span>
                      {city.province} · {count} Destinasi
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
