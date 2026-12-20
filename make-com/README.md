# Make.com Scenarios for KioskLabs Apify Actors

Connect KioskLabs Pay-Per-Event Apify Actors to **Make.com** (formerly Integromat) using the native **Apify** app or a standard **HTTP → Make a request** module.

Every scenario below runs on a **free Apify Starter account (`$5/mo` platform credit)** and uses **stateful deduplication (`onlyNewAds: true`)** or **filtered churn queries** to keep recurring costs predictable.

---

## Prerequisites (1 Minute)

1. Copy your Apify API token from [console.apify.com/settings/integrations](https://console.apify.com/settings/integrations).
2. In Make.com, add either:
   - **Native Apify App:** Connect with your API token, then use **Run an Actor** (`Wait for finish: Yes`) followed by **Get Dataset Items** (`Dataset ID: {{1.defaultDatasetId}}`).
   - **HTTP Module (Single-Step Sync):** Use `POST https://api.apify.com/v2/acts/<ACTOR_ID>/run-sync-get-dataset-items` with header `Authorization: Bearer <YOUR_APIFY_TOKEN>` and `Content-Type: application/json`.

---

## Scenario 1: Weekly Competitor Google Ads Alerts → Slack

- **Actor:** [kiosklabs/google-ads-transparency-scraper](https://apify.com/kiosklabs/google-ads-transparency-scraper?utm_source=github&utm_medium=make-guide&utm_campaign=kiosklabs-google-ads) (`tsdhsrhZaEXwJh6uQ`)
- **Pricing:** Flat `$1.50 / 1,000 ads` all-inclusive (`includeCreativeDetails: true` included at zero extra fee)
- **Trigger:** Make Schedule — Every Monday at `09:00`

### Module Chain
1. **Apify → Run an Actor**
   - Actor ID: `tsdhsrhZaEXwJh6uQ`
   - Memory: `512 MB`
   - Run synchronously: `Yes`
   - Input JSON:
     ```json
     {
       "domains": ["hubspot.com", "klaviyo.com"],
       "region": "US",
       "maxAdsPerTarget": 25,
       "includeCreativeDetails": true,
       "analyzeLandingPage": false,
       "onlyNewAds": true,
       "monitorStoreName": "make-google-ads-weekly"
     }
     ```
2. **Apify → Get Dataset Items**
   - Dataset ID: `{{1.defaultDatasetId}}`
3. **Router / Filter:** `{{2.adId}}` exists (skips Slack when competitors launched 0 new ads this week)
4. **Slack → Create a Message**
   - Text:
     ```text
     New Google Ad — {{2.advertiserName}} ({{2.format}})
     Domain: {{2.domain}} | Days running: {{2.daysRunning}}
     Landing: {{2.landingPageUrl}}
     Video: {{2.youtubeVideoUrl}}
     Preview: {{2.transparencyUrl}}
     ```

**Estimated monthly cost:** ~4 runs/mo × ~15 new ads/run = 60 ads/mo ≈ **`$0.09/month`**.

---

## Scenario 2: Weekly TikTok Top CTR Winning Hooks → Google Sheets

- **Actor:** [kiosklabs/tiktok-creative-center-scraper](https://apify.com/kiosklabs/tiktok-creative-center-scraper?utm_source=github&utm_medium=make-guide&utm_campaign=kiosklabs-tiktok) (`Oi9mZBilDUzOcKayY`)
- **Pricing:** `$2.00 / 1,000 ads`
- **Trigger:** Make Schedule — Every Friday at `10:00`

### Module Chain
1. **Apify → Run an Actor**
   - Actor ID: `Oi9mZBilDUzOcKayY`
   - Memory: `1024 MB`
   - Run synchronously: `Yes`
   - Input JSON:
     ```json
     {
       "countries": ["US"],
       "period": "7",
       "sortBy": "ctr",
       "maxAdsPerCountry": 15,
       "includeAdDetails": true,
       "analyzeLandingPage": false,
       "onlyNewAds": true,
       "monitorStoreName": "make-tiktok-top-hooks"
     }
     ```
2. **Apify → Get Dataset Items**
   - Dataset ID: `{{1.defaultDatasetId}}`
3. **Filter:** `{{2.ctr}}` greater than `0.02` (or `{{2.objectiveKey}}` equals `campaign_objective_conversion`)
4. **Google Sheets → Add a Row**
   - Columns: `scrapedAt`, `adId`, `brandName`, `adTitle`, `ctr`, `likes`, `durationSeconds`, `videoUrl`, `landingPageUrl`

**Estimated monthly cost:** ~4 runs/mo × ~10 new ads/run = 40 ads/mo ≈ **`$0.08/month`**.

---

## Scenario 3: Daily Shopify Competitor 1–2★ Churn Leads → Slack / HubSpot

- **Actor:** [kiosklabs/shopify-app-store-scraper](https://apify.com/kiosklabs/shopify-app-store-scraper?utm_source=github&utm_medium=make-guide&utm_campaign=kiosklabs-shopify) (`K8dbxvC63ovXWi6wk`)
- **Pricing:** `$0.50 / 1,000 reviews` (512 MB lightweight HTTP mode)
- **Trigger:** Make Schedule — Daily at `09:00`

### Module Chain
1. **Apify → Run an Actor**
   - Actor ID: `K8dbxvC63ovXWi6wk`
   - Memory: `512 MB`
   - Run synchronously: `Yes`
   - Input JSON:
     ```json
     {
       "apps": ["klaviyo-email-marketing", "omnisend"],
       "includeAppDetails": false,
       "includeReviews": true,
       "maxReviewsPerApp": 10,
       "reviewStarFilter": "churn_1_to_2",
       "reviewSort": "newest",
       "enrichDeveloperContacts": false
     }
     ```
2. **Apify → Get Dataset Items**
   - Dataset ID: `{{1.defaultDatasetId}}`
3. **Filter:** `{{2.isChurnCandidate}}` equals `true`
4. **Slack → Create a Message** (or **HubSpot / Pipedrive → Create a Note / Lead**)
   - Text:
     ```text
     Churn Lead on {{2.appName}} ({{2.rating}}★ — {{2.reviewDate}})
     Merchant: {{2.merchantName}} ({{2.merchantCountry}}) | Tenure: {{2.tenureText}}
     Signals: {{join(2.churnSignals; ", ")}}
     Quote: {{2.reviewBody}}
     Link: {{2.reviewsPageUrl}}
     ```

**Estimated monthly cost:** 30 runs/mo × 20 reviews/run = 600 reviews/mo ≈ **`$0.30/month`**.

---

## Troubleshooting Tips
- If a run takes longer than Make's HTTP timeout (40s on some plans), use **Apify → Run an Actor** (`Wait for finish: No`) combined with an **Apify Webhook** (`ACTOR.RUN.SUCCEEDED`) pointing to a Make **Custom Webhook** trigger.
- Always keep `onlyNewAds: true` on scheduled Google Ads and TikTok runs so Make operations and Apify credits are spent only on net-new creatives.
