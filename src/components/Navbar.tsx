import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { portfolio } from '../data/portfolio';

export interface NavItem {
  id: string;
  label: string;
  number: string;
}

interface NavbarProps {
  items: NavItem[];
  activeId: string;
}

export function Navbar({ items, activeId }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled || menuOpen
          ? 'border-b border-border-subtle/90 bg-canvas/88 backdrop-blur-md'
          : 'border-b border-transparent bg-canvas/40 backdrop-blur-xs'
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="group flex items-center gap-3 text-ink transition-colors hover:text-accent"
          aria-label={`${portfolio.profile.name} — back to top`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-accent/40 bg-surface font-mono text-xs font-semibold tracking-wider text-accent transition-all duration-200 group-hover:border-accent group-hover:bg-accent/10">
            {portfolio.profile.initials}
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-tight sm:inline">
            {portfolio.profile.name}
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex md:items-center md:gap-1">
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'true' : undefined}
                className={`group flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-accent/10 text-accent'
                    : 'text-ink-secondary hover:bg-surface/80 hover:text-ink'
                }`}
              >
                <span className="font-mono text-[0.7rem] text-accent/80">{item.number}</span>
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-surface text-ink transition-colors hover:border-accent/50 hover:text-accent md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="border-t border-border-subtle bg-canvas/96 px-5 py-4 backdrop-blur-md md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {items.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`flex items-center gap-3 rounded-lg px-3 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-accent/10 text-accent'
                        : 'text-ink-secondary hover:bg-surface hover:text-ink'
                    }`}
                  >
                    <span className="font-mono text-xs text-accent">{item.number}</span>
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
