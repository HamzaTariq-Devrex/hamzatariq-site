# Brief: website chatbot mistakes

- Post: /blog/website-chatbot-mistakes
- Keyword: website chatbot mistakes
- Cluster: ai-chatbots (supporting, pillar: /blog/ai-chatbot-for-small-business)
- Intent: fix · Funnel: consideration
- Secondary: chatbot best practices, why chatbots fail, chatbot user experience
- Researched: 2026-12-07 (web search, US results; the search tool doesn't show Google's "People also ask" box, so the questions below come from the top results' headings and related searches such as "why do customers hate chatbots" and "what should a chatbot never do")

## Search intent

Fix. A business owner who has a chatbot on their site (or is about to add one) and suspects it annoys visitors or loses leads. They want the mistakes named and the fix for each, fast, then enough detail to check their own bot.

## Top results

1. [ChatBot.com: Common chatbot mistakes](https://www.chatbot.com/blog/common-chatbot-mistakes): 13 mistakes from personality to analytics; vendor article, mentions hallucinations but no safeguard for prices, nothing on the AI service being down or off-topic questions.
2. [HappyFox: 11 chatbot mistakes that can cost you customers](https://blog.happyfox.com/10-chatbot-mistakes-that-can-cost-you-customers): goals, outdated info, long messages, escalation, analytics, hallucinations; assumes a support team and CRM a small business doesn't have.
3. [California Management Review: Chatbot frustration is real](https://cmr.berkeley.edu/2026/04/chatbot-frustration-is-real-hidden-costs-and-best-practices/): why customers get frustrated (misunderstood requests, loops, no human, fake humanness) and best practices; research angle, no build rules.
4. [ProProfs: 12 chatbot mistakes](https://proprofschat.com/blog/chatbot-mistakes/): list for support teams using a chat product.

## What they miss

- None covers what happens when the AI service itself fails or its free quota runs out: the bot goes silent and the lead is lost.
- None treats reply speed as a mistake, even though a slow model can take many seconds per reply.
- None gives a concrete rule for prices and policies: the bot should only repeat them from the business's own content, never estimate.
- Off-topic questions (homework, coding help, jokes) are mentioned at most in passing; none says what the bot should reply.
- Most assume a support team behind the bot; for a small business the handover usually goes to one person's WhatsApp or email.

## Questions to answer

- Why do customers hate chatbots?
- What should a chatbot never do?
- Why does a slow or silent chatbot lose leads?
- How do you test a chatbot for these mistakes before launch?
- Which chatbot best practices matter most for a small business?

## Our angle

Each mistake paired with a concrete rule, taken from the assistant I built and run (answers only from site content, one fixed line for off-topic questions, 30 saved answers when Gemini fails, "Hamza will answer this personally" plus the lead form when nothing matches), plus a test script a business owner can run on any bot in ten minutes.

## Unique additions

- A mistake → what the visitor sees → rule table.
- Speed and outage as mistakes, with real measured numbers from the assistant (1–2 s first reply on the fast model vs 13–40 s on the free Flash-Lite models; 30 saved answers as fallback).
- A copyable pre-launch test script (numbered steps).
- A real store example (Just Petssionate's pet pharmacy section) for the "never advise on health" rule.

## Information gain

- Real example: `<FromMyWork>` with the Just Petssionate store (Figure).
- Practical asset: table and numbered test script.
- Labelled opinion: `<MyTake>`.

## Sources to link

- [Gemini API rate limits](https://ai.google.dev/gemini-api/docs/rate-limits): why a free-tier bot can run out of replies.
