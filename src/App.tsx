import { useMemo } from 'react';
import { About } from './components/About';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Journey } from './components/Journey';
import { Navbar, type NavItem } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { portfolio } from './data/portfolio';
import { useActiveSection } from './hooks/useActiveSection';

interface SectionDef {
  id: string;
  label: string;
  render: (number: string) => JSX.Element;
}

export function App() {
  const hasContact = Boolean(
    portfolio.contact.email || portfolio.contact.linkedin || portfolio.contact.github,
  );

  // Build ordered section list dynamically so section numbers never skip
  // when optional sections (like Skills or Contact) have no data yet.
  const sections = useMemo(() => {
    const list: SectionDef[] = [
      { id: 'about', label: 'About', render: (n) => <About key="about" number={n} /> },
    ];

    if (portfolio.journey.length > 0) {
      list.push({
        id: 'journey',
        label: 'Journey',
        render: (n) => <Journey key="journey" number={n} />,
      });
    }

    if (portfolio.skills.length > 0) {
      list.push({
        id: 'skills',
        label: 'Skills',
        render: (n) => <Skills key="skills" number={n} />,
      });
    }

    if (portfolio.projects.length > 0) {
      list.push({
        id: 'projects',
        label: 'Projects',
        render: (n) => <Projects key="projects" number={n} />,
      });
    }

    if (portfolio.achievements.length > 0 || portfolio.goals.length > 0) {
      list.push({
        id: 'achievements',
        label: 'Achievements',
        render: (n) => <Achievements key="achievements" number={n} />,
      });
    }

    if (hasContact) {
      list.push({
        id: 'contact',
        label: 'Contact',
        render: (n) => <Contact key="contact" number={n} />,
      });
    }

    return list.map((section, idx) => ({
      ...section,
      number: String(idx + 1).padStart(2, '0'),
    }));
  }, [hasContact]);

  const navItems: NavItem[] = useMemo(
    () => sections.map(({ id, label, number }) => ({ id, label, number })),
    [sections],
  );

  const activeId = useActiveSection(sections.map((s) => s.id));

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-canvas focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Navbar items={navItems} activeId={activeId} />

      <main id="main-content">
        <Hero hasContact={hasContact} />
        {sections.map((section) => section.render(section.number))}
      </main>

      <Footer />
    </div>
  );
}

export default App;
