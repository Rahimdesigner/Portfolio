import { profile } from "@/data/portfolio";
import { Container } from "@/components/ui/Container";
import { ArrowDownIcon, DownloadIcon, ExternalIcon } from "@/components/ui/icons";

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[min(92svh,800px)] flex-col overflow-hidden bg-navy-deep pt-14 text-center text-white"
    >
      <div aria-hidden className="hero-bg absolute inset-0 -z-10" />

      <div className="flex flex-1 items-center justify-center">
        <Container className="py-16 sm:py-20">
          <p className="animate-fade-up text-base font-semibold tracking-[0.35em] uppercase sm:text-2xl">
            Hello, I&apos;m
          </p>
          <h1 className="text-gradient animate-fade-up my-2 py-2 text-[clamp(2.75rem,13.5vw,8rem)] leading-none font-extrabold tracking-[0.08em] [animation-delay:80ms]">
            A RAHIM
          </h1>
          <p className="animate-fade-up text-sm font-bold tracking-[0.25em] uppercase [animation-delay:160ms] sm:text-base">
            {profile.role}
          </p>
          <p className="animate-fade-up mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/85 [animation-delay:200ms] sm:text-base">
            {profile.intro}
          </p>

          <div className="animate-fade-up mt-9 flex flex-wrap items-center justify-center gap-3 [animation-delay:260ms]">
            <a
              href="#expertise"
              className="bg-brand-gradient-deep inline-flex items-center gap-2 px-7 py-3.5 text-xs font-bold tracking-[0.18em] text-white uppercase shadow-lg shadow-magenta/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-magenta/40"
            >
              Explore my work
              <ArrowDownIcon width={16} height={16} />
            </a>
            <a
              href={profile.resumeUrl}
              download={profile.resumeFileName}
              className="inline-flex items-center gap-2 border border-white/60 px-7 py-3.5 text-xs font-bold tracking-[0.18em] text-white uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
            >
              Download CV
              <DownloadIcon width={16} height={16} />
            </a>
          </div>
        </Container>
      </div>

      <div className="border-t border-white/10 bg-navy-deep/40 backdrop-blur-sm">
        <Container className="flex flex-col items-center justify-between gap-1 py-4 text-xs text-white/80 sm:flex-row sm:gap-4">
          <p>
            <strong className="text-gradient text-base font-extrabold">{profile.heroNote.highlight}</strong>{" "}
            {profile.heroNote.rest}
          </p>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-9 items-center gap-1.5 font-bold tracking-[0.12em] text-white uppercase transition-colors hover:text-magenta"
          >
            LinkedIn profile
            <ExternalIcon width={14} height={14} />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </Container>
      </div>
    </section>
  );
}
