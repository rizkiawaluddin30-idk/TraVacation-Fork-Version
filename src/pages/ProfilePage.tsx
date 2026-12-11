import { ChangeEvent, FormEvent, useState } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { Heart, Settings, Ticket, Trash2 } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { useTravelStore } from '../context/TravelStoreContext';
import { formatRupiah, packages } from '../data/packages';
import { cities, destinations } from '../data/cities';

type ProfileTab = 'bookings' | 'wishlist' | 'settings';

export function ProfilePage() {
  const { user, updateProfile, deleteAccount } = useAuth();
  const { bookings, cancelBooking, wishlist, toggleWishlist } = useTravelStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const tabParam = searchParams.get('tab');
  const activeTab: ProfileTab =
    tabParam === 'wishlist' || tabParam === 'settings' ? tabParam : 'bookings';

  const [firstName, setFirstName] = useState(user?.firstName ?? '');
  const [lastName, setLastName] = useState(user?.lastName ?? '');
  const [password, setPassword] = useState('');
  const [avatar, setAvatar] = useState(user?.avatar ?? '');
  const [savedMsg, setSavedMsg] = useState('');

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAvatar(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    updateProfile({
      firstName,
      lastName,
      password: password || undefined,
      avatar,
    });
    setPassword('');
    setSavedMsg('Data profil berhasil diperbarui!');
  };

  const handleDelete = () => {
    if (
      window.confirm(
        'Apakah Anda yakin ingin menghapus akun Anda? Tindakan ini tidak dapat dibatalkan.'
      )
    ) {
      deleteAccount();
      navigate('/');
    }
  };

  return (
    <>
      <Navbar />
      <main className="page-main container" style={{ maxWidth: 920 }}>
        <div
          className="content-card"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            marginBottom: 24,
            flexWrap: 'wrap',
          }}
        >
          <img
            src={user.avatar}
            alt={user.firstName}
            style={{
              width: 72,
              height: 72,
              borderRadius: '50%',
              objectFit: 'cover',
              border: '2px solid #38bdf8',
            }}
          />
          <div>
            <h1 style={{ margin: 0, fontSize: 24 }}>
              {user.firstName} {user.lastName}
            </h1>
            <p style={{ margin: '2px 0 0', color: '#94a3b8', fontSize: 14 }}>
              {user.email}
            </p>
          </div>
        </div>

        <div className="city-tabs">
          <button
            type="button"
            className={`city-tab ${activeTab === 'bookings' ? 'active' : ''}`}
            onClick={() => setSearchParams({ tab: 'bookings' })}
          >
            <Ticket size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            Pesanan Saya ({bookings.length})
          </button>
          <button
            type="button"
            className={`city-tab ${activeTab === 'wishlist' ? 'active' : ''}`}
            onClick={() => setSearchParams({ tab: 'wishlist' })}
          >
            <Heart size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            Wishlist ({wishlist.length})
          </button>
          <button
            type="button"
            className={`city-tab ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setSearchParams({ tab: 'settings' })}
          >
            <Settings size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            Pengaturan Akun
          </button>
        </div>

        {activeTab === 'bookings' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {bookings.length === 0 ? (
              <div className="content-card" style={{ textAlign: 'center' }}>
                <p style={{ color: '#94a3b8' }}>
                  Belum ada pesanan. Yuk mulai rencanakan liburanmu!
                </p>
                <Link to="/" className="btn-primary">
                  Jelajahi Paket Wisata
                </Link>
              </div>
            ) : (
              bookings.map((bk) => (
                <div
                  key={bk.id}
                  className="content-card"
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 16,
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                    <img
                      src={bk.image}
                      alt={bk.title}
                      style={{
                        width: 84,
                        height: 64,
                        borderRadius: 10,
                        objectFit: 'cover',
                      }}
                    />
                    <div>
                      <div style={{ fontSize: 12, color: '#38bdf8', fontWeight: 700 }}>
                        {bk.code} ·{' '}
                        {bk.status === 'confirmed' ? 'TERKONFIRMASI' : 'DIBATALKAN'}
                      </div>
                      <h3 style={{ margin: '2px 0' }}>{bk.title}</h3>
                      <div style={{ fontSize: 13, color: '#94a3b8' }}>
                        {bk.subtitle} · Tanggal: {bk.date} · {bk.guests} orang
                        {bk.paymentMethod ? ` · ${bk.paymentMethod}` : ''}
                      </div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div
                      style={{
                        fontSize: 17,
                        fontWeight: 700,
                        color: '#38bdf8',
                        marginBottom: 8,
                      }}
                    >
                      {formatRupiah(bk.totalPrice)}
                    </div>
                    {bk.status === 'confirmed' && (
                      <button
                        type="button"
                        className="btn-secondary"
                        style={{ padding: '6px 12px', fontSize: 12.5 }}
                        onClick={() => cancelBooking(bk.id)}
                      >
                        Batalkan
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'wishlist' && (
          <div className="transport-grid">
            {wishlist.length === 0 ? (
              <div
                className="content-card"
                style={{ gridColumn: '1 / -1', textAlign: 'center' }}
              >
                <p style={{ color: '#94a3b8' }}>
                  Wishlist kamu masih kosong. Klik ikon hati pada paket atau
                  destinasi favoritmu!
                </p>
                <Link to="/" className="btn-primary">
                  Cari Destinasi
                </Link>
              </div>
            ) : (
              wishlist.map((id) => {
                if (id.startsWith('pkg:')) {
                  const slug = id.replace('pkg:', '');
                  const pkg = packages.find((p) => p.slug === slug);
                  if (!pkg) return null;
                  return (
                    <div key={id} className="content-card" style={{ padding: 14 }}>
                      <img
                        src={pkg.image}
                        alt={pkg.title}
                        style={{
                          width: '100%',
                          height: 140,
                          objectFit: 'cover',
                          borderRadius: 10,
                          marginBottom: 10,
                        }}
                      />
                      <h4 style={{ margin: '0 0 6px' }}>{pkg.title}</h4>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}
                      >
                        <Link
                          to={`/paket/${pkg.slug}`}
                          style={{ color: '#38bdf8', fontSize: 13 }}
                        >
                          Lihat Paket →
                        </Link>
                        <button
                          type="button"
                          className="btn-secondary"
                          style={{ padding: '5px 8px' }}
                          onClick={() => toggleWishlist(id)}
                          aria-label="Hapus dari Wishlist"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  );
                }

                const destId = Number(id.replace('dest:', ''));
                const dest = destinations.find((d) => d.id === destId);
                const city = cities.find((c) => c.id === dest?.cityId);
                if (!dest) return null;
                return (
                  <div key={id} className="content-card" style={{ padding: 14 }}>
                    <img
                      src={dest.photo}
                      alt={dest.name}
                      style={{
                        width: '100%',
                        height: 140,
                        objectFit: 'cover',
                        borderRadius: 10,
                        marginBottom: 10,
                      }}
                    />
                    <h4 style={{ margin: '0 0 6px' }}>{dest.name}</h4>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <Link
                        to={city ? `/kota/${city.slug}` : '/'}
                        style={{ color: '#38bdf8', fontSize: 13 }}
                      >
                        Lihat Kota →
                      </Link>
                      <button
                        type="button"
                        className="btn-secondary"
                        style={{ padding: '5px 8px' }}
                        onClick={() => toggleWishlist(id)}
                        aria-label="Hapus dari Wishlist"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="content-card" style={{ maxWidth: 460 }}>
            <h2 style={{ marginTop: 0 }}>Edit Profil Pengguna</h2>
            {savedMsg && (
              <p style={{ color: '#10b981', fontSize: 14 }}>{savedMsg}</p>
            )}
            <form
              onSubmit={handleSubmit}
              style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
            >
              <div style={{ textAlign: 'center' }}>
                <img
                  src={avatar}
                  alt="Foto Profil"
                  style={{
                    width: 88,
                    height: 88,
                    borderRadius: '50%',
                    objectFit: 'cover',
                    margin: '0 auto 10px',
                  }}
                />
                <input type="file" accept="image/*" onChange={handleFileChange} />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 13, marginBottom: 6 }}>
                  Nama Depan
                </label>
                <input
                  type="text"
                  required
                  className="input-field"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 13, marginBottom: 6 }}>
                  Nama Belakang
                </label>
                <input
                  type="text"
                  required
                  className="input-field"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 13, marginBottom: 6 }}>
                  Password Baru (opsional)
                </label>
                <input
                  type="password"
                  className="input-field"
                  placeholder="********"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <button type="submit" className="btn-primary">
                Simpan Perubahan
              </button>
              <button
                type="button"
                className="btn-primary btn-danger"
                onClick={handleDelete}
              >
                Hapus Akun
              </button>
            </form>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
