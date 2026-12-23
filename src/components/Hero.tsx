import { Suspense, lazy } from 'react';
import { ArrowDownRight, ArrowRight, MapPin } from 'lucide-react';
import { portfolio } from '../data/portfolio';

const HeroScene = lazy(() => import('./HeroScene'));

interface HeroProps {
  hasContact: boolean;
}

export function Hero({ hasContact }: HeroProps) {
  const { profile } = portfolio;

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative flex min-h-[calc(100svh-4.5rem)] items-center overflow-hidden bg-grid-subtle"
    >
      {/* Always-on CSS glow fallback (renders instantly before WebGL or when disabled) */}
      <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Subtle lazy-loaded Three.js background */}
      <Suspense fallback={null}>
        <HeroScene />
      </Suspense>

      {/* Subtle vignette fade into next section */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-canvas to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border-strong/80 bg-surface/80 px-3.5 py-1.5 backdrop-blur-xs">
            <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span className="font-mono text-xs tracking-wider text-ink-secondary uppercase">
              {profile.location}
            </span>
          </div>

          <h1 className="text-4xl font-bold leading-[1.04] tracking-tight text-ink sm:text-6xl lg:text-[4.25rem]">
            {profile.name}
          </h1>

          <p className="mt-4 font-mono text-sm font-medium tracking-[0.08em] text-accent sm:text-base">
            {profile.headline}
          </p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            {profile.shortBio}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-sm font-semibold text-canvas transition-all duration-200 hover:bg-accent-hover hover:shadow-[0_0_28px_rgba(34,211,238,0.35)]"
            >
              <span>View Projects</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            {hasContact && (
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface/75 px-6 py-3.5 text-sm font-semibold text-ink backdrop-blur-xs transition-all duration-200 hover:border-accent/60 hover:text-accent"
              >
                <span>Contact</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {/* Framed portrait or CRC initials monogram */}
        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <div className="relative w-full max-w-[18rem] sm:max-w-[21rem]">
            {/* Corner reticle accents */}
            <span
              className="pointer-events-none absolute -top-2.5 -left-2.5 h-6 w-6 border-t-2 border-l-2 border-accent"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute -right-2.5 -bottom-2.5 h-6 w-6 border-r-2 border-b-2 border-accent"
              aria-hidden="true"
            />

            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border-strong/90 bg-surface/90 shadow-2xl backdrop-blur-xs">
              {profile.photo ? (
                <>
                  <img
                    src={profile.photo}
                    alt={profile.photoAlt}
                    width={800}
                    height={1000}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-canvas/85 via-canvas/25 to-transparent"
                    aria-hidden="true"
                  />
                </>
              ) : (
                <div
                  className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-surface-elevated via-surface to-canvas p-8 text-center"
                  role="img"
                  aria-label={`Initials monogram ${profile.initials} for ${profile.name}`}
                >
                  <div className="relative flex h-36 w-36 items-center justify-center rounded-full border border-accent/30 bg-canvas/70 shadow-[inset_0_0_40px_rgba(34,211,238,0.08)] sm:h-40 sm:w-40">
                    <div
                      className="absolute inset-2.5 rounded-full border border-dashed border-accent/25"
                      aria-hidden="true"
                    />
                    <span className="font-display text-4xl font-bold tracking-[0.14em] text-ink sm:text-5xl">
                      {profile.initials}
                    </span>
                  </div>
                  <p className="mt-7 font-mono text-[0.7rem] tracking-[0.2em] text-accent/85 uppercase">
                    {profile.institution}
                  </p>
                  <p className="mt-2 max-w-[14rem] text-xs leading-relaxed text-ink-muted">
                    {profile.degree}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
