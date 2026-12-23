import { ArrowUp } from 'lucide-react';
import { portfolio } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border-subtle/80 bg-surface/40">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-center sm:flex-row sm:px-8 sm:text-left">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-accent/35 bg-canvas font-mono text-[0.65rem] font-semibold text-accent">
            {portfolio.profile.initials}
          </span>
          <p className="text-sm text-ink-muted">
            © {year} {portfolio.profile.name} · {portfolio.profile.location}
          </p>
        </div>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle px-3.5 py-2 font-mono text-xs tracking-wider text-ink-secondary uppercase transition-colors hover:border-accent/50 hover:text-accent"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
