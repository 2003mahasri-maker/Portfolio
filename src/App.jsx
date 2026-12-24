import { useMemo } from 'react';
import { portfolioData } from './data/portfolioData';
import { useActiveSection } from './hooks/useActiveSection';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const {
    personal,
    navLinks,
    about,
    skillGroups,
    projects,
    education,
    certifications,
  } = portfolioData;

  const sectionIds = useMemo(() => navLinks.map((link) => link.id), [navLinks]);
  const activeSection = useActiveSection(sectionIds);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        brandMark={personal.brandMark}
        shortName={personal.shortName}
        navLinks={navLinks}
        activeSection={activeSection}
      />

      <main id="main-content">
        <Hero personal={personal} />
        <About about={about} location={personal.location} />
        <Skills skillGroups={skillGroups} />
        <Projects projects={projects} />
        <Education education={education} />
        <Certifications certifications={certifications} />
        <Contact personal={personal} />
      </main>

      <Footer personal={personal} />
    </>
  );
}
