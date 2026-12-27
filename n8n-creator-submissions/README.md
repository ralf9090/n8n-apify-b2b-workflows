# Official n8n Template Library Submission Kit (KioskLabs)

## Google Ads weekly competitor reports

[Setup instructions](google-ads/README.md) · [Importable workflow](../workflows/google-ads-competitor-funnel-spy.n8n.json) · [Watchlist CSV](google-ads/Watchlist.csv)

The workflow embeds the [n8n setup tutorial](https://youtu.be/r2p0LfxuQ6U) in a sticky note.

---

## Submission 2 (Submit Second): TikTok Creative Center Top CTR Ads → Google Sheets

- **Workflow JSON:** `workflows/tiktok-winning-hooks-spy.n8n.json`
- **Template Title:** `Export Weekly TikTok Creative Center Top CTR Ads to Google Sheets`
- **Categories:** `Marketing`, `Social Media`
- **Nodes Used:** `Schedule Trigger`, `HTTP Request`, `IF`, `Code`, `Google Sheets`, `Sticky Note`
- **Summary (for n8n listing):**
  > Scrape weekly top-CTR TikTok Creative Center conversion ads with direct MP4 video links and landing pages, deduplicated with `onlyNewAds`, and append clean rows to Google Sheets.
- **Full Listing Description:**
  ```markdown
  ### Who is this for?
  DTC brands, creative strategists, UGC agencies, and paid social buyers tracking high-CTR TikTok hooks without manually scrolling TikTok Creative Center.

  ### What this workflow does
  1. Runs weekly on a schedule trigger.
  2. Fetches top CTR TikTok Creative Center ads via the [KioskLabs TikTok Creative Center Top Ads Scraper](https://apify.com/kiosklabs/tiktok-creative-center-scraper?utm_source=n8n&utm_medium=template&utm_campaign=kiosklabs-tiktok) with `onlyNewAds: true`.
  3. Filters for conversion-objective campaigns (`campaign_objective_conversion`).
  4. Flattens CTR, likes, comments, shares, duration, landing page URL, and direct MP4 `videoUrl` into structured rows and appends them to Google Sheets.

  ### Setup
  1. Copy your free Apify API token and configure an n8n **Header Auth** credential (`Authorization: Bearer <YOUR_APIFY_TOKEN>`).
  2. Connect your Google Sheets OAuth2 credential and select your spreadsheet and tab.
  3. Customize `countries`, `period` (`7`, `30`, `180`), or `sortBy` (`ctr`, `likes`, `for_you`).
  ```

---

## Submission 3 (Submit Third): Shopify Competitor 1–2★ Churn Leads → Slack

- **Workflow JSON:** `workflows/shopify-competitor-churn-leads-slack.n8n.json`
- **Template Title:** `Monitor Shopify Competitor 1-2 Star Churn Reviews to Slack`
- **Categories:** `Sales`, `E-commerce`
- **Nodes Used:** `Schedule Trigger`, `HTTP Request`, `IF`, `Slack`, `Sticky Note`
- **Summary (for n8n listing):**
  > Daily Slack alerts whenever Shopify merchants leave 1-star or 2-star churn-signal reviews on competitor Shopify App Store listings.
- **Full Listing Description:**
  ```markdown
  ### Who is this for?
  Shopify app founders, product managers, and B2B SaaS sales teams tracking competitor weaknesses and merchant switching intent on the Shopify App Store.

  ### What this workflow does
  1. Runs daily at 09:00 via a Schedule Trigger.
  2. Calls the [KioskLabs Shopify App Store Scraper](https://apify.com/kiosklabs/shopify-app-store-scraper?utm_source=n8n&utm_medium=template&utm_campaign=kiosklabs-shopify) in lightweight `512 MB` HTTP mode (`$0.50 / 1,000 reviews`) requesting newest 1–2 star reviews only.
  3. Filters strictly for `isChurnCandidate: true` reviews.
  4. Posts merchant name, country, app tenure, extracted churn signals, and review excerpt to Slack.

  ### Setup
  1. Create an n8n **Header Auth** credential (`Authorization: Bearer <YOUR_APIFY_TOKEN>`).
  2. Replace `apps` with your competitors' Shopify App Store slugs.
  3. Connect Slack on **Send Churn Alert to Slack** and run a test execution.
  ```

---

## Pre-Submission Verification Checklist (Run in n8n UI before clicking Submit)
1. Import the JSON into a fresh blank n8n workflow canvas.
2. Verify all 4 sticky notes render cleanly without overlapping nodes.
3. Attach test credentials, execute once end-to-end, confirm green run.
4. Remove pinned data and submit via `https://n8n.io/creators`.
