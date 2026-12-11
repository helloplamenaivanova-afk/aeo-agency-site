type SectionProps = {
  id: string;
  number: string;
  label: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
};

export function Section({ id, number, label, title, intro, children }: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className="container-page">
      <div className="grid gap-y-8 border-t border-ink py-16 sm:py-20 lg:grid-cols-12 lg:gap-x-12 lg:py-28">
        <p className="flex items-baseline gap-3 lg:col-span-3">
          <span className="font-serif text-lg italic text-accent">{number}</span>
          <span className="eyebrow text-ink-faint">{label}</span>
        </p>
        <div className="min-w-0 lg:col-span-9">
          <h2
            id={headingId}
            className="max-w-[20ch] font-serif text-[2.375rem] leading-[1.05] font-normal tracking-[-0.015em] sm:text-5xl lg:text-[3.75rem]"
          >
            {title}
          </h2>
          {intro ? <div className="mt-6 max-w-[62ch] space-y-5 text-lg leading-relaxed text-ink-soft">{intro}</div> : null}
          {children}
        </div>
      </div>
    </section>
  );
}
