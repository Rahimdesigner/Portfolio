"use client";

import { useEffect, useRef, useState } from "react";
import { profile, social, type SocialPost } from "@/data/portfolio";
import { Container } from "@/components/ui/Container";
import { PostThumb } from "@/components/ui/PostThumb";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CloseIcon, ExternalIcon } from "@/components/ui/icons";

const SIZES = "(min-width: 1024px) 340px, (min-width: 768px) 30vw, 90vw";
const linkBtn =
  "flex items-center justify-between gap-3 border border-white/25 px-5 py-4 text-xs font-bold tracking-[0.15em] text-white uppercase transition-colors hover:border-magenta hover:text-magenta";

export function SocialWork() {
  const [embed, setEmbed] = useState<SocialPost | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (embed) dialogRef.current?.showModal();
  }, [embed]);

  const { branding } = social;

  return (
    <section id="social" aria-labelledby="social-title" className="bg-white py-16 lg:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            id="social-title"
            eyebrow={social.eyebrow}
            title={social.title}
            subtitle={social.subtitle}
          />
        </Reveal>

        {/* company posts */}
        <Reveal className="bg-brand-gradient-deep p-4 shadow-xl sm:p-8">
          <span className="inline-flex bg-navy-deep px-4 py-2 text-[11px] font-bold tracking-[0.2em] text-white uppercase">
            {social.tab}
          </span>
          <ul className="mt-5 grid gap-5 md:grid-cols-3">
            {social.posts.map((post) => (
              <li key={post.href} className="group flex flex-col overflow-hidden bg-navy text-white shadow-lg">
                <PostThumb post={post} sizes={SIZES} />
                <div className="flex flex-1 flex-col gap-2 p-5">
                  <p className="text-[10px] font-bold tracking-[0.2em] text-magenta uppercase">
                    Company social post
                  </p>
                  <h3 className="text-base leading-snug font-bold">{post.title}</h3>
                  <p className="text-xs leading-relaxed text-white/75">{post.text}</p>
                  <div className="mt-auto flex flex-col gap-2 pt-3">
                    <a
                      href={post.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-9 items-center gap-1.5 text-[11px] font-bold tracking-[0.15em] text-white uppercase transition-colors hover:text-magenta"
                    >
                      Open exact post
                      <ExternalIcon width={14} height={14} />
                      <span className="sr-only"> ({post.title}, opens in a new tab)</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setEmbed(post)}
                      className="cursor-pointer border border-white/30 px-4 py-2.5 text-[11px] font-bold tracking-[0.15em] uppercase transition-colors hover:border-magenta hover:text-magenta"
                    >
                      View embedded post
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[11px] leading-relaxed text-white/90">{social.note}</p>
        </Reveal>

        {/* personal branding / lead generation */}
        <Reveal className="mt-8 grid overflow-hidden bg-navy-deep text-white shadow-xl md:grid-cols-[5fr_7fr]">
          <div className="relative isolate overflow-hidden bg-navy p-6 sm:p-8">
            <span
              aria-hidden
              className="absolute -bottom-20 -left-16 -z-10 size-64 rounded-full bg-magenta/25 blur-3xl"
            />
            <p className="text-[11px] font-bold tracking-[0.2em] text-magenta uppercase">{branding.eyebrow}</p>
            <p className="mt-4 flex items-baseline gap-3">
              <span className="text-gradient text-7xl leading-none font-extrabold">{branding.value}</span>
              <span className="text-base font-bold tracking-wide text-white/90">{branding.unit}</span>
            </p>
            <p className="mt-4 text-sm leading-relaxed text-white/85">{branding.text}</p>
            <p className="mt-5 text-[11px] text-white/55">{branding.disclaimer}</p>
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-8">
            <h3 className="text-3xl leading-tight font-extrabold tracking-wide uppercase sm:text-4xl">
              {branding.title[0]}
              <br />
              <span className="text-gradient">{branding.title[1]}</span>
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/80">{branding.intro}</p>
            <div className="mt-6 grid gap-3">
              <a href={branding.workHref} target="_blank" rel="noopener noreferrer" className={linkBtn}>
                {branding.workLabel}
                <ExternalIcon width={16} height={16} />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={linkBtn}>
                {branding.connectLabel}
                <ExternalIcon width={16} height={16} />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </Reveal>
      </Container>

      {/* Embedded LinkedIn post – the iframe only loads once someone asks for it. */}
      <dialog
        ref={dialogRef}
        onClose={() => setEmbed(null)}
        onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
        aria-label="Embedded LinkedIn post"
        className="m-auto max-h-[92svh] w-[min(92vw,34rem)] bg-white p-0 backdrop:bg-black/70"
      >
        {embed && (
          <div>
            <div className="flex items-center justify-between gap-3 bg-navy px-4 py-3 text-white">
              <p className="text-[11px] font-bold tracking-[0.18em] uppercase">{embed.title}</p>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close embedded post"
                className="inline-flex size-8 cursor-pointer items-center justify-center border border-white/30 hover:border-magenta hover:text-magenta"
              >
                <CloseIcon width={16} height={16} />
              </button>
            </div>
            <iframe
              src={`https://www.linkedin.com/embed/feed/update/urn:li:activity:${embed.activityId}`}
              title={`LinkedIn post: ${embed.title}`}
              loading="lazy"
              allowFullScreen
              className="block h-[min(70svh,560px)] w-full bg-white"
            />
            <p className="px-4 py-3 text-xs text-muted">
              Post not showing?{" "}
              <a
                href={embed.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-brand underline underline-offset-4"
              >
                Open it on LinkedIn
              </a>
              .
            </p>
          </div>
        )}
      </dialog>
    </section>
  );
}
