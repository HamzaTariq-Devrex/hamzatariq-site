# Brief: stop chatbot making up answers

- Post: /blog/stop-chatbot-making-up-answers
- Keyword: stop chatbot making up answers
- Cluster: ai-chatbots (supporting, pillar: /blog/ai-chatbot-for-small-business)
- Intent: fix · Funnel: consideration
- Secondary: chatbot hallucination, grounded chatbot, ai chatbot accuracy
- Researched: 2026-12-15 (web search, US results; the search tool doesn't show Google's "People also ask" box, so the questions below come from the top results' headings and FAQ sections)

## Search intent

Fix. A business owner has caught their website chatbot giving a wrong price, policy or promise, or is afraid it will. They want the fix first, in an order they can follow, then enough of the cause to brief whoever runs the bot.

## Top results

1. [How to stop a customer service chatbot hallucinating (SiteGPT)](https://sitegpt.ai/resources/chatbot-hallucinations): well-known failures, grounding, guardrails, citations, handoff, a long pre-launch test; thorough but long, written for support teams, sells SiteGPT. Some of its accuracy figures are inconsistent on the page.
2. [Generative AI hallucinations: 4 ways to keep it honest (Salesforce)](https://www.salesforce.com/blog/generative-ai-hallucinations/): trusted model, specific prompts, tell it to be honest, lessen the impact; about staff using AI in general, not a website bot.
3. [The most underrated feature in a website AI assistant (DEV)](https://dev.to/klymentiev/the-most-underrated-feature-in-a-website-ai-assistant-saying-i-dont-know-1fan): refusal matters more than fluency, three test questions; nothing on fixing the content behind wrong answers, recommends one product.
4. [How answers work (SiteGPT docs)](https://sitegpt.ai/docs/concepts/how-answers-work): how one vendor retrieves passages and answers.

## What they miss

- They start from prevention in general. An owner starts from one wrong answer and needs to find which part caused it.
- Little on the most common cause for a small business: the website itself is missing the fact, outdated, or says two different things.
- None gives the rules as text an owner can copy and paste.
- The usual "turn the temperature down" tip is out of date: Google's own guide says its newest Gemini models ignore that setting.

## Questions to answer

- Why does my chatbot make things up?
- How do I stop a chatbot making up answers?
- Can a chatbot only answer from my website?
- What rules should I give the chatbot?
- What should a chatbot say when it doesn't know?
- How do I check my chatbot's accuracy?

## Our angle

Work backwards from one wrong answer. Four possible causes (missing fact, conflicting facts, wrong passage found, rule too weak), one test to tell them apart, and the fix for each, using the rules I wrote for the assistant I built and run.

## Unique additions

- A "wrong answer → cause → fix" table based on finding the sentence the answer came from.
- Grounding rules to copy, adapted from the instructions on the assistant I built.
- The wording of a good "I don't know" reply next to a bad one.
- A correction of the temperature advice, with Google's documentation as the source.

## Information gain

- Real example with screenshot: `<FromMyWork>` with a `<Figure>` of the Palfrey & Gulabo store (two countries, two currencies: where conflicting facts come from).
- Practical asset: diagnosis table, copyable rules, numbered steps, `- [ ]` test list.
- Labelled opinion: `<MyTake>` on fixing content before changing the model.

## Sources to link

- [Prompt design strategies (Gemini API docs)](https://ai.google.dev/gemini-api/docs/prompting-strategies)
