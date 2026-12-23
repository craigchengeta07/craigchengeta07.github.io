import { GraduationCap, MapPin, ShieldCheck } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import { SectionHeader } from './SectionHeader';

interface AboutProps {
  number: string;
}

export function About({ number }: AboutProps) {
  const { ref, visible } = useReveal();
  const { profile } = portfolio;

  const facts = [
    { icon: MapPin, label: 'Location', value: profile.location },
    { icon: GraduationCap, label: 'Programme', value: profile.degree },
    { icon: ShieldCheck, label: 'Institution', value: profile.institution },
  ];

  return (
    <section id="about" className="border-t border-border-subtle/60 py-24 sm:py-32">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-5 sm:px-8 ${visible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          number={number}
          label="About"
          title="Grounded in security, building for everyday campus needs."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-5 lg:col-span-7">
            {profile.aboutParagraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base leading-[1.8] text-ink-secondary sm:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <aside className="lg:col-span-5" aria-label="Profile details">
            <dl className="divide-y divide-border-subtle rounded-2xl border border-border-subtle bg-surface/75">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4 p-5 sm:p-6">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent/25 bg-accent/8 text-accent">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="font-mono text-xs tracking-[0.14em] text-ink-muted uppercase">
                      {label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium leading-snug text-ink sm:text-base">
                      {value}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
