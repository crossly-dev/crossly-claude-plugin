---
name: crossly-connection-check
description: Check that the Crossly tools this plugin provides are working and that the seller's marketplace accounts are ready to sell. Confirms the sign-in to Crossly, then reports which marketplace accounts are working, which need reconnecting in the Crossly app and which are not connected. Use when a seller starts with Crossly, when Crossly tools return a sign-in error, or before a crosspost.
---

# Check the Crossly connection and the marketplaces

Crossly (https://crossly.net) lists one inventory on many marketplaces. This skill gets the Crossly tools working in
the agent, then checks the state of the seller's marketplace accounts. Adding a new marketplace account, or
reconnecting one, is done by the seller in the Crossly app; this skill tells them which ones need it.

## 1. The Crossly tools come with this plugin

This plugin already declares Crossly's hosted server, so there is nothing to add. The first time a Crossly
tool runs, the client opens a Crossly sign-in page (OAuth); the seller signs in and approves the permissions.

No account yet? Sign up free at https://crossly.net/register. Full guide: https://crossly.net/docs/mcp-agent

## 2. Confirm the connection

Call `get_analytics_today`. It takes no input, changes nothing and returns the seller's checklist counts, so a result
means the agent is signed in to Crossly. A 401 means the Crossly sign-in expired or was revoked: reconnect the
Crossly server in the client so it signs in to Crossly again.

A 403 that names a scope means the approved permissions lack that scope: reconnect and approve it.

## 3. Check the marketplaces

1. `get_connections_health` lists every marketplace account with when Crossly last saw it work and a forecast of
   when it will next need the seller's attention (`forecast.daysLeft`, `forecast.expiringSoon`). Start with this one.
2. `list_platform_accounts` lists the seller's marketplace accounts (there can be more than one per marketplace),
   each with platform, label, username, status and last sync.
3. `list_connections` lists the seller's store connections for eBay, Etsy, Shopify, Amazon and Walmart, each with
   whether it is active, its shop URL and when it was last seen.
4. `list_marketplaces` lists every marketplace Crossly supports and whether the seller can add it now or it is
   coming soon. Use it when the seller asks about a marketplace that is not in the lists above.

If the stored statuses look old, offer `refresh_account_status`: it checks now whether each connected account is
still working and marks each one active or as needing attention. It updates the stored status, so ask first.

Summarize as a short table: marketplace, account, state (working, needs attention soon, needs reconnecting, not
connected).

## 4. What the seller does in the Crossly app

These tools report the state of marketplace accounts; they do not add or reconnect one.

- **Not connected:** the seller adds the marketplace account in the Crossly app at https://crossly.net (Settings,
  then Connections).
- **Needs reconnecting, or needs attention soon:** the seller reconnects that account in the same place.

When the seller says it is done, run `refresh_account_status` and then `get_connections_health` again, and confirm
each marketplace now shows as working.

## Rules

- Crossly tools act on the seller's real store and live marketplace listings. Read before you write.
- Never ask the seller for a marketplace password in the chat. Marketplace accounts are added and reconnected in the
  Crossly app only.
- Next steps: **crossly-crosspost-listing** to list items, **crossly-daily-sales-report** for a daily summary.
