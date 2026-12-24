import { GraduationCap } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';
import './Education.css';

export default function Education({ education }) {
  const [timelineRef, timelineVisible] = useScrollReveal({ threshold: 0.1 });

  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Academic Background"
          title="Education Timeline"
          description="My formal education and computer science foundation."
        />

        <div ref={timelineRef} className="timeline">
          {education.map((item, index) => (
            <article
              key={`${item.level}-${item.institution}`}
              className={`timeline-item reveal reveal-delay-${
                Math.min(index + 1, 4)
              } ${timelineVisible ? 'is-visible' : ''}`}
            >
              <div className="timeline-marker" aria-hidden="true">
                <GraduationCap size={17} strokeWidth={2} />
              </div>

              <div className="surface-card timeline-card">
                <div className="timeline-card-top">
                  <div>
                    <span className="timeline-level">{item.level}</span>
                    <h3 className="timeline-degree">{item.degree}</h3>
                  </div>
                  <span className="timeline-period">{item.period}</span>
                </div>

                <p className="timeline-institution">{item.institution}</p>
                {item.detail && <p className="timeline-detail">{item.detail}</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
