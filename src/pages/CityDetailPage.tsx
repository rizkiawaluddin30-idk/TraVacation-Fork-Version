import { FormEvent, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Heart,
  MapPin,
  Phone,
  Star,
  Utensils,
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { cities, destinations, TourGuide, tourGuides } from '../data/cities';
import { formatRupiah } from '../data/packages';
import { useAuth } from '../context/AuthContext';
import { useTravelStore } from '../context/TravelStoreContext';

export function CityDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const city = cities.find((c) => c.slug === slug);
  const { user } = useAuth();
  const { isWishlisted, toggleWishlist, addBooking } = useTravelStore();

  const [categoryFilter, setCategoryFilter] = useState<'Semua' | 'Alam' | 'Budaya'>(
    'Semua'
  );
  const [selectedGuide, setSelectedGuide] = useState<TourGuide | null>(null);
  const [guideDate, setGuideDate] = useState(() =>
    new Date(Date.now() + 5 * 86400000).toISOString().slice(0, 10)
  );
  const [guideNotes, setGuideNotes] = useState('');
  const [bookedCode, setBookedCode] = useState<string | null>(null);

  if (!city) {
    return (
      <>
        <Navbar />
        <main className="page-main container" style={{ maxWidth: 800 }}>
          <div className="content-card" style={{ textAlign: 'center' }}>
            <h1>Kota tidak ditemukan</h1>
            <Link to="/" className="btn-primary">
              Kembali ke Beranda
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const cityDestinations = destinations
    .filter((d) => d.cityId === city.id)
    .filter((d) =>
      categoryFilter === 'Semua' ? true : d.category === categoryFilter
    );
  const cityGuides = tourGuides.filter((g) => g.cityId === city.id);

  const handleBookGuide = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedGuide) return;
    const booking = addBooking({
      type: 'guide',
      title: `Tour Guide: ${selectedGuide.name}`,
      subtitle: `${city.name} · ${selectedGuide.specialty}`,
      image: city.image,
      date: guideDate,
      guests: 1,
      discount: 0,
      totalPrice: selectedGuide.rate,
      customerName: user ? `${user.firstName} ${user.lastName}` : 'Traveler',
      customerEmail: user?.email ?? 'guest@travacation.id',
      notes: guideNotes,
    });
    setSelectedGuide(null);
    setGuideNotes('');
    setBookedCode(booking.code);
  };

  return (
    <>
      <Navbar />
      <main className="page-main container" style={{ maxWidth: 1060 }}>
        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            marginBottom: 16,
            color: '#94a3b8',
            fontSize: 14,
          }}
        >
          <ArrowLeft size={16} /> Kembali ke Beranda
        </Link>

        {/* City Hero Banner */}
        <section
          className="content-card"
          style={{
            padding: 0,
            overflow: 'hidden',
            marginBottom: 28,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          }}
        >
          <img
            src={city.image}
            alt={city.name}
            style={{ width: '100%', height: '100%', minHeight: 260, objectFit: 'cover' }}
          />
          <div style={{ padding: 28 }}>
            <span
              style={{
                display: 'inline-block',
                padding: '4px 12px',
                borderRadius: 999,
                backgroundColor: 'rgba(14,165,233,0.16)',
                color: '#38bdf8',
                fontSize: 12,
                fontWeight: 600,
                marginBottom: 10,
              }}
            >
              {city.province}
            </span>
            <h1 className="font-editorial" style={{ margin: '0 0 8px', fontSize: 34 }}>{city.name}</h1>
            <p style={{ margin: '0 0 12px', color: '#bae6fd', fontWeight: 500 }}>
              {city.tagline}
            </p>
            <p style={{ margin: '0 0 18px', fontSize: 14.5, color: '#cbd5e1' }}>
              {city.editorialGuide}
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 12,
                fontSize: 13,
              }}
            >
              <div
                style={{
                  backgroundColor: '#0b1628',
                  padding: 12,
                  borderRadius: 10,
                }}
              >
                <div style={{ color: '#38bdf8', fontWeight: 600, marginBottom: 4 }}>
                  <Calendar size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                  Waktu Terbaik
                </div>
                {city.bestSeason}
              </div>
              <div
                style={{
                  backgroundColor: '#0b1628',
                  padding: 12,
                  borderRadius: 10,
                }}
              >
                <div style={{ color: '#fbbf24', fontWeight: 600, marginBottom: 4 }}>
                  <Utensils size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                  Kuliner Wajib
                </div>
                {city.culinaryHighlights.join(', ')}
              </div>
            </div>
          </div>
        </section>

        {/* Destinations Section */}
        <div className="section-header">
          <div>
            <h2 className="section-title">Destinasi Wisata di {city.name}</h2>
            <p className="section-subtitle">
              Pilih kategori untuk memfilter destinasi.
            </p>
          </div>
          <div className="city-tabs" style={{ marginBottom: 0 }}>
            {(['Semua', 'Alam', 'Budaya'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                className={`city-tab ${categoryFilter === cat ? 'active' : ''}`}
                onClick={() => setCategoryFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 20,
            marginBottom: 40,
          }}
        >
          {cityDestinations.map((dest) => {
            const wishId = `dest:${dest.id}`;
            const saved = isWishlisted(wishId);
            return (
              <div
                key={dest.id}
                className="content-card"
                style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
              >
                <div style={{ position: 'relative' }}>
                  <img
                    src={dest.photo}
                    alt={dest.name}
                    style={{ width: '100%', height: 210, objectFit: 'cover' }}
                  />
                  <span className="card-badge">{dest.category}</span>
                  <button
                    type="button"
                    className={`wishlist-btn ${saved ? 'active' : ''}`}
                    onClick={() => toggleWishlist(wishId)}
                    aria-label="Simpan Destinasi"
                  >
                    <Heart size={16} fill={saved ? 'currentColor' : 'none'} />
                  </button>
                </div>

                <div style={{ padding: 20, flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div className="package-meta-row">
                    <span className="rating-pill">
                      <Star size={14} fill="currentColor" /> {dest.rating} ({dest.reviewCount})
                    </span>
                    <span>
                      <Clock size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                      {dest.durationEstimate}
                    </span>
                  </div>

                  <h3 style={{ margin: '4px 0 8px', fontSize: 20 }}>{dest.name}</h3>
                  <p style={{ margin: '0 0 12px', fontSize: 14, color: '#cbd5e1', flex: 1 }}>
                    {dest.fullArticle}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
                    {dest.highlights.map((h) => (
                      <span
                        key={h}
                        style={{
                          fontSize: 11.5,
                          padding: '3px 9px',
                          borderRadius: 999,
                          backgroundColor: '#0b1628',
                          color: '#94a3b8',
                        }}
                      >
                        {h}
                      </span>
                    ))}
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      paddingTop: 12,
                      borderTop: '1px solid rgba(148,163,184,0.16)',
                      fontSize: 13.5,
                    }}
                  >
                    <div>
                      <div style={{ color: '#94a3b8', fontSize: 12 }}>
                        Jam: {dest.openHours}
                      </div>
                      <strong style={{ color: '#38bdf8' }}>
                        {formatRupiah(dest.ticketPrice)}
                      </strong>
                    </div>
                    <Link
                      to={`/peta?q=${encodeURIComponent(dest.name)}`}
                      className="btn-secondary"
                      style={{ padding: '7px 12px', fontSize: 13 }}
                    >
                      <MapPin size={14} /> Lihat di Peta
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tour Guides */}
        <h2 className="section-title" style={{ marginBottom: 16 }}>
          Tour Guide Lokal Rekomendasi
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 18,
          }}
        >
          {cityGuides.map((guide) => (
            <div key={guide.id} className="content-card" style={{ padding: 20 }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: 8,
                }}
              >
                <div>
                  <h3 style={{ margin: 0, fontSize: 18 }}>{guide.name}</h3>
                  <span style={{ fontSize: 13, color: '#38bdf8' }}>
                    {guide.specialty}
                  </span>
                </div>
                <span className="rating-pill">
                  <Star size={14} fill="currentColor" /> {guide.rating}
                </span>
              </div>

              <p style={{ fontSize: 13, color: '#94a3b8', margin: '8px 0 14px' }}>
                Pengalaman {guide.experienceYears} tahun · Bahasa:{' '}
                {guide.languages.join(', ')}
              </p>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <div>
                  <strong style={{ color: '#38bdf8' }}>
                    {formatRupiah(guide.rate)}
                  </strong>
                  <div style={{ fontSize: 12, color: '#94a3b8' }}>per hari</div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <a
                    href={`tel:${guide.phone}`}
                    className="btn-secondary"
                    style={{ padding: '8px 10px' }}
                    title={`Telepon ${guide.phone}`}
                  >
                    <Phone size={15} />
                  </a>
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => setSelectedGuide(guide)}
                  >
                    Pesan Guide
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Guide Booking Modal */}
      {selectedGuide && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(2,6,23,0.78)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2000,
            padding: 16,
          }}
        >
          <div className="content-card" style={{ maxWidth: 420, width: '100%' }}>
            <h3 style={{ marginTop: 0 }}>Pesan Tour Guide: {selectedGuide.name}</h3>
            <form
              onSubmit={handleBookGuide}
              style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
            >
              <div>
                <label style={{ display: 'block', fontSize: 13, marginBottom: 6 }}>
                  Tanggal Pemakaian
                </label>
                <input
                  type="date"
                  required
                  className="input-field"
                  value={guideDate}
                  onChange={(e) => setGuideDate(e.target.value)}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 13, marginBottom: 6 }}>
                  Catatan / Titik Jemput
                </label>
                <textarea
                  rows={2}
                  className="input-field"
                  placeholder="Misal: Jemput di Stasiun / Hotel jam 08.00"
                  value={guideNotes}
                  onChange={(e) => setGuideNotes(e.target.value)}
                />
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
                <button
                  type="button"
                  className="btn-secondary"
                  style={{ flex: 1, justifyContent: 'center' }}
                  onClick={() => setSelectedGuide(null)}
                >
                  Batal
                </button>
                <button type="submit" className="btn-primary" style={{ flex: 1 }}>
                  Konfirmasi ({formatRupiah(selectedGuide.rate)})
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {bookedCode && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(2,6,23,0.78)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2000,
            padding: 16,
          }}
        >
          <div
            className="content-card"
            style={{ maxWidth: 400, width: '100%', textAlign: 'center' }}
          >
            <CheckCircle2
              size={44}
              color="#10b981"
              style={{ margin: '0 auto 10px' }}
            />
            <h3 style={{ margin: '0 0 6px' }}>Guide Berhasil Dipesan!</h3>
            <p style={{ fontSize: 14, color: '#cbd5e1' }}>
              Kode Booking: <strong style={{ color: '#38bdf8' }}>{bookedCode}</strong>
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                type="button"
                className="btn-secondary"
                style={{ flex: 1, justifyContent: 'center' }}
                onClick={() => setBookedCode(null)}
              >
                Tutup
              </button>
              <Link to="/profil?tab=bookings" className="btn-primary" style={{ flex: 1 }}>
                Lihat Pesanan
              </Link>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
