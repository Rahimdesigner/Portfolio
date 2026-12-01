# A Rahim – Digital Marketing Portfolio

Single-page portfolio built with **Next.js (App Router) · TypeScript · Tailwind CSS v4**.
Design follows the supplied template: dark hero, white content blocks, purple → magenta
(`#7B2CBF` → `#FF007F`) accents and Experience section, dark navy contact card.

## Run

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start   # production
```

## Editing content

All text lives in [`src/data/portfolio.ts`](src/data/portfolio.ts): profile, about, expertise (SEO,
product marketing, SEO evidence), social posts and lead-generation stat, career journey and contact copy.

- **Photo:** the transparent cutout is `public/rahim.webp` (set via `profile.photo`). Clear `profile.photo` to fall
  back to the silhouette placeholder.
- **SEO evidence screenshots:** the four Google result screenshots live in `public/seo/` and are listed in
  `expertise.evidence.shots` (brand, position, page title, image and size). Each tile opens an enlarged view; a tile
  with no `image` shows a labelled placeholder instead.
- **Company post creatives:** the three square creatives live in `public/posts/` and are set as `image` on each post in
  `social.posts`. LinkedIn does not expose the exact image per post, so these are presented as creative samples.
- **Embedded posts:** "View embedded post" loads LinkedIn's own embed for the post's `activityId`; "Open exact post"
  links to the post itself.
- **CV:** replace `public/A_Rahim_Resume.pdf`.

## Contact form (SMTP)

`POST /api/contact` validates the message (name, email, subject and message; same rules client and server), blocks bots with a
honeypot, rate-limits per IP and sends mail through SMTP with nodemailer.

1. Copy `.env.example` → `.env.local`
2. Fill `SMTP_PASS` (for Gmail: create an *App password*)
3. Set the same variables in your hosting provider's environment settings

Without these variables the form shows a friendly error with a direct Gmail compose link (To and Subject pre-filled) as a fallback.

## Structure

```
src/app                  layout, page, global styles, /api/contact route handler
src/components/layout    Header, Footer
src/components/sections  Hero, About, Expertise (+EvidenceGallery), SocialWork, Journey, Contact, ContactForm
src/components/ui        Container, SectionHeading, Reveal, PostThumb, icons
src/data, src/lib        content and shared validation
```
