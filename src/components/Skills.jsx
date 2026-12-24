import {
  Atom,
  Braces,
  Code,
  Database,
  FileCode2,
  GitBranch,
  Github,
  Hexagon,
  Layers,
  Layout,
  Palette,
  Server,
  Terminal,
  Workflow,
  Wrench,
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';
import './Skills.css';

const ICON_MAP = {
  Atom,
  Braces,
  Code,
  Database,
  FileCode2,
  GitBranch,
  Github,
  Hexagon,
  Layers,
  Layout,
  Palette,
  Server,
  Terminal,
  Workflow,
  Wrench,
};

export default function Skills({ skillGroups }) {
  const [gridRef, gridVisible] = useScrollReveal();

  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Tools & Technologies I Work With"
          description="Grouped across frontend, backend, database, programming, and version-control fundamentals."
        />

        <div ref={gridRef} className="skills-grid">
          {skillGroups.map((group, index) => {
            const GroupIcon = ICON_MAP[group.icon] || Code;
            return (
              <article
                key={group.category}
                className={`surface-card skill-group-card reveal reveal-delay-${
                  (index % 4) + 1
                } ${gridVisible ? 'is-visible' : ''} ${
                  group.category === 'Frontend' ? 'skill-group-card--wide' : ''
                }`}
              >
                <div className="skill-group-header">
                  <span className="skill-group-icon" aria-hidden="true">
                    <GroupIcon size={19} strokeWidth={2} />
                  </span>
                  <h3 className="skill-group-title">{group.category}</h3>
                </div>

                <ul className="skill-chip-list">
                  {group.skills.map((skill) => {
                    const SkillIcon = ICON_MAP[skill.icon] || Code;
                    return (
                      <li key={skill.name} className="skill-chip">
                        <span className="skill-chip-icon" aria-hidden="true">
                          <SkillIcon size={17} strokeWidth={2} />
                        </span>
                        <span className="skill-chip-name">{skill.name}</span>
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
