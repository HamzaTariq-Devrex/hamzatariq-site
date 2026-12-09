# Owner to-do

Facts and access only Hamza can provide. Nothing on the site may be invented to fill these gaps.
`TODO(owner)` boxes are visible on local and preview builds and hidden on the live site, which shows a working fallback instead.

## Open

- [x] **Client reviews.** 21 reviews from devrexdigital.site/reviews (posted on Instagram, permission confirmed) are in `content/testimonials.json`, word for word. To add more, send the brand, its Instagram, the exact words and the review image.
- [ ] **Screenshots for posts** (optional, improves information gain): a screenshot of the AI assistant open on the site, and of the /admin leads screen with test data only. Save as WebP under 250 KB in `public/images/work/`.
- [ ] **More case studies.** For each: client type, problem, what you built, stack, results, screenshots, testimonial (if any), and whether it was your own client or Devrex Digital work. Dashboards and AI chatbots have no related case study yet, so their "Related work" sections are hidden on the live site.
- [x] **Availability for roles** (`/hire`): open to full-time remote roles, contract work and freelance projects; available to start within 2 weeks (2026-11-07).
- [x] **PageSpeed API key** (done 2026-11-23: created in hamzatariq-seo, in .env.local and Vercel Production) for the free SEO audit tool: Google Cloud console → enable "PageSpeed Insights API" → create an API key (restrict it to that API) → add `PAGESPEED_API_KEY` in Vercel and `.env.local`. Without it Google's shared quota is usually busy and the speed check is skipped.
- [ ] **Blog topic "questions to ask a next.js developer before hiring" (blocked, 2026-11-15):** the keyword alone is 50 characters, so no title can contain it and stay within 60 characters with " | Hamza Tariq" (`content:check` requires both). The "12 questions" in its title also isn't a number from `content/owner/`. Decide: shorten the keyword (for example "questions to ask a next.js developer", if no other page uses it), or drop the topic. Then remove `blockedBy` from the item in `content/backlog.json`.
- [ ] **Blog topic "remote developer time zone overlap" (blocked, 2026-11-23):** the post is meant to show the overlap schedule and update routine you really use with US, UK and EU clients, and `content/owner/` only says "available in US, UK and EU time zones". Please add to `content/owner/profile.md`: the hours (Pakistan time) you are usually online for calls and quick replies, how often you send progress updates and how (WhatsApp, email, video, staging link), and how fast you usually reply to messages. Then remove `blockedBy` from the item in `content/backlog.json`.
- [ ] **Blog topic "improve lcp in next.js" (blocked, 2026-11-23):** its planned title and angle ("What Worked on My Site") are built on hamzatariq.site's own LCP results, which may not be featured. No client project has measured LCP numbers in `content/owner/` or `src/data/caseStudies.ts`, so the post would be a generic fix list. Please add, for one client Next.js site: what was slow, what you changed (images, fonts, scripts, animations) and mobile Lighthouse or PageSpeed LCP before and after, with the date. Also note: `content:check` only allows numbers from the owner files, so Google's published "good LCP" threshold (2.5 seconds) can't be quoted until it is allowed. Then remove `blockedBy` from the item in `content/backlog.json`.
- [ ] **Blog topic "urdu chatbot for website" (blocked, 2026-12-05):** it is a buying-intent post ("Urdu and Roman Urdu Chatbot for Your Website"), but `content/owner/` only says the site's own assistant matches Roman Urdu phrasings in its saved answers and always replies in English. Its angle is also built on the site's own assistant, which may not be featured. Please confirm in `content/owner/profile.md`: do you build chatbots for clients that reply in Urdu and/or Roman Urdu (or only understand it), is that included in the $350 AI chatbot price or charged extra (like the $250 second-language add-on for websites), and has any client chatbot been built with Urdu support. Then remove `blockedBy` from the item in `content/backlog.json`.
- [ ] **Blog topic "client side rendering vs server side rendering seo" (blocked, 2026-12-07):** it would answer the same question as `/blog/react-vs-nextjs-for-seo`, which already targets "server side rendering vs client side seo" as a secondary keyword, has an FAQ "Server side rendering vs client side SEO: which wins?" and the H2 "Server side rendering vs client side: which site needs which?" with the per-site decision table this topic planned; `/blog/react-seo-guide` also has the SSR/static/prerender comparison. A new post would compete with them in Google (cannibalisation). Its angle also leaned on "the choices I made on this site", which may not be featured. The full keyword is also too long for a 60-character title. Suggestion: drop the topic. If you want it kept, give it a clearly different question (for example a glossary-style "what is server-side rendering" for non-developers) and remove `blockedBy` from the item in `content/backlog.json`.
- [ ] **Blog topic "website handover checklist" (blocked, 2026-12-09):** its planned title ("Website Handover Checklist: What You Should Receive"), secondary keywords ("website ownership transfer", "domain and hosting handover", "code handover"), question "who should own the domain and hosting?" and angle ("from how I hand over projects": accounts, code, domain, env keys) all describe handing ownership to the client. Your rule (2026-11-15) is that you keep ownership of the code and accounts, that this is never stated on the site, and that posts never promise readers they will own the code, repository, domain, hosting or accounts. A post written within that rule could only say "agree on ownership and handover in writing", which `/blog/web-development-contract-terms-checklist` and `/blog/hire-nextjs-developer` already cover. Decide: drop the topic, or tell me what you do hand over at the end of a project (for example: admin logins, a content guide, a walkthrough, which accounts are in the client's name) so the post can describe your real handover without promising ownership. Then remove `blockedBy` from the item in `content/backlog.json`.
- [ ] **Blog topic "how to review a next.js developer portfolio" (blocked, 2026-12-09):** its planned title ("How to Review a Next.js Developer Portfolio in 10 Minutes") asks the same question as the H2 "How do you check a portfolio in ten minutes?" in the pillar `/blog/hire-nextjs-developer`, which already has the page-source / tab-title / Lighthouse / phone / "who built it" test table; `/blog/red-flags-when-hiring-a-react-developer` also has "What are red flags in a developer portfolio?". A new post would compete with the pillar in Google. Its angle ("applied live to a real portfolio: mine") reviews hamzatariq.site, which may not be featured, and not every client project in `src/data/projects.ts` is a Next.js build, so a client store can't stand in as a "Next.js portfolio" example without you confirming which ones are Next.js. Suggestion: drop the topic. To keep it, give it a different question (for example how a recruiter checks a developer's GitHub profile) and tell me which client projects were built in Next.js; then remove `blockedBy` from the item in `content/backlog.json`.
- [ ] **(Later) Search Console access for the autopilot:** create a Google Cloud service account, enable the Search Console API, add its email as a Restricted user on the hamzatariq.site property, and put its JSON key in `GSC_SERVICE_ACCOUNT_JSON` (where the autopilot runs). Skipped for now: refills use the AI assistant's top questions; monthly reports run without Search Console data.


## Needed for Phase 8 (analytics)


- [ ] Bing Webmaster Tools: verify the site (can import from Search Console).

## Done

- [x] Calls to action (2026-11-15): Calendly dropped. Every "Chat on WhatsApp" / "Let's talk" button opens WhatsApp with a prefilled message; `/contact` leads with WhatsApp, then the form and email.
- [x] Code and account ownership at handover (2026-11-15): not offered. Hamza keeps ownership of the code and accounts; nothing about it is stated on the site, and `/blog/hire-nextjs-developer` keeps only the general advice to ask about it.

- [x] Blocked blog topics answered (2026-11-05): no Shopify work (Shopify topics dropped); can build booking/appointment systems but none built yet (no past-project claims); international payments by Payoneer and bank transfer. Facts in `content/owner/profile.md` and the assistant's answer bank.
- [x] Supabase CLI logged in to the hamzabuildsweb account; all migrations applied (including `20261105090000_audit_stats`).
- [x] New CV (`public/Hamza_Tariq_CV.pdf`) on the home Resume button and /hire; /hire and /about updated from it (Devrex Digital since Jan 2023, ICS, languages, CV skills and selected projects). Old resume removed; its URL redirects to the new CV.

- [x] Vercel Web Analytics enabled (custom events show in Vercel on Pro only; /admin counts them from Supabase).
- [x] Add-on prices: extra page $50 each, CMS +$150, second language +$250. Pages included: landing/portfolio 5, store 10 (unlimited products), full ecommerce app 15; dashboards and web apps by features.
- [x] Autopilot schedules set up as Claude scheduled tasks (blog every 2 days at 8:45 PKT, monthly report on the 1st).
- [x] Industry pages reviewed, including the agency page's white-label promises.

- [x] Location: based in Pakistan, working with clients worldwide (US, UK, EU time zones); no city targeting. Local topics replaced with international/remote ones.
- [x] Posting pace: one post every 2 days (max 4 per week).
- [x] "Most popular" tiers: Ecommerce store with admin dashboard, AI chatbot.
- [x] Education: BS Artificial Intelligence, The Islamia University of Bahawalpur, 2022–2026. No company logos (text only). "Working directly with businesses" wording confirmed.

- [x] Supabase project (hamzabuildsweb account), Gemini API key, Resend API key; lead emails go to `hamzabuildsweb@gmail.com`.
- [x] Home page Resume button stays.
- [x] Google Search Console verified; sitemap submitted (42 pages discovered).
- [x] Resend domain `hamzatariq.site` verified; visitor emails send from `hello@hamzatariq.site`.
- [x] Project terms: 50% upfront / 50% on delivery, 2 free revision rounds, 30 days of free bug fixes (maintenance quoted separately), and delivery times per service.
- [x] Supabase Auth URLs: Site URL `https://hamzatariq.site`, redirects `https://hamzatariq.site/**` and `http://localhost:3000/**`.
- [x] Resend DNS records added on Vercel (old records from an earlier Resend setup replaced).
- [x] Positioning line, short bio and photo (`public/images/hamza-tariq-portrait.webp`).
- [x] Pricing for all four services.
- [x] First case study: `/work/hamzatariq-site`.
- [x] Client count confirmed: 45+.
- [x] LinkedIn removed; GitHub `HamzaTariq-Devrex` is the main profile link.
- [x] Projects labelled "Built at Devrex Digital".

- [x] **Working photo** (/about, home "How I work"): done 2026-11-18. Cropped without the laptop corner (square for /about, 4:5 for home), WebP, served in responsive sizes by next/image.
