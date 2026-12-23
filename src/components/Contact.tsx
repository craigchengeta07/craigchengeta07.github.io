import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import { SectionHeader } from './SectionHeader';

interface ContactProps {
  number: string;
}

export function Contact({ number }: ContactProps) {
  const { ref, visible } = useReveal();
  const { email, linkedin, github } = portfolio.contact;

  const links = [
    email
      ? {
          id: 'email',
          label: 'Email',
          value: email,
          href: `mailto:${email}`,
          icon: Mail,
          external: false,
        }
      : null,
    linkedin
      ? {
          id: 'linkedin',
          label: 'LinkedIn',
          value: 'Connect on LinkedIn',
          href: linkedin,
          icon: Linkedin,
          external: true,
        }
      : null,
    github
      ? {
          id: 'github',
          label: 'GitHub',
          value: github.replace(/^https?:\/\/(www\.)?/, ''),
          href: github,
          icon: Github,
          external: true,
        }
      : null,
  ].filter((item): item is NonNullable<typeof item> => item !== null);

  if (links.length === 0) return null;

  return (
    <section id="contact" className="border-t border-border-subtle/60 py-24 sm:py-32">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-5 sm:px-8 ${visible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          number={number}
          label="Contact"
          title="Let’s connect."
          description="Reach out via any of the channels below."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {links.map(({ id, label, value, href, icon: Icon, external }) => (
            <a
              key={id}
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="card-interactive group flex items-center justify-between gap-4 rounded-2xl border border-border-subtle bg-surface/80 p-6"
            >
              <div className="flex min-w-0 items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-xs tracking-[0.14em] text-ink-muted uppercase">
                    {label}
                  </p>
                  <p className="mt-1 truncate text-sm font-medium text-ink sm:text-base">
                    {value}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-5 w-5 shrink-0 text-ink-muted transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
