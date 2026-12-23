import { ArrowUpRight, ShieldCheck, Target } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import { SectionHeader } from './SectionHeader';

interface AchievementsProps {
  number: string;
}

export function Achievements({ number }: AchievementsProps) {
  const { ref, visible } = useReveal();

  if (portfolio.achievements.length === 0 && portfolio.goals.length === 0) return null;

  return (
    <section id="achievements" className="border-t border-border-subtle/60 py-24 sm:py-32">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-5 sm:px-8 ${visible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          number={number}
          label="Achievements"
          title="Certifications and completed courses."
        />

        {portfolio.achievements.length > 0 && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {portfolio.achievements.map((item) => (
              <article
                key={item.id}
                className="card-interactive flex items-start gap-5 rounded-2xl border border-border-subtle bg-surface/80 p-6 sm:p-7"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-accent/35 bg-accent/10 text-accent">
                  <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-[0.7rem] font-medium tracking-wider text-accent uppercase">
                      {item.type}
                    </span>
                    <span className="text-border-strong" aria-hidden="true">
                      •
                    </span>
                    <span className="font-mono text-xs text-ink-muted">{item.date}</span>
                  </div>

                  <h3 className="mt-2 text-xl font-bold text-ink">{item.title}</h3>
                  <p className="mt-1 text-sm text-ink-secondary">{item.issuer}</p>

                  {item.credentialUrl && (
                    <a
                      href={item.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
                    >
                      <span>View Credential</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        {portfolio.goals.length > 0 && (
          <div className="mt-12">
            <h3 className="mb-4 font-mono text-xs font-medium tracking-[0.18em] text-ink-muted uppercase">
              Looking Ahead — Goals
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {portfolio.goals.map((goal) => (
                <div
                  key={goal.id}
                  className="card-interactive flex items-center gap-4 rounded-2xl border border-dashed border-border-strong/90 bg-surface/55 p-5 sm:p-6"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border-strong bg-canvas/80 text-accent">
                    <Target className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[0.68rem] font-medium tracking-wider text-ink-muted uppercase">
                      {goal.category}
                    </p>
                    <p className="mt-0.5 text-base font-semibold text-ink">{goal.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
