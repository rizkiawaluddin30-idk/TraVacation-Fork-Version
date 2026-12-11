import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Calculator,
  ChevronDown,
  HelpCircle,
  LogOut,
  MapPin,
  Menu,
  MessageCircle,
  User as UserIcon,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  transparent?: boolean;
}

export function Navbar({ transparent = false }: NavbarProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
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
            to="/peta"
            className="nav-link"
            onClick={() => setMobileOpen(false)}
          >
            Peta <MapPin size={16} />
          </Link>

          <Link
            to="/kalkulator"
            className="nav-link"
            onClick={() => setMobileOpen(false)}
          >
            Kalkulator Wisata <Calculator size={16} />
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
                    to="/profil"
                    className="dropdown-item"
                    onClick={() => {
                      setUserMenuOpen(false);
                      setMobileOpen(false);
                    }}
                  >
                    <UserIcon size={16} /> Edit Profil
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
              <span>|</span>
              <Link
                to="/signup"
                className="nav-link"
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
