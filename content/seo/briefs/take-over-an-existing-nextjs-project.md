# Brief: take over an existing next.js project

- Post: /blog/take-over-an-existing-nextjs-project
- Keyword: take over an existing next.js project
- Cluster: hire-developer (supporting, pillar: /blog/hire-nextjs-developer)
- Intent: hire · Funnel: decision
- Secondary: new developer for existing website, inherited next.js codebase, developer disappeared mid project, fix or rebuild existing code
- Researched: 2026-12-31 (WebSearch, US results; the tool doesn't show People Also Ask, so questions come from the backlog item, the top results' headings and related searches such as "developer disappeared mid project what to do" and "new developer take over my website what do they need")

## Search intent
A business owner or founder whose Next.js site or app was built by someone else (a freelancer who left, went quiet or finished and moved on) wants to know whether a new developer can pick it up, what to hand over, how to check the state of the code without paying for a rewrite, and when starting again is the cheaper choice. They expect a short answer ("yes, if you have the access"), then a checklist, then help choosing between repair and rebuild. The decision stage means they are about to hire, so what to look for in that developer and the red flags matter.

## Top results
1. [Build with Matija: how to take over a frontend](https://www.buildwithmatija.com/blog/taking-over-a-frontend-framework): a developer's framework (preserve, prove parity, integrate, harden). Written for developers; nothing on access, cost or vetting.
2. [DEV Community: taking over a website from a previous developer](https://dev.to/aghazy94/taking-over-a-website-from-a-previous-developer-5hlo): ten steps for the developer (dependencies, accounts, safe copy, backups, ship one small change). No cost, no hiring advice, no repair-vs-rebuild criteria.
3. [e-dimensionz: developer disappeared? How to rescue your website](https://e-dimensionz.com/blog/developer-disappeared): secure access, audit, decide fix/rebuild/hybrid, stabilise. Generic (hosting, CMS), nothing on Next.js, Vercel or environment variables; no numbers.
4. [Viget: your website transition checklist](https://www.viget.com/articles/your-website-transition-checklist): eight areas of access (repo, CMS, hosting, services, analytics, backups, design files, licences). A list only; no order, no first task, no cost.

## What they miss
- None of them is specific to Next.js: the places a Next.js project lives (Git repository, Vercel project, database such as Supabase, environment variables, domain DNS) and the one that breaks most takeovers (environment variables that only exist in the old hosting account).
- No concrete small paid first task for the owner to set, with what it should prove.
- Repair vs rebuild is answered with "it depends"; no real rebuild prices to compare a repair quote against.
- Nothing on what to look for in the developer taking over, or red flags in how they quote a takeover.
- Most say "take ownership of every account"; none suggests agreeing in writing, at the start, who holds which account after the handover.

## Questions to answer
- Can a new developer take over my website?
- What does a developer need to take over a project?
- Is it cheaper to rebuild or take over old code?
- What should I do if my developer disappeared mid project?
- What does taking over a project cost, and what are the red flags?

## Our angle
Written for the owner, not the developer: the access list for a Next.js project in the order to collect it, one small paid first task that shows the state of the code before any big quote, and the signs that a rebuild at a known starting price costs less than repairing.

## Unique additions
- A Next.js-specific access checklist (repository, Vercel project and its environment variables, database project, domain DNS, outside services) as a copyable `- [ ]` list.
- A repair vs rebuild table using Hamza's real starting prices (landing page $400, store $1,000, full ecommerce app $2,000, dashboard $1,200, web app $2,500, migration $800, SEO audit $150).
- The "first paid task" spec: what to ask for, and what the written result must contain.

## Information gain
- Practical asset: access checklist and a repair vs rebuild decision table from real prices.
- Labelled opinion: `<MyTake>` on starting with a small fixed task.

## Sources to link
- [Vercel: environment variables](https://vercel.com/docs/environment-variables)
- [Vercel: team members and roles](https://vercel.com/docs/accounts/team-members-and-roles)
- [Next.js: upgrading guides](https://nextjs.org/docs/app/guides/upgrading)
