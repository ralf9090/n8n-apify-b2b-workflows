# n8n + Apify Growth, Ad-Spy, Arbitrage & B2B Lead Workflows

Import-ready **n8n workflow templates** powered by ultra-fast, zero-proxy-setup **Pay-Per-Event Apify Actors**. Every workflow fits comfortably inside Apify's **free `$5.00/month` starter tier** (`$0.50`–`$2.00` per 1,000 items).

---

## 1-Click n8n Workflow Templates (`Import from URL`)

In **n8n** -> click **`...` (top right)** -> **Import from URL** -> paste any Raw JSON URL below:

| Workflow | Trigger -> Destination | Cost (Free Tier Credits) | 1-Click Raw JSON URL |
| :--- | :--- | :--- | :--- |
| **1. Shopify Competitor 1–2★ Churn Leads** | Daily Cron -> Slack `#churn-leads` | `$0.50 / 1K` reviews | [`shopify-competitor-churn-leads-slack.n8n.json`](https://raw.githubusercontent.com/ralf9090/n8n-apify-b2b-workflows/main/workflows/shopify-competitor-churn-leads-slack.n8n.json) |
| **2. Polymarket vs. Kalshi Arbitrage Bot** | 15m Cron -> Telegram Alert | `$1.00 / 1K` markets | [`polymarket-kalshi-arb-alert.n8n.json`](https://raw.githubusercontent.com/ralf9090/n8n-apify-b2b-workflows/main/workflows/polymarket-kalshi-arb-alert.n8n.json) |
| **3. Google Ads & Unlisted YouTube Spy** | Weekly Cron -> Slack `#ad-spy` | `$1.50 / 1K` ads | [`google-ads-competitor-funnel-spy.n8n.json`](https://raw.githubusercontent.com/ralf9090/n8n-apify-b2b-workflows/main/workflows/google-ads-competitor-funnel-spy.n8n.json) |
| **4. TikTok Creative Center Top CTR Hooks** | Weekly Cron -> Google Sheets | `$2.00 / 1K` ads | [`tiktok-winning-hooks-spy.n8n.json`](https://raw.githubusercontent.com/ralf9090/n8n-apify-b2b-workflows/main/workflows/tiktok-winning-hooks-spy.n8n.json) |
| **5. 360° B2B Domain Tech-Stack & MX Enricher** | Inbound Webhook -> Enriched JSON | `$0.05 / dossier` | [`b2b-domain-dossier-enrichment.n8n.json`](https://raw.githubusercontent.com/ralf9090/n8n-apify-b2b-workflows/main/workflows/b2b-domain-dossier-enrichment.n8n.json) |

### 60-Second n8n Setup
1. Grab a free Apify API token at [console.apify.com/settings/integrations](https://console.apify.com/settings/integrations) (`$5/mo` free platform credit included, no credit card needed).
2. In n8n, create a **Header Auth** credential:
   - **Name:** `Authorization`
   - **Value:** `Bearer <YOUR_APIFY_API_TOKEN>`
3. Select that credential on the **Apify** HTTP Request node and hit **Test workflow**.

---

## Complete Apify Actor Catalog (7 Production Actors)

All Actors use deterministic Pay-Per-Event billing (with automatic **Bronze–Diamond plan discounts** up to 35% off) and never charge for failed or empty requests:

| Icon | Actor | What It Extracts | Base Price | Apify Store Page |
| :---: | :--- | :--- | :--- | :--- |
| <img src="icons/shopify-app-store-scraper.png" width="48" /> | **Shopify App Store Scraper — Churn Reviews & Leads** | 1–2★ churned merchant leads (store name, country, tenure, pain signals), pricing plans, star breakdown & developer contacts | `$0.50 / 1K` reviews · `$2 / 1K` apps | [kiosklabs/shopify-app-store-scraper ↗](https://apify.com/kiosklabs/shopify-app-store-scraper) |
| <img src="icons/google-ads-transparency-scraper.png" width="48" /> | **Google Ads Transparency Scraper & Funnel Spy** | Competitor Search/Display/YouTube ads, decoded **unlisted YouTube video URLs**, ad copy & landing page pixel teardown | `$1.50 / 1K` ads | [kiosklabs/google-ads-transparency-scraper ↗](https://apify.com/kiosklabs/google-ads-transparency-scraper) |
| <img src="icons/tiktok-creative-center-scraper.png" width="48" /> | **TikTok Creative Center Top Ads — CTR & MP4** | Winning TikTok ads sorted by CTR / 2s & 6s hook rate, direct MP4 video links, brand metadata & funnel analysis | `$2.00 / 1K` ads | [kiosklabs/tiktok-creative-center-scraper ↗](https://apify.com/kiosklabs/tiktok-creative-center-scraper) |
| <img src="icons/polymarket-kalshi-arbitrage.png" width="48" /> | **Polymarket & Kalshi Arbitrage Scanner** | Live cross-venue prediction market odds & arbitrage spread scanner across Polymarket, Kalshi & Manifold | `$1.00 / 1K` rows | [kiosklabs/polymarket-kalshi-arbitrage ↗](https://apify.com/kiosklabs/polymarket-kalshi-arbitrage) |
| <img src="icons/b2b-company-lead-dossier.png" width="48" /> | **B2B Company Dossier & SaaS Tech Stack Enricher** | 360° domain enrichment: DNS/MX email provider, SPF/DMARC, RDAP domain age, 30+ SaaS tech fingerprints & HQ contacts | `$0.05` / dossier | [kiosklabs/b2b-company-lead-dossier ↗](https://apify.com/kiosklabs/b2b-company-lead-dossier) |
| <img src="icons/google-maps-b2b-leads.png" width="48" /> | **Local Business & OSM B2B Leads (Phone, Email, GPS)** | Local B2B leads by category & city with verified website email/social contact scraping & GPS coordinates | `$2.00 / 1K` leads | [kiosklabs/google-maps-b2b-leads ↗](https://apify.com/kiosklabs/google-maps-b2b-leads) |
| <img src="icons/llm-web-scraper.png" width="48" /> | **LLM-Ready Web Scraper & RAG Markdown Chunker** | Clean boilerplate-free Markdown, metadata & overlapping token chunks ready for RAG / vector databases | `$2.00 / 1K` pages | [kiosklabs/llm-web-scraper ↗](https://apify.com/kiosklabs/llm-web-scraper) |

---

## Direct cURL / Python / Make.com Usage

Every Actor can be called synchronously as a single REST JSON endpoint:

```bash
curl -X POST "https://api.apify.com/v2/acts/K8dbxvC63ovXWi6wk/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "apps": ["klaviyo-email-marketing"],
    "includeAppDetails": false,
    "includeReviews": true,
    "maxReviewsPerApp": 20,
    "reviewStarFilter": "churn_1_to_2",
    "reviewSort": "newest"
  }'
```

## License
MIT
