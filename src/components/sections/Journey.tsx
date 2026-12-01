import { journey } from "@/data/portfolio";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Career timeline on the template's purple → magenta band. */
export function Journey() {
  return (
    <section
      id="journey"
      aria-labelledby="journey-title"
      className="relative isolate overflow-hidden py-16 text-white lg:py-24"
      style={{ background: "linear-gradient(to top right, #7b2cbf, #ff007f)" }}
    >
      {/* Darkens the magenta end slightly so white body text keeps good contrast. */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-navy-deep/20" />
      <Container>
        <Reveal>
          <SectionHeading
            id="journey-title"
            light
            eyebrow={journey.eyebrow}
            title={journey.title}
            subtitle={journey.subtitle}
          />
        </Reveal>

        {/* Every entry uses the same layout: role, company and dates on the left, description on the right. */}
        <ol className="mx-auto max-w-5xl space-y-9 lg:space-y-12">
          {journey.jobs.map((job) => (
            <li key={`${job.company}-${job.period}`}>
              <Reveal className="grid items-start gap-3 lg:grid-cols-[21rem_auto_1fr] lg:gap-8">
                <div>
                  <h3 className="text-sm font-bold tracking-[0.12em] uppercase">{job.title}</h3>
                  <p className="mt-1 text-sm font-semibold">{job.company}</p>
                  <p className="mt-1 text-xs font-semibold tracking-[0.14em] uppercase">
                    <time>{job.period}</time> · {job.location}
                  </p>
                </div>
                <span aria-hidden className="hidden w-1 self-stretch rounded-full bg-white/80 lg:block" />
                <p className="border-l-4 border-white/80 pl-4 text-sm leading-relaxed font-semibold lg:border-0 lg:pl-0">
                  {job.text}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal className="mt-12 grid gap-4 border border-white/30 bg-navy-deep/25 p-5 sm:grid-cols-2 sm:p-6 lg:mt-16">
          {journey.credentials.map((c) => (
            <p key={c.label} className="text-sm leading-relaxed">
              <span className="mr-2 text-xs font-bold tracking-[0.18em] uppercase">{c.label}</span>
              <span className="text-white/90">{c.value}</span>
            </p>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
