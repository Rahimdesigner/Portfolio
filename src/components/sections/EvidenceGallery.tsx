"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { EvidenceShot } from "@/data/portfolio";
import { ExpandIcon } from "@/components/ui/icons";

/** Stylised search-result tile shown until a real screenshot is set on the shot. */
function SerpPlaceholder({ position }: { position: number }) {
  return (
    <div
      aria-hidden
      className="absolute inset-0 flex flex-col gap-2 bg-gradient-to-br from-navy-deep to-navy p-3"
    >
      <div className="h-4 w-3/4 rounded-full bg-white/10" />
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className={`rounded border p-1.5 ${
            i === 1 ? "border-magenta/70 bg-magenta/10" : "border-white/10"
          }`}
        >
          <div className="h-1.5 w-1/2 rounded bg-white/30" />
          <div className="mt-1 h-1 w-5/6 rounded bg-white/15" />
        </div>
      ))}
      <span className="bg-brand-gradient-deep absolute top-2 right-2 px-2 py-0.5 text-[10px] font-bold tracking-wider text-white">
        #{position}
      </span>
      <span className="mt-auto text-center text-[9px] font-semibold tracking-[0.18em] text-white/50 uppercase">
        Screenshot placeholder
      </span>
    </div>
  );
}

export function EvidenceGallery({ shots }: { shots: readonly EvidenceShot[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (open !== null) dialogRef.current?.showModal();
  }, [open]);

  const current = open !== null ? shots[open] : null;

  return (
    <>
      <ul className="grid gap-5 sm:grid-cols-2">
        {shots.map((shot, i) => {
          const caption = `Search result screenshot · position ${shot.position} shown`;
          const thumb = (
            <>
              <div className="relative aspect-[16/6] w-full overflow-hidden bg-[#202124]">
                {shot.image ? (
                  <Image
                    src={shot.image}
                    alt={`${shot.brand} Google result at position ${shot.position}: ${shot.title}`}
                    fill
                    sizes="(min-width: 1024px) 520px, (min-width: 640px) 45vw, 92vw"
                    className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <SerpPlaceholder position={shot.position} />
                )}
                {shot.image && (
                  <span className="absolute right-2 bottom-2 flex size-7 items-center justify-center rounded-full bg-navy-deep/80 text-white">
                    <ExpandIcon width={14} height={14} />
                  </span>
                )}
              </div>
              <div className="border-x border-b border-mist bg-white p-3 text-left">
                <p className="text-sm font-bold text-navy">{shot.brand}</p>
                <p className="mt-0.5 text-[11px] leading-snug text-muted">{caption}</p>
              </div>
            </>
          );
          const cls = "group block w-full overflow-hidden shadow-sm transition-shadow duration-300 hover:shadow-lg";
          return (
            <li key={`${shot.brand}-${i}`}>
              {shot.image ? (
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-label={`Enlarge: ${shot.brand}, ${caption}`}
                  className={`${cls} cursor-zoom-in`}
                >
                  {thumb}
                </button>
              ) : (
                <div className={cls}>{thumb}</div>
              )}
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
        aria-label="Enlarged search result screenshot"
        className="m-auto max-h-[92svh] w-[min(92vw,70rem)] bg-navy-deep p-3 text-white backdrop:bg-black/80"
      >
        {current?.image && (
          <figure>
            <Image
              src={current.image}
              alt={`${current.brand} Google result at position ${current.position}: ${current.title}`}
              width={current.width ?? 1600}
              height={current.height ?? 1000}
              className="mx-auto h-auto max-h-[78svh] w-full max-w-full object-contain"
            />
            <figcaption className="mt-3 flex items-center justify-between gap-4 text-xs">
              <span>
                <strong>{current.brand}</strong> · position {current.position} shown
              </span>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="bg-brand-gradient-deep px-4 py-2 font-bold tracking-[0.15em] uppercase"
              >
                Close
              </button>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
