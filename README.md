# KioskLabs — Apify Automations, n8n Templates, Make.com & Code Examples

Production-ready **n8n workflow templates**, **Make.com scenario guides**, and zero-dependency **Python / Node.js examples** built around **KioskLabs** Pay-Per-Event Apify Actors.

Every workflow runs directly on Apify (fits inside Apify's free `$5.00/month` starter credit — no separate SaaS subscription required) with deterministic Pay-Per-Event pricing and built-in **scheduled monitoring (`onlyNewAds: true`)**.

---

## Check Google Ads impression ranges by country

[Try the five-ad walkthrough](https://ralf9090.github.io/n8n-apify-b2b-workflows/google-ads-impressions.html) with ChatGPT, Claude Code or Python. The sample separates two advertisers that appeared for a single domain. Run locally without an API key.

```sh
python3 examples/python/google_ads_impressions.py docs/google-ads-de-sample.json
```

For weekly creative tracking, import the inactive [Google Ads email template](workflows/agency-google-only.n8n.json). Start with **Run offline example**. The guide covers credentials, costs and activation.

## Google Ads research in Claude Code and Codex

[Inspect the skill](skills/kiosklabs-google-ads/SKILL.md) · [Try an advertiser sample in your browser](https://ralf9090.github.io/n8n-apify-b2b-workflows/google-ads-advertiser-check.html?utm_source=github)

Which advertisers appear in a competitor’s Google Ads results? Count unique creatives per account and extract YouTube links and preview destinations. Local JSON analysis and the synthetic demo require only Python 3.9+.

[View the Google Ads skill guide](https://ralf9090.github.io/n8n-apify-b2b-workflows/google-ads-skill.html) or install in your project with Node.js and the Skills CLI.

```sh
npx skills add ralf9090/n8n-apify-b2b-workflows --skill kiosklabs-google-ads -a claude-code codex
```

Alternatively, from a checkout of this repository on macOS or Linux, run the demo and install for either client or both. The loop skips existing installations.

```sh
python3 skills/kiosklabs-google-ads/scripts/ads.py --demo
for root in "$HOME/.agents/skills" "$HOME/.claude/skills"; do
  mkdir -p "$root" || continue
  if [ ! -e "$root/kiosklabs-google-ads" ] && [ ! -L "$root/kiosklabs-google-ads" ]; then
    cp -R skills/kiosklabs-google-ads "$root/"
  fi
done
```

Start a fresh session and try one of these prompts.

- **Claude Code** — `/kiosklabs-google-ads Group the creatives in ads.json by advertiser ID and list YouTube links.`
- **Codex** — `$kiosklabs-google-ads Plan a five-ad US video search for hubspot.com and show the price without running it.`

Fresh searches use the [KioskLabs Apify Actor](https://apify.com/kiosklabs/google-ads-transparency-scraper?utm_source=github&utm_medium=skill&utm_campaign=google-ads), which we maintain and earn from. Set `APIFY_TOKEN` privately in your environment. For a live request, run the command with `--run` in your terminal and type the one-time code after checking the search and price. Noninteractive sessions can plan searches and analyze local files. Use regular files without symlinks. JSON inputs and API responses are limited to 5 MiB each. Each run covers one domain and up to 20 ads with a USD 0.03 charge cap. Preview destinations may redirect and domain matches alone cannot establish brand ownership.

## Priority Apify Actors (KioskLabs)

| Actor | Best For | Pricing (Flat / PPE) | Runtime | Apify Store |
| :--- | :--- | :--- | :--- | :--- |
| **1. Google Ads Transparency Scraper** | Competitor Search/Display/YouTube ads, ad copy, landing URLs & weekly new-ad alerts | **`$1.50 / 1K` ads** (all-inclusive, zero hidden detail fees) | 512 MB HTTP | [Open on Apify ↗](https://apify.com/kiosklabs/google-ads-transparency-scraper?utm_source=github&utm_medium=readme&utm_campaign=kiosklabs-google-ads) |
| **2. TikTok Creative Center Top Ads Scraper** | Top CTR / 2s & 6s retention TikTok ads, direct MP4 URLs & weekly creative tracking | **`$2.00 / 1K` ads** | 1024 MB | [Open on Apify ↗](https://apify.com/kiosklabs/tiktok-creative-center-scraper?utm_source=github&utm_medium=readme&utm_campaign=kiosklabs-tiktok) |
| **3. Shopify App Store Scraper** | App pricing, ratings, developer contacts & 1–2★ churn review leads | **`$0.50 / 1K` reviews** · `$2.00 / 1K` apps | 512 MB HTTP | [Open on Apify ↗](https://apify.com/kiosklabs/shopify-app-store-scraper?utm_source=github&utm_medium=readme&utm_campaign=kiosklabs-shopify) |

---

## 1-Click n8n Workflow Templates (`Import from URL`)

In **n8n** → click **`...` (top right)** → **Import from URL** → paste any Raw JSON URL below:

| Workflow | Schedule → Destination | Stateful Dedupe | 1-Click Raw JSON URL |
| :--- | :--- | :--- | :--- |
| **Google Ads Competitor New-Ad Alerts** | Google Sheets → Apify → Slack + email | Weekly creative comparison and [offline demo](n8n-creator-submissions/google-ads/README.md) | [`google-ads-competitor-funnel-spy.n8n.json`](https://raw.githubusercontent.com/ralf9090/n8n-apify-b2b-workflows/main/workflows/google-ads-competitor-funnel-spy.n8n.json) |
| **TikTok Creative Center Top CTR Hooks** | Scheduled → Google Sheets | `onlyNewAds: true` | [`tiktok-winning-hooks-spy.n8n.json`](https://raw.githubusercontent.com/ralf9090/n8n-apify-b2b-workflows/main/workflows/tiktok-winning-hooks-spy.n8n.json) |
| **TikTok Weekly CTR Comparison** | Offline example + Friday → Google Sheets | [Setup and CSV](n8n-creator-submissions/tiktok/) | [Workflow JSON](workflows/tiktok-weekly-comparison.n8n.json) |
| **Shopify review digest** | Offline demo + daily Slack summary | [Guide](https://ralf9090.github.io/n8n-apify-b2b-workflows/shopify-app-store-churn-reviews-guide.html) · [Video](https://youtu.be/YDGQ4EXhIJY) | [Workflow JSON](workflows/shopify-review-digest.n8n.json) |
| **Shopify Competitor 1–2★ Churn Leads** | Daily Cron → Slack `#churn-leads` | `reviewSort: newest` | [`shopify-competitor-churn-leads-slack.n8n.json`](https://raw.githubusercontent.com/ralf9090/n8n-apify-b2b-workflows/main/workflows/shopify-competitor-churn-leads-slack.n8n.json) |
| **Polymarket vs. Kalshi Arbitrage Bot** | 15m Cron → Telegram Alert | Live spread filter | [`polymarket-kalshi-arb-alert.n8n.json`](https://raw.githubusercontent.com/ralf9090/n8n-apify-b2b-workflows/main/workflows/polymarket-kalshi-arb-alert.n8n.json) |
| **B2B Domain Tech-Stack & MX Enricher** | Inbound Webhook → Enriched JSON | On-demand | [`b2b-domain-dossier-enrichment.n8n.json`](https://raw.githubusercontent.com/ralf9090/n8n-apify-b2b-workflows/main/workflows/b2b-domain-dossier-enrichment.n8n.json) |

[Check Google Ads advertiser IDs in your browser](https://ralf9090.github.io/n8n-apify-b2b-workflows/google-ads-advertiser-check.html?utm_source=github&utm_medium=readme&utm_campaign=advertiser-check) using the free sample or a local JSON export.

### Google Ads setup

Start with **Run offline example** and inspect **Preview**. No credentials are needed for this path. For scheduled reporting, [follow the setup instructions](n8n-creator-submissions/google-ads/README.md) or [watch the tutorial](https://youtu.be/r2p0LfxuQ6U). Connect Google Sheets, Apify, Slack and SMTP before activation. Scheduled samples include repeat ads and may incur charges.

### Apify access for the other templates
1. Copy your free Apify API token from [console.apify.com/settings/integrations](https://console.apify.com/settings/integrations) (`$5/mo` free credit, no card required).
2. In n8n, create a **Header Auth** credential:
   - **Name:** `Authorization`
   - **Value:** `Bearer <YOUR_APIFY_API_TOKEN>`
3. Select that credential on the **Apify** HTTP Request node and click **Test workflow**.

---

## Make.com, Technical Guides, Python, Node.js & MCP

- **Indexed Technical Guides (Web Docs):** [ralf9090.github.io/n8n-apify-b2b-workflows](https://ralf9090.github.io/n8n-apify-b2b-workflows/)
  - [Google Ads Transparency Scraper Technical Guide](https://ralf9090.github.io/n8n-apify-b2b-workflows/google-ads-transparency-scraper-guide.html)
  - [TikTok Creative Center Top CTR Ads Guide](https://ralf9090.github.io/n8n-apify-b2b-workflows/tiktok-creative-center-top-ads-guide.html)
  - [Shopify App Store 1–2★ Churn Reviews Guide](https://ralf9090.github.io/n8n-apify-b2b-workflows/shopify-app-store-churn-reviews-guide.html)
- **Official n8n Creator Submission Kit:** [`n8n-creator-submissions/README.md`](n8n-creator-submissions/README.md)
- **Make.com Scenarios & Importable Blueprints:** [`make-com/README.md`](make-com/README.md) · [`make-com/blueprints/`](make-com/blueprints/) · [`make-com/community-showcase-posts.md`](make-com/community-showcase-posts.md)
- **Python Examples (zero dependencies):**
  - [`examples/python/google_ads_monitor.py`](examples/python/google_ads_monitor.py)
  - [`examples/python/tiktok_top_ads.py`](examples/python/tiktok_top_ads.py)
  - [`examples/python/shopify_churn_leads.py`](examples/python/shopify_churn_leads.py)
- **Node.js 18+ Examples (zero dependencies):**
  - [`examples/node/google-ads-monitor.mjs`](examples/node/google-ads-monitor.mjs)
  - [`examples/node/tiktok-top-ads.mjs`](examples/node/tiktok-top-ads.mjs)
  - [`examples/node/shopify-churn-leads.mjs`](examples/node/shopify-churn-leads.mjs)
- **Apify MCP (Claude / Cursor / Windsurf):** Connect directly via `https://mcp.apify.com/?actors=kiosklabs/google-ads-transparency-scraper,kiosklabs/tiktok-creative-center-scraper,kiosklabs/shopify-app-store-scraper`
- **Demo Video Scripts & UTM Tracking Matrix:** [`docs/demo-video-scripts.md`](docs/demo-video-scripts.md)

### Quick cURL Example (Google Ads Weekly Monitor)

```bash
curl -X POST "https://api.apify.com/v2/acts/tsdhsrhZaEXwJh6uQ/run-sync-get-dataset-items?memory=512" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "domains": ["hubspot.com"],
    "region": "US",
    "maxAdsPerTarget": 20,
    "includeCreativeDetails": true,
    "analyzeLandingPage": false,
    "onlyNewAds": true,
    "monitorStoreName": "weekly-google-ads-monitor"
  }'
```

---

## Full KioskLabs Apify Catalog (7 Actors)

| Icon | Actor | What It Extracts | Base Price | Apify Store |
| :---: | :--- | :--- | :--- | :--- |
| <img src="icons/google-ads-transparency-scraper.png" width="44" /> | **Google Ads Transparency Scraper** | Competitor Search/Display/YouTube ads, ad copy, unlisted YouTube URLs, landing pages & `onlyNewAds` tracking | `$1.50 / 1K` ads | [kiosklabs/google-ads-transparency-scraper ↗](https://apify.com/kiosklabs/google-ads-transparency-scraper?utm_source=github&utm_medium=catalog&utm_campaign=kiosklabs-google-ads) |
| <img src="icons/tiktok-creative-center-scraper.png" width="44" /> | **TikTok Creative Center Top Ads Scraper** | Winning TikTok ads by CTR & 2s/6s hook rate, direct MP4 URLs, landing pages & `onlyNewAds` tracking | `$2.00 / 1K` ads | [kiosklabs/tiktok-creative-center-scraper ↗](https://apify.com/kiosklabs/tiktok-creative-center-scraper?utm_source=github&utm_medium=catalog&utm_campaign=kiosklabs-tiktok) |
| <img src="icons/shopify-app-store-scraper.png" width="44" /> | **Shopify App Store Scraper** | Pricing tiers, ratings, developer contacts & 1–2★ churn review leads with merchant details (512 MB HTTP) | `$0.50 / 1K` reviews · `$2 / 1K` apps | [kiosklabs/shopify-app-store-scraper ↗](https://apify.com/kiosklabs/shopify-app-store-scraper?utm_source=github&utm_medium=catalog&utm_campaign=kiosklabs-shopify) |
| <img src="icons/google-maps-b2b-leads.png" width="44" /> | **Local Business & OpenStreetMap B2B Leads** | Worldwide local B2B leads via OpenStreetMap (Overpass + Nominatim) with website email/phone enrichment (256 MB HTTP) | `$2.00 / 1K` leads | [kiosklabs/google-maps-b2b-leads ↗](https://apify.com/kiosklabs/google-maps-b2b-leads?utm_source=github&utm_medium=catalog&utm_campaign=kiosklabs-osm) |
| <img src="icons/polymarket-kalshi-arbitrage.png" width="44" /> | **Polymarket & Kalshi Arbitrage Scanner** | Live cross-venue prediction market odds & arbitrage spreads across Polymarket, Kalshi & Manifold | `$1.00 / 1K` rows | [kiosklabs/polymarket-kalshi-arbitrage ↗](https://apify.com/kiosklabs/polymarket-kalshi-arbitrage?utm_source=github&utm_medium=catalog&utm_campaign=kiosklabs-arb) |
| <img src="icons/b2b-company-lead-dossier.png" width="44" /> | **B2B Company Lead Dossier** | 360° domain enrichment: DNS/MX provider, SPF/DMARC, RDAP age, 30+ SaaS fingerprints & HQ contacts | `$0.05` / dossier | [kiosklabs/b2b-company-lead-dossier ↗](https://apify.com/kiosklabs/b2b-company-lead-dossier?utm_source=github&utm_medium=catalog&utm_campaign=kiosklabs-dossier) |
| <img src="icons/llm-web-scraper.png" width="44" /> | **LLM Web Scraper & RAG Chunker** | Boilerplate-free Markdown, metadata & overlapping token chunks for RAG pipelines (512 MB HTTP) | `$2.00 / 1K` pages | [kiosklabs/llm-web-scraper ↗](https://apify.com/kiosklabs/llm-web-scraper?utm_source=github&utm_medium=catalog&utm_campaign=kiosklabs-llm) |

---

## License
MIT
