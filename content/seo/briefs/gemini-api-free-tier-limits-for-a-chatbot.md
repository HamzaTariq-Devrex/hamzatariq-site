# Brief: gemini api free tier limits for a chatbot

- Post: /blog/gemini-api-free-tier-limits-for-a-chatbot
- Keyword: gemini api free tier limits for a chatbot
- Cluster: ai-chatbots (supporting, pillar: /blog/ai-chatbot-for-small-business)
- Intent: learn · Funnel: consideration
- Secondary: gemini free tier, gemini rate limits, free ai api for chatbot
- Researched: 2026-12-11 (web search, US results; the search tool doesn't show Google's "People also ask" box, so the questions below come from the top results' headings, Google's developer forum threads and related searches such as "what happens when gemini api free quota runs out")

## Search intent

Learn. A founder (or the developer they hired) wants to run a website chatbot on the Gemini API without paying yet, and wants to know how far the free tier goes: what is limited, how many chats that is, when it resets and what the visitor sees when it runs out. They expect a plain explanation of the limits first, then what to do about them.

## Top results

1. [Gemini API rate limits (Google)](https://ai.google.dev/gemini-api/docs/rate-limits): the official page. Limits are requests per minute, tokens per minute and requests per day, per project (not per API key); daily quotas reset at midnight Pacific; usage tiers (free, then Tier 1 by linking billing, then spend-based tiers). It no longer lists free-tier numbers per model: they are shown in AI Studio and "not guaranteed".
2. [Gemini API rate limits for every tier in 2026 (Activepieces)](https://www.activepieces.com/blog/gemini-api-rate-limits-for-every-tier-in-2026.md): explains the three meters, per-project limits and 429 errors, with per-model tables, many cells marked "not published"; promotes their automation tool. Nothing on what a chatbot visitor sees.
3. [Gemini API cheatsheet 2026 (DEV Community)](https://dev.to/hiyoyok/gemini-api-cheatsheet-2026-free-tier-limits-models-and-endpoints-in-one-place-2god): a table of free-tier numbers per model, request code, error codes. Numbers unsourced and dated; no fallback, no privacy, no key safety.
4. [Chatbot on the Gemini free tier: how much? (Google AI forum)](https://discuss.ai.google.dev/t/what-if-i-develop-a-chatbot-related-to-technology-using-gemini-api-how-much-is-the-limits-for-free-tier/60695): a developer asks how many users a free-tier bot supports; answers say limits vary by model and that filtering off-topic messages in your own code costs no quota. No numbers.
5. [Handling 429 / 503 errors from the Gemini API (Google AI forum)](https://discuss.ai.google.dev/t/handling-429-503-errors-from-the-gemini-api/124640.md): causes of 429 (rate limits, spend caps, tier changes) and 503 (overload), backoff and retry. Nothing on what a user should see meanwhile.

## What they miss

- None translates the limits into chats: what counts as a request in a chatbot (each message resends the conversation; the question's embedding is a separate request; a classifier call is another), so nobody can estimate how many conversations a day fit.
- None gives a real measurement from a live bot; third-party tables copy numbers that Google itself no longer publishes and may change.
- Retry with backoff is the only advice. For a visitor in a chat window, retrying for minutes is the same as an error: none describes a fallback that answers instantly, or skipping the API until the quota resets.
- Little or nothing on the free tier's data terms and key safety for a customer-facing bot.

## Questions to answer

- What do Gemini rate limits count?
- What counts as one request in a chatbot?
- How many chats a day does the free tier cover?
- What happens when the free quota runs out?
- Is the Gemini API free?
- When should a chatbot move off the free tier?

## Our angle

The limits only matter as "how many visitor chats a day, and what happens after the last one". Translate the meters into chatbot requests, give the one real number I measured on a live bot (20 replies a day on the fast model, first word in 1–2 s, Flash-Lite 13–40 s), and show the fallback design that makes the quota invisible to visitors: skip Gemini the moment it says the quota is gone, answer from saved answers, hand unmatched questions to a person.

## Unique additions

- What counts as a request in a chatbot (chat call, embedding call, classifier calls; off-topic filter in code costs nothing), and why the conversation's tokens grow with each message.
- Real measurements from the assistant I built and run: 20 replies a day, 1–2 s first word, Flash-Lite 13–40 s, a 7 s timeout, 30 saved answers.
- The "skip until reset" rule: after a daily-quota error my bot stops calling Gemini for an hour, after a per-minute error for two minutes, instead of retrying in front of the visitor.
- A numbered fallback build and a checklist for when to move to a paid tier.

## Information gain

- Practical asset: numbered fallback steps and a "move off the free tier" checklist (`- [ ]`).
- Labelled opinion: `<MyTake>` on how to run a small bot on the free tier.
- `<FromMyWork>` with measurements from the assistant I built (no screenshot).

## Sources to link

- [Gemini API rate limits](https://ai.google.dev/gemini-api/docs/rate-limits)
- [Gemini Developer API pricing](https://ai.google.dev/gemini-api/docs/pricing)
