import { Briefcase, Code2, Globe, MapPin, Sparkles, Target, TrendingUp } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';
import './About.css';

const HIGHLIGHT_ICONS = {
  Code2,
  TrendingUp,
  Target,
};

export default function About({ about, location }) {
  const [introRef, introVisible] = useScrollReveal();
  const [cardsRef, cardsVisible] = useScrollReveal();
  const [expRef, expVisible] = useScrollReveal();

  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <SectionHeader
          eyebrow="About Me"
          title={about.heading}
          description="A concise overview of my background, engineering interests, and hands-on learning journey."
        />

        <div className="about-layout">
          {/* Narrative Card */}
          <div
            ref={introRef}
            className={`surface-card about-narrative reveal ${introVisible ? 'is-visible' : ''}`}
          >
            {about.paragraphs.map((paragraph, index) => (
              <p key={index} className="about-paragraph">
                {paragraph}
              </p>
            ))}

            {location && (
              <div className="about-location-chip">
                <MapPin size={16} strokeWidth={2} aria-hidden="true" />
                <span>Based in {location}</span>
              </div>
            )}

            {(about.softSkills?.length > 0 || about.languages?.length > 0) && (
              <div className="about-personal-meta">
                {about.softSkills?.length > 0 && (
                  <div className="about-meta-group">
                    <span className="about-meta-label">
                      <Sparkles size={14} aria-hidden="true" />
                      Soft Skills
                    </span>
                    <ul className="about-meta-tags">
                      {about.softSkills.map((skill) => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {about.languages?.length > 0 && (
                  <div className="about-meta-group">
                    <span className="about-meta-label">
                      <Globe size={14} aria-hidden="true" />
                      Languages
                    </span>
                    <ul className="about-meta-tags">
                      {about.languages.map((lang) => (
                        <li key={lang}>{lang}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Highlight Cards */}
          <div ref={cardsRef} className="about-highlights">
            {about.highlights.map((item, index) => {
              const Icon = HIGHLIGHT_ICONS[item.icon] || Code2;
              return (
                <article
                  key={item.title}
                  className={`surface-card about-highlight-card reveal reveal-delay-${
                    index + 1
                  } ${cardsVisible ? 'is-visible' : ''}`}
                >
                  <div className="about-icon-box" aria-hidden="true">
                    <Icon size={20} strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="about-highlight-title">{item.title}</h3>
                    <p className="about-highlight-text">{item.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Practical Experience Cards (from existing verified portfolio) */}
        {about.experience?.length > 0 && (
          <div
            ref={expRef}
            className={`about-experience reveal ${expVisible ? 'is-visible' : ''}`}
          >
            <div className="about-experience-header">
              <Briefcase size={18} strokeWidth={2} aria-hidden="true" />
              <h3>Practical Experience &amp; Internships</h3>
            </div>
            <div className="about-experience-grid">
              {about.experience.map((exp, index) => (
                <article
                  key={`${exp.organization}-${exp.role}`}
                  className={`surface-card exp-card reveal reveal-delay-${index + 1} ${
                    expVisible ? 'is-visible' : ''
                  }`}
                >
                  <span className="exp-period">{exp.period}</span>
                  <h4 className="exp-role">{exp.role}</h4>
                  <p className="exp-org">{exp.organization}</p>
                  <p className="exp-summary">{exp.summary}</p>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
