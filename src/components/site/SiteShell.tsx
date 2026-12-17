import Link from "next/link";
import { SITE } from "@/lib/site";
import { SERVICES } from "@/data/services";
import { TOOLS } from "@/data/tools";
import { SOLUTIONS_LINK } from "@/data/solutions";
import { LOCATIONS } from "@/data/locations";
import BookCall from "./BookCall";
import SiteHeader from "./SiteHeader";
import Reveal from "./ds/Reveal";
import Magnetic from "../motion/Magnetic";
import Marquee from "../ui/Marquee";
import BackgroundBeams from "../ui/BackgroundBeams";

type Props = {
  children: React.ReactNode;
  hideCta?: boolean;
  /** Heading and line for the closing CTA band. */
  cta?: { title: React.ReactNode; text?: string };
  /** Sticky "Chat on WhatsApp" bar on phones (service pages). */
  stickyCta?: boolean;
};

const DEFAULT_CTA = {
  title: (
    <>
      Let&apos;s work <span>together.</span>
    </>
  ),
  text: "Tell me what you want to build or fix. Message me on WhatsApp and you'll get a clear plan and quote.",
};

const SiteShell = ({ children, hideCta = false, cta = DEFAULT_CTA, stickyCta = false }: Props) => (
  <div className="page">
    <SiteHeader />
    <Reveal />

    <main className="page-main">{children}</main>

    {stickyCta && (
      <div className="x-sticky-cta">
        <BookCall />
      </div>
    )}

    {!hideCta && (
      <div className="cta-marquee" aria-hidden="true">
        {/* Magic UI Marquee */}
        <Marquee duration={30} repeat={3}>
          <span>Let&apos;s work together&nbsp;·&nbsp;</span>
          <span>Let&apos;s work together&nbsp;·&nbsp;</span>
        </Marquee>
      </div>
    )}

    <footer className="page-footer">
      {!hideCta && (
        <div className="page-cta">
          {/* Aceternity Background Beams */}
          <BackgroundBeams />
          <span className="page-eyebrow">Have a project in mind?</span>
          <h2>{cta.title}</h2>
          {cta.text && <p className="page-cta-text">{cta.text}</p>}
          <div className="page-cta-actions">
            <Magnetic>
              <BookCall shimmer />
            </Magnetic>
            <a href={`mailto:${SITE.email}`} className="page-btn page-btn-ghost">
              {SITE.email}
            </a>
          </div>
        </div>
      )}

      <div className="page-footer-cols">
        <div>
          <p className="page-footer-title">Services</p>
          {SERVICES.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`}>
              {s.name}
            </Link>
          ))}
          <Link href={SOLUTIONS_LINK.href}>{SOLUTIONS_LINK.name}</Link>
        </div>
        <div>
          <p className="page-footer-title">Free tools</p>
          {TOOLS.map((t) => (
            <Link key={t.href} href={t.href}>
              {t.name}
            </Link>
          ))}
        </div>
        <div>
          <p className="page-footer-title">Pages</p>
          <a href="/">Home</a>
          <Link href="/work">Work</Link>
          <Link href="/about">About</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/hire">Hire me</Link>
          <Link href="/contact">Contact</Link>
          {LOCATIONS.map((l) => (
            <Link key={l.slug} href={`/web-developer/${l.slug}`}>
              {l.slug === "lahore" ? "Web developer for Lahore" : `Web developer in ${l.city}`}
            </Link>
          ))}
        </div>
        <div>
          <p className="page-footer-title">Connect</p>
          <a href={`mailto:${SITE.email}`}>Email</a>
          <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          <a href={SITE.social.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={SITE.social.instagram} target="_blank" rel="noreferrer">
            Instagram
          </a>
        </div>
      </div>

      <div className="page-footer-bottom">
        <span>© {new Date().getFullYear()} Hamza Tariq</span>
        <span>
          {SITE.location} · {SITE.timezones}
        </span>
        <span>
          Founder of{" "}
          <a href={SITE.agency.url} target="_blank" rel="noreferrer">
            {SITE.agency.name}
          </a>
        </span>
      </div>
    </footer>
  </div>
);

export default SiteShell;
