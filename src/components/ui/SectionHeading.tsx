interface SectionHeadingProps {
  id?: string;
  title: string;
  subtitle?: string;
  /** Small label above the title, e.g. "Expertise & project work". */
  eyebrow?: string;
  /** Use on dark / gradient backgrounds. */
  light?: boolean;
}

/** Centred, uppercase section title with a small gradient rule, as in the template. */
export function SectionHeading({ id, title, subtitle, eyebrow, light = false }: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
      {eyebrow && (
        <p
          className={`mb-3 text-[11px] font-bold tracking-[0.3em] uppercase ${
            light ? "text-white/80" : "text-brand"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={`text-2xl font-bold tracking-[0.12em] uppercase sm:text-3xl ${
          light ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      <span
        aria-hidden
        className={`mx-auto mt-4 block h-1 w-12 rounded-full ${light ? "bg-white/80" : "bg-brand-gradient"}`}
      />
      {subtitle && (
        <p className={`mt-4 text-sm leading-relaxed sm:text-base ${light ? "text-white/90" : "text-muted"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
