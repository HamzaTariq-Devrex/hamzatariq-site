# Brief: ecommerce website launch checklist

- Post: /blog/ecommerce-website-launch-checklist
- Keyword: ecommerce website launch checklist
- Cluster: ecommerce (supporting, pillar: /blog/custom-ecommerce-website-guide)
- Intent: learn · Funnel: decision
- Secondary: online store launch, ecommerce pre launch checklist, store go live checklist
- Researched: 2026-12-05 (web search, US results; the search tool doesn't show Google's "People also ask" box, so the questions come from the top results' headings and related searches such as "what should i test before launching an online store" and "how to test checkout before launching an online store")

## Search intent

Learn, close to a decision. A store owner whose site is almost built wants a list they can tick off before going live: what to test, in what order, and what can go wrong on launch day. They expect the checklist itself near the top, then how to run the tests that matter most (checkout, payments, emails).

## Top results

1. [Your ecommerce website launch checklist: 9 things to test before you go live (WooCommerce)](https://woocommerce.com/posts/ecommerce-website-launch-checklist/): findability, payments (live mode, test purchase and refund), mobile, tax and shipping, post-purchase emails, SEO, analytics, security and backups, real-user testing. Nothing on email landing in spam, old-URL redirects, cash on delivery, currencies or the first week after launch.
2. [Shopify store launch checklist (Shopify)](https://www.shopify.com/blog/shopify-store-launch-checklist): 20 items from choosing a platform and getting licences to funding, pages, SEO, emails, checkout and marketing. Mostly business setup and Shopify features; no failed-payment tests, refunds, redirects or post-launch bug process.
3. [Ecommerce launch checklist for a successful online store (Hostinger)](https://www.hostinger.com/tutorials/ecommerce-launch-checklist/): seven steps from platform to testing; the test step covers navigation, cart, checkout, forms and one live order. No declined cards, spam folders, redirects, test vs live payment keys or monitoring.
4. [How to test your checkout (Wix)](https://www.wix.com/blog/how-to-test-your-checkout): placing test orders on Wix. Platform-specific.

## What they miss

- Declined and failed payments: every list tests a successful order only.
- Switching payment keys from test to live, and the order of launch-day steps (most failures are a step done in the wrong order).
- Order emails landing in spam because the sending domain isn't authenticated.
- Redirects from an old store's product URLs before the domain switches.
- Payment methods outside cards: cash on delivery, bank transfer, WhatsApp orders; and more than one currency.
- What happens after launch: what to watch in the first weeks and who fixes bugs.

## Questions to answer

- What should I test before launching an online store?
- How do I test checkout?
- How do I stop order emails going to spam?
- Do I need redirects when moving from an old store?
- What should happen on launch day, and in what order?
- What happens after launch if something breaks?

## Our angle

A launch checklist written by the developer who has to fix what breaks: the full list as copyable tasks, the checkout tests most lists skip (declines, refunds, cash on delivery, bank transfer, currencies), a launch-day order of steps, and what the 30 days of free bug fixes after launch cover and don't.

## Unique additions

- A failure-path checkout test list (declined card, abandoned payment, refund, cash on delivery, bank transfer).
- A launch-day running order.
- The 30-day free bug fix window explained: what counts as a bug fix and what is new work.
- A real multi-currency store example (Palfrey & Gulabo, PKR and GBP pricing) and what that adds to the tests.

## Information gain

- Real example with screenshots: `<FromMyWork>` with the Palfrey & Gulabo store (country and currency selector, PKR and GBP pricing), from `src/data/projects.ts`.
- Practical asset: a copyable `- [ ]` checklist and a numbered checkout test.
- Labelled opinion: `<MyTake>` on soft launches.

## Sources to link

- [Google: Site moves and migrations](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)
- [Google: Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
