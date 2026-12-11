import { FormEvent, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Heart,
  MapPin,
  Minus,
  Plus,
  Star,
  Ticket,
  Users,
  XCircle,
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { formatRupiah, packages } from '../data/packages';
import { useAuth } from '../context/AuthContext';
import { Booking, useTravelStore } from '../context/TravelStoreContext';

const PROMO_CODES: Record<string, number> = {
  SIGMA10: 0.1,
  LIBURAN20: 0.2,
};

export function PackageDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const pkg = packages.find((p) => p.slug === slug);
  const { user } = useAuth();
  const {
    isWishlisted,
    toggleWishlist,
    addBooking,
    customReviews,
    addReview,
  } = useTravelStore();

  const [date, setDate] = useState(() => {
    const d = new Date(Date.now() + 7 * 86400000);
    return d.toISOString().slice(0, 10);
  });
  const [guests, setGuests] = useState(2);
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string>('');
  const [promoMsg, setPromoMsg] = useState('');
  const [customerName, setCustomerName] = useState(
    user ? `${user.firstName} ${user.lastName}` : ''
  );
  const [customerEmail, setCustomerEmail] = useState(user?.email ?? '');
  const [paymentMethod, setPaymentMethod] = useState('QRIS');
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(
    null
  );

  const [reviewAuthor, setReviewAuthor] = useState(
    user ? `${user.firstName} ${user.lastName}` : ''
  );
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  if (!pkg) {
    return (
      <>
        <Navbar />
        <main className="page-main container" style={{ maxWidth: 800 }}>
          <div className="content-card" style={{ textAlign: 'center' }}>
            <h1>Paket tidak ditemukan</h1>
            <Link to="/" className="btn-primary">
              Kembali ke Beranda
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const wishId = `pkg:${pkg.slug}`;
  const saved = isWishlisted(wishId);
  const subtotal = pkg.price * guests;
  const discountRate = appliedPromo ? PROMO_CODES[appliedPromo] ?? 0 : 0;
  const discount = Math.round(subtotal * discountRate);
  const totalPrice = subtotal - discount;

  const allReviews = [
    ...(customReviews[pkg.slug] ?? []),
    ...pkg.defaultReviews,
  ];

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (PROMO_CODES[code]) {
      setAppliedPromo(code);
      setPromoMsg(
        `Kode ${code} diterapkan! Diskon ${PROMO_CODES[code] * 100}%.`
      );
    } else {
      setAppliedPromo('');
      setPromoMsg('Kode promo tidak valid. Coba SIGMA10 atau LIBURAN20.');
    }
  };

  const handleBook = (e: FormEvent) => {
    e.preventDefault();
    const booking = addBooking({
      type: 'package',
      title: pkg.title,
      subtitle: `${pkg.city} · ${pkg.duration}`,
      image: pkg.image,
      date,
      guests,
      promoCode: appliedPromo || undefined,
      discount,
      totalPrice,
      customerName: customerName.trim() || 'Traveler',
      customerEmail: customerEmail.trim() || 'guest@travacation.id',
      paymentMethod,
    });
    setConfirmedBooking(booking);
  };

  const handleReviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;
    addReview(pkg.slug, {
      author: reviewAuthor || 'Traveler',
      rating: reviewRating,
      comment: reviewComment,
    });
    setReviewComment('');
  };

  return (
    <>
      <Navbar />
      <main className="page-main container">
        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            marginBottom: 18,
            color: '#94a3b8',
            fontSize: 14,
          }}
        >
          <ArrowLeft size={16} /> Kembali ke Beranda
        </Link>

        <div className="detail-layout">
          {/* Left Editorial Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div style={{ position: 'relative', borderRadius: 16, overflow: 'hidden' }}>
              <img
                src={pkg.image}
                alt={pkg.title}
                style={{
                  width: '100%',
                  maxHeight: 420,
                  objectFit: 'cover',
                }}
              />
              <span className="card-badge">{pkg.badge}</span>
              <button
                type="button"
                className={`wishlist-btn ${saved ? 'active' : ''}`}
                onClick={() => toggleWishlist(wishId)}
                aria-label="Simpan ke Wishlist"
              >
                <Heart size={17} fill={saved ? 'currentColor' : 'none'} />
              </button>
            </div>

            <div>
              <h1 className="font-editorial" style={{ margin: '0 0 12px', fontSize: 34 }}>{pkg.title}</h1>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 16,
                  color: '#cbd5e1',
                  fontSize: 14,
                }}
              >
                <span className="rating-pill">
                  <Star size={15} fill="currentColor" /> {pkg.rating} (
                  {pkg.reviewCount + (customReviews[pkg.slug]?.length ?? 0)}{' '}
                  ulasan)
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <MapPin size={15} color="#38bdf8" /> {pkg.city}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Clock size={15} color="#38bdf8" /> {pkg.duration}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Calendar size={15} color="#38bdf8" /> Terbaik: {pkg.bestTime}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#10b981' }}>
                  <Users size={15} /> Tersisa {pkg.quotaLeft} slot
                </span>
              </div>
            </div>

            <div className="content-card">
              <h2 className="font-editorial" style={{ marginTop: 0 }}>Tentang Pengalaman Ini</h2>
              {pkg.editorialIntro.map((para, idx) => (
                <p
                  key={para}
                  className={idx === 0 ? 'editorial-lead' : undefined}
                  style={{ color: '#cbd5e1' }}
                >
                  {para}
                </p>
              ))}
              <p style={{ marginBottom: 0, fontSize: 14, color: '#94a3b8' }}>
                <strong>Titik Kumpul:</strong> {pkg.meetingPoint} ·{' '}
                {pkg.location}
              </p>
            </div>

            <div className="content-card">
              <h2 style={{ marginTop: 0 }}>Rencana Perjalanan (Itinerary)</h2>
              <div className="timeline">
                {pkg.itinerary.map((step) => (
                  <div className="timeline-item" key={step.title}>
                    <div
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: '#38bdf8',
                        textTransform: 'uppercase',
                      }}
                    >
                      {step.day}
                    </div>
                    <h4 style={{ margin: '2px 0 4px', fontSize: 16 }}>
                      {step.title}
                    </h4>
                    <p style={{ margin: 0, fontSize: 14, color: '#cbd5e1' }}>
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="content-card"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: 20,
              }}
            >
              <div>
                <h3 style={{ marginTop: 0, color: '#10b981' }}>
                  Termasuk dalam Paket
                </h3>
                <ul style={{ paddingLeft: 0, listStyle: 'none', margin: 0 }}>
                  {pkg.included.map((item) => (
                    <li
                      key={item}
                      style={{
                        display: 'flex',
                        gap: 8,
                        marginBottom: 8,
                        fontSize: 14,
                      }}
                    >
                      <CheckCircle2
                        size={16}
                        color="#10b981"
                        style={{ flexShrink: 0, marginTop: 3 }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 style={{ marginTop: 0, color: '#f43f5e' }}>
                  Tidak Termasuk
                </h3>
                <ul style={{ paddingLeft: 0, listStyle: 'none', margin: 0 }}>
                  {pkg.excluded.map((item) => (
                    <li
                      key={item}
                      style={{
                        display: 'flex',
                        gap: 8,
                        marginBottom: 8,
                        fontSize: 14,
                        color: '#cbd5e1',
                      }}
                    >
                      <XCircle
                        size={16}
                        color="#f43f5e"
                        style={{ flexShrink: 0, marginTop: 3 }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="content-card">
              <h2 style={{ marginTop: 0 }}>Akses Menuju Meeting Point</h2>
              <p style={{ margin: '0 0 10px', fontSize: 14, color: '#38bdf8' }}>
                <strong>Titik Kumpul:</strong> {pkg.meetingPoint}
              </p>
              <ul style={{ margin: 0, paddingLeft: 18, color: '#cbd5e1', fontSize: 14 }}>
                {pkg.accessToMeetingPoint.map((tip) => (
                  <li key={tip} style={{ marginBottom: 6 }}>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>

            <div className="content-card">
              <h2 style={{ marginTop: 0 }}>Ulasan Traveler</h2>
              <form
                onSubmit={handleReviewSubmit}
                style={{
                  backgroundColor: '#0b1628',
                  padding: 16,
                  borderRadius: 12,
                  marginBottom: 20,
                  border: '1px solid rgba(148,163,184,0.16)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    gap: 10,
                    marginBottom: 10,
                    flexWrap: 'wrap',
                  }}
                >
                  <input
                    type="text"
                    className="input-field"
                    style={{ flex: 1, minWidth: 160 }}
                    placeholder="Nama kamu"
                    value={reviewAuthor}
                    onChange={(e) => setReviewAuthor(e.target.value)}
                  />
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    {[1, 2, 3, 4, 5].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setReviewRating(num)}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          color: num <= reviewRating ? '#fbbf24' : '#475569',
                          padding: 2,
                        }}
                      >
                        <Star
                          size={18}
                          fill={num <= reviewRating ? 'currentColor' : 'none'}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <textarea
                  rows={2}
                  className="input-field"
                  placeholder="Bagikan pengalamanmu..."
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  style={{ marginBottom: 10, resize: 'vertical' }}
                />
                <button type="submit" className="btn-primary">
                  Kirim Ulasan
                </button>
              </form>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {allReviews.map((rev) => (
                  <div
                    key={rev.id}
                    style={{
                      padding: 14,
                      borderRadius: 10,
                      backgroundColor: '#0b1628',
                      border: '1px solid rgba(148,163,184,0.12)',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        marginBottom: 6,
                      }}
                    >
                      <strong>{rev.author}</strong>
                      <span style={{ fontSize: 12, color: '#94a3b8' }}>
                        {rev.date}
                      </span>
                    </div>
                    <div
                      className="rating-pill"
                      style={{ fontSize: 13, marginBottom: 4 }}
                    >
                      {'★'.repeat(rev.rating)}
                    </div>
                    <p style={{ margin: 0, fontSize: 14, color: '#cbd5e1' }}>
                      {rev.comment}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sticky Booking Card */}
          <aside className="sticky-booking-card">
            <div className="content-card">
              <div style={{ fontSize: 13, color: '#94a3b8' }}>Mulai dari</div>
              <div
                style={{
                  fontSize: 26,
                  fontWeight: 800,
                  color: '#38bdf8',
                  marginBottom: 18,
                }}
              >
                {formatRupiah(pkg.price)}{' '}
                <span style={{ fontSize: 13, fontWeight: 400, color: '#94a3b8' }}>
                  / orang
                </span>
              </div>

              <form
                onSubmit={handleBook}
                style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
              >
                <div>
                  <label
                    style={{ display: 'block', fontSize: 13, marginBottom: 6 }}
                  >
                    Tanggal Keberangkatan
                  </label>
                  <input
                    type="date"
                    required
                    className="input-field"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </div>

                <div>
                  <label
                    style={{ display: 'block', fontSize: 13, marginBottom: 6 }}
                  >
                    Jumlah Peserta
                  </label>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      backgroundColor: '#0b1628',
                      border: '1px solid rgba(148,163,184,0.16)',
                      borderRadius: 10,
                      padding: '6px 12px',
                    }}
                  >
                    <button
                      type="button"
                      className="btn-secondary"
                      style={{ padding: '6px 10px' }}
                      onClick={() => setGuests((g) => Math.max(1, g - 1))}
                    >
                      <Minus size={15} />
                    </button>
                    <strong>{guests} Orang</strong>
                    <button
                      type="button"
                      className="btn-secondary"
                      style={{ padding: '6px 10px' }}
                      onClick={() => setGuests((g) => Math.min(20, g + 1))}
                    >
                      <Plus size={15} />
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    style={{ display: 'block', fontSize: 13, marginBottom: 6 }}
                  >
                    Kode Promo (coba: <code>SIGMA10</code> /{' '}
                    <code>LIBURAN20</code>)
                  </label>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <input
                      type="text"
                      className="input-field"
                      placeholder="Masukkan kode"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                    />
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={handleApplyPromo}
                    >
                      Pakai
                    </button>
                  </div>
                  {promoMsg && (
                    <div
                      style={{
                        fontSize: 12,
                        marginTop: 6,
                        color: appliedPromo ? '#10b981' : '#fbbf24',
                      }}
                    >
                      {promoMsg}
                    </div>
                  )}
                </div>

                <div>
                  <label
                    style={{ display: 'block', fontSize: 13, marginBottom: 6 }}
                  >
                    Nama Pemesan
                  </label>
                  <input
                    type="text"
                    required
                    className="input-field"
                    placeholder="Nama lengkap"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                  />
                </div>

                <div>
                  <label
                    style={{ display: 'block', fontSize: 13, marginBottom: 6 }}
                  >
                    Email E-Ticket
                  </label>
                  <input
                    type="email"
                    required
                    className="input-field"
                    placeholder="email@contoh.com"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                  />
                </div>

                <div>
                  <label
                    style={{ display: 'block', fontSize: 13, marginBottom: 6 }}
                  >
                    Metode Pembayaran (Simulasi)
                  </label>
                  <select
                    className="input-field"
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  >
                    <option value="QRIS">QRIS (Instan)</option>
                    <option value="Virtual Account (BCA / Mandiri)">
                      Virtual Account (BCA / Mandiri)
                    </option>
                    <option value="E-Wallet (GoPay / OVO)">
                      E-Wallet (GoPay / OVO)
                    </option>
                  </select>
                </div>

                <div
                  style={{
                    borderTop: '1px solid rgba(148,163,184,0.16)',
                    paddingTop: 12,
                    fontSize: 14,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#94a3b8' }}>
                      Subtotal ({guests}x)
                    </span>
                    <span>{formatRupiah(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        color: '#10b981',
                      }}
                    >
                      <span>Diskon ({appliedPromo})</span>
                      <span>-{formatRupiah(discount)}</span>
                    </div>
                  )}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: 17,
                      fontWeight: 800,
                      marginTop: 4,
                    }}
                  >
                    <span>Total</span>
                    <span style={{ color: '#38bdf8' }}>
                      {formatRupiah(totalPrice)}
                    </span>
                  </div>
                </div>

                <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                  <Ticket size={17} /> Pesan Sekarang
                </button>
              </form>
            </div>
          </aside>
        </div>
      </main>

      {confirmedBooking && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(2, 6, 23, 0.78)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2000,
            padding: 16,
          }}
        >
          <div
            className="content-card"
            style={{ maxWidth: 440, width: '100%', textAlign: 'center' }}
          >
            <CheckCircle2
              size={48}
              color="#10b981"
              style={{ margin: '0 auto 12px' }}
            />
            <h2 style={{ margin: '0 0 6px' }}>Pesanan Dikonfirmasi!</h2>
            <p style={{ color: '#94a3b8', fontSize: 14, marginTop: 0 }}>
              E-Ticket dummy berhasil dibuat dan disimpan di akunmu.
            </p>
            <div
              style={{
                backgroundColor: '#0b1628',
                border: '1px dashed rgba(56,189,248,0.5)',
                borderRadius: 12,
                padding: 16,
                margin: '16px 0',
                textAlign: 'left',
                fontSize: 14,
              }}
            >
              <div>
                <strong>Kode Booking:</strong>{' '}
                <span style={{ color: '#38bdf8' }}>{confirmedBooking.code}</span>
              </div>
              <div>
                <strong>Paket:</strong> {confirmedBooking.title}
              </div>
              <div>
                <strong>Tanggal:</strong> {confirmedBooking.date} (
                {confirmedBooking.guests} orang)
              </div>
              <div>
                <strong>Total Bayar:</strong>{' '}
                {formatRupiah(confirmedBooking.totalPrice)}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                type="button"
                className="btn-secondary"
                style={{ flex: 1, justifyContent: 'center' }}
                onClick={() => setConfirmedBooking(null)}
              >
                Tutup
              </button>
              <Link
                to="/profil?tab=bookings"
                className="btn-primary"
                style={{ flex: 1 }}
              >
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
