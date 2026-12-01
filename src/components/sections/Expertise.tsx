import { expertise } from "@/data/portfolio";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EvidenceGallery } from "./EvidenceGallery";

/** Concept wireframes for the products – illustrations, not screenshots of private systems. */
function ConceptThumb({ kind }: { kind: "hrms" | "marketing" }) {
  return (
    <div aria-hidden className="h-24 overflow-hidden bg-white shadow-md">
      {kind === "hrms" ? (
        <div className="flex h-full">
          <div className="w-1/4 space-y-1.5 bg-navy p-2">
            <div className="h-1.5 w-3/4 rounded bg-white/70" />
            <div className="bg-brand-gradient h-1.5 w-full rounded" />
            <div className="h-1.5 w-2/3 rounded bg-white/30" />
            <div className="h-1.5 w-3/4 rounded bg-white/30" />
          </div>
          <div className="flex-1 space-y-2 p-2">
            <div className="grid grid-cols-3 gap-1.5">
              {[0, 1, 2].map((i) => (
                <div key={i} className="border border-mist p-1">
                  <div className="h-1 w-1/2 rounded bg-mist" />
                  <div className={`mt-1 h-2 w-3/4 rounded ${i === 0 ? "bg-brand-gradient" : "bg-mist"}`} />
                </div>
              ))}
            </div>
            <div className="space-y-1.5">
              {[0, 1].map((i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-mist" />
                  <span className="h-1 flex-1 rounded bg-mist" />
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex h-full flex-col p-2">
          <div className="mb-2 flex items-center justify-between">
            <div className="h-1.5 w-1/3 rounded bg-navy/60" />
            <div className="bg-brand-gradient h-2 w-8 rounded" />
          </div>
          <div className="flex flex-1 items-end gap-1.5 border border-mist p-1.5">
            {[35, 55, 45, 70, 60, 90, 75].map((h, i) => (
              <div
                key={i}
                className={`flex-1 rounded-t ${i === 5 ? "bg-brand-gradient" : "bg-mist"}`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function Expertise() {
  const { seo, product, evidence } = expertise;
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="bg-white py-16 lg:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            id="expertise-title"
            eyebrow={expertise.eyebrow}
            title={expertise.title}
            subtitle={expertise.subtitle}
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal className="flex flex-col bg-navy p-6 text-white shadow-xl sm:p-8">
            <p className="text-[11px] font-bold tracking-[0.2em] text-magenta uppercase">{seo.eyebrow}</p>
            <h3 className="mt-3 text-2xl leading-tight font-bold">{seo.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/80">{seo.text}</p>

            <ul className="mt-6 grid gap-4 border-t border-white/15 pt-5 sm:grid-cols-3">
              {seo.areas.map((a) => (
                <li key={a.title}>
                  <h4 className="text-xs font-bold tracking-[0.18em] text-magenta uppercase">{a.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/75">{a.text}</p>
                </li>
              ))}
            </ul>

            <ul className="mt-auto flex flex-wrap gap-2 pt-6" aria-label="Tools">
              {seo.tools.map((t) => (
                <li key={t} className="rounded-full border border-white/30 px-3.5 py-1.5 text-[11px] font-bold tracking-wider">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={100} className="flex flex-col bg-navy-deep p-6 text-white shadow-xl sm:p-8">
            <p className="text-[11px] font-bold tracking-[0.2em] text-magenta uppercase">{product.eyebrow}</p>
            <h3 className="mt-3 text-2xl leading-tight font-bold">{product.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/80">{product.text}</p>

            <ul className="mt-6 grid grid-cols-2 gap-4">
              {product.concepts.map((c) => (
                <li key={c.label}>
                  <ConceptThumb kind={c.kind} />
                  <p className="mt-2 text-[11px] font-bold tracking-[0.15em] text-white/85 uppercase">{c.label}</p>
                </li>
              ))}
            </ul>

            <ul className="mt-5 flex flex-wrap gap-2">
              {product.chips.map((c) => (
                <li key={c} className="rounded-full border border-white/30 px-3.5 py-1.5 text-[11px] font-bold tracking-wider">
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-auto pt-5 text-[11px] text-white/60">{product.note}</p>
          </Reveal>
        </div>

        <div className="mt-14 lg:mt-20">
          <Reveal className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <h3 className="text-2xl font-bold tracking-[0.08em] text-navy uppercase sm:text-3xl">
              {evidence.title[0]} <span className="text-gradient">{evidence.title[1]}</span>
            </h3>
            <p className="max-w-md text-sm leading-relaxed text-muted md:text-right">{evidence.text}</p>
          </Reveal>
          <Reveal>
            <EvidenceGallery shots={evidence.shots} />
          </Reveal>
          <p className="mt-5 text-[11px] leading-relaxed text-muted">{evidence.footnote}</p>
        </div>
      </Container>
    </section>
  );
}
