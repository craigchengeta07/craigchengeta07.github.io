import { Award, Code2, GraduationCap } from 'lucide-react';
import { portfolio, type JourneyItem } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import { SectionHeader } from './SectionHeader';

interface JourneyProps {
  number: string;
}

const typeMeta: Record<JourneyItem['type'], { label: string; icon: typeof GraduationCap }> = {
  education: { label: 'Education', icon: GraduationCap },
  certification: { label: 'Certification', icon: Award },
  project: { label: 'Project', icon: Code2 },
};

export function Journey({ number }: JourneyProps) {
  const { ref, visible } = useReveal();

  return (
    <section id="journey" className="border-t border-border-subtle/60 py-24 sm:py-32">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-5 sm:px-8 ${visible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          number={number}
          label="Journey"
          title="Academic path, coursework, and projects."
        />

        <ol className="relative space-y-6 border-l border-border-strong/80 pl-7 sm:space-y-8 sm:pl-10">
          {portfolio.journey.map((item) => {
            const meta = typeMeta[item.type];
            const Icon = meta.icon;
            return (
              <li key={item.id} className="relative">
                <span
                  className="absolute top-6 -left-[2.15rem] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-accent bg-canvas shadow-[0_0_12px_rgba(34,211,238,0.55)] sm:-left-[2.95rem]"
                  aria-hidden="true"
                />

                <article className="card-interactive rounded-2xl border border-border-subtle bg-surface/70 p-6 sm:p-7">
                  <div className="mb-3 flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[0.7rem] font-medium tracking-wider text-accent uppercase">
                      <Icon className="h-3 w-3" aria-hidden="true" />
                      {meta.label}
                    </span>
                    <span className="font-mono text-xs tracking-wider text-ink-muted uppercase">
                      {item.label}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-ink sm:text-2xl">{item.title}</h3>
                  <p className="mt-1 text-sm font-medium text-accent/90">{item.organization}</p>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-secondary sm:text-base">
                    {item.description}
                  </p>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
