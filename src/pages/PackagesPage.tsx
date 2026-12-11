import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Search, Star, Users } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { formatRupiah, packages } from '../data/packages';
import { useTravelStore } from '../context/TravelStoreContext';

type CategoryFilter = 'Semua' | 'Pantai' | 'Gunung' | 'Budaya' | 'Event';
type SortOption = 'popular' | 'price-asc' | 'price-desc' | 'rating';

export function PackagesPage() {
  const { isWishlisted, toggleWishlist } = useTravelStore();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('Semua');
  const [sortBy, setSortBy] = useState<SortOption>('popular');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = packages.filter((p) => {
      const matchCat = category === 'Semua' || p.category === category;
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'rating') {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [query, category, sortBy]);

  return (
    <>
      <Navbar />
      <main className="page-main container">
        <div style={{ marginBottom: 24 }}>
          <h1 className="font-editorial" style={{ margin: '0 0 6px', fontSize: 34 }}>Katalog Paket Open-Trip</h1>
          <p style={{ color: '#94a3b8', margin: 0 }}>
            Pilih paket wisata terkurasi lengkap dengan jadwal, kuota, dan
            pemandu lokal.
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 12,
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 24,
          }}
        >
          <div style={{ position: 'relative', flex: '1 1 260px', maxWidth: 360 }}>
            <Search
              size={16}
              color="#94a3b8"
              style={{ position: 'absolute', left: 12, top: 12 }}
            />
            <input
              type="text"
              className="input-field"
              style={{ paddingLeft: 38 }}
              placeholder="Cari paket atau kota..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="city-tabs" style={{ marginBottom: 0 }}>
            {(['Semua', 'Pantai', 'Gunung', 'Budaya', 'Event'] as const).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`city-tab ${category === cat ? 'active' : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              )
            )}
          </div>

          <select
            className="input-field"
            style={{ width: 'auto', minWidth: 170 }}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
          >
            <option value="popular">Terpopuler</option>
            <option value="price-asc">Harga Terendah</option>
            <option value="price-desc">Harga Tertinggi</option>
            <option value="rating">Rating Tertinggi</option>
          </select>
        </div>

        {filtered.length === 0 ? (
          <div className="content-card" style={{ textAlign: 'center' }}>
            <p style={{ color: '#94a3b8' }}>
              Tidak ada paket yang cocok dengan pencarianmu.
            </p>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setQuery('');
                setCategory('Semua');
              }}
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: 20,
            }}
          >
            {filtered.map((pkg) => {
              const wishId = `pkg:${pkg.slug}`;
              const saved = isWishlisted(wishId);
              return (
                <div className="package-card-inner" key={pkg.slug}>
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
                      <Heart size={16} fill={saved ? 'currentColor' : 'none'} />
                    </button>
                  </div>

                  <Link to={`/paket/${pkg.slug}`} className="package-card-body">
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
                    <div
                      style={{
                        fontSize: 12,
                        color: '#10b981',
                        marginBottom: 10,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 5,
                      }}
                    >
                      <Users size={13} /> Tersisa {pkg.quotaLeft} slot
                    </div>
                    <div className="package-price-row">
                      <span className="package-price">
                        {formatRupiah(pkg.price)}
                      </span>
                      <span style={{ fontSize: 12, color: '#94a3b8' }}>
                        Pesan →
                      </span>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
