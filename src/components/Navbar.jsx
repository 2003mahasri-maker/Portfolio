import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import './Navbar.css';

export default function Navbar({ brandMark, shortName, navLinks, activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a
          href="#home"
          className="brand-mark"
          aria-label={`${shortName} portfolio home`}
          onClick={handleLinkClick}
        >
          <span className="brand-monogram" aria-hidden="true">
            {brandMark}
          </span>
          <span className="navbar-brand-text">
            {shortName}
            <span className="brand-dot">.</span>
          </span>
        </a>

        <nav className="navbar-desktop" aria-label="Primary navigation">
          <ul className="navbar-links">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={`navbar-link ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="navbar-actions">
          <a href="#contact" className="btn btn-primary btn-sm navbar-cta">
            Let&apos;s Talk
            <ArrowUpRight size={15} strokeWidth={2.4} aria-hidden="true" />
          </a>

          <button
            type="button"
            className="navbar-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-navigation"
        className={`navbar-mobile ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="navbar-mobile-backdrop" onClick={() => setMenuOpen(false)} />
        <nav className="navbar-mobile-panel" aria-label="Mobile navigation">
          <ul className="navbar-mobile-links">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={`navbar-mobile-link ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={handleLinkClick}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href="#contact"
            className="btn btn-primary navbar-mobile-cta"
            onClick={handleLinkClick}
          >
            Let&apos;s Talk
            <ArrowUpRight size={16} strokeWidth={2.4} aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}
