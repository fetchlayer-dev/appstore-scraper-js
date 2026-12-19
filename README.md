# FetchLayer App Store SDK for JavaScript & TypeScript

<p align="center">
<a href="https://fetchlayer.dev/app-store-reviews-api">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/fetchlayer-dev/appstore-scraper-js/main/assets/banner-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/fetchlayer-dev/appstore-scraper-js/main/assets/banner-light.svg">
  <img alt="FetchLayer for the App Store: official App Store SDK for JavaScript and TypeScript" src="https://raw.githubusercontent.com/fetchlayer-dev/appstore-scraper-js/main/assets/banner.png" width="100%">
</picture>
</a>
</p>

> App Store reviews scraper & API client: reviews and app search as JSON.

<p align="center">
<a href="https://fetchlayer.dev/"><picture><source media="(prefers-color-scheme: light)" srcset="https://fetchlayer.dev/api/badge/tile/requests.svg?theme=light"><img alt="FetchLayer Requests today (live)" src="https://fetchlayer.dev/api/badge/tile/requests.svg?theme=dark" width="200"></picture></a>&nbsp;
<a href="https://status.fetchlayer.dev/"><picture><source media="(prefers-color-scheme: light)" srcset="https://fetchlayer.dev/api/badge/tile/uptime.svg?theme=light"><img alt="FetchLayer Uptime, 30 days (live)" src="https://fetchlayer.dev/api/badge/tile/uptime.svg?theme=dark" width="200"></picture></a>&nbsp;
<a href="https://fetchlayer.dev/mcp"><picture><source media="(prefers-color-scheme: light)" srcset="https://fetchlayer.dev/api/badge/tile/mcp-tools.svg?theme=light"><img alt="FetchLayer MCP tools (live)" src="https://fetchlayer.dev/api/badge/tile/mcp-tools.svg?theme=dark" width="200"></picture></a>&nbsp;
<a href="https://fetchlayer.dev/documentation"><picture><source media="(prefers-color-scheme: light)" srcset="https://fetchlayer.dev/api/badge/tile/platforms.svg?theme=light"><img alt="FetchLayer Platforms (live)" src="https://fetchlayer.dev/api/badge/tile/platforms.svg?theme=dark" width="200"></picture></a>
</p>

<p align="center">
<a href="https://www.npmjs.com/package/@fetchlayer/appstore"><img alt="npm" src="https://img.shields.io/npm/v/@fetchlayer/appstore"></a>&nbsp;
<a href="https://github.com/fetchlayer-dev/appstore-scraper-js/blob/main/LICENSE"><img alt="license" src="https://img.shields.io/npm/l/@fetchlayer/appstore"></a>&nbsp;
<a href="https://fetchlayer.dev/documentation/appstore"><img alt="docs" src="https://img.shields.io/badge/docs-fetchlayer.dev-111"></a>&nbsp;
<a href="https://www.npmjs.com/package/@fetchlayer/appstore"><img alt="types" src="https://img.shields.io/npm/types/@fetchlayer/appstore"></a>
</p>

The official JavaScript & TypeScript SDK for the [FetchLayer](https://fetchlayer.dev/) App Store API. FetchLayer is the public-data API for 41 platforms — Reddit, X/Twitter, TikTok, Instagram, YouTube, app-store and Google reviews, ad libraries, storefronts and search — over REST or as an [MCP server](https://fetchlayer.dev/mcp) for AI agents.

Scrape App Store reviews. Search apps. Get ratings, titles, review text and dates. All as clean JSON from a single API — no App Store Connect account, no iTunes API quirks, no HTML parsing.

> **Open-source SDK, hosted API.** This package is MIT-licensed. The API requires a free [FetchLayer API key](https://fetchlayer.dev/signin) — 30 free requests, no card, no contract. Pay only for what you use.

---

## Install

```bash
npm install @fetchlayer/appstore
```

```bash
pnpm add @fetchlayer/appstore
```

```bash
yarn add @fetchlayer/appstore
```

## Get your API key

1. Go to [fetchlayer.dev](https://fetchlayer.dev/signin)
2. Sign in with your email
3. Copy your API key from the dashboard

That's it. No credit card. No trial expiration. You get free requests to start, then pay-as-you-go when you need more.

## Quick start

**Use it from your AI agent (no code):**

```bash
npx fetchlayer appstore
```

This finds Claude Code, Codex, Cursor, VS Code, Antigravity, OpenCode and Hermes on your machine, signs you up free and adds the FetchLayer MCP server to each one. Then ask your agent for App Store data in plain words.

**Use it from code:**

```ts
import { FetchLayerAppStore } from "@fetchlayer/appstore";

const appstore = new FetchLayerAppStore({
  apiKey: process.env.FETCHLAYER_API_KEY!,
});

// Scrape reviews for any App Store app
const reviews = await appstore.getReviews({
  appId: "1234567890",
  country: "us",
  pages: 1,
});

console.log(reviews);
```

**That's 4 lines to get structured App Store review data.** No App Store Connect access, no iTunes API workarounds, no broken scrapers.

---

## Why use this instead of scraping the App Store yourself

| Problem | FetchLayer |
| --- | --- |
| Apple's iTunes API is limited and undocumented | Stable, documented JSON |
| Reviews are paginated and country-specific | Country, language, and platform filters built in |
| HTML structure changes break your parser | You get stable JSON |
| Maintaining scraping infra is a full-time job | `npm install` and done |
| You need reviews AND app search | 2 endpoints, one SDK |

---

## All methods

```ts
const appstore = new FetchLayerAppStore({ apiKey });
```

| Method | What it does |
| --- | --- |
| `appstore.getReviews(params)` | Scrape customer reviews for any app |
| `appstore.searchApps(params)` | Search the App Store for apps by name or keyword |

---

## Examples

### Scrape reviews for an app

```ts
const reviews = await appstore.getReviews({
  appId: "1234567890",
  country: "us",
  pages: 2,
  sort: "recent", // "recent" or "helpful"
});

for (const review of reviews.reviews ?? []) {
  console.log(`${"★".repeat(review.rating ?? 0)} ${review.title}`);
  console.log(`  ${review.review}`);
  console.log(`  ${review.userName} · ${review.date}`);
}
```

### Filter reviews by platform and language

```ts
const iphoneReviews = await appstore.getReviews({
  appId: "1234567890",
  country: "us",
  platforms: ["iphone", "ipad"],
  lang: "en",
  pages: 3,
});
```

### Search the App Store

```ts
const results = await appstore.searchApps({
  query: "notion",
  country: "us",
});

for (const app of results.results ?? []) {
  console.log(`${app.name} — ${app.rating}★ (${app.ratingCount} ratings)`);
}
```

---

## Error handling

```ts
import { FetchLayerAppStore, FetchLayerError } from "@fetchlayer/appstore";

try {
  const reviews = await appstore.getReviews({ appId: "1234567890" });
} catch (err) {
  if (err instanceof FetchLayerError) {
    console.error(err.status); // 401, 429, etc.
    console.error(err.message); // Human-readable error from the API
  }
}
```

---

## Configuration

```ts
const appstore = new FetchLayerAppStore({
  apiKey: "your-key",     // Required
  baseUrl: "...",         // Default: https://api.fetchlayer.dev/appstore
  timeoutMs: 30000,      // Default: 30s
  fetch: customFetch,    // Default: global fetch (Node 18+)
});
```

---

## What this package is

- **Zero dependencies** — uses native `fetch`, nothing else
- **Dual build** — ESM + CommonJS, works everywhere
- **Fully typed** — TypeScript declarations included
- **Tiny** — under 6 KB bundled
- **Open source** — MIT license, contributions welcome

## How it works

You call FetchLayer → FetchLayer returns structured App Store data as JSON → you use it however you want.

No App Store Connect access.

---

## Pricing

| | |
| --- | --- |
| **Free to start** | 30 free requests on every new account, no card |
| **Pay-as-you-go** | $1.99 per 1,000 requests. Credits never expire. |
| **Subscriptions** | Available for heavy use — predictable pricing at scale |
| **Rate limits** | No fixed limits on the shared API |

Review retrieval is billed per page actually fetched — inspect `pagesFetched` in the response for the amount retrieved. No credit card required to start. No monthly commitment. No overages. [Get your API key →](https://fetchlayer.dev/signin)

---

## Use cases

- **Review monitoring** — track new feedback, app versions, and recurring complaints
- **Competitive intelligence** — compare public reviews across competing apps
- **Product feedback** — find feature requests, bugs, and unmet needs in your reviews
- **Sentiment analysis** — pull reviews and run NLP on real customer opinions
- **App store optimization (ASO)** — understand what users praise and criticize
- **AI agents** — give your LLM real-time App Store context via FetchLayer's [MCP server](https://fetchlayer.dev/mcp)

---

## Using with AI agents and LLMs

Copy this into your agent's instructions or a coding assistant:

```ts
// npm i @fetchlayer/appstore   ·   export FETCHLAYER_API_KEY=...   (free key: https://fetchlayer.dev/signin)
import { FetchLayerAppStore } from "@fetchlayer/appstore";
const appstore = new FetchLayerAppStore({ apiKey: process.env.FETCHLAYER_API_KEY! });
const { reviews } = await appstore.getReviews({ appId: "284882215", country: "us" });
for (const r of reviews ?? []) console.log(`${r.rating}★ ${r.title} — ${r.userName}`);
```

Field names follow the [FetchLayer App Store API reference](https://fetchlayer.dev/documentation/appstore). Paging: pass a response's `nextCursor` back as `cursor` with the same other parameters. Prefer no code? Connect FetchLayer's [MCP server](https://fetchlayer.dev/mcp) to Claude, Cursor or any MCP client and ask in plain English.

---

## Related SDKs

All official [FetchLayer](https://fetchlayer.dev/) SDKs live in the [fetchlayer-dev](https://github.com/fetchlayer-dev) organization:

- [@fetchlayer/sdk](https://github.com/fetchlayer-dev/fetchlayer-js) — every platform in one typed JavaScript & TypeScript client (`npm i @fetchlayer/sdk`)
- [fetchlayer-python](https://github.com/fetchlayer-dev/fetchlayer-python) — the Python SDK, every platform, sync and async (`pip install fetchlayer`)
- [fetchlayer-go](https://github.com/fetchlayer-dev/fetchlayer-go) — the Go SDK, every platform (`go get github.com/fetchlayer-dev/fetchlayer-go`)
- [fetchlayer-rust](https://github.com/fetchlayer-dev/fetchlayer-rust) — the Rust SDK, every platform, async and blocking (`cargo add fetchlayer`)
- [@fetchlayer/tiktok](https://github.com/fetchlayer-dev/tiktok-scraper-js) — TikTok videos, profiles, comments and transcripts with exact counts (`npm i @fetchlayer/tiktok`)
- [@fetchlayer/reddit](https://github.com/fetchlayer-dev/reddit-scraper-js) — Reddit (`npm i @fetchlayer/reddit`)
- [@fetchlayer/twitter](https://github.com/fetchlayer-dev/twitter-scraper-js) — Twitter/X (`npm i @fetchlayer/twitter`)
- [@fetchlayer/youtube](https://github.com/fetchlayer-dev/youtube-scraper-js) — YouTube comments & transcripts (`npm i @fetchlayer/youtube`)

---

## Links

| | |
| --- | --- |
| **Get API key** | [fetchlayer.dev/signin](https://fetchlayer.dev/signin) |
| **Product page** | [fetchlayer.dev/app-store-reviews-api](https://fetchlayer.dev/app-store-reviews-api) |
| **Homepage** | [fetchlayer.dev](https://fetchlayer.dev) |
| **npm** | [@fetchlayer/appstore](https://www.npmjs.com/package/@fetchlayer/appstore) |
| **Issues** | [GitHub Issues](https://github.com/fetchlayer-dev/appstore-scraper-js/issues) |

---

## License

MIT — see [LICENSE](LICENSE).
