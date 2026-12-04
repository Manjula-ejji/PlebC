import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const CAREERS_URL = 'https://forms.gle/AAdVi5nn9mmSE2iz6';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';
  const isTorus = location.pathname === '/torus' || location.pathname === '/torus.html';
  const isBlog = location.pathname.startsWith('/blog') || location.pathname.startsWith('/post');
  const isContact = location.pathname === '/contact';

  const closeMenu = () => setMenuOpen(false);

  return (
    <header>
      <div className="wrap">
        <Link to="/" onClick={closeMenu} aria-label="PlebC Home">
          <img src="/assets/logo.webp" alt="PlebC" />
        </Link>

        <button
          type="button"
          className="menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          Menu
        </button>

        <nav className={menuOpen ? 'open' : ''} onClick={closeMenu}>
          <Link to="/" aria-current={isHome ? 'page' : undefined}>
            Home
          </Link>
          <Link to="/torus" aria-current={isTorus ? 'page' : undefined}>
            TORUS Solution
          </Link>
          <Link to="/blog" aria-current={isBlog ? 'page' : undefined}>
            Blog
          </Link>
          <a href={CAREERS_URL} target="_blank" rel="noopener noreferrer">
            Careers
          </a>
          <Link
            className="contact"
            to="/contact"
            onClick={closeMenu}
            aria-current={isContact ? 'page' : undefined}
          >
            Contact Us ↗
          </Link>
        </nav>
      </div>
      <div className="bar" />
    </header>
  );
}
