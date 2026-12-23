import { ArrowUpRight, CheckCircle2, Clock3, Compass } from 'lucide-react';
import { portfolio, type ProjectStatus } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import { SectionHeader } from './SectionHeader';

interface ProjectsProps {
  number: string;
}

const statusConfig: Record<
  ProjectStatus,
  { label: string; badgeClass: string; icon: typeof Clock3 }
> = {
  'in-progress': {
    label: 'In Progress',
    badgeClass: 'border-accent/45 bg-accent/12 text-accent',
    icon: Clock3,
  },
  planned: {
    label: 'Planned',
    badgeClass: 'border-border-strong bg-surface-elevated text-ink-secondary',
    icon: Compass,
  },
  completed: {
    label: 'Completed',
    badgeClass: 'border-emerald-400/40 bg-emerald-400/10 text-emerald-300',
    icon: CheckCircle2,
  },
};

export function Projects({ number }: ProjectsProps) {
  const { ref, visible } = useReveal();

  return (
    <section id="projects" className="border-t border-border-subtle/60 py-24 sm:py-32">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-5 sm:px-8 ${visible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          number={number}
          label="Projects"
          title="Current builds and planned ideas."
          description="Practical projects shaped around student life and tech opportunities in Zimbabwe."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {portfolio.projects.map((project, index) => {
            const status = statusConfig[project.status];
            const StatusIcon = status.icon;
            const hasLinks = Boolean(project.liveUrl || project.repoUrl);

            return (
              <article
                key={project.id}
                className="card-interactive flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-surface/80 p-7 sm:p-8"
              >
                <div>
                  <div className="mb-6 flex items-center justify-between gap-4">
                    <span className="font-mono text-xs tracking-[0.16em] text-ink-muted">
                      PRJ_{String(index + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[0.7rem] font-medium tracking-wider uppercase ${status.badgeClass}`}
                    >
                      <StatusIcon className="h-3.5 w-3.5" aria-hidden="true" />
                      {status.label}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold tracking-tight text-ink sm:text-[1.65rem]">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                    {project.summary}
                  </p>

                  {project.highlights.length > 0 && (
                    <ul className="mt-6 space-y-2.5">
                      {project.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-sm text-ink-secondary"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-8 border-t border-border-subtle/80 pt-5">
                  <ul className="flex flex-wrap gap-2" aria-label={`${project.title} tags`}>
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md border border-border-subtle bg-canvas/70 px-2.5 py-1 font-mono text-xs text-ink-muted"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  {hasLinks && (
                    <div className="mt-5 flex flex-wrap gap-4">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary transition-colors hover:text-accent"
                        >
                          <span>Source Code</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
