import { ArrowUpRight, Github, Mail, MapPin, Phone } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';
import './Contact.css';

export default function Contact({ personal }) {
  const [cardRef, cardVisible] = useScrollReveal({ threshold: 0.15 });

  const contactItems = [];

  if (personal.email) {
    contactItems.push({
      label: 'Email',
      value: personal.email,
      href: `mailto:${personal.email}`,
      Icon: Mail,
      external: false,
    });
  }

  if (personal.phone) {
    contactItems.push({
      label: 'Phone',
      value: personal.phone,
      href: `tel:${personal.phone.replace(/[^\d+]/g, '')}`,
      Icon: Phone,
      external: false,
    });
  }

  if (personal.github) {
    contactItems.push({
      label: 'GitHub',
      value: personal.github.replace(/^https?:\/\//, ''),
      href: personal.github,
      Icon: Github,
      external: true,
    });
  }

  if (personal.location) {
    contactItems.push({
      label: 'Location',
      value: personal.location,
      href: '',
      Icon: MapPin,
      external: false,
    });
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let's Connect"
          description="Interested in discussing a software developer role, internship, or MERN stack project collaboration? Reach out directly."
        />

        <div
          ref={cardRef}
          className={`surface-card contact-panel reveal ${
            cardVisible ? 'is-visible' : ''
          }`}
        >
          <div className="contact-cta-column">
            <span className="contact-tag">Direct Contact</span>
            <h3 className="contact-heading">
              Ready to contribute to modern web engineering teams.
            </h3>
            <p className="contact-text">
              I welcome recruiter inquiries, technical discussions, and entry-level
              MERN Stack or Frontend Developer opportunities. No form delays—connect
              directly via email or professional profiles.
            </p>

            {personal.email ? (
              <a href={`mailto:${personal.email}`} className="btn btn-primary">
                <Mail size={17} strokeWidth={2.1} aria-hidden="true" />
                Send an Email
                <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
              </a>
            ) : (
              <span
                className="btn btn-disabled"
                aria-disabled="true"
                title="Add your real email address in src/data/portfolioData.js"
              >
                <Mail size={17} strokeWidth={2.1} aria-hidden="true" />
                Email Link Pending
              </span>
            )}
          </div>

          <div className="contact-info-grid">
            {contactItems.map(({ label, value, href, Icon, external }) => {
              const content = (
                <>
                  <span className="contact-item-icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={2} />
                  </span>
                  <span className="contact-item-content">
                    <span className="contact-item-label">{label}</span>
                    <span className="contact-item-value">{value}</span>
                  </span>
                  {href && (
                    <ArrowUpRight
                      size={16}
                      className="contact-item-arrow"
                      aria-hidden="true"
                    />
                  )}
                </>
              );

              return href ? (
                <a
                  key={label}
                  href={href}
                  className="contact-info-card contact-info-card--interactive"
                  {...(external
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                >
                  {content}
                </a>
              ) : (
                <div key={label} className="contact-info-card">
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
