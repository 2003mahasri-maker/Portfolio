import { useState } from 'react';
import { ArrowRight, Download, MapPin } from 'lucide-react';
import { useTypewriter } from '../hooks/useTypewriter';
import SocialLinks from './SocialLinks';
import './Hero.css';

export default function Hero({ personal }) {
  const [imageError, setImageError] = useState(false);
  const [resumeNotice, setResumeNotice] = useState('');
  const typedRole = useTypewriter(personal.roles?.length ? personal.roles : [personal.role]);

  const handleResumeClick = async (event) => {
    event.preventDefault();
    setResumeNotice('');

    try {
      const response = await fetch(personal.resumeUrl, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';

      if (response.ok && (!contentType || contentType.includes('pdf') || contentType.includes('octet-stream'))) {
        const link = document.createElement('a');
        link.href = personal.resumeUrl;
        link.download = personal.resumeFileName || 'resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        return;
      }
    } catch {
      // Fallback notice below
    }

    setResumeNotice(
      'Resume file not found yet. Place your real PDF at public/resume.pdf to enable download.'
    );
  };

  return (
    <section id="home" className="hero">
      <div className="hero-glow hero-glow--top" aria-hidden="true" />
      <div className="hero-glow hero-glow--left" aria-hidden="true" />

      <div className={`container hero-grid ${imageError ? 'hero-grid--single' : ''}`}>
        {/* Left Column — Text Introduction */}
        <div className="hero-content">
          <div className="hero-availability hero-enter">
            <span className="status-dot" aria-hidden="true" />
            <span>{personal.availability}</span>
          </div>

          <h1 className="hero-title hero-enter hero-enter-delay-1">
            {personal.greeting}{' '}
            <span className="hero-name-accent">{personal.name}.</span>
          </h1>

          <div className="hero-role-row hero-enter hero-enter-delay-2" aria-live="polite">
            <span className="hero-role-prefix" aria-hidden="true">
              &lt;/&gt;
            </span>
            <p className="hero-role">
              <span className="sr-only">{personal.role}</span>
              <span aria-hidden="true">{typedRole}</span>
              <span className="typing-caret" aria-hidden="true" />
            </p>
          </div>

          <p className="hero-bio hero-enter hero-enter-delay-3">{personal.bio}</p>

          <div className="hero-cta-group hero-enter hero-enter-delay-3">
            <a href="#projects" className="btn btn-primary">
              View My Projects
              <ArrowRight size={17} strokeWidth={2.2} aria-hidden="true" />
            </a>
            <a
              href={personal.resumeUrl}
              download={personal.resumeFileName}
              onClick={handleResumeClick}
              className="btn btn-secondary"
            >
              <Download size={17} strokeWidth={2.1} aria-hidden="true" />
              Download Resume
            </a>
          </div>

          {resumeNotice && (
            <p className="hero-notice" role="status" aria-live="polite">
              {resumeNotice}
            </p>
          )}

          {(personal.github || personal.location) && (
            <div className="hero-meta hero-enter hero-enter-delay-4">
              <SocialLinks github={personal.github} />
              {personal.location && (
                <span className="hero-location">
                  <MapPin size={15} strokeWidth={2} aria-hidden="true" />
                  {personal.location}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Right Column — Shown automatically when public/profile.png is present */}
        {!imageError && (
          <div className="hero-visual hero-media-enter">
            <div className="profile-frame">
              <div className="profile-ring" aria-hidden="true" />
              <div className="profile-card">
                <img
                  src={personal.profileImage}
                  alt={`Portrait of ${personal.name}`}
                  className="profile-image"
                  onError={() => setImageError(true)}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
