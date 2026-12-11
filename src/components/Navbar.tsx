import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  Compass,
  Heart,
  HelpCircle,
  Home,
  LogOut,
  MapPin,
  Menu,
  MessageCircle,
  Ticket,
  User as UserIcon,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTravelStore } from '../context/TravelStoreContext';

interface NavbarProps {
  transparent?: boolean;
}

export function Navbar({ transparent = false }: NavbarProps) {
  const { user, logout } = useAuth();
  const { wishlist } = useTravelStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setSupportOpen(false);
        setUserMenuOpen(false);
      }
    };
    window.addEventListener('click', onClickOutside);
    return () => window.removeEventListener('click', onClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    setMobileOpen(false);
    navigate('/');
  };

  const headerClass = [
    'site-header',
    transparent ? 'transparent' : '',
    scrolled ? 'scrolled' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <header className={headerClass} ref={navRef}>
      <div className="container header-inner">
        <Link
          to="/"
          className="header-logo"
          onClick={() => setMobileOpen(false)}
        >
          <img src="./assets/logo.png" alt="TraVacation Logo" />
        </Link>

        <button
          type="button"
          className="mobile-toggle"
          aria-label="Toggle navigation"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <nav className={`header-nav ${mobileOpen ? 'open' : ''}`}>
          <div className="dropdown-wrapper">
            <button
              type="button"
              className="nav-link"
              onClick={(e) => {
                e.stopPropagation();
                setSupportOpen((prev) => !prev);
                setUserMenuOpen(false);
              }}
            >
              Support <ChevronDown size={16} />
            </button>
            {supportOpen && (
              <div className="dropdown-menu">
                <Link
                  to="/help-center"
                  className="dropdown-item"
                  onClick={() => {
                    setSupportOpen(false);
                    setMobileOpen(false);
                  }}
                >
                  <MessageCircle size={16} /> Help Center
                </Link>
                <Link
                  to="/faq"
                  className="dropdown-item"
                  onClick={() => {
                    setSupportOpen(false);
                    setMobileOpen(false);
                  }}
                >
                  <HelpCircle size={16} /> FAQ
                </Link>
              </div>
            )}
          </div>

          <Link
            to="/"
            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
            onClick={() => setMobileOpen(false)}
          >
            <Home size={16} /> Beranda
          </Link>

          <Link
            to="/paket"
            className={`nav-link ${location.pathname === '/paket' ? 'active' : ''}`}
            onClick={() => setMobileOpen(false)}
          >
            <Compass size={16} /> Paket Wisata
          </Link>

          <Link
            to="/peta"
            className={`nav-link ${location.pathname === '/peta' ? 'active' : ''}`}
            onClick={() => setMobileOpen(false)}
          >
            <MapPin size={16} /> Peta Trip
          </Link>

          <Link
            to={user ? '/profil?tab=wishlist' : '/login'}
            className="icon-badge-btn"
            title="Wishlist Saya"
            onClick={() => setMobileOpen(false)}
          >
            <Heart size={17} />
            {wishlist.length > 0 && (
              <span className="icon-badge-count">{wishlist.length}</span>
            )}
          </Link>

          {user ? (
            <div className="dropdown-wrapper">
              <button
                type="button"
                className="user-chip"
                onClick={(e) => {
                  e.stopPropagation();
                  setUserMenuOpen((prev) => !prev);
                  setSupportOpen(false);
                }}
              >
                <img src={user.avatar} alt={user.firstName} />
                <span>{user.firstName}</span>
                <ChevronDown size={14} />
              </button>
              {userMenuOpen && (
                <div className="dropdown-menu right">
                  <Link
                    to="/profil?tab=bookings"
                    className="dropdown-item"
                    onClick={() => {
                      setUserMenuOpen(false);
                      setMobileOpen(false);
                    }}
                  >
                    <Ticket size={16} /> Pesanan Saya
                  </Link>
                  <Link
                    to="/profil?tab=wishlist"
                    className="dropdown-item"
                    onClick={() => {
                      setUserMenuOpen(false);
                      setMobileOpen(false);
                    }}
                  >
                    <Heart size={16} /> Wishlist ({wishlist.length})
                  </Link>
                  <Link
                    to="/profil?tab=settings"
                    className="dropdown-item"
                    onClick={() => {
                      setUserMenuOpen(false);
                      setMobileOpen(false);
                    }}
                  >
                    <UserIcon size={16} /> Pengaturan Akun
                  </Link>
                  <button
                    type="button"
                    className="dropdown-item"
                    onClick={handleLogout}
                  >
                    <LogOut size={16} /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="auth-links">
              <Link
                to="/login"
                className="nav-link"
                onClick={() => setMobileOpen(false)}
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="btn-primary"
                style={{ padding: '8px 14px', fontSize: 13 }}
                onClick={() => setMobileOpen(false)}
              >
                Signup
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
