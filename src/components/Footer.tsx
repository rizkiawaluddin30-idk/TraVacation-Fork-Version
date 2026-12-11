import { Link } from 'react-router-dom';
import { Facebook, Instagram, Music2, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <img
              src="./assets/logo.png"
              alt="TraVacation"
              style={{ height: 44, marginBottom: 12 }}
            />
            <p
              style={{
                fontSize: 14,
                color: '#94a3b8',
                maxWidth: 340,
                margin: '0 0 16px',
              }}
            >
              Platform panduan wisata Nusantara untuk merencanakan destinasi,
              transportasi lokal, tour guide, hingga estimasi biaya perjalanan.
            </p>
            <img
              src="./assets/pesonaindonesia.png"
              alt="Pesona Indonesia"
              className="pesona-logo"
            />
          </div>

          <div>
            <h4 style={{ margin: '0 0 12px', fontSize: 15 }}>Jelajahi</h4>
            <div className="footer-links">
              <Link to="/">Beranda</Link>
              <Link to="/peta">Peta Interaktif</Link>
              <Link to="/transportasi">Detail Transportasi</Link>
              <Link to="/kalkulator">Kalkulator Wisata</Link>
            </div>
          </div>

          <div>
            <h4 style={{ margin: '0 0 12px', fontSize: 15 }}>Bantuan</h4>
            <div className="footer-links">
              <Link to="/faq">FAQ</Link>
              <Link to="/help-center">Help Center</Link>
              <Link to="/login">Masuk / Daftar</Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p style={{ margin: 0 }}>
            &copy; 2024–2026 TraVacation. All Rights Reserved.
          </p>

          <div className="footer-socials">
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noreferrer"
              className="social-link"
              aria-label="Instagram"
            >
              <Instagram size={17} />
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              className="social-link"
              aria-label="X"
            >
              <Twitter size={17} />
            </a>
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noreferrer"
              className="social-link"
              aria-label="Facebook"
            >
              <Facebook size={17} />
            </a>
            <a
              href="https://www.tiktok.com"
              target="_blank"
              rel="noreferrer"
              className="social-link"
              aria-label="TikTok"
            >
              <Music2 size={17} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
