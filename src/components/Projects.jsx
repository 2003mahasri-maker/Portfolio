import {
  Building2,
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Github,
  GraduationCap,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';
import './Projects.css';

const PROJECT_ICONS = {
  Building2,
  ShoppingBag,
  ShieldCheck,
  GraduationCap,
};

function ProjectPreview({ project }) {
  const [imgFailed, setImgFailed] = useState(false);
  const Icon = PROJECT_ICONS[project.icon] || FolderGit2;

  if (project.screenshot && !imgFailed) {
    return (
      <div className="project-media">
        <img
          src={project.screenshot}
          alt={project.screenshotAlt || project.title}
          className="project-screenshot"
          loading="lazy"
          onError={() => setImgFailed(true)}
        />
      </div>
    );
  }

  return (
    <div className="project-media project-media--placeholder" aria-hidden="true">
      <div className="placeholder-grid-pattern" />
      <div className="placeholder-glow" />
      <div className="placeholder-window">
        <div className="placeholder-window-bar">
          <span />
          <span />
          <span />
          <span className="placeholder-window-tag">{project.category}</span>
        </div>
        <div className="placeholder-window-body">
          <span className="placeholder-icon-badge">
            <Icon size={30} strokeWidth={1.75} />
          </span>
          <span className="placeholder-title-preview">{project.title}</span>
          <span className="placeholder-note">Screenshot preview coming soon</span>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, index, isVisible }) {
  return (
    <article
      className={`surface-card project-card reveal reveal-delay-${
        (index % 2) + 1
      } ${isVisible ? 'is-visible' : ''}`}
    >
      <ProjectPreview project={project} />

      <div className="project-body">
        <div className="project-meta-row">
          <span className="project-category">{project.category}</span>
        </div>

        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>

        {project.highlights?.length > 0 && (
          <ul className="project-highlights">
            {project.highlights.map((item) => (
              <li key={item}>
                <CheckCircle2 size={14} strokeWidth={2.2} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        <ul className="project-tech-list" aria-label="Technologies used">
          {project.technologies.map((tech) => (
            <li key={tech} className="project-tech-tag">
              {tech}
            </li>
          ))}
        </ul>

        <div className="project-actions">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <Github size={15} strokeWidth={2} aria-hidden="true" />
              GitHub
            </a>
          ) : (
            <span
              className="btn btn-sm btn-disabled"
              aria-disabled="true"
              title="Add the GitHub repository URL in src/data/portfolioData.js"
            >
              <Github size={15} strokeWidth={2} aria-hidden="true" />
              GitHub
            </span>
          )}

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              <ExternalLink size={15} strokeWidth={2.1} aria-hidden="true" />
              Live Demo
            </a>
          ) : (
            <span
              className="btn btn-sm btn-disabled"
              aria-disabled="true"
              title="Add the live demo URL in src/data/portfolioData.js"
            >
              <ExternalLink size={15} strokeWidth={2.1} aria-hidden="true" />
              Live Demo
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects({ projects }) {
  const [gridRef, gridVisible] = useScrollReveal({ threshold: 0.08 });

  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Selected Full-Stack Builds"
          description="Real MERN stack applications focused on clean UI design, structured REST APIs, authentication, and database-backed workflows."
        />

        <div ref={gridRef} className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              isVisible={gridVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
