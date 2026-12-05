# Brief: add json-ld structured data to next.js

- Post: /blog/add-json-ld-structured-data-to-nextjs
- Keyword: add json-ld structured data to next.js
- Cluster: react-seo (supporting, pillar: /blog/react-seo-guide)
- Intent: learn · Funnel: consideration
- Secondary: next.js schema markup, json-ld next.js app router, person schema, faqpage schema next.js
- Researched: 2026-12-05 (web search, US results; the search tool doesn't show Google's "People also ask" box, so the questions come from the top results' headings and related searches such as "how do i add schema to next.js" and "which schema types should a business site use"). Google's FAQ rich result change checked against Search Engine Roundtable's report, which quotes Google's Search Central updates page; Next.js advice checked against the current Next.js JSON-LD guide.

## Search intent

Learn. A founder or developer with a Next.js App Router site wants to add schema markup so Google understands the business, its people and its articles. They expect the code first (where the script tag goes and what it looks like), then which types to use and how to test it.

## Top results

1. [How to implement JSON-LD in your Next.js application (Next.js docs)](https://nextjs.org/docs/app/guides/json-ld): render a `<script type="application/ld+json">` in `layout.js` or `page.js`, escape `<` as `<`, use a native script tag not `next/script`, type it with `schema-dts`, test with the Rich Results Test and the Schema Markup Validator. One Product example only; nothing on which types or on linking them.
2. [Structured data for SEO (Vercel)](https://vercel.com/i/structured-data-for-seo): what structured data is, a table of schema types by page type, BlogPosting and Organization examples, placement rules, validation on preview URLs, common mistakes. No `@id` linking, no BreadcrumbList code, one sample with invalid JSON.
3. [Next.js JSON-LD structured data (freeCodeCamp)](https://www.freecodecamp.org/news/nextjs-json-ld-structured-data): a safe JsonLd server component, Organization + WebSite with `@graph` and `@id` on the home page, BlogPosting and BreadcrumbList on a dynamic route, a post-build validation script. Long, developer-only, statistics from the author's own tool.
4. [Structured data in Next.js: Person and BlogPosting schema (DEV)](https://dev.to/hugonaili/structured-data-in-nextjs-person-and-blogposting-schema-4nml): Person in the root layout, BlogPosting referencing the Person `@id`, breadcrumbs, a list of silent mistakes. No Organization, no FAQ, no way to check the rendered HTML.

## What they miss

- None explains in plain words what an `@id` reference does or what happens when the node it points to isn't on the page (Person printed only on the home page, referenced from every post).
- Most still present FAQPage as a rich result; Google stopped showing FAQ rich results for all sites in 2026, so the reason to keep FAQPage markup has changed.
- None gives a business owner a page-type → schema table that also says what to leave out (no Review/AggregateRating without real reviews on that page, no LocalBusiness for an online-only business).
- None says to check the server HTML (view source) rather than the browser's DOM, which is where client-side injected JSON-LD looks fine but isn't in the first HTML.
- The markup-must-match-the-page rule is mentioned but not tied to building the JSON-LD from the same data as the visible page.

## Questions to answer

- How do I add schema to Next.js?
- Which schema types should a business site use?
- What does @id do in JSON-LD?
- Is FAQPage schema still worth adding?
- How do I test Next.js schema markup?
- Should I use next/script or a library like next-seo for JSON-LD?

## Our angle

Treat structured data as one connected graph, not a pile of separate blocks: a Person or Organization node with a fixed `@id` that every page's BlogPosting, Service and BreadcrumbList points to, built from the same data the page shows, and checked in the server HTML. Plus an honest table of which types still earn something in Google today.

## Unique additions

- A page-type → schema table for a small business site, including what to leave out and why.
- A plain-words explanation of `@id`, and the rule that a referenced node must be on the same page or reachable by its URL.
- The 2026 FAQ rich result change and why FAQPage markup is still worth keeping when the questions are visible on the page.
- A pre-launch checklist that starts with view-source, not the browser inspector.

## Information gain

- Real example with screenshots: `<FromMyWork>` with the Ascendant Consulting website (UK study-abroad consultancy: services, how-to-apply steps, consultation booking), from `src/data/projects.ts`.
- Practical asset: working `JsonLd` component, `@graph` code for Person + BlogPosting + BreadcrumbList, a `- [ ]` checklist.
- Labelled opinion: `<MyTake>` on skipping JSON-LD packages and keeping one helper.

## Sources to link

- [Next.js: How to implement JSON-LD](https://nextjs.org/docs/app/guides/json-ld)
- [Google: Introduction to structured data markup](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)
- [Google: FAQPage structured data](https://developers.google.com/search/docs/appearance/structured-data/faqpage)
