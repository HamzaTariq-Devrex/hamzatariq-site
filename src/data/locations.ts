/**
 * City pages (/web-developer/<city>), owner 2026-12-18: "rank me for web developer in Bahawalpur,
 * web developer in Lahore". The only pages that name a city. One keyword each. Facts only from
 * content/owner/, the CV and src/data/projects.ts: Hamza and Devrex Digital are in Bahawalpur, so every
 * project was built from there; Lahore clients are Dulhahouse and The Trekkerz Pakistan (both Lahore
 * per their project descriptions). Hamza has no Lahore office: that page says he works remotely.
 */
export type Location = {
  slug: string;
  city: string;
  keyword: string;
  seoTitle: string;
  description: string;
  h1: string;
  h1Accent: string;
  lead: string;
  /** Why work with me: 4 short cards. */
  why: { title: string; text: string }[];
  /** Body paragraphs (plain text). */
  body: { heading: string; text: string }[];
  /** Project slugs from src/data/projects.ts. */
  projects: string[];
  /** Review ids from content/testimonials.json; empty = store reviews. */
  reviews: string[];
  faq: { q: string; a: string }[];
};

export const LOCATIONS: Location[] = [
  {
    slug: "bahawalpur",
    city: "Bahawalpur",
    keyword: "web developer in Bahawalpur",
    seoTitle: "Web Developer in Bahawalpur | Hamza Tariq",
    description:
      "Web developer in Bahawalpur building custom Next.js websites, online stores, dashboards and AI chatbots for 45+ brands. Chat on WhatsApp for a free quote.",
    h1: "Web developer in",
    h1Accent: "Bahawalpur",
    lead: "I'm Hamza Tariq, a web developer based in Bahawalpur. I build custom-coded websites, online stores, admin dashboards and AI chatbots, and I have delivered work for 45+ brands from here since 2023.",
    why: [
      { title: "Built here, used across Pakistan and the UK", text: "Devrex Digital, my studio, works from Bahawalpur. The stores and websites below were built here for brands in Pakistan and the UK." },
      { title: "Custom code, no templates", text: "Every site is written in Next.js and TypeScript, so it fits your business instead of a theme, and you don't pay for plugins you don't need." },
      { title: "Fast on mobile data", text: "Most of your customers open your site on a phone. I optimise images, lazy loading and caching so pages load quickly on slower connections." },
      { title: "You talk to the developer", text: "No sales team in between. You message me on WhatsApp, I scope the project, build it, launch it on Vercel and fix bugs for 30 days after launch." },
    ],
    body: [
      {
        heading: "What I build for Bahawalpur businesses",
        text: "Most projects are one of four things: a landing page or business website, an online store with an admin dashboard to manage orders and stock, a custom dashboard or web app, or an AI chatbot that answers customer questions on your site. Stores are custom Next.js builds, not Shopify. If your current site is slow or doesn't show up on Google, I also fix that.",
      },
      {
        heading: "How a project works",
        text: "You tell me what you need on WhatsApp. I reply with a clear plan, price and timeline. You pay 50% to start and 50% on delivery, you get 2 rounds of revisions, and I fix any bug for free for 30 days after launch.",
      },
    ],
    projects: ["dulhahouse", "nagina-jewels", "auraluxebags", "the-trekkerz-pakistan"],
    reviews: [],
    faq: [
      {
        q: "How much does a website cost in Bahawalpur?",
        a: "My prices start at $400 for a landing page or business website, $1,000 for an online store with an admin dashboard, $1,200 for a custom dashboard and $350 for an AI chatbot. The final price depends on the features, and you get it in writing before any work starts.",
      },
      {
        q: "How long does it take to build a website?",
        a: "A landing page or business website takes 5 to 7 days. An online store with an admin dashboard takes 2 to 3 weeks, and a custom dashboard 2 to 4 weeks.",
      },
      {
        q: "Do you only work with businesses in Bahawalpur?",
        a: "No. I'm based in Bahawalpur, but my clients are across Pakistan and in the UK. The whole project runs on WhatsApp and calls, so it works the same wherever you are.",
      },
      {
        q: "Do you build Shopify stores?",
        a: "No. I build custom online stores in Next.js with their own admin dashboard, so you manage products, stock and orders yourself without paying for Shopify apps.",
      },
      {
        q: "What happens after my website goes live?",
        a: "I fix any bug for free for 30 days after launch. Ongoing changes and maintenance after that are quoted separately.",
      },
    ],
  },
  {
    slug: "lahore",
    city: "Lahore",
    keyword: "web developer in Lahore",
    seoTitle: "Web Developer for Lahore Businesses | Hamza Tariq",
    description:
      "Web developer for Lahore businesses: custom Next.js websites and online stores for brands like Dulhahouse and The Trekkerz Pakistan. Chat on WhatsApp today.",
    h1: "Web developer for",
    h1Accent: "Lahore businesses",
    lead: "Lahore brands like Dulhahouse and The Trekkerz Pakistan run on websites I built. I work from Bahawalpur, and the whole project runs on WhatsApp and calls, so you never need to visit an office.",
    why: [
      { title: "Real Lahore clients", text: "Dulhahouse, a Lahore groom-wear label, and The Trekkerz Pakistan, a Lahore tour agency, both chose me for their websites. Their reviews are below." },
      { title: "Stores that sell, not just look good", text: "Collection pages, cart and checkout, WhatsApp ordering and an admin dashboard for orders and stock, built in custom code." },
      { title: "Remote, but never hard to reach", text: "You message me directly on WhatsApp. No account managers and no waiting for an office visit." },
      { title: "Fixed price before work starts", text: "You get a clear plan, price and timeline in writing. 50% to start, 50% on delivery, 2 rounds of revisions." },
    ],
    body: [
      {
        heading: "Working with a developer outside Lahore",
        text: "I'm based in Bahawalpur, not Lahore, and I don't hide it. You don't need a developer down the road: we plan the project on WhatsApp and calls, you get the price and timeline in writing, and you pay 50% to start and 50% on delivery, once you've seen the finished site.",
      },
      {
        heading: "What Lahore brands usually ask me for",
        text: "Fashion and wedding-wear labels want lookbook-style collection pages and easy ordering on WhatsApp. Service businesses, like tour agencies, want pages that explain each package and an enquiry flow that reaches the team straight away. Both need pages that load fast on a phone and show up on Google.",
      },
    ],
    projects: ["dulhahouse", "the-trekkerz-pakistan"],
    reviews: ["dulha-house", "the-trekkerz-pakistan"],
    faq: [
      {
        q: "Are you based in Lahore?",
        a: "No, I'm based in Bahawalpur. I work with Lahore businesses remotely over WhatsApp and calls, and the Dulhahouse and The Trekkerz Pakistan websites were built from Bahawalpur.",
      },
      {
        q: "Which Lahore businesses have you built websites for?",
        a: "Dulhahouse, a groom-wear label known for sherwanis and prince coats, and The Trekkerz Pakistan, a tour and travel agency. Both projects are on this page with their reviews.",
      },
      {
        q: "How much does a website cost?",
        a: "My prices start at $400 for a landing page or business website and $1,000 for an online store with an admin dashboard. The final price depends on the features, and you get it in writing before any work starts.",
      },
      {
        q: "How long does an online store take?",
        a: "An online store with an admin dashboard takes 2 to 3 weeks. A landing page or business website takes 5 to 7 days.",
      },
      {
        q: "Can customers order on WhatsApp from my site?",
        a: "Yes. Dulhahouse's site, for example, has WhatsApp ordering next to the normal cart and checkout.",
      },
    ],
  },
];

export const getLocation = (slug: string) => LOCATIONS.find((l) => l.slug === slug);
