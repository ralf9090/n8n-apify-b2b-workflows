---
title: How to Track Competitor Shopify App 1-2 Star Churn Reviews in Slack Automatically
published: true
description: Monitor Shopify App Store 1-star and 2-star competitor reviews daily in 4 seconds on 512 MB HTTP compute ($0.50/1K reviews) with n8n, Make.com, or Python.
tags: shopify, saas, n8n, automation
canonical_url: https://ralf9090.github.io/n8n-apify-b2b-workflows/shopify-app-store-churn-reviews-guide.html
---

If you build a Shopify app, your highest-signal product research and competitive intelligence is already public: merchants leaving 1-star and 2-star reviews on competing Shopify App Store listings describing pricing hikes, missing features, or broken support.

Here is how to turn those public reviews into a daily Slack digest that runs in **~4 seconds on 512 MB HTTP compute** at **`$0.50 / 1,000 reviews`**.

## Reviews-Only Mode (Zero Wasted Events)
By setting `includeAppDetails: false`, `includeReviews: true`, and `reviewStarFilter: "churn_1_to_2"`, [KioskLabs Shopify App Store Scraper](https://apify.com/kiosklabs/shopify-app-store-scraper?utm_source=devto&utm_medium=article&utm_campaign=kiosklabs-shopify) only fetches newest 1–2★ reviews and automatically flags `isChurnCandidate: true` along with extracted `churnSignals`, merchant store name, country, and app tenure.

```bash
curl -X POST "https://api.apify.com/v2/acts/K8dbxvC63ovXWi6wk/run-sync-get-dataset-items?memory=512" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "apps": ["klaviyo-email-marketing", "omnisend"],
    "includeAppDetails": false,
    "includeReviews": true,
    "maxReviewsPerApp": 10,
    "reviewStarFilter": "churn_1_to_2",
    "reviewSort": "newest",
    "enrichDeveloperContacts": false
  }'
```

## 1-Click n8n & Make.com Templates (MIT License)
- **n8n Import URL:** `https://raw.githubusercontent.com/ralf9090/n8n-apify-b2b-workflows/main/workflows/shopify-competitor-churn-leads-slack.n8n.json`
- **Make.com Blueprint:** `https://raw.githubusercontent.com/ralf9090/n8n-apify-b2b-workflows/main/make-com/blueprints/shopify-churn-leads-slack.blueprint.json`
- **Apify MCP (Claude / Cursor):** `https://mcp.apify.com/?actors=kiosklabs/shopify-app-store-scraper`

Full guide: [Shopify App Store Churn Reviews Technical Guide](https://ralf9090.github.io/n8n-apify-b2b-workflows/shopify-app-store-churn-reviews-guide.html).
