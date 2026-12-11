import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarCheck,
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

type HomeCategory = 'Semua' | 'Pantai' | 'Gunung' | 'Budaya' | 'Event';

export function HomePage() {
  const navigate = useNavigate();
  const { isWishlisted, toggleWishlist } = useTravelStore();

  const [slideIndex, setSlideIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState<HomeCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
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

  const filteredPackages = useMemo(
    () =>
      activeCategory === 'Semua'
        ? packages
        : packages.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  const handleSearchSubmit = () => {
    if (searchResults.length > 0) {
      navigate(searchResults[0].to);
    } else if (searchQuery.trim()) {
      navigate(`/peta?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const featuredPkg = filteredPackages[0];
  const restPackages = filteredPackages.slice(1);

  return (
    <>
      <Navbar transparent />

      {/* 1. Cinematic Hero Section */}
      <section className="hero-slider">
        <AnimatePresence mode="sync">
          <motion.div
            key={heroSlides[slideIndex].label}
            className="hero-slide"
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: 'absolute', inset: 0 }}
          >
            <img
              src={heroSlides[slideIndex].image}
              alt={heroSlides[slideIndex].label}
            />
            <div className="hero-overlay" />
          </motion.div>
        </AnimatePresence>

        <div className="hero-content">
          <motion.div
            key={`eyebrow-${slideIndex}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="hero-eyebrow"
          >
            <Compass size={15} /> Curated Open-Trip ·{' '}
            {heroSlides[slideIndex].label}
          </motion.div>

          <motion.h1
            className="hero-title font-editorial"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
          >
            Jelajahi Keindahan Indonesia Tanpa Ribet
          </motion.h1>

          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
          >
            Kurasi paket Open-Trip terpercaya lengkap dengan itinerary jelas,
            akses meeting point, dan pemandu lokal berpengalaman.
          </motion.p>

          <motion.div
            className="hero-search-wrap"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
          >
            <div className="hero-search-box">
              <Search size={18} color="#94a3b8" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearchSubmit()}
                placeholder="Cari paket open-trip atau kota (mis. Komodo, Bali, Bromo)..."
              />
              <button
                type="button"
                className="btn-primary"
                onClick={handleSearchSubmit}
              >
                Cari
              </button>
            </div>

            <AnimatePresence>
              {searchFocused && searchResults.length > 0 && (
                <motion.div
                  className="hero-search-dropdown"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                >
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
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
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
        {/* Trust Metrics Strip (no negative margin overlap) */}
        <motion.section
          className="trust-strip"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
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
        </motion.section>

        {/* 2. Cara Kerja Open-Trip (Moved to Top!) */}
        <section className="section-block">
          <div className="section-header">
            <div>
              <h2 className="section-title font-editorial">
                Cara Kerja Open-Trip
              </h2>
              <p className="section-subtitle">
                Tiga langkah sederhana dari memilih jadwal hingga berangkat
                bersama pemandu lokal.
              </p>
            </div>
          </div>

          <div className="steps-grid">
            {[
              {
                num: '01',
                icon: <CalendarCheck size={20} />,
                title: 'Pilih Paket & Jadwal',
                desc: 'Bandingkan itinerary harian, cek sisa kuota, dan pilih tanggal keberangkatan yang pas.',
              },
              {
                num: '02',
                icon: <Ticket size={20} />,
                title: 'Pesan & Terima E-Ticket',
                desc: 'Gunakan kode promo, pilih metode pembayaran, dan simpan E-Ticket di Pesanan Saya.',
              },
              {
                num: '03',
                icon: <Users size={20} />,
                title: 'Berangkat Bersama Guide',
                desc: 'Ikuti panduan akses menuju Meeting Point dan nikmati perjalanan tanpa ribet.',
              },
            ].map((step, idx) => (
              <motion.div
                key={step.num}
                className="step-card"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
              >
                <div className="step-num">{step.num}</div>
                <div className="stat-icon" style={{ marginBottom: 14 }}>
                  {step.icon}
                </div>
                <h3 style={{ margin: '0 0 8px', fontSize: 18 }}>{step.title}</h3>
                <p style={{ margin: 0, fontSize: 14, color: '#94a3b8' }}>
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 3. Asymmetric Editorial Paket Wisata Pilihan */}
        <section className="section-block">
          <div className="section-header">
            <div>
              <h2 className="section-title font-editorial">
                Paket Wisata Pilihan
              </h2>
              <p className="section-subtitle">
                Kurasi perjalanan terbaik dengan itinerary transparan dan kuota
                terbatas.
              </p>
            </div>
            <Link to="/paket" className="btn-secondary">
              Lihat Semua Paket <ArrowRight size={15} />
            </Link>
          </div>

          <div className="city-tabs">
            {(['Semua', 'Pantai', 'Gunung', 'Budaya', 'Event'] as const).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`city-tab ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              )
            )}
          </div>

          {featuredPkg && (
            <div className="bento-packages">
              {/* Large Editorial Feature Card */}
              <motion.div
                key={`feat-${featuredPkg.slug}`}
                className="bento-feature"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
              >
                <img src={featuredPkg.image} alt={featuredPkg.title} />
                <span className="card-badge">{featuredPkg.badge}</span>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.8 }}
                  className={`wishlist-btn ${
                    isWishlisted(`pkg:${featuredPkg.slug}`) ? 'active' : ''
                  }`}
                  aria-label="Simpan ke Wishlist"
                  onClick={() => toggleWishlist(`pkg:${featuredPkg.slug}`)}
                >
                  <Heart
                    size={16}
                    fill={
                      isWishlisted(`pkg:${featuredPkg.slug}`)
                        ? 'currentColor'
                        : 'none'
                    }
                  />
                </motion.button>

                <Link
                  to={`/paket/${featuredPkg.slug}`}
                  className="bento-feature-overlay"
                >
                  <div
                    style={{
                      display: 'flex',
                      gap: 12,
                      fontSize: 13,
                      color: '#cbd5e1',
                      marginBottom: 8,
                    }}
                  >
                    <span className="rating-pill">
                      <Star size={14} fill="currentColor" />{' '}
                      {featuredPkg.rating}
                    </span>
                    <span>
                      {featuredPkg.city} · {featuredPkg.duration}
                    </span>
                  </div>
                  <h3
                    className="font-editorial"
                    style={{ margin: '0 0 8px', fontSize: 28 }}
                  >
                    {featuredPkg.title}
                  </h3>
                  <p
                    style={{
                      margin: '0 0 14px',
                      color: '#cbd5e1',
                      maxWidth: 540,
                      fontSize: 14.5,
                    }}
                  >
                    {featuredPkg.summary}
                  </p>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: 10,
                    }}
                  >
                    <span className="package-price" style={{ fontSize: 18 }}>
                      Mulai {formatRupiah(featuredPkg.price)}
                    </span>
                    <span className="btn-primary">
                      Lihat Itinerary <ArrowRight size={15} />
                    </span>
                  </div>
                </Link>
              </motion.div>

              {/* Modular Cards */}
              {restPackages.map((pkg, idx) => {
                const wishId = `pkg:${pkg.slug}`;
                const saved = isWishlisted(wishId);
                return (
                  <motion.div
                    key={pkg.slug}
                    className="package-card-inner"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                  >
                    <div className="package-img-wrap">
                      <Link to={`/paket/${pkg.slug}`}>
                        <img src={pkg.image} alt={pkg.title} />
                      </Link>
                      <span className="card-badge">{pkg.badge}</span>
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.8 }}
                        className={`wishlist-btn ${saved ? 'active' : ''}`}
                        aria-label="Simpan ke Wishlist"
                        onClick={() => toggleWishlist(wishId)}
                      >
                        <Heart
                          size={16}
                          fill={saved ? 'currentColor' : 'none'}
                        />
                      </motion.button>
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
                          <Star size={13} fill="currentColor" /> {pkg.rating}
                        </span>
                      </div>
                      <h3>{pkg.title}</h3>
                      <p>{pkg.summary}</p>
                      <div className="package-price-row">
                        <span className="package-price">
                          {formatRupiah(pkg.price)}
                        </span>
                        <span style={{ fontSize: 12, color: '#94a3b8' }}>
                          Detail →
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          )}
        </section>

        {/* 4. Editorial Destinasi Kota Mosaic */}
        <section className="section-block">
          <div className="section-header">
            <div>
              <h2 className="section-title font-editorial">
                Destinasi Kota & Panduan Lokal
              </h2>
              <p className="section-subtitle">
                Jelajahi artikel kota, spot wisata terbaik, kuliner wajib, dan
                tour guide lokal.
              </p>
            </div>
          </div>

          <div className="cities-mosaic">
            {cities.map((city, idx) => {
              const count = destinations.filter(
                (d) => d.cityId === city.id
              ).length;
              const isWide = idx < 2;
              return (
                <Link
                  to={`/kota/${city.slug}`}
                  className={`city-portrait-card ${
                    isWide ? 'city-mosaic-wide' : 'city-mosaic-narrow'
                  }`}
                  key={city.slug}
                >
                  <img src={city.image} alt={city.name} />
                  <div className="city-portrait-label">
                    <strong>{city.name}</strong>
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
