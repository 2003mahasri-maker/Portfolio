import { useScrollReveal } from '../hooks/useScrollReveal';
import './SectionHeader.css';

export default function SectionHeader({ eyebrow, title, description, align = 'center' }) {
  const [ref, isVisible] = useScrollReveal({ threshold: 0.2 });

  return (
    <div
      ref={ref}
      className={`section-header section-header--${align} reveal ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      {eyebrow && (
        <span className="section-eyebrow">
          <span className="section-eyebrow-line" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2 className="section-title">{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}
