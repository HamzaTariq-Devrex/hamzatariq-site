/** WhatsApp number without + or spaces (wa.me format). */
const WHATSAPP_NUMBER = "923054122637";
export const WHATSAPP_MESSAGE = "Hi Hamza, I found you on hamzatariq.site. I'd like to talk about a project.";

export const SITE = {
  url: "https://hamzatariq.site",
  name: "Hamza Tariq",
  jobTitle: "Full-Stack Developer, React & Next.js",
  email: "hamzabuildsweb@gmail.com",
  logo: "https://dataofclient.nyc3.cdn.digitaloceanspaces.com/Portfolio/Hamza%20Tariq%20Portfolio%20Logo.png",
  photo: {
    src: "/images/hamza-tariq-portrait.webp",
    width: 1024,
    height: 1024,
    alt: "Hamza Tariq, React and Next.js developer",
  },
  /** Working photo (owner, 2026-11-18): /about hero (square) and the home "How I work" section (4:5). */
  workPhoto: {
    square: { src: "/images/hamza-tariq-desk-square.webp", width: 900, height: 900 },
    tall: { src: "/images/hamza-tariq-desk-4x5.webp", width: 819, height: 1024 },
    alt: "Hamza Tariq working at his desk",
  },
  positioning:
    "I build custom-coded Next.js websites, dashboards and AI chatbots, and fix React sites that don't rank on Google, so your site loads fast, ranks and turns visitors into customers.",
  /** Short line under the name (About hero, author box). */
  role: "Founder of Devrex Digital · React & Next.js developer",
  bio: "I'm Hamza Tariq, founder of Devrex Digital and a full-stack developer specializing in React and Next.js. With my team I've delivered websites and web apps for 45+ brands, from landing pages and ecommerce stores to admin dashboards and AI chatbots. I write everything in custom code, with no templates, so every site is fast, secure, SEO-ready and built around the business it serves.",
  agency: { name: "Devrex Digital", url: "https://www.devrexdigital.site" },
  // International focus (owner): no city on pages, except the city pages in src/data/locations.ts (owner, 2026-12-18) and the Person schema address.
  location: "Based in Pakistan · Working with clients worldwide",
  timezones: "Available in US, UK and EU time zones",
  /** Work availability (owner confirmed 2026-11-07): /hire and the assistant. */
  availability: {
    roles: "Open to full-time remote roles, contract work and freelance projects",
    start: "Available to start within 2 weeks",
  },
  address: { addressLocality: "Bahawalpur", addressCountry: "PK" },
  social: {
    github: "https://github.com/HamzaTariq-Devrex",
    whatsapp: `https://wa.me/${WHATSAPP_NUMBER}`,
    instagram: "https://www.instagram.com/hamzatariq.dev/",
  },
  /** WhatsApp number as shown to visitors. */
  whatsappDisplay: "+92 305 4122637",
  /** Every call-to-action (BookCall, emails, assistant): WhatsApp with a prefilled message (owner, 2026-11-15). */
  whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
  /** CV (November 2026): home Resume button and /hire "Download CV". */
  cvUrl: "/Hamza_Tariq_CV.pdf" as string | null,
} as const;

export const isProductionSite = process.env.VERCEL_ENV === "production";
