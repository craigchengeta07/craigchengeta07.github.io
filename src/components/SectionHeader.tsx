interface SectionHeaderProps {
  number: string;
  label: string;
  title: string;
  description?: string;
}

export function SectionHeader({ number, label, title, description }: SectionHeaderProps) {
  return (
    <div className="mb-12 sm:mb-14">
      <div className="mb-4 flex items-center gap-4">
        <span className="font-mono text-xs font-medium tracking-[0.18em] text-accent uppercase">
          {number} // {label}
        </span>
        <span className="h-px flex-1 bg-gradient-to-r from-border-strong via-border-subtle to-transparent" aria-hidden="true" />
      </div>
      <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
