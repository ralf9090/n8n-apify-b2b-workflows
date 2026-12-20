# Make.com Free Distribution Strategy & Showcase Posts (KioskLabs)

## 1. Free Distribution Opportunities in the Make.com Ecosystem ($0 Budget)

| Channel | Cost | Rules / Requirements | Expected Value |
| :--- | :---: | :--- | :--- |
| **Make Community Showcase** (`community.make.com` → Showcase) | `$0` | Share real working blueprint JSON + scenario flow screenshot + prerequisites + step-by-step setup. No hard-sell spam; answer follow-up questions. | Indexed by Google for Make + Apify long-tail queries; direct high-intent agency/ops traffic. |
| **Make Community How-To / Answers** (`community.make.com` → Questions) | `$0` | Help users asking how to automate Google Ads spy, TikTok ad tracking, or Shopify review monitoring using Make's HTTP/Apify modules, attaching the free blueprint. | Highest conversion rate because user already has an active Make problem. |
| **Public GitHub Blueprint Repo + Pages** | `$0` | MIT-licensed `.blueprint.json` files with 1-click import guide (`make-com/blueprints/`). | Ranks on GitHub & Google; linked from Make Showcase and Dev.to guides. |
| **Make Native Apify App Integration** | `$0` | Every public Apify Actor is already callable from Make's official **Apify → Run an Actor** module without building a custom Make app. | Zero maintenance; users can pick either native Apify module or HTTP blueprint. |

---

## 2. Ready-to-Publish `community.make.com` Showcase Posts

> **Before posting:** Import the matching `.blueprint.json` into a free Make.com scenario, take 1 clean screenshot of the 3-module flow, and attach both the screenshot and the `.blueprint.json` file to your Showcase post. Space posts out (1 per week) and participate genuinely in comments.

### Showcase Post 1: Automated Weekly Competitor Google Ads Alerts (Slack)
- **Category:** Showcase
- **Title:** `[Free Blueprint] Weekly Competitor Google Ads & Unlisted YouTube Alerts to Slack (Stateful Deduplication)`
- **Body:**
  ```markdown
  ### What this scenario does
  Instead of manually checking Google Ads Transparency Center every week, this 3-module Make scenario fetches newly launched Search, Display, and unlisted YouTube ads for your competitor domains and posts them to Slack.

  Key detail: it uses stateful deduplication (`onlyNewAds: true`), so repeated weekly runs only return net-new creatives and don't burn Make operations on duplicates.

  ### Flow
  1. **HTTP — Make a request** → calls the [KioskLabs Google Ads Transparency Scraper](https://apify.com/kiosklabs/google-ads-transparency-scraper?utm_source=make&utm_medium=community-showcase&utm_campaign=kiosklabs-google-ads) (`512 MB` HTTP mode, flat `$1.50/1K` ads all-inclusive).
  2. **Iterator** → loops through newly detected ads.
  3. **Filter + Slack** → sends an alert with advertiser name, format, days active, decoded YouTube URL, and landing page URL.

  ### Prerequisites
  - Free Apify API token (`$5/mo` starter credit included — ~60 new ads/month costs ~$0.09)
  - Slack connection in Make

  ### Setup
  1. Download and import `google-ads-weekly-slack.blueprint.json` (attached / [GitHub raw link](https://raw.githubusercontent.com/ralf9090/n8n-apify-b2b-workflows/main/make-com/blueprints/google-ads-weekly-slack.blueprint.json)).
  2. Replace `YOUR_APIFY_API_TOKEN` in the HTTP Authorization header (or swap Module 1 with Make's native **Apify → Run an Actor** module).
  3. Replace the `domains` array with your competitors and select your Slack channel.
  4. Schedule weekly (e.g., Monday 09:00).

  Happy to help if anyone wants to route this to Airtable or Google Sheets instead!
  ```

### Showcase Post 2: Weekly TikTok Creative Center Top CTR Hooks → Google Sheets
- **Category:** Showcase
- **Title:** `[Free Blueprint] Auto-Export Weekly TikTok Creative Center Top CTR Ads & MP4 Links to Google Sheets`
- **Body:**
  ```markdown
  ### What this scenario does
  Creative strategists and paid social teams spend hours scrolling TikTok Creative Center for winning hooks. This Make blueprint pulls weekly top-CTR conversion ads (with direct playable MP4 links, CTR, likes, duration, and landing URLs) and appends only net-new creatives to Google Sheets.

  ### Flow
  1. **HTTP — Make a request** → calls [KioskLabs TikTok Creative Center Top Ads Scraper](https://apify.com/kiosklabs/tiktok-creative-center-scraper?utm_source=make&utm_medium=community-showcase&utm_campaign=kiosklabs-tiktok) with `onlyNewAds: true`.
  2. **Iterator** → processes each new winning ad.
  3. **Filter (`campaign_objective_conversion`) + Google Sheets** → appends structured rows to your research sheet.

  ### Setup
  1. Import `tiktok-top-ctr-sheets.blueprint.json` ([GitHub raw link](https://raw.githubusercontent.com/ralf9090/n8n-apify-b2b-workflows/main/make-com/blueprints/tiktok-top-ctr-sheets.blueprint.json)).
  2. Add your Apify API token and connect your Google Sheet (9 columns: `scrapedAt`, `adId`, `brandName`, `adTitle`, `ctr`, `likes`, `durationSeconds`, `landingPageUrl`, `videoUrl`).
  3. Set the schedule to weekly.
  ```

### Showcase Post 3: Daily Shopify Competitor 1–2★ Churn Leads → Slack
- **Category:** Showcase
- **Title:** `[Free Blueprint] Catch Competitor Shopify App 1-2 Star Churn Reviews in Slack Automatically`
- **Body:**
  ```markdown
  ### What this scenario does
  For Shopify app founders and SaaS teams: every day merchants leave 1-star and 2-star reviews on competing Shopify apps mentioning broken support, pricing hikes, or plans to switch. This 3-module scenario monitors competitor app slugs daily and posts flagged churn candidates to Slack.

  ### Flow
  1. **HTTP — Make a request** → calls [KioskLabs Shopify App Store Scraper](https://apify.com/kiosklabs/shopify-app-store-scraper?utm_source=make&utm_medium=community-showcase&utm_campaign=kiosklabs-shopify) in lightweight `512 MB` HTTP mode (`$0.50 / 1K` reviews, ~4s per run).
  2. **Iterator** → loops through newest 1–2★ reviews.
  3. **Filter (`isChurnCandidate = true`) + Slack** → sends merchant name, country, tenure, churn signals, and review text.

  ### Setup
  1. Import `shopify-churn-leads-slack.blueprint.json` ([GitHub raw link](https://raw.githubusercontent.com/ralf9090/n8n-apify-b2b-workflows/main/make-com/blueprints/shopify-churn-leads-slack.blueprint.json)).
  2. Replace `apps` with your competitors' Shopify App Store slugs and connect Slack.
  ```
