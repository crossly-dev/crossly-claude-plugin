<p align="center">
  <a href="https://crossly.net"><img src="https://crossly.net/logo.png" alt="Crossly" height="64"></a>
</p>

<h1 align="center">Crossly for Claude</h1>

<p align="center">Run your Crossly store from Claude Code: crosspost to 40+ marketplaces, get a daily sales report, answer offers and fix stock through the hosted Crossly MCP server.</p>

<p align="center">
  <a href="https://crossly.net/docs">Docs</a> ·
  <a href="https://crossly.net/docs/mcp-agent">Guide</a> ·
  <a href="https://crossly.net/register">Free account</a> ·
  <a href="https://github.com/crossly-dev">All Crossly repos</a>
</p>

Run your [Crossly](https://crossly.net) store from Claude Code: crosspost inventory items to eBay, Poshmark, Mercari,
Depop, Etsy, Shopify and 40+ marketplaces in all, get a daily sales report, answer buyer offers and fix stock
problems. The plugin connects Claude to Crossly's hosted MCP server and adds skills and commands for everyday
reselling tasks.

This plugin is made and maintained by Crossly. Marketplace names are used only to say where Crossly can list; they
are trademarks of their owners.

## Quick start

```
/plugin marketplace add crossly-dev/crossly-claude-plugin
/plugin install crossly@crossly-plugins
```

The first time Claude uses a Crossly tool, Claude Code opens a Crossly sign-in page (OAuth). Sign in to Crossly and
approve the permissions it lists; there is no API key to copy. You can also run `/mcp` and pick **crossly** to sign
in up front.

You need a Crossly account (free at https://crossly.net/register). The tools act on the store you sign in to, and only
within the permissions you approved on the sign-in page. Revoke access any time in Crossly under Settings → API &
developers → Connected apps.

Marketplace accounts are added and reconnected in the Crossly app at https://crossly.net, not through this plugin.
The plugin can tell you which of your accounts are working and which need your attention.

## What's included

| Component | What it does |
| --- | --- |
| MCP server `crossly` | Crossly's hosted MCP server at `https://crossly.net/mcp` (Streamable HTTP, OAuth 2.1 with PKCE), with its default tool list. |
| Skill `crossly-setup` | Confirms the connection to Crossly, reports which marketplace accounts are working, need attention soon, need reconnecting or are not connected, and says what to do in the Crossly app for the rest. |
| Skill `crossly-crosspost-listing` | Finds an inventory item, checks the marketplace accounts, gathers required fields, confirms, publishes, follows the publishing jobs and reports each result. Uses AI tools, see [AI models used](#ai-models-used). |
| Skill `crossly-daily-sales-report` | Today's checklist, sales, revenue and net profit, the split by marketplace, and what needs a decision. Read-only. |
| Skill `crossly-handle-offers` | Storefront and marketplace offers checked against each listing's floor price; nothing is sent without your approval. |
| Skill `crossly-stock-fix` | Failed delists after a sale, the listing issue queue, stock corrections after a recount, failed publishes and takedowns. |
| Command `/crossly:today` | Today's sales, orders to ship, open offers and anything that needs a decision. Read-only. |
| Command `/crossly:crosspost` | Publish an inventory item: `/crossly:crosspost "Nike Air Max 90" poshmark depop`. Uses AI tools, see [AI models used](#ai-models-used). |
| Command `/crossly:offers` | Review open offers, optionally with a rule: `/crossly:offers never below 80%`. |

Try: "Show my sales for the last 7 days", "List my newest inventory item on Mercari", or `/crossly:today`.

The skills and commands name only tools from the server's default tool list. A few things are done in the Crossly app
instead: adding or reconnecting a marketplace account, adding a marketplace to a listing that already exists,
inventory holds, and source store sync.

### Interactive views

In clients that support MCP Apps, the server can show interactive views for orders, listings, sales and today's
checklist. An action in a view that would change something asks you to confirm before it runs. In other clients the
same tools return plain results.

## What the tools can do in your name

The plugin's server is Crossly's hosted MCP server (`https://crossly.net/mcp`), the same server as the Crossly
connector. Of its 93 tools, 54 only read. The other 39 act on your Crossly store and, through it, on your marketplace
accounts. In plain words, they can:

- **Publish.** List an inventory item on your marketplaces, relist stale listings, schedule a listing to go live
  later, import your existing marketplace listings into Crossly, and retry a publish that failed.
- **Change.** Edit a listing (price, title, photos, any field) on the marketplaces where it is live, drop prices,
  create and edit inventory items, change stock counts, fill in missing listing fields, and mark conversations read.
- **Take down and remove.** End a listing on one or all of its marketplaces, archive an inventory item, discard a
  failed publish, and cancel a scheduled publish, delist or relist.
- **Send to buyers.** Reply in a buyer conversation, message an order's buyer, send offers to buyers who liked or
  watch a listing, make or answer an offer (accepting one completes the sale at that price), share listings, and
  decline a return request with a reason the buyer reads.
- **Act on orders.** Mark an order shipped and send its tracking number to the marketplace, change an order's status
  or note, cancel an order before it ships (which normally refunds the buyer through the marketplace), approve or
  decline a buyer's cancel request, and open a return record.

They cannot take a payment, buy postage, charge your card, change your Crossly plan or billing, add or remove a
marketplace account, change who has access to your store, or delete your account. Those are done by you in the
Crossly app.

## AI models used

**The skills and commands in this plugin run in Claude itself.** They are instructions that your Claude model follows,
and they call the Crossly tools. The plugin ships no model of its own.

**Some Crossly tools send part of the request to another AI model that Crossly does not run.** That model is run by
the AI provider set for the seller's account: the seller chooses it in their Crossly settings, or, for a seller whose
account is managed by a partner and who has set none, that partner chooses it. The provider is one of **OpenAI,
Anthropic, Google (Gemini), Groq, OpenRouter, xAI or Together AI**, or an OpenAI-compatible endpoint of their own.
With no provider set, no outside AI model is called.

| Tools | What the AI model does | What the provider receives |
| --- | --- | --- |
| `magic_scan`, `magic_synthesize` (Magic List) | Reads size, brand and material from the photos and writes the draft listing (title, description, category, item specifics). | The item's photos, the matched listings' details and the seller's note. |
| `listing_magic_fill` | Chooses categories and attributes that Crossly's fixed lookups cannot resolve. | The listing's fields and the seller's note. |
| `inbox_ai_suggest` (suggested replies) | Writes a suggested reply. Nothing is sent to the buyer. | The conversation's messages and the linked item's title, price, brand, condition and description. |
| `import_listing_by_url`, `start_import` | Decides whether an imported listing duplicates one the seller has, only when Crossly's own checks cannot tell. | Both listings' title, brand, size, condition and photo. |
| `crosspost_listing`, `update_listing` | Picks attribute values for OfferUp listings only. It writes no title or description. | The item's listing details. |

Every other tool calls no AI model. Separately, `magic_scan` sends the item's main photo to an image search service
to find matching marketplace listings.

In this plugin, the `crossly-crosspost-listing` skill and the `/crossly:crosspost` command are the only components
that call tools from this table (`crosspost_listing`, `update_listing` and `listing_magic_fill`). The other skills and
commands call none of them.

## Safety

Crossly tools act on your real store and live marketplace listings. The skills read before they write, show what will
change, and ask before anything that changes prices, listings, offers or stock.

## Links

- MCP and agent guide: https://crossly.net/docs/mcp-agent

## Support, privacy and terms

- Support: https://crossly.net/contact/support or support@crossly.net
- Privacy policy: https://crossly.net/legal/privacy
- Terms of service: https://crossly.net/legal/terms

## License

[MIT](LICENSE)

---

<p align="center">
  <a href="https://crossly.net"><img src="https://raw.githubusercontent.com/crossly-dev/.github/main/badges/crossly.svg" alt="Crossly"></a>
</p>
<p align="center">
  <b>Crossly</b>: list once, sell everywhere.<br>
  <a href="https://crossly.net">Website</a> · <a href="https://crossly.net/docs">API docs</a> · <a href="https://github.com/crossly-dev/crossly-sdk">SDK</a> · <a href="https://github.com/crossly-dev/crossly-cli">CLI</a> · <a href="https://github.com/crossly-dev/crossly-mcp">MCP</a> · <a href="https://github.com/crossly-dev">All repos</a>
</p>
