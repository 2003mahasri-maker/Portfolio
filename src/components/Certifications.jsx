import { Award, Calendar, ExternalLink } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';
import './Certifications.css';

export default function Certifications({ certifications }) {
  const [contentRef, contentVisible] = useScrollReveal({ threshold: 0.14 });
  const hasCertificates = Array.isArray(certifications) && certifications.length > 0;

  return (
    <section id="certifications" className="section section-alt">
      <div className="container">
        <SectionHeader
          eyebrow="Credentials"
          title="Certifications"
          description="Verified technical certifications and completed learning credentials."
        />

        <div
          ref={contentRef}
          className={`reveal ${contentVisible ? 'is-visible' : ''}`}
        >
          {hasCertificates ? (
            <div className="cert-grid">
              {certifications.map((cert, index) => (
                <article
                  key={`${cert.title}-${index}`}
                  className="surface-card cert-card"
                >
                  {cert.image && (
                    <div className="cert-image-wrap">
                      <img
                        src={cert.image}
                        alt={`${cert.title} certificate`}
                        className="cert-image"
                        loading="lazy"
                      />
                    </div>
                  )}

                  <div className="cert-body">
                    <div className="cert-icon-row">
                      <span className="cert-icon-box" aria-hidden="true">
                        <Award size={19} strokeWidth={2} />
                      </span>
                      {cert.date && (
                        <span className="cert-date">
                          <Calendar size={13} aria-hidden="true" />
                          {cert.date}
                        </span>
                      )}
                    </div>

                    <h3 className="cert-title">{cert.title}</h3>
                    {cert.issuer && <p className="cert-issuer">{cert.issuer}</p>}
                    {cert.summary && <p className="cert-summary">{cert.summary}</p>}

                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary btn-sm cert-link"
                      >
                        View Credential
                        <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="surface-card cert-empty">
              <span className="cert-empty-icon" aria-hidden="true">
                <Award size={26} strokeWidth={1.8} />
              </span>
              <h3>Verified certifications will appear here</h3>
              <p>
                Only verified credentials are showcased in this portfolio. Add completed
                certificates in <code>src/data/portfolioData.js</code> to display them
                automatically.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
