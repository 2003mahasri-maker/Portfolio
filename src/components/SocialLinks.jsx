import { Github, Mail } from 'lucide-react';

export default function SocialLinks({ github, email, includeEmail = false, className = '' }) {
  const items = [];

  if (github) {
    items.push({
      label: 'GitHub',
      href: github,
      Icon: Github,
      external: true,
    });
  }

  if (includeEmail && email) {
    items.push({
      label: 'Email',
      href: `mailto:${email}`,
      Icon: Mail,
      external: false,
    });
  }

  if (items.length === 0) return null;

  return (
    <div className={`social-links ${className}`.trim()}>
      {items.map(({ label, href, Icon, external }) => (
        <a
          key={label}
          href={href}
          className="social-icon-btn"
          aria-label={label}
          title={label}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          <Icon size={18} strokeWidth={2} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}
