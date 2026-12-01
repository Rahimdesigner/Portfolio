import { contact, profile } from "@/data/portfolio";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ExternalIcon, LinkedinIcon, MailIcon, PhoneIcon } from "@/components/ui/icons";
import { ContactForm } from "./ContactForm";

/** Decorative faux street map behind the contact card (no external map service needed). */
function MapBackdrop() {
  return (
    <svg
      aria-hidden
      className="absolute inset-0 -z-10 size-full text-white"
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 1200 700"
    >
      <rect width="1200" height="700" fill="#e9ebee" />
      <g fill="#dfe3e8">
        <rect x="40" y="40" width="260" height="170" rx="6" />
        <rect x="360" y="60" width="220" height="130" rx="6" />
        <rect x="660" y="30" width="300" height="190" rx="6" />
        <rect x="80" y="300" width="200" height="160" rx="6" />
        <rect x="900" y="300" width="260" height="170" rx="6" />
        <rect x="120" y="540" width="320" height="120" rx="6" />
        <rect x="700" y="540" width="260" height="130" rx="6" />
      </g>
      <g fill="none" stroke="currentColor" strokeLinecap="round">
        <path strokeWidth="14" d="M-20 250C200 230 380 300 600 270s420-80 640-40" />
        <path strokeWidth="14" d="M320-20C340 160 300 340 360 500s20 160 40 240" />
        <path strokeWidth="10" d="M0 500C250 480 450 520 700 490s350-20 520 10" />
        <path strokeWidth="10" d="M840-20C820 180 880 330 840 480s20 190 0 240" />
        <path strokeWidth="6" d="M-20 120h1240M-20 400h1240M600-20v760M1080-20v760" />
      </g>
    </svg>
  );
}

const links = [
  { label: profile.email, href: profile.emailComposeHref, Icon: MailIcon, external: true },
  { label: profile.phone, href: profile.phoneHref, Icon: PhoneIcon, external: false },
  { label: "LinkedIn profile", href: profile.linkedin, Icon: LinkedinIcon, external: true },
] as const;

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden py-16 lg:py-24">
      <MapBackdrop />
      <Container className="max-w-4xl">
        <div className="bg-navy px-5 py-10 text-white shadow-2xl shadow-navy/30 sm:px-10 sm:py-14">
          <SectionHeading
            id="contact-title"
            light
            eyebrow={contact.eyebrow}
            title={contact.title}
            subtitle={contact.subtitle}
          />

          <ul className="mb-9 flex flex-col items-center justify-center gap-x-8 gap-y-1 sm:flex-row sm:flex-wrap">
            {links.map(({ label, href, Icon, external }) => (
              <li key={href}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex min-h-10 items-center gap-2.5 text-sm font-semibold text-white transition-colors hover:text-magenta"
                >
                  <Icon width={18} height={18} className="text-magenta" />
                  <span className="[overflow-wrap:anywhere]">{label}</span>
                  {external && (
                    <>
                      <ExternalIcon width={14} height={14} />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </>
                  )}
                </a>
              </li>
            ))}
          </ul>

          <ContactForm />

          <p className="mt-8 text-center text-xs text-white/80">
            <a
              href={profile.emailComposeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center gap-1.5 font-bold text-white underline underline-offset-4 transition-colors hover:text-magenta"
            >
              Or email me directly
              <ExternalIcon width={14} height={14} />
              <span className="sr-only"> (opens Gmail in a new tab)</span>
            </a>
          </p>
        </div>
      </Container>
    </section>
  );
}
