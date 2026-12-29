---
description: "Publish a Crossly inventory item to one or more marketplaces. AI disclosure: runs in Claude; some Crossly tools it calls (listing_magic_fill, and crosspost_listing or update_listing for OfferUp attributes) send listing details to an AI model run by the AI provider set for the seller's Crossly account (OpenAI, Anthropic, Google (Gemini), Groq, OpenRouter, xAI, Together AI or their own OpenAI-compatible endpoint), not by Crossly. With none set, no outside AI model is called."
argument-hint: "[item title, SKU or id] [marketplaces]"
---

Crosspost the item the seller named after this command (a title, SKU or id, and optionally the marketplaces). If they named none, ask which item.

Follow the crossly-crosspost-listing skill: find the inventory item, check that the marketplace accounts are working,
gather the required fields with the seller's approval, confirm exactly what will be published, then crosspost, follow
the publishing jobs and report each marketplace's result.
