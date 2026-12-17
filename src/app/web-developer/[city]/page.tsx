import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteShell from "@/components/site/SiteShell";
import BookCall from "@/components/site/BookCall";
import Section from "@/components/site/ds/Section";
import Faq from "@/components/site/ds/Faq";
import Icon, { type IconName } from "@/components/site/ds/Icon";
import OpenChat from "@/components/site/ds/OpenChat";
import AuditCta from "@/components/site/AuditCta";
import ReviewStrip from "@/components/site/ReviewStrip";
import { Laptop, Phone } from "@/components/site/ds/Mockups";
import { SERVICES, formatPrice } from "@/data/services";
import { projectImage, PROJECTS } from "@/data/projects";
import { LOCATIONS, getLocation } from "@/data/locations";
import { SITE } from "@/lib/site";
import { STORE_REVIEWS, TESTIMONIALS } from "@/lib/testimonials";
import { jsonLd } from "@/lib/seo";
import "@/components/styles/Blog.css";
import "@/components/styles/Tools.css";

export const dynamicParams = false;
export const generateStaticParams = () => LOCATIONS.map((l) => ({ city: l.slug }));

type Props = { params: Promise<{ city: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const l = getLocation((await params).city);
  if (!l) return {};
  return {
    title: { absolute: l.seoTitle },
    description: l.description,
    alternates: { canonical: `/web-developer/${l.slug}` },
    openGraph: { title: l.seoTitle, description: l.description, url: `/web-developer/${l.slug}` },
  };
}

export default async function LocationPage({ params }: Props) {
  const l = getLocation((await params).city);
  if (!l) notFound();
  const pageUrl = `${SITE.url}/web-developer/${l.slug}`;
  const projects = l.projects.map((slug) => PROJECTS.find((p) => p.slug === slug)!).filter(Boolean);
  const reviews = l.reviews.length ? l.reviews.map((id) => TESTIMONIALS.find((t) => t.id === id)!).filter(Boolean) : STORE_REVIEWS.slice(0, 6);
  const others = LOCATIONS.filter((x) => x.slug !== l.slug);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
          { "@type": "ListItem", position: 2, name: `Web developer in ${l.city}`, item: pageUrl },
        ],
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: `Web development in ${l.city}`,
        serviceType: "Web development",
        description: l.description,
        url: pageUrl,
        provider: { "@id": `${SITE.url}/#person` },
        areaServed: { "@type": "City", name: l.city, containedInPlace: { "@type": "Country", name: "Pakistan" } },
      },
      { "@type": "FAQPage", mainEntity: l.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };

  return (
    <SiteShell cta={{ title: <>Let&apos;s build your <span>website</span>.</>, text: "Tell me what you need on WhatsApp. You'll get a clear plan, price and timeline afterwards." }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} />

      <section className="x-hero x-hero-center">
        <span className="x-label">{l.city}, Pakistan</span>
        <h1 className="x-h1">
          {l.h1} <span>{l.h1Accent}</span>
        </h1>
        <p className="x-hero-lead">{l.lead}</p>
        <div className="x-actions">
          <BookCall />
          <OpenChat className="page-btn page-btn-ghost">Ask my AI assistant</OpenChat>
        </div>
      </section>

      <Section label="Why work with me" title={<>A developer you can <span>reach directly</span></>}>
        <div className="x-grid-4">
          {l.why.map((w) => (
            <div key={w.title} className="x-card" data-reveal>
              <span className="x-card-icon is-sm">
                <Icon name="check" size={18} />
              </span>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section label="Services" title={<>What I can <span>build for you</span></>}>
        <div className="x-grid-4">
          {SERVICES.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="x-card" data-reveal>
              <span className="x-card-icon">
                <Icon name={s.icon as IconName} />
              </span>
              <h3>{s.name}</h3>
              <span className="x-link">
                From {formatPrice(s.pricing[0])} <Icon name="arrow" size={16} />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <section className="x-section">
        <article className="post-body sol-body" data-reveal>
          {l.body.map((b) => (
            <div key={b.heading}>
              <h2>{b.heading}</h2>
              <p>{b.text}</p>
            </div>
          ))}
          <AuditCta location="solution" />
        </article>
      </section>

      {projects.length > 0 && (
        <Section label="Work" title={`Built at ${SITE.agency.name}`}>
          <div className="x-work">
            {projects.map((p) => (
              <Link key={p.slug} href={`/work/${p.slug}`} className="x-work-item" data-reveal>
                <div className="x-work-visual">
                  <Laptop src={projectImage(p.image)} alt={`${p.title}, desktop`} width={1440} height={1200} sizes="(max-width: 760px) 86vw, 380px" />
                  {p.mobileImage && (
                    <div className="x-work-phone">
                      <Phone src={projectImage(p.mobileImage)} alt={`${p.title}, mobile`} width={780} height={2100} sizes="110px" />
                    </div>
                  )}
                </div>
                <span className="x-work-label">
                  {p.label} · Built at {SITE.agency.name}
                </span>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <span className="x-link">
                  See the project <Icon name="arrow" size={16} />
                </span>
              </Link>
            ))}
          </div>
        </Section>
      )}

      <ReviewStrip reviews={reviews} text="Real reviews posted on Instagram after launch. Word for word." />

      <Section label="FAQ" title="Frequently asked questions">
        <Faq items={l.faq} />
      </Section>

      {others.length > 0 && (
        <p className="x-section" style={{ textAlign: "center" }}>
          Also see:{" "}
          {others.map((o, i) => (
            <span key={o.slug}>
              {i > 0 && " · "}
              <Link href={`/web-developer/${o.slug}`}>{o.keyword.replace(/^w/, "W")}</Link>
            </span>
          ))}
        </p>
      )}
    </SiteShell>
  );
}
