# Brief: small business order management system

- Post: /blog/small-business-order-management-system
- Keyword: small business order management system
- Note: backlog keyword reordered from "order management system for small business" on 2026-11-29; the original phrase leaves no room in a 60-character title for a benefit word. Same query and intent.
- Cluster: dashboards (supporting, pillar: /blog/custom-web-app-for-small-business)
- Intent: buy · Funnel: consideration
- Secondary: order tracking dashboard, custom order management software, order management web app
- Researched: 2026-11-29 (WebSearch, US results; the tool doesn't show People Also Ask, so questions come from the backlog, the top results' headings and FAQs, and related searches such as "can I build my own order management system")

## Search intent
A small business owner whose orders are scattered across WhatsApp, Instagram DMs, phone calls, a website and a spreadsheet wants to know what an order management system does, whether to buy a tool or have one built, and what it costs. They expect a plain definition first, then options with prices.

## Top results
1. [Zoho Inventory: order management software](https://www.zoho.com/uk/inventory/order-management-software/): a SaaS product page; sales orders to packing slips to shipments, multi-channel selling through marketplaces (Amazon, eBay, Etsy, Shopify), online card payments. No prices on the page, no status list, no build-vs-buy.
2. [Jotform: top order management software tools](https://www.jotform.com/blog/order-management-software/): roundup of seven tools with monthly prices; order tracking views. No workflow, nothing about chat orders, custom orders or offline payments.
3. [Cognito Forms: simple order management system for small business](https://www.cognitoforms.com/support/1203/how-to-guides/simple-order-management-system-small-business): DIY no-code build on a form tool, with an example status path (received, in progress, shipped, complete, plus cancelled and returned). Orders only come through an online form; assumes stock products and card payments.
4. [Kibo Commerce: OMS build, buy or both](https://kibocommerce.com/blog/order-management-system-build-buy-or-both/): enterprise build-vs-buy-vs-hybrid. Not written for small businesses, no prices.

## What they miss
- None of them deal with orders that arrive by WhatsApp, Instagram DM or phone, which is how many small businesses actually sell. They assume a web store or marketplace feed.
- None cover made-to-order or custom orders (measurements, a design approved by the customer, a deposit before work starts), where the workflow is different from pick-pack-ship.
- Payments are only card processors: nothing on cash on delivery, bank transfers that must be checked by hand, or deposits and balances.
- Build vs buy is either skipped or written for enterprises; no small-business price for a custom build.

## Questions to answer
- What does an order management system do?
- Can I build my own order system?
- Which order statuses does a small business need?
- How do WhatsApp, Instagram and phone orders fit into one list?
- What should an order tracking dashboard show each person?
- How much does custom order management software cost?
- When is a ready-made tool the better buy?

## Our angle
An order system for a small business is mostly three decisions: where orders come in, which statuses an order moves through, and who can change what. Written from the Supabase-backed admin dashboards for order and product management built at Devrex Digital, and from client stores that take WhatsApp orders, bespoke orders, cash on delivery and bank transfers.

## Unique additions
- A status map for three kinds of order (stock item, made-to-order, pay-first by bank transfer), with who moves each step.
- How chat and phone orders get into the same list (staff entry screen, a WhatsApp link with a prefilled message) instead of a second spreadsheet.
- A buy-vs-build decision table with real starting prices for a custom build.
- A checklist of what to prepare before asking for a quote.

## Information gain
- Practical asset: status table, decision table with real prices, a prep checklist.
- Labelled opinion: `<MyTake>` on starting with order entry and statuses before reports.
- Real example: `<FromMyWork>` on the Supabase layer and admin dashboards (no screenshot available).

## Sources to link
- [Supabase row level security](https://supabase.com/docs/guides/database/postgres/row-level-security) (who can change what, enforced by the database)
- [Supabase Realtime](https://supabase.com/docs/guides/realtime) (new orders appearing without a page refresh)
