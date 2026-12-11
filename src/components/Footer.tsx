import { Facebook, Instagram, Music2, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-socials">
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noreferrer"
            className="social-link"
            aria-label="Instagram"
          >
            <Instagram size={18} />
          </a>
          <a
            href="https://x.com"
            target="_blank"
            rel="noreferrer"
            className="social-link"
            aria-label="X"
          >
            <Twitter size={18} />
          </a>
          <a
            href="https://www.facebook.com"
            target="_blank"
            rel="noreferrer"
            className="social-link"
            aria-label="Facebook"
          >
            <Facebook size={18} />
          </a>
          <a
            href="https://www.tiktok.com"
            target="_blank"
            rel="noreferrer"
            className="social-link"
            aria-label="TikTok"
          >
            <Music2 size={18} />
          </a>
        </div>

        <div className="footer-brand">
          <p>&copy; 2024–2026 TraVacation. All Rights Reserved.</p>
          <img
            src="./assets/pesonaindonesia.png"
            alt="Pesona Indonesia"
            className="pesona-logo"
          />
        </div>
      </div>
    </footer>
  );
}
