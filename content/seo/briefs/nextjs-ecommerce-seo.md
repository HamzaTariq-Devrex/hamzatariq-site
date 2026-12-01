# Brief: next.js ecommerce seo

- Post: /blog/nextjs-ecommerce-seo
- Keyword: next.js ecommerce seo
- Cluster: ecommerce (supporting, pillar: /blog/custom-ecommerce-website-guide)
- Intent: fix · Funnel: consideration
- Secondary: product page seo, product schema next.js, category page seo
- Researched: 2026-12-01 (web search, US results; the search tool doesn't show Google's "People also ask" box, so the questions come from the top results' headings and related searches such as "does product schema help seo"). Google's Product structured data page couldn't be fetched from the sandbox, so the post states only the general points (two Product result types, markup must match the visible page) and links the page for the details.

## Search intent

Fix. A store owner or founder whose Next.js store gets little search traffic wants to know what to change on product and category pages so they show up, with code their developer can copy. Fix first, reasons after.

## Top results

1. [How to implement SEO with Next.js 15 for e-commerce sites with 10k products (DEV)](https://dev.to/johalputt/how-to-implement-seo-with-nextjs-15-and-sitemap-40-for-e-commerce-sites-with-10k-products-1hl6): Metadata API, sitemap, ISR, robots, Core Web Vitals. Puts `canonical` at the top level of the metadata object (Next.js reads `alternates.canonical`), lists `/cart` in the sitemap while robots blocks it, and has no Product or BreadcrumbList JSON-LD.
2. [E-commerce SEO migration: product and category pages in Next.js (John Kavanagh)](https://johnkavanagh.co.uk/articles/ecommerce-seo-migration-product-category-pages-nextjs/): a conceptual checklist: URL stability, category pages as landing pages, faceted navigation, schema fields, out-of-stock and discontinued products. No code.
3. [How to build SEO-friendly ecommerce product pages (DEV)](https://dev.to/ar_abid_641aa302d5c68b2ae/how-to-build-seo-friendly-ecommerce-product-pages-1h0e): server rendering with Pages Router `getServerSideProps`, a static Product JSON-LD with hard-coded price, one canonical for variants. Promotes a platform.
4. [JSON-LD guide (Next.js docs)](https://nextjs.org/docs/app/guides/json-ld): render JSON-LD in a script tag in the page, escape `<`, validate with the Rich Results Test. Its Product example has no offer, price or availability.

## What they miss

- None keeps the JSON-LD price and availability tied to the same variable as the visible price, so a sale or a sold-out product makes the markup wrong.
- None has BreadcrumbList code next to Product code for the App Router.
- None gives a complete rule for filter, sort and pagination URLs on category pages (canonical to the clean URL for filters and sort, own canonical for each page of results).
- None says what to do with sold-out, discontinued and variant URLs in concrete terms.
- The Next.js-specific ones use Pages Router code or put the canonical in the wrong field.

## Questions to answer

- How do I rank product pages?
- Does product schema help SEO?
- How do I set up product schema in Next.js?
- What should category pages have for SEO?
- What do I do with out-of-stock and discontinued products?
- How do I check product rich results are working?

## Our angle

Copyable App Router code for a product page (metadata, Product and BreadcrumbList JSON-LD read from the same data as the visible price) and a category page (canonical rules for filters, sort and pagination), plus the decisions for sold-out, deleted and variant products.

## Unique additions

- Product JSON-LD where price and availability come from the same values the page shows, including sale prices.
- A table of URL types on a store (filters, sort, pages, variants, sold out, discontinued) with what each should do.
- A short check routine using view source, the Rich Results Test and Search Console.

## Information gain

- Real example with screenshots: `<FromMyWork>` with the AuraLuxe Bags store (handcrafted collections, custom orders, sale campaigns) from `src/data/projects.ts`.
- Practical asset: working code and the URL decision table.
- Labelled opinion: `<MyTake>` on where to spend effort first.

## Sources to link

- [Google: Product structured data](https://developers.google.com/search/docs/appearance/structured-data/product)
- [Google: Pagination and incremental page loading](https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading)
- [Next.js: JSON-LD guide](https://nextjs.org/docs/app/guides/json-ld)
