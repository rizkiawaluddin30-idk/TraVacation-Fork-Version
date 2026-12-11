import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { heroSlides } from '../data/heroSlides';
import { formatRupiah, packages } from '../data/packages';
import { cities } from '../data/cities';
import { getTransportByCity, transportCities } from '../data/transport';

export function HomePage() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [pkgIndex, setPkgIndex] = useState(0);
  const [selectedCity, setSelectedCity] = useState<string>('Jakarta');

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, []);

  const maxPkgIndex = Math.max(0, packages.length - 3);
  const cityTransports = getTransportByCity(selectedCity);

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
        <section className="section-block">
          <h2 className="section-title">Rekomendasi</h2>
          <div className="carousel-wrapper">
            <div className="carousel-viewport">
              <div
                className="carousel-track"
                style={{
                  transform: `translateX(-${pkgIndex * (100 / 3)}%)`,
                }}
              >
                {packages.map((pkg) => (
                  <div className="package-card" key={pkg.slug}>
                    <Link to={`/paket/${pkg.slug}`} className="package-card-inner">
                      <img src={pkg.image} alt={pkg.title} />
                      <div className="package-card-body">
                        <h3>{pkg.title}</h3>
                        <p>{pkg.summary}</p>
                        <span className="package-price">
                          Mulai dari : {formatRupiah(pkg.price)}
                        </span>
                      </div>
                    </Link>
                  </div>
                ))}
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
          <h2 className="section-title">Rekomendasi Transportasi</h2>
          <div className="city-tabs">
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

          <div className="transport-grid">
            {cityTransports.map((item) => (
              <div className="transport-card" key={`${selectedCity}-${item.id}`}>
                <img src={item.photo} alt={item.name} />
                <div>
                  <h4>{item.name}</h4>
                  <span>
                    {item.type} ·{' '}
                    {item.price === 0 ? 'Gratis' : formatRupiah(item.price)}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="more-wrap">
            <Link to="/transportasi" className="btn-secondary">
              Lihat Detail Transportasi
            </Link>
          </div>
        </section>

        <section className="section-block">
          <h2 className="section-title">Destinasi Pilihan</h2>
          <div className="cities-grid">
            {cities.map((city) => (
              <Link
                to={`/kota/${city.slug}`}
                className="city-portrait-card"
                key={city.slug}
              >
                <img src={city.image} alt={city.name} />
                <div className="city-portrait-label">{city.shortName}</div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
