import { ArrowUp } from 'lucide-react';
import SocialLinks from './SocialLinks';
import './Footer.css';

export default function Footer({ personal }) {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (window.location.hash !== '#home') {
      window.history.replaceState(null, '', '#home');
    }
  };

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a href="#home" className="brand-mark" aria-label={`${personal.shortName} back to top`}>
            <span className="brand-monogram" aria-hidden="true">
              {personal.brandMark}
            </span>
            <span>
              {personal.name}
              <span className="brand-dot">.</span>
            </span>
          </a>
          <p className="footer-copy">
            &copy; {year} {personal.name}. All rights reserved.
          </p>
        </div>

        <div className="footer-right">
          <SocialLinks
            github={personal.github}
            email={personal.email}
            includeEmail
          />

          <button
            type="button"
            onClick={scrollToTop}
            className="btn btn-secondary btn-sm footer-top-btn"
            aria-label="Back to top"
          >
            <ArrowUp size={15} strokeWidth={2.2} aria-hidden="true" />
            Top
          </button>
        </div>
      </div>
    </footer>
  );
}
