# KioskLabs — Demo Video Scripts, Community Playbook & Channel UTM Matrix

Zero-ad-spend organic acquisition kit for KioskLabs' three priority Apify Actors:
1. `kiosklabs/google-ads-transparency-scraper`
2. `kiosklabs/tiktok-creative-center-scraper`
3. `kiosklabs/shopify-app-store-scraper`

---

## 1. Per-Channel UTM Tracking Matrix

Use dedicated UTM parameters on every channel so visits and conversions can be separated in Apify Console Analytics → Referrers / Campaigns:

| Channel | `utm_source` | `utm_medium` | Example URL (Google Ads) |
| :--- | :--- | :--- | :--- |
| GitHub README | `github` | `readme` | `https://apify.com/kiosklabs/google-ads-transparency-scraper?utm_source=github&utm_medium=readme&utm_campaign=kiosklabs-google-ads` |
| n8n Workflow Template | `n8n` | `template` | `https://apify.com/kiosklabs/google-ads-transparency-scraper?utm_source=n8n&utm_medium=template&utm_campaign=kiosklabs-google-ads` |
| Make.com Guide | `make` | `guide` | `https://apify.com/kiosklabs/google-ads-transparency-scraper?utm_source=make&utm_medium=guide&utm_campaign=kiosklabs-google-ads` |
| YouTube / Loom Demo | `youtube` | `demo-video` | `https://apify.com/kiosklabs/google-ads-transparency-scraper?utm_source=youtube&utm_medium=demo-video&utm_campaign=kiosklabs-google-ads` |
| Reddit (`r/PPC`, `r/n8n`, `r/shopifyAppDev`) | `reddit` | `community-post` | `https://apify.com/kiosklabs/google-ads-transparency-scraper?utm_source=reddit&utm_medium=community-post&utm_campaign=kiosklabs-google-ads` |
| IndieHackers / Dev.to / X | `indiehackers` / `devto` / `x` | `article` / `post` | `https://apify.com/kiosklabs/google-ads-transparency-scraper?utm_source=devto&utm_medium=article&utm_campaign=kiosklabs-google-ads` |

Replace `google-ads-transparency-scraper` and `kiosklabs-google-ads` with `tiktok-creative-center-scraper` (`kiosklabs-tiktok`) or `shopify-app-store-scraper` (`kiosklabs-shopify`) for the other two Actors.

---

## 2. 60-Second Demo Video Scripts (Screen Recording — Loom / YouTube Shorts / Apify Store README)

### Video 1: Google Ads Transparency Weekly Competitor Alerts (55s)
- **0:00–0:08 (Hook):** "Want a Slack alert every time a competitor launches a new Google Search or unlisted YouTube ad — for $0.09/month?"
- **0:08–0:22 (Input Setup):** Screen recording of Apify Console → `kiosklabs/google-ads-transparency-scraper`. Enter `domains: ["hubspot.com"]`, `includeCreativeDetails: true`, `onlyNewAds: true`. Highlight the flat `$1.50 / 1,000 ads` all-inclusive rate.
- **0:22–0:40 (Output Walkthrough):** Run completes in ~17s on 512 MB RAM. Show dataset JSON/Table: `advertiserName`, `format`, `daysRunning`, decoded `youtubeVideoUrl`, `landingPageUrl`, `adCopySnippets`.
- **0:40–0:55 (Automation CTA):** Show n8n workflow import URL (`google-ads-competitor-funnel-spy.n8n.json`) + weekly Schedule trigger. Link in description with `utm_source=youtube`.

### Video 2: TikTok Creative Center Top CTR Hooks to Google Sheets (55s)
- **0:00–0:08 (Hook):** "Stop manually scrolling TikTok Creative Center for winning hooks. Export top CTR ads + direct MP4 URLs into Google Sheets automatically."
- **0:08–0:22 (Input Setup):** Screen recording of `kiosklabs/tiktok-creative-center-scraper`. Select `countries: ["US"]`, `period: "7"`, `sortBy: "ctr"`, `onlyNewAds: true`.
- **0:22–0:40 (Output Walkthrough):** Run finishes in ~20s. Show CTR, likes, shares, duration, landing URL, and direct playable MP4 `videoUrl`.
- **0:40–0:55 (Automation CTA):** Show Google Sheets rows auto-appended via n8n/Make. Link in description with `utm_source=youtube`.

### Video 3: Shopify App Store 1–2★ Churn Leads to Slack (50s)
- **0:00–0:08 (Hook):** "Shopify app founders: every day, merchants leave 1-star reviews on your competitors saying they are switching. Here's how to catch them in Slack in 5 seconds."
- **0:08–0:22 (Input Setup):** Screen recording of `kiosklabs/shopify-app-store-scraper`. Enter `apps: ["klaviyo-email-marketing"]`, `reviewStarFilter: "churn_1_to_2"`, `includeAppDetails: false`.
- **0:22–0:38 (Output Walkthrough):** Run completes in 4.2s on 512 MB RAM (`$0.50/1K` reviews). Show `merchantName`, `merchantCountry`, `tenureText`, `churnSignals`, and `reviewBody`.
- **0:38–0:50 (Automation CTA):** Show Slack `#churn-leads` alert via n8n/Make. Link in description with `utm_source=youtube`.

---

## 3. Value-First Community Sharing Outlines (No Spam, No Fake Reviews)

Share only where self-promotion or open-source workflow sharing is allowed by community rules, leading with the **free open-source n8n JSON + Python/Node code**:

1. **n8n Community (`community.n8n.io` → Built with n8n) & `r/n8n`:**
   - Angle: Share the open-source MIT repo with 5 import-ready JSON workflows, explaining the stateful `onlyNewAds` pattern so scheduled runs don't re-post duplicate Slack alerts.
2. **Make.com Community (`community.make.com` → Showcase):**
   - Angle: Walk through the 4-module Apify → Filter → Slack/Sheets pattern with webhook fallback for long runs.
3. **`r/PPC` & `r/adops` (Google Ads / TikTok):**
   - Angle: Technical breakdown of how Google Ads Transparency Center RPC pagination and unlisted YouTube IDs work + free Python script to track competitor creative launches weekly.
4. **`r/shopifyAppDev` & Shopify Partners Communities:**
   - Angle: Share the open-source churn-signal monitoring script (`shopify_churn_leads.py`) for tracking competitor 1–2★ reviews and feature gaps.
5. **Dev.to / Hashnode (Google Organic SEO):**
   - Publish 3 tutorials targeting long-tail search intent:
     - *"How to Monitor Competitor Google Ads Automatically with Python & n8n (Transparency Center API)"*
     - *"How to Export TikTok Creative Center Top CTR Ads & MP4 URLs to Google Sheets"*
     - *"How to Track Competitor Shopify App 1-Star Reviews in Slack (Automated Churn Monitoring)"*
