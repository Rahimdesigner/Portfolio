import nodemailer from "nodemailer";
import { validateContact } from "@/lib/contact";
import { profile } from "@/data/portfolio";

/**
 * Contact form endpoint. Sends the message to the portfolio owner over SMTP.
 *
 * Required environment variables (see .env.example):
 *   SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS
 * Optional: CONTACT_TO (default: profile email), CONTACT_FROM (default: SMTP_USER)
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

/** Small in-memory limiter – enough to blunt casual abuse on a single instance. */
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
    }
  }
  return recent.length > MAX_PER_WINDOW;
}

const json = (body: Record<string, unknown>, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid request." }, 400);
  }

  // Honeypot: real users never fill this hidden field. Pretend success to bots.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return json({ ok: true });
  }

  const result = validateContact(body);
  if (!result.ok) {
    return json({ error: "Please fix the highlighted fields.", errors: result.errors }, 422);
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return json({ error: "Too many messages. Please try again in a few minutes." }, 429);
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error("[contact] SMTP_HOST / SMTP_USER / SMTP_PASS are not configured.");
    return json(
      { error: "The contact service isn't available right now.", fallback: true },
      503,
    );
  }

  const { name, email, subject, message } = result.data;
  const port = Number(SMTP_PORT) || 587;

  try {
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });

    await transport.sendMail({
      from: `"Portfolio Contact" <${CONTACT_FROM || SMTP_USER}>`,
      to: CONTACT_TO || profile.email,
      replyTo: `"${name.replace(/["\\]/g, "")}" <${email}>`,
      subject: `Portfolio: ${subject} (from ${name})`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
      html: `<p><strong>Name:</strong> ${escapeHtml(name)}<br/><strong>Email:</strong> ${escapeHtml(
        email,
      )}<br/><strong>Subject:</strong> ${escapeHtml(subject)}</p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
    });

    return json({ ok: true });
  } catch (err) {
    console.error("[contact] Failed to send email:", err);
    return json({ error: "Couldn't send your message. Please try again.", fallback: true }, 502);
  }
}
