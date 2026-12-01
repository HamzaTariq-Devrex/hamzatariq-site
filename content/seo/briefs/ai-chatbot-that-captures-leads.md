# Brief: ai chatbot that captures leads

- Post: /blog/ai-chatbot-that-captures-leads
- Keyword: ai chatbot that captures leads
- Cluster: ai-chatbots (supporting, pillar: /blog/ai-chatbot-for-small-business)
- Intent: buy · Funnel: decision
- Secondary: chatbot lead generation, lead capture chatbot, chatbot crm integration
- Researched: 2026-12-01 (web search, US results; the search tool doesn't show Google's "People also ask" box, so the questions come from the top results' headings and FAQs and related searches such as "where do chatbot leads go crm integration"). Lead flow details checked in this repo's own code (`LeadForm`, `src/lib/leads/`, `/api/leads`).

## Search intent

Buy, decision stage. A business owner wants a chatbot on their site that turns visitors into enquiries, and is deciding what to buy or who to hire. They want to know what a lead-capturing bot must do, what it asks, where the leads end up, and what it costs.

## Top results

1. [Lead generation chatbot guide (Salesforce)](https://www.salesforce.com/marketing/lead-generation-guide/chatbot/): what a lead-gen chatbot is, benefits, CRM integration in four steps, building one, best practices, metrics. Lists name, company, email and phone plus qualification questions; no minimal field list, no numbers, sells its own platform.
2. [AI Chatbot for Lead Capture: The 2026 Playbook (Vendasta)](https://www.vendasta.com/blog/ai-chatbot-for-lead-capture/): benefits, a five-step capture process, BANT qualification, a platform table ranking its own product first, an ROI formula without inputs. Ask for contact details after the visitor shows interest.
3. [Chatbot CRM Integration: Send Chat Leads to Your CRM (Boei)](https://boei.help/blog/chatbot-crm-integration-guide/): native, webhook and Zapier methods, a table of what to sync (name, email, phone, page URL, summary, transcript, UTM), CRM options. Vendor; nothing on what to ask or spam.
4. [Build an AI chatbot that captures leads (Zapier)](https://zapier.com/blog/build-ai-chatbot-that-captures-leads): the URL now serves a general Zapier AI products overview, with no lead-capture guidance.

## What they miss

- None gives a short, specific field list with a reason for each field and what to leave out so visitors finish the form.
- None covers spam and fake leads: hidden honeypot fields, email checks, rate limits, off-topic questions that would become junk leads.
- None says what the owner actually receives (the notification contents, reply-to set to the visitor, a link to the transcript) or what the visitor gets back (an automatic reply).
- None covers what happens when the AI provider is down or out of quota, which is exactly when a lead can be lost.
- All are written by platforms selling monthly plans; none gives a one-off build price.

## Questions to answer

- Can a chatbot collect leads?
- Where do chatbot leads go?
- Which fields should a lead capture chatbot ask for?
- How do you stop spam leads from a chatbot?
- What does a lead capture chatbot cost?
- Can a chatbot send leads to my CRM?

## Our angle

The exact lead fields, emails and dashboard the assistant I built uses, with the reason each exists and what I leave out, so a business owner knows what to ask for before buying one.

## Unique additions

- A field-by-field table: required or optional, why it's there, and fields I deliberately leave out.
- The full path of one lead: form → database with transcript → owner email with reply-to → visitor auto-reply → dashboard with status.
- Spam protection that costs nothing: a honeypot field, email and phone checks, a per-IP limit, one-line answers to off-topic questions.
- What happens to leads when the AI is down: saved answers and the form keep working.

## Information gain

- Real example with screenshots: `<FromMyWork>` with the Dulhahouse store (bespoke orders, WhatsApp ordering) from `src/data/projects.ts`.
- Practical asset: field table and a pre-launch checklist.
- Labelled opinion: `<MyTake>` on fewer fields and CRMs.

## Sources to link

- [MDN: the HTML autocomplete attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/autocomplete)
- [Supabase: Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security)
