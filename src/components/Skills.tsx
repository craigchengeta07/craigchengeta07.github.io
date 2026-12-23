import { portfolio } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import { SectionHeader } from './SectionHeader';

interface SkillsProps {
  number: string;
}

export function Skills({ number }: SkillsProps) {
  const { ref, visible } = useReveal();

  if (portfolio.skills.length === 0) return null;

  return (
    <section id="skills" className="border-t border-border-subtle/60 py-24 sm:py-32">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-5 sm:px-8 ${visible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          number={number}
          label="Skills"
          title="Tools and focus areas."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {portfolio.skills.map((group) => (
            <div
              key={group.category}
              className="card-interactive rounded-2xl border border-border-subtle bg-surface/75 p-6"
            >
              <h3 className="font-mono text-xs font-medium tracking-[0.16em] text-accent uppercase">
                {group.category}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg border border-border-strong/70 bg-canvas/80 px-3 py-1.5 text-sm text-ink-secondary"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
