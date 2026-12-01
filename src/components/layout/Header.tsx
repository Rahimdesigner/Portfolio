"use client";

import { useCallback, useEffect, useState } from "react";
import { navLinks, profile, type SectionId } from "@/data/portfolio";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";

export function Header() {
  const [active, setActive] = useState<SectionId>("home");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Highlight the section currently under the top third of the viewport.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
      const line = window.innerHeight * 0.35;
      let current: SectionId = "home";
      for (const { id } of navLinks) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      // At the very bottom the last section should win even if it is short.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = navLinks[navLinks.length - 1].id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Close the mobile menu with Escape, or when the viewport grows to desktop.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  const close = useCallback(() => setOpen(false), []);

  const linkClass = (id: SectionId) =>
    `block py-2 text-[11px] font-bold tracking-[0.18em] uppercase transition-colors lg:py-1 ${
      active === id ? "text-magenta" : "text-white hover:text-magenta"
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-navy transition-shadow duration-300 ${
        scrolled || open ? "shadow-lg shadow-black/25" : ""
      }`}
    >
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8 lg:justify-center lg:px-10">
        <a
          href="#home"
          onClick={close}
          className="inline-flex min-h-11 items-center text-sm font-extrabold tracking-[0.2em] text-white uppercase lg:hidden"
          aria-label={`${profile.name} – back to top`}
        >
          {profile.name}
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center">
            {navLinks.map(({ id, label }, i) => (
              <li key={id} className="flex items-center">
                {i > 0 && (
                  <span aria-hidden className="mx-5 size-1 rounded-full bg-white/40 xl:mx-7" />
                )}
                <a href={`#${id}`} aria-current={active === id ? "true" : undefined} className={linkClass(id)}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-md border border-white/20 text-white transition-colors hover:border-magenta hover:text-magenta lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`grid transition-[grid-template-rows] duration-300 ease-out lg:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
        inert={!open}
      >
        <nav aria-label="Mobile" className="overflow-hidden">
          <ul className="mx-auto max-w-6xl px-5 pb-4 sm:px-8">
            {navLinks.map(({ id, label }) => (
              <li key={id} className="border-t border-white/10">
                <a
                  href={`#${id}`}
                  onClick={close}
                  aria-current={active === id ? "true" : undefined}
                  className={`${linkClass(id)} !py-3.5`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
