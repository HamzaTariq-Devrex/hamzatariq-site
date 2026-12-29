# Brief: lovable website not showing on google

- Post: /blog/lovable-website-not-showing-on-google
- Keyword: lovable website not showing on google
- Cluster: react-seo (supporting, pillar: /blog/react-seo-guide)
- Intent: fix · Funnel: consideration
- Secondary: lovable seo, ai built website seo, lovable app not indexed, seo for ai website builders
- Researched: 2026-12-29 (web search, US results; the search tool doesn't show Google's "People also ask" box, so the questions below come from the top results' headings, their FAQ sections, a DEV thread from a founder whose Lovable app wasn't indexed, and related searches such as "lovable seo" and "lovable app not indexed")

## Search intent

Fix. A founder built a site or app with Lovable, published it, and it doesn't show up on Google (or only the lovable.app address shows). They want to know why, how to check it themselves, and the cheapest fix, before paying anyone to rebuild. They expect the fix first.

## Top results

1. [Optimize your app for SEO and AI search (Lovable docs)](https://docs.lovable.dev/features/seo-aeo): the official page. New apps use TanStack Start with server-side rendering; older React + Vite apps get on-request pre-rendering served only to verified crawlers; built-in SEO review (robots.txt, sitemap, titles, canonicals, Open Graph); Search Console connection with a verification tag; only publicly published apps can appear in search; existing projects can upgrade to TanStack Start, which leaves the published site unchanged until the next publish.
2. [Lovable site not showing on Google (AxonBuild)](https://axonbuild.com/blog/lovable-site-not-showing-on-google/): about publishing and custom domain failures (Publish dialog banners, DNS, Cloudflare proxy, primary domain). Doesn't mention rendering at all.
3. [How to Get Your Lovable Site Indexed on Google (SEOJuice)](https://seojuice.com/blog/how-to-get-your-lovable-site-indexed/): a 9-step indexing checklist (primary domain, sitemap, robots.txt, canonicals, Search Console, URL Inspection). Written in January 2026: says prerendering is not built in and sends readers to paid prerender services, which is out of date.
4. [Lovable SSR with TanStack Start: what changes for SEO (HadoSEO)](https://hadoseo.com/blog/lovable-ssr-update-tanstack-start-seo): timeline of the SSR rollout, how to spot a TanStack Start project (`router.tsx`, `routeTree.gen.ts`), and the vendor's own claim that older apps' prerendering has gaps. Written by a prerendering vendor, which sells the fix.
5. [Lovable website page index problem (DEV)](https://dev.to/zain_ali_c4cfc112295d8b5a/lovable-website-page-index-problem-on-google-search-console-1078): a founder asking why Search Console won't index their Lovable SaaS; comments point at client-side rendering, robots.txt, sitemap and noindex.

## What they miss

- None says which stack a given project is on decides the whole answer, and none gives a one-minute way to tell: most older articles assume every Lovable site is client-rendered, and the newer ones assume every site is server-rendered.
- None points out that on an older React + Vite app, "View page source" in your own browser still shows the empty shell even when Google gets a pre-rendered copy, because pre-rendering is only served to verified crawlers. So the usual "view source" test gives a false alarm there, and URL Inspection is the test that counts.
- The domain article and the indexing checklists don't rank the fixes by effort, so a founder can't tell a five-minute setting from a rebuild.
- None says when leaving Lovable for a custom server-rendered build is worth paying for, and none gives a real price.

## Questions to answer

- Why is my Lovable website not on Google? (H2)
- Can Google index a Lovable site? (H2)
- How do I check what Google sees on my Lovable app? (H2)
- Do I need to rebuild my AI-built website for SEO? (H2 on when a move is worth it, plus FAQ)
- How long does it take for a Lovable site to show on Google? (FAQ)
- Does Lovable SEO need a prerender service? (FAQ)

## Our angle

First find out which of Lovable's two stacks the project is on, because the test and the fix differ: new TanStack Start apps send real HTML and usually have a publishing, domain or content problem; older React + Vite apps get pre-rendering for verified crawlers only, so check them with URL Inspection, not View page source. Then fix in order of effort, and pay for a move to custom server-rendered pages (from $800) only when the site's pages are the business: many product, service or blog pages that change often.

## Unique additions

- A two-row table of Lovable's stacks: what Google gets, what you see in View page source, and the right test for each.
- The View page source false alarm on older apps, explained, with URL Inspection as the real check.
- Fixes ranked from five-minute settings to a rebuild, with real starting prices from services.ts ($150 audit, $500 technical SEO setup, $800 move to server-rendered pages).

## Information gain

- Practical asset: a numbered check of what Google sees, a ranked fix checklist (`- [ ]`) and a cost table from real prices.
- Labelled opinion: `<MyTake>` on when to stay on Lovable and when to move.
- Real example: `<FromMyWork>` with a screenshot of the Relentra consultancy website built at Devrex Digital (service pages and discovery call booking, the shape of site most founders build first).

## Sources to link

- [Optimize your app for SEO and AI search (Lovable docs)](https://docs.lovable.dev/features/seo-aeo)
- [JavaScript SEO basics (Google Search Central)](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
