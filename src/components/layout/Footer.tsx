import { Suspense } from "react";
import { connection } from "next/server";
import { profile } from "@/data/portfolio";
import { Container } from "@/components/ui/Container";
import { ArrowUpIcon, ExternalIcon } from "@/components/ui/icons";

/** Current year, resolved per request (cache components forbid reading the clock in the static shell). */
async function Year() {
  await connection();
  return <>{new Date().getFullYear()}</>;
}

const linkCls =
  "inline-flex min-h-9 items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] text-navy uppercase transition-colors hover:text-brand";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-mist bg-white">
      <Container className="flex flex-col items-center justify-between gap-2 py-5 text-center sm:flex-row sm:text-left">
        <p className="text-xs text-muted">
          ©{" "}
          <Suspense fallback="2026">
            <Year />
          </Suspense>{" "}
          <span className="font-semibold text-navy">{profile.name}</span> · Digital Marketing Portfolio.
        </p>
        <nav aria-label="Footer" className="flex items-center gap-5">
          <a href="#home" className={linkCls}>
            Back to top
            <ArrowUpIcon width={14} height={14} />
          </a>
          <a href={profile.resumeUrl} download={profile.resumeFileName} className={linkCls}>
            Download CV
            <ExternalIcon width={14} height={14} />
          </a>
        </nav>
      </Container>
    </footer>
  );
}
