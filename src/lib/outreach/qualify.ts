// Qualifies one prospect: audits the website with the existing audit engine (same SSRF guard),
// reads the site's own home page, contact/about/legal pages (linked, or /contact-us, /about-us,
// /impressum, /terms, /privacy…) and schema.org data for a publicly listed email, then the Facebook
// page and Instagram bio linked from the site; its phone/WhatsApp and Instagram links, checks the email domain has a mail server (MX),
// applies the skip rules and scores the lead. No guessed addresses, no third-party lookups.
import { hasMailServer } from "./mx";
import { emailProblem, personFromEmail } from "./email-check";
import { parse } from "node-html-parser";
import { runAudit } from "@/lib/audit/run";
import { AuditFetchError, normalizeUrl, safeFetch, type FetchResult } from "@/lib/audit/safe-fetch";
import type { AuditExtras, AuditResult } from "@/lib/audit/types";
import { ox, type Prospect } from "./db";
import { CHAIN_LOCATIONS, domainOf, isBigOrganisation, isStoreLocatorPage, instagramOf, normalizeInstagram } from "./osm";
import { verifyNoWebsite } from "./site-check";
import { COMPANY_PAGE, type Flags } from "./checks";
import { waitingForAddress } from "./address";
import { findings, mobileSeconds } from "./problems";
import { nounFor, takesBookings } from "./osm-types";

export const MAX_AUDIT_SCORE = 85;

const EMAIL_RE = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,24}/gi;
// Australian and Canadian anti-spam rules: a page that says it doesn't want unsolicited email is respected.
const NO_SOLICITING = /(no|not accept|do not send|don't send)[^.]{0,40}(unsolicited|marketing|sales|solicitation|cold)[^.]{0,20}(e-?mails?|messages?|calls?|enquir|offers?)?/i;

export const isShopify = (page: FetchResult) =>
  /cdn\.shopify\.com|Shopify\.theme|myshopify\.com|shopify-section/i.test(page.body) || Object.keys(page.headers).some((h) => h.startsWith("x-shopify") || h === "x-shopid");

const sameSite = (a: string, b: string) => a.replace(/^www\./, "") === b.replace(/^www\./, "");

/** Contact, about and imprint/legal pages linked from the home page, on the same site (contact first, at most 3). */
export const contactPages = (page: FetchResult) => {
  const base = new URL(page.url);
  const root = parse(page.body, { comment: false });
  const found = new Map<string, number>();
  for (const a of root.querySelectorAll("a[href]")) {
    const href = a.getAttribute("href") ?? "";
    const label = `${href} ${a.textContent}`.toLowerCase();
    const rank = /contact|get-in-touch|get in touch|kontakt|enquir|find-us|find us/.test(label) ? 0 : /about|our-story|who-we-are/.test(label) ? 1 : /impressum|imprint|legal|terms|privacy|company-info/.test(label) ? 2 : -1;
    if (rank < 0) continue;
    try {
      const u = new URL(href, base);
      u.hash = "";
      if (!/^https?:$/.test(u.protocol) || !sameSite(u.hostname, base.hostname) || u.toString() === base.toString()) continue;
      const key = u.toString();
      if (!found.has(key) || found.get(key)! > rank) found.set(key, rank);
    } catch {
      // ignore bad links
    }
  }
  // One page per kind: contact, about, imprint/legal.
  const best = new Map<number, string>();
  for (const [u, r] of [...found.entries()].sort((x, y) => x[1] - y[1])) if (!best.has(r)) best.set(r, u);
  return [...best.entries()].sort((x, y) => x[0] - y[0]).map(([, u]) => new URL(u));
};

/** Cloudflare's email protection: the address is published, only hex-encoded in data-cfemail. */
const decodeCfEmail = (hex: string) => {
  try {
    const key = parseInt(hex.slice(0, 2), 16);
    let out = "";
    for (let i = 2; i < hex.length; i += 2) out += String.fromCharCode(parseInt(hex.slice(i, i + 2), 16) ^ key);
    return out;
  } catch {
    return "";
  }
};

/**
 * Emails actually published in the page: mailto links, plain text (footer included), addresses
 * written as "name [at] domain [dot] com", and Cloudflare-protected ones. Never guessed.
 */
const emailsIn = (html: string) => {
  const root = parse(html, { comment: false });
  const out = new Set<string>();
  for (const a of root.querySelectorAll('a[href^="mailto:"]')) {
    const e = decodeURIComponent((a.getAttribute("href") ?? "").slice(7).split("?")[0]).trim().toLowerCase();
    if (e) out.add(e);
  }
  const text = root.textContent.replace(/\s*[[(]\s*at\s*[\])]\s*/gi, "@").replace(/\s*[[(]\s*dot\s*[\])]\s*/gi, ".");
  for (const m of text.matchAll(EMAIL_RE)) out.add(m[0].toLowerCase());
  for (const m of html.matchAll(/data-cfemail="([0-9a-f]{6,})"/gi)) {
    const e = decodeCfEmail(m[1]).toLowerCase();
    if (/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/.test(e)) out.add(e);
  }
  // schema.org: "email" in JSON-LD (LocalBusiness, Organization…) and itemprop="email" microdata.
  for (const sc of root.querySelectorAll('script[type="application/ld+json"]')) for (const e of jsonLdEmails(sc.textContent)) out.add(e);
  for (const el of root.querySelectorAll('[itemprop="email"]')) {
    const v = (el.getAttribute("content") ?? el.getAttribute("href") ?? el.textContent).replace(/^mailto:/i, "").trim().toLowerCase();
    if (/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/.test(v)) out.add(v);
  }
  return [...out].filter((e) => !emailProblem(e));
};

/** Every "email" value anywhere in a JSON-LD block (nested @graph, contactPoint…). */
const jsonLdEmails = (text: string) => {
  const found: string[] = [];
  const walk = (v: unknown, depth: number) => {
    if (depth > 8 || !v || typeof v !== "object") return;
    if (Array.isArray(v)) return v.forEach((x) => walk(x, depth + 1));
    for (const [k, x] of Object.entries(v as Record<string, unknown>)) {
      if (k.toLowerCase() === "email") for (const e of [x].flat()) if (typeof e === "string") found.push(e.replace(/^mailto:/i, "").trim().toLowerCase());
      else walk(x, depth + 1);
    }
  };
  try {
    walk(JSON.parse(text), 0);
  } catch {
    // broken JSON-LD: ignored
  }
  return found.filter((e) => /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/.test(e));
};

/** General inboxes a business reads (owner, 2026-11-25: preferred after a named person's address). */
const GENERAL_INBOX = /^(info|hello|contact|enquiries|enquiry|inquiries|hi|office|admin|mail|team|bookings?|reception|studio|shop|sales)$/;
/**
 * The best published address (owner, 2026-11-25): on their own domain a person's name first, then
 * info@/hello@/contact@ and other general inboxes, then any other address on their domain; then a
 * person-looking address elsewhere (their gmail), then the rest. Never a guessed address.
 */
const pickEmail = (emails: string[], domain: string | null, businessName = "") => {
  const own = (e: string) => !!domain && (e.endsWith(`@${domain}`) || e.endsWith(`.${domain}`));
  const rank = (e: string) => {
    const local = e.split("@")[0];
    const person = !!personFromEmail(e, businessName);
    if (own(e)) return person ? 0 : GENERAL_INBOX.test(local) ? 1 : 2;
    return person ? 3 : GENERAL_INBOX.test(local) ? 4 : 5;
  };
  return [...emails].sort((a, b) => rank(a) - rank(b))[0] ?? null;
};

/** Common contact and legal paths, tried even when the home page doesn't link them (owner, 2026-11-23). */
const COMMON_PATHS = ["/contact", "/contact-us", "/about", "/about-us", "/impressum", "/terms", "/privacy", "/privacy-policy", "/terms-and-conditions"];
const MAX_PAGES = 10;

/** Contact, about and legal pages to read: the linked ones first, then the common paths, same site only. */
export const emailPages = (home: FetchResult) => {
  const base = new URL(home.url);
  const urls = new Map<string, URL>();
  for (const u of contactPages(home)) urls.set(u.toString().replace(/\/$/, ""), u);
  for (const path of COMMON_PATHS) {
    const u = new URL(path, base.origin);
    const key = u.toString().replace(/\/$/, "");
    if (!urls.has(key) && u.pathname !== base.pathname.replace(/\/$/, "")) urls.set(key, u);
  }
  return [...urls.values()].slice(0, MAX_PAGES);
};

/**
 * Publicly listed email: the home page (footer and schema.org data included) first, then the Contact,
 * About and Imprint/legal pages (linked or at the common paths), read four at a time. Never guessed.
 */
export const findPublicEmail = async (home: FetchResult, domain: string | null) => {
  const onHome = emailsIn(home.body);
  if (onHome.length) return { email: pickEmail(onHome, domain), noSoliciting: NO_SOLICITING.test(parse(home.body).textContent) };
  const pages = emailPages(home);
  const read = async (url: URL) => {
    try {
      const page = await safeFetch(url, { maxBytes: 1024 * 1024, timeoutMs: 6000 });
      // A missing page that redirects home or to another site is skipped.
      if (page.status !== 200 || !sameSite(new URL(page.url).hostname, url.hostname)) return null;
      return { noSoliciting: NO_SOLICITING.test(parse(page.body).textContent), emails: emailsIn(page.body) };
    } catch {
      return null;
    }
  };
  // In order (contact first); pages are fetched four at a time and the first page with an email wins.
  for (let i = 0; i < pages.length; i += 4) {
    const got = await Promise.all(pages.slice(i, i + 4).map(read));
    for (const g of got) {
      if (!g) continue;
      if (g.noSoliciting) return { email: null, noSoliciting: true };
      if (g.emails.length) return { email: pickEmail(g.emails, domain), noSoliciting: false };
    }
  }
  return { email: null, noSoliciting: false };
};

/** Facebook and Instagram profiles linked from their own site (the first of each). */
export const socialLinks = (home: FetchResult) => {
  const root = parse(home.body, { comment: false });
  let facebook: string | null = null;
  let instagram: string | null = null;
  for (const a of root.querySelectorAll("a[href]")) {
    const href = (a.getAttribute("href") ?? "").trim();
    if (!facebook && /^https?:\/\/(www\.|m\.|business\.)?facebook\.com\/(?!sharer|share|dialog|plugins|tr\b)[^?#]+/i.test(href)) facebook = href;
    if (!instagram && /instagram\.com\//i.test(href)) instagram = normalizeInstagram(href);
  }
  return { facebook, instagram };
};

/**
 * The email in an Instagram profile's bio, when Instagram shows it to a server (it often answers with a
 * login page: then nothing is found). Only an address written in the bio text; never guessed.
 */
export const instagramEmail = async (profile: string | null, domain: string | null) => {
  if (!profile) return null;
  try {
    const page = await safeFetch(new URL(profile), { maxBytes: 1024 * 1024, timeoutMs: 6000 });
    if (page.status !== 200) return null;
    const meta = [...page.body.matchAll(/<meta[^>]+(?:name|property)="(?:og:)?description"[^>]+content="([^"]*)"/gi)].map((m) => m[1]).join(" ");
    const bio = [...page.body.matchAll(/"biography":"((?:[^"\\]|\\.)*)"/g)].map((m) => m[1]).join(" ");
    const emails = [...new Set([...`${meta} ${bio}`.matchAll(EMAIL_RE)].map((m) => m[0].toLowerCase()))].filter((e) => !emailProblem(e) && !/instagram|facebook|fbcdn|meta\.com/.test(e));
    return pickEmail(emails, domain);
  } catch {
    return null;
  }
};

/**
 * The email in the business's public Facebook page "About" text, when OSM or their site links the page. Facebook
 * often shows servers a login wall; then nothing is found (never guessed).
 */
export const facebookEmail = async (tags: Record<string, string>, domain: string | null, fromSite: string | null = null) => {
  const raw = (tags["contact:facebook"] ?? tags.facebook ?? fromSite ?? "").split(";")[0].trim();
  if (!raw) return null;
  const url = /^https?:\/\//i.test(raw) ? raw : /^[\w.-]+$/.test(raw) ? `https://www.facebook.com/${raw}` : null;
  try {
    if (!url || !/(^|\.)facebook\.com$/i.test(new URL(url).hostname)) return null;
    const page = await safeFetch(new URL(url), { maxBytes: 1024 * 1024, timeoutMs: 8000 });
    if (page.status !== 200) return null;
    const meta = [...page.body.matchAll(/<meta[^>]+(?:name|property)="(?:og:)?description"[^>]+content="([^"]*)"/gi)].map((m) => m[1]).join(" ");
    const emails = [...new Set([...`${meta} ${page.body}`.matchAll(EMAIL_RE)].map((m) => m[0].toLowerCase()))].filter((e) => !emailProblem(e) && !/facebook|fbcdn|meta\.com/.test(e));
    return pickEmail(emails, domain);
  } catch {
    return null;
  }
};

/** What the home page offers: contact/WhatsApp/booking buttons and the Instagram link. */
export const homeExtras = (home: FetchResult): AuditExtras & { phone: string | null } => {
  const root = parse(home.body, { comment: false });
  let hasContactButton = false;
  let hasWhatsapp = false;
  let instagram: string | null = null;
  let phone: string | null = null;
  for (const a of root.querySelectorAll("a[href]")) {
    const href = (a.getAttribute("href") ?? "").trim();
    const text = a.textContent.toLowerCase();
    if (/^(https?:\/\/)?(wa\.me|api\.whatsapp\.com|(www\.)?whatsapp\.com\/send)/i.test(href)) {
      hasWhatsapp = true;
      hasContactButton = true;
      const digits = href.match(/(?:wa\.me\/|phone=)(\d{7,15})/)?.[1];
      if (digits && !phone) phone = `+${digits}`;
    }
    if (/^tel:/i.test(href)) {
      hasContactButton = true;
      phone ??= decodeURIComponent(href.slice(4)).trim() || null;
    }
    if (/^mailto:/i.test(href) || /contact|book|appointment|reserv|enquir|quote/.test(`${href.toLowerCase()} ${text}`)) hasContactButton = true;
    if (!instagram && /instagram\.com\//i.test(href)) instagram = normalizeInstagram(href);
  }
  return { hasContactButton, hasWhatsapp, instagram, phone };
};

export { hasMailServer } from "./mx";

/** Characters of visible text in the raw HTML (scripts and styles removed). */
const visibleTextLength = (html: string) => {
  const root = parse(html, { comment: false });
  for (const n of root.querySelectorAll("script, style, noscript, template")) n.remove();
  return (root.querySelector("body") ?? root).textContent.replace(/\s+/g, " ").trim().length;
};

/**
 * 0–100, higher = more to gain and easier to help: no or weak website, slow on mobile, no contact or
 * WhatsApp button, missing title/description, not mobile friendly; plus signs of a real local business.
 */
export const leadScore = (p: Prospect, audit: AuditResult | null) => {
  let s = 30;
  if (!p.website || !audit) s += 40;
  else {
    s += audit.score < 50 ? 18 : audit.score < 70 ? 10 : 4;
    const secs = mobileSeconds(audit);
    if (secs !== null && secs >= 4) s += 10;
    if (audit.checks.find((c) => c.id === "viewport")?.status === "fail") s += 10;
    if (audit.extras && !audit.extras.hasContactButton) s += 8;
    if (audit.checks.some((c) => (c.id === "title" || c.id === "description") && (c.status === "fail" || c.status === "warn"))) s += 6;
  }
  if (p.phone) s += 2;
  if (p.osm_tags["opening_hours"]) s += 2;
  if (p.osm_tags["addr:street"] || p.osm_tags["addr:postcode"]) s += 2;
  return Math.max(0, Math.min(100, s));
};

/** Network errors worth a second try: slow or flaky small-business hosting, not a dead domain. */
const RETRYABLE = /took too long|could not be reached|refused the connection/;

/**
 * Audit with one retry (owner, 2026-12-18): from Vercel a single 8 s try skipped ~975 businesses as
 * "took too long" / "could not be reached", and 15 of 40 of them opened in 1-5 s from another network.
 * One retry with 15 s (the whole tick has 60 s).
 */
const auditWithRetry = async (url: URL, onPage: (page: FetchResult) => void) => {
  const opts = { pagespeedTimeoutMs: 15_000, screenshot: true };
  try {
    return await runAudit(url, onPage, opts);
  } catch (e) {
    if (!(e instanceof AuditFetchError) || !RETRYABLE.test(e.message)) throw e;
    return runAudit(url, onPage, { ...opts, fetchTimeoutMs: 15_000 });
  }
};

const skip = (p: Prospect, reason: string) => ox.updateProspect(p.id, { status: "skipped", skip_reason: reason });

/** Runs the whole qualification for one prospect, stores the outcome and when it finished (funnel). */
export const qualify = async (p: Prospect): Promise<string> => {
  const out = await qualifyOne(p);
  await ox.updateProspect(p.id, { checked_at: new Date().toISOString() });
  return out;
};

const qualifyOne = async (p: Prospect): Promise<string> => {
  // Chains, franchises, big brands, government, schools and hospitals: never.
  // US and Canada wait (kept, not skipped) until a postal address is set (CAN-SPAM / CASL).
  if (waitingForAddress(p.country)) {
    await ox.updateProspect(p.id, { status: "waiting", skip_reason: "Waiting for a postal address (CAN-SPAM / CASL)" });
    return "waiting for address";
  }
  if (isBigOrganisation(p.osm_tags, p.name)) return skip(p, "Chain, brand or public body").then(() => "skipped");
  if (isStoreLocatorPage(p.website)) return skip(p, "Store-locator page of a bigger site").then(() => "skipped");
  if ((await ox.nameCount(p.name)) >= CHAIN_LOCATIONS) return skip(p, `Same name at ${CHAIN_LOCATIONS}+ locations (chain)`).then(() => "skipped");
  const osmInstagram = instagramOf(p.osm_tags);

  if (!p.website) {
    let email = p.email && !emailProblem(p.email) && (await hasMailServer(p.email)) ? p.email : null;
    let source: "osm" | "facebook" | null = email ? "osm" : null;
    if (!email) {
      const fb = await facebookEmail(p.osm_tags ?? {}, null);
      if (fb && (await hasMailServer(fb))) {
        email = fb;
        source = "facebook";
      }
    }
    if (email && (await ox.isSuppressed(email, p.id))) return skip(p, "Suppressed or already contacted").then(() => "skipped");
    if (!email && !p.phone && !osmInstagram) return skip(p, "No website, email, phone or Instagram").then(() => "skipped");
    // "No website" is verified: none of the likely domains (name.com, name.co.uk, ...) is theirs.
    const check = await verifyNoWebsite(p.name, p.country);
    if (check.result === "found" && check.url) {
      await ox.updateProspect(p.id, { website: check.url, domain: domainOf(check.url) });
      return qualifyOne({ ...p, website: check.url, domain: domainOf(check.url) });
    }
    const flags: Flags = { noSite: check.result === "none" ? "verified" : "uncertain" };
    await ox.saveAudit(p.id, "", null, null, null);
    // A one-page homepage concept from their public OSM details (/preview/<id>, 30 days).
    await ox.createPreview(p.id);
    // No email: Hamza messages them himself on WhatsApp or Instagram.
    await ox.updateProspect(p.id, {
      status: email ? "audited" : "whatsapp",
      email: email ?? "",
      email_source: source,
      instagram: osmInstagram,
      skip_reason: null,
      lead_score: leadScore(p, null),
      flags,
      ...(email ? { qualified_at: new Date().toISOString() } : {}),
    });
    return email ? `audited (no website, ${flags.noSite})` : "WhatsApp/Instagram queue (no website)";
  }

  let home: FetchResult | null = null;
  let audit: AuditResult;
  try {
    audit = await auditWithRetry(normalizeUrl(p.website), (page) => (home = page));
  } catch (e) {
    return skip(p, e instanceof AuditFetchError ? `Website: ${e.message}` : "Website could not be audited").then(() => "skipped");
  }
  const page = home as FetchResult | null;
  if (page && isShopify(page)) return skip(p, "Shopify store").then(() => "skipped");
  if (audit.score >= MAX_AUDIT_SCORE) {
    await ox.updateProspect(p.id, { audit_score: audit.score });
    return skip(p, `Audit score ${audit.score} (85+)`).then(() => "skipped");
  }

  const extras = page ? homeExtras(page) : null;
  if (extras) audit.extras = { hasContactButton: extras.hasContactButton, hasWhatsapp: extras.hasWhatsapp, instagram: extras.instagram };
  const instagram = extras?.instagram ?? osmInstagram;
  const phone = p.phone ?? extras?.phone ?? null;
  // Nothing real to say: no finding we can name in plain words.
  if (!findings(audit, { noun: nounFor(p.business_type, p.osm_tags), city: p.city, bookings: takesBookings(p.business_type) }).length) {
    await ox.updateProspect(p.id, { audit_score: audit.score });
    return skip(p, "No clear problem to mention").then(() => "skipped");
  }

  // An unusable OSM address (no-reply, placeholder, free-mail look-alike) is dropped; the site may list a real one.
  let email = p.email && !emailProblem(p.email) ? p.email : null;
  let source: "osm" | "contact-page" | "facebook" | "instagram" | null = email ? "osm" : null;
  if (page) {
    const found = await findPublicEmail(page, p.domain);
    if (found.noSoliciting) return skip(p, "Site asks for no unsolicited email").then(() => "skipped");
    if (!email && found.email) {
      email = found.email;
      source = "contact-page";
    }
  }
  // Then the Facebook page (OSM's or the one linked from their site) and the Instagram bio linked from their site.
  const social = page ? socialLinks(page) : { facebook: null, instagram: null };
  if (!email) {
    const fb = await facebookEmail(p.osm_tags ?? {}, p.domain, social.facebook);
    if (fb) {
      email = fb;
      source = "facebook";
    }
  }
  if (!email) {
    const ig = await instagramEmail(social.instagram ?? instagram, p.domain);
    if (ig) {
      email = ig;
      source = "instagram";
    }
  }
  if (email && !(await hasMailServer(email))) email = null; // dead domain or typo: dropped
  if (email && (await ox.isSuppressed(email, p.id))) return skip(p, "Suppressed or already contacted").then(() => "skipped");

  await ox.saveAudit(p.id, audit.url, audit.finalUrl, audit.score, audit);
  const score = leadScore({ ...p, phone }, audit);
  // Audit confidence notes for the automatic checks.
  const flags: Flags = {};
  if (page && visibleTextLength(page.body) < 300) flags.jsPage = true;
  if (page && COMPANY_PAGE.test(parse(page.body, { comment: false }).textContent)) flags.companyOnSite = true;
  const from = domainOf(p.website);
  const to = domainOf(audit.finalUrl);
  if (from && to && from !== to && !to.endsWith(`.${from}`) && !from.endsWith(`.${to}`)) flags.redirectOther = to;
  if (!email) {
    if (!phone && !instagram) {
      await ox.updateProspect(p.id, { audit_score: audit.score });
      return skip(p, "No public email, phone or Instagram").then(() => "skipped");
    }
    // Phone or Instagram but no public email: the manual WhatsApp/Instagram queue.
    await ox.updateProspect(p.id, { status: "whatsapp", skip_reason: null, phone, instagram, audit_score: audit.score, lead_score: score, email: "", flags });
    return `WhatsApp/Instagram queue (${audit.score})`;
  }
  const row = { status: "audited", email, email_source: source, phone, instagram, audit_score: audit.score, lead_score: score, flags, qualified_at: new Date().toISOString() };
  // 'instagram' is allowed from migration 20261123090000; before it the source is left empty.
  await ox.updateProspect(p.id, row).catch((e) => (source === "instagram" ? ox.updateProspect(p.id, { ...row, email_source: null }) : Promise.reject(e)));
  return `audited (${audit.score})`;
};
