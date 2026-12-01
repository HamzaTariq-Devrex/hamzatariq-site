# Brief: next.js sitemap and robots.txt

- Post: /blog/nextjs-sitemap-and-robots-txt
- Keyword: next.js sitemap and robots.txt
- Cluster: react-seo (supporting, pillar: /blog/react-seo-guide)
- Intent: learn · Funnel: consideration
- Secondary: next.js sitemap.ts, next.js robots.ts, dynamic sitemap next.js, submit sitemap search console
- Researched: 2026-12-01 (web search, US results; the search tool doesn't show Google's "People also ask" box, so the questions come from the top results' headings and related searches such as "where does robots.txt go in next.js" and "how do i create a sitemap in next.js"). Next.js behaviour checked in the installed `next@15.5` source (`next-metadata-route-loader.js`). The backlog keyword was shortened from "sitemap and robots.txt for next.js app router" to "next.js sitemap and robots.txt": the long form plus the " | Hamza Tariq" suffix leaves no room in a 60-character title for the required benefit word. Same topic, same reader question.

## Search intent

Learn. A founder or developer on the Next.js App Router wants to know where the sitemap and robots.txt live, how to make the sitemap list every real page (products, posts) without editing it by hand, and how to get Google to read it. They expect working code first, then the mistakes to avoid.

## Top results

1. [Generating dynamic robots.txt and sitemap.xml in a Next.js App Router with TypeScript (DEV)](https://dev.to/arfatapp/generating-dynamic-robotstxt-and-sitemapxml-in-a-nextjs-app-router-with-typescript-35l9): what a sitemap and robots.txt are, `app/sitemap.ts` reading blogs, projects and products from a database, `app/robots.ts` with one disallow. Sets `lastModified: new Date()` on every URL, gives every page the same priority, no filter for drafts or scheduled rows.
2. [Next.js: How to Build Sitemap and robots.txt Files (DEV, Dave Gray)](https://dev.to/gitdagray/nextjs-how-to-build-sitemap-and-robotstxt-files-49n7): next-sitemap vs the built-in `sitemap.ts`, `lastModified` from MDX front matter. From 2023: says Next.js can't split sitemaps, which is no longer true.
3. [sitemap.xml file convention (Next.js docs)](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap): static file or `sitemap.ts`, image, video and localized sitemaps, `generateSitemaps` for splitting, "cached by default unless it uses a Request-time API or dynamic config option". No advice on what to leave out or how to submit.
4. [robots.txt file convention (Next.js docs)](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots): static `app/robots.txt` or `robots.ts`, rules per user agent, the `sitemap` field. Nothing on preview deploys or noindex.
5. [My Next.js sitemap was missing pages for weeks (DEV)](https://dev.to/alamin_c5eb10132845723c2b/my-nextjs-sitemap-was-missing-pages-for-weeks-i-fixed-it-by-ditching-next-sitemap-16c2): next-sitemap missing route-group pages, a hand-written route handler instead, splitting large catalogs. Promotes the author's own package.

## What they miss

- None says that `sitemap.ts` is built once and cached, so a post dated for tomorrow or a product added in the admin doesn't appear until the next deploy unless the file revalidates.
- None lists what must stay out of the sitemap: drafts, future-dated posts, noindex pages, redirected URLs, URLs that differ from the canonical (www, trailing slash, query strings).
- None explains that robots.txt blocks crawling, not indexing, and that a `Disallow` on a page hides its noindex tag from Google.
- None covers middleware or auth that catches `/sitemap.xml` or `/robots.txt`, or a leftover `public/robots.txt` next to `app/robots.ts`.
- `lastModified: new Date()` on every URL is presented as normal; Google says it uses lastmod only when it's consistently accurate.
- None covers submitting the sitemap in Search Console and Bing, or IndexNow after a deploy.
- `generateSitemaps` writes no index file, so the split files must be listed in robots.txt or submitted one by one.

## Questions to answer

- How do I create a sitemap in Next.js?
- Where does robots.txt go in Next.js?
- Why is a new page missing from my Next.js sitemap?
- Should robots.txt block pages I don't want on Google?
- How do I submit a sitemap in Search Console?
- Do I need next-sitemap with the App Router?

## Our angle

Most guides show a ten-line `sitemap.ts` and stop. This one shows the version I'd ship for a site with products or posts: built from the same data as the pages, with drafts, future-dated and noindex pages filtered out, honest lastModified dates and a revalidate time so new pages appear without a deploy. Plus the robots.txt mistakes that quietly hide a site.

## Unique additions

- A table of what goes in and stays out of the sitemap, with the reason for each.
- A sitemap.ts that filters scheduled posts and revalidates, so future-dated content appears on its date.
- The robots.txt vs noindex trap explained in plain words.
- A pre-launch checklist for both files, including middleware and preview deploys.

## Information gain

- Real example with screenshots: `<FromMyWork>` with The Trekkerz Pakistan site (tour packages, destinations, blog), from `src/data/projects.ts`.
- Practical asset: working `sitemap.ts` and `robots.ts` code and a `- [ ]` checklist.
- Labelled opinion: `<MyTake>` on next-sitemap and lastModified.

## Sources to link

- [Next.js sitemap file convention](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap)
- [Google: Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Google: Introduction to robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro)
