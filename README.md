<p align="center">
  <a href="https://crossly.net"><img src="https://crossly.net/logo.png" alt="Crossly" height="64"></a>
</p>

<h1 align="center">Crossly for Claude</h1>

<p align="center">Run your Crossly store from Claude Code: crosspost to 40+ marketplaces, get a daily sales report, answer offers and fix stock through the hosted Crossly MCP server.</p>

<p align="center">
  <a href="https://crossly.net"><img src="https://raw.githubusercontent.com/crossly-dev/.github/main/badges/official-integration.svg" alt="official integration" height="28"></a><br>
  <a href="https://github.com/crossly-dev/crossly-claude-plugin/actions/workflows/validate.yml"><img src="https://github.com/crossly-dev/crossly-claude-plugin/actions/workflows/validate.yml/badge.svg" alt="validate" height="20"></a> <a href="https://github.com/crossly-dev/crossly-claude-plugin/blob/main/LICENSE"><img src="https://img.shields.io/github/license/crossly-dev/crossly-claude-plugin" alt="License" height="20"></a>
</p>

<p align="center">
  <a href="https://crossly.net/docs">Docs</a> ·
  <a href="https://crossly.net/docs/mcp-agent">Guide</a> ·
  <a href="https://crossly.net/register">Free account</a> ·
  <a href="https://github.com/crossly-dev">All Crossly repos</a>
</p>

Run your [Crossly](https://crossly.net) store from Claude Code: crosspost listings to eBay, Poshmark, Mercari, Depop,
Etsy, Shopify and 40+ other marketplaces, get a daily sales report, answer buyer offers and fix stock problems. The
plugin connects Claude to Crossly's hosted MCP server and adds skills and commands for everyday reselling tasks.

## Quick start

```
/plugin marketplace add crossly-dev/crossly-claude-plugin
/plugin install crossly@crossly-plugins
```

The first time Claude uses a Crossly tool, Claude Code opens a Crossly sign-in (OAuth). Sign in and approve the
permissions; there is no API key to copy. You can also run `/mcp` and pick **crossly** to sign in up front.

You need a Crossly account (free at https://crossly.net/register). The tools act on the store you sign in to, with the
permissions you approved. Revoke access any time in Crossly under Settings → API & developers → Connected apps.

## What's included

| Component | What it does |
| --- | --- |
| MCP server `crossly` | Crossly's hosted MCP server at `https://crossly.net/mcp` (Streamable HTTP, OAuth 2.1 with PKCE). |
| Skill `crossly-setup` | Confirms the connection, checks every marketplace's health and walks you through connecting the missing ones. |
| Skill `crossly-crosspost-listing` | Finds an item, preflights the marketplaces, fills required fields, confirms, crossposts and reports each result. |
| Skill `crossly-daily-sales-report` | Today's checklist, sales, revenue and net profit, the split by marketplace, and what needs a decision. Read-only. |
| Skill `crossly-handle-offers` | Storefront and marketplace offers checked against each listing's floor price; nothing is sent without your approval. |
| Skill `crossly-stock-fix` | Failed delists after a sale, marketplace drift, held units still listed, recounts, channel caps, source-store resync. |
| Command `/crossly:today` | Today's sales, orders to ship, open offers and anything that needs a decision. Read-only. |
| Command `/crossly:crosspost` | Crosspost an item: `/crossly:crosspost "Nike Air Max 90" poshmark depop`. |
| Command `/crossly:offers` | Review open offers, optionally with a rule: `/crossly:offers never below 80%`. |

Try: "Show my sales for the last 7 days", "Crosspost my newest 5 items to Mercari", or `/crossly:today`.

## Safety

Crossly tools act on your real store and live marketplace listings. The skills read before they write, show what will
change, and ask before anything that changes prices, listings, offers or money.

## Prefer a local server or a token?

The same tools run locally with a personal access token
([create one](https://crossly.net/settings/api/tokens/new)). Replace `.mcp.json` with:

```json
{
  "mcpServers": {
    "crossly": { "command": "npx", "args": ["-y", "@crossly/mcp"], "env": { "CROSSLY_PAT": "YOUR_CROSSLY_PAT" } }
  }
}
```

More skills for building on the Crossly API (webhooks, OAuth apps, the buyer API and more) are in
[crossly-dev/crossly-skills](https://github.com/crossly-dev/crossly-skills). The skills in this plugin are copied from
there and CI keeps them identical.

## Links

- MCP and agent guide: https://crossly.net/docs/mcp-agent
- MCP server source: https://github.com/crossly-dev/crossly-mcp

## Support, privacy and terms

- Support: support@crossly.net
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
