# Brief: wordpress to next.js migration

- Post: /blog/wordpress-to-nextjs-migration
- Keyword: wordpress to next.js migration
- Cluster: website-redesign (supporting, pillar: /blog/website-redesign-for-small-business)
- Intent: buy · Funnel: consideration
- Secondary: move wordpress site to next.js, replace wordpress with next.js, wordpress site too slow, headless wordpress vs next.js
- Researched: 2026-12-21 (web search, US results; the search tool doesn't show Google's "People also ask" box, so the questions below come from the backlog and the top results' headings and FAQs)

## Search intent

Buy. An owner with a slow or hard-to-maintain WordPress site is weighing a move. They want a price, whether it's worth it for a site like theirs, and proof they won't lose content, rankings or the ability to edit.

## Top results

1. [DEV: WordPress to Next.js migration, a 12-month cost test](https://dev.to/duskel/wordpress-to-nextjs-migration-a-12-month-cost-test-before-you-rebuild-1koe): compare a year of upkeep with a year of the rebuild; keep WordPress as the editor. No prices.
2. [Kolonell: cost and timeline](https://kolonell.com/en/blog/wordpress-to-nextjs-migration-cost-timeline-2026): prices by site size for its own market, claimed speed gains without a source, a visits threshold.
3. [eSEOspace: how to migrate from WordPress to Next.js](https://eseospace.com/blog/migrate-wordpress-to-nextjs/): an eight-step process for developers, vague costs ("low-to-mid four figures"), plugins must be rebuilt.

## What they miss

- What's inside the export. None explains that WordPress's export file holds the text but not the image files, or that shortcodes from plugins come out as raw text.
- The addresses WordPress makes by itself: category, tag, author, date and attachment pages, `?p=` short links and image paths. The guides say "redirect every URL" and list only posts and pages.
- The trailing slash: WordPress addresses usually end in one, Next.js removes it by default.
- A plain "stay" answer with cheaper steps to try first. Most are written by agencies that sell the move.

## Questions to answer

- Should I move my WordPress site to Next.js?
- How much does it cost to move a WordPress site to Next.js?
- Will I lose content moving from WordPress?
- Can I still edit content after leaving WordPress?
- What happens to my WordPress plugins?
- Can I keep WordPress as the editor and use Next.js for the site? (headless WordPress vs Next.js)
- Do I need to redirect my WordPress URLs?

## Our angle

The framework is the easy part. What decides price and risk is what WordPress has been doing quietly: plugins, automatic addresses and the editor. Show the owner what comes across, what gets rebuilt and what disappears, give a real price, and say who should stay. The general WordPress vs Next.js comparison stays in its own post.

## Unique additions

- A table of what happens to each part of a WordPress site (posts, images, shortcodes, plugins, comments, users).
- A copyable redirect config for WordPress's automatic addresses, including date permalinks and `?p=` links, and the trailing slash setting.
- A worked price from published package prices and add-ons.

## Information gain

- Practical asset: working redirect config, move/stay table, worked quote.
- Real example with screenshot: `<FromMyWork>` with a `<Figure>` of the Outrex website, described as a custom build, not as a WordPress migration.
- Labelled opinion: `<MyTake>` on fixing WordPress first.

## Sources to link

- [Tools Export screen (WordPress documentation)](https://wordpress.org/documentation/article/tools-export-screen/)
- [redirects (Next.js docs)](https://nextjs.org/docs/app/api-reference/config/next-config-js/redirects)
- [trailingSlash (Next.js docs)](https://nextjs.org/docs/app/api-reference/config/next-config-js/trailingSlash)
