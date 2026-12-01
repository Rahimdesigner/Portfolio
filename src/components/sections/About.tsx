import Image from "next/image";
import { about, profile } from "@/data/portfolio";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, MailIcon, PhoneIcon, PinIcon } from "@/components/ui/icons";

/** Head-and-shoulders silhouette shown until a real photo is set in profile.photo. */
function PortraitPlaceholder() {
  return (
    <div
      role="img"
      aria-label="Portrait placeholder for A Rahim"
      className="relative mx-auto h-72 w-64 overflow-hidden rounded-t-[8rem] bg-gradient-to-b from-brand/15 to-magenta/20 sm:h-80 sm:w-72"
    >
      <svg viewBox="0 0 288 320" className="absolute inset-0 size-full" aria-hidden>
        <defs>
          <linearGradient id="portrait-fill" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#7b2cbf" />
            <stop offset="1" stopColor="#ff007f" />
          </linearGradient>
        </defs>
        <circle cx="144" cy="118" r="52" fill="url(#portrait-fill)" opacity="0.9" />
        <path d="M24 320c0-72 50-112 120-112s120 40 120 112z" fill="url(#portrait-fill)" opacity="0.9" />
      </svg>
    </div>
  );
}

const contacts = [
  { label: "Phone Number", value: profile.phone, href: profile.phoneHref, Icon: PhoneIcon },
  { label: "Location", value: profile.location, Icon: PinIcon },
  { label: "Email Address", value: profile.email, href: profile.emailComposeHref, Icon: MailIcon },
] as const;

export function About() {
  return (
    <>
      <section id="about" aria-labelledby="about-title" className="bg-white pt-16 lg:pt-20">
        <Container className="grid items-end gap-10 lg:grid-cols-[1fr_20rem_1fr] lg:gap-12">
          <Reveal className="pb-4 text-center lg:pb-16 lg:text-left">
            <p className="mb-3 text-[11px] font-bold tracking-[0.3em] text-brand uppercase">{about.eyebrow}</p>
            <h2
              id="about-title"
              className="text-[clamp(1.35rem,6.2vw,1.8rem)] leading-tight font-bold tracking-[0.04em] whitespace-nowrap text-navy uppercase"
            >
              {about.headline[0]}
              <br />
              <span className="text-gradient">{about.headline[1]}</span>
            </h2>
            <div className="mt-5 space-y-3 text-sm leading-relaxed text-muted">
              {about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>

          <div className="order-first lg:order-none">
            {profile.photo ? (
              <Image
                src={profile.photo}
                alt="A Rahim, Digital Marketing Specialist, in a black suit"
                width={profile.photoSize.width}
                height={profile.photoSize.height}
                priority
                sizes="(min-width: 1024px) 320px, 288px"
                className="mx-auto block h-auto w-64 object-contain drop-shadow-[0_18px_24px_rgba(26,31,60,0.22)] sm:w-72 lg:w-80"
              />
            ) : (
              <PortraitPlaceholder />
            )}
          </div>

          <Reveal className="pb-12 lg:pb-16" delay={120}>
            <h3 className="sr-only">Industries</h3>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
              {about.industries.map((item) => (
                <li
                  key={item.label}
                  className="flex flex-col gap-3 border border-mist bg-white p-4 shadow-sm transition-shadow duration-300 hover:shadow-lg"
                >
                  <span className="bg-brand-gradient-deep flex size-10 items-center justify-center rounded-full text-white shadow-md shadow-magenta/20">
                    <Icon name={item.icon} width={20} height={20} />
                  </span>
                  <span>
                    <span className="block text-sm leading-snug font-bold text-navy">{item.label}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <section aria-label="Contact details" className="bg-mist">
        <Container className="grid gap-6 py-10 sm:grid-cols-3 sm:gap-8">
          {contacts.map(({ label, value, Icon: ItemIcon, ...rest }) => {
            const href = "href" in rest ? rest.href : undefined;
            return (
              <div key={label} className="flex min-w-0 items-center gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-navy text-white">
                  <ItemIcon width={20} height={20} />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold tracking-[0.18em] text-navy uppercase">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="-my-2 block py-2 text-sm [overflow-wrap:anywhere] text-muted transition-colors hover:text-brand"
                    >
                      {value}
                      {href.startsWith("http") && <span className="sr-only"> (opens Gmail in a new tab)</span>}
                    </a>
                  ) : (
                    <p className="text-sm text-muted">{value}</p>
                  )}
                </div>
              </div>
            );
          })}
        </Container>
      </section>
    </>
  );
}
