---
title: How to Monitor Competitor Google Ads Automatically with Python, n8n & Make (Transparency Center)
published: true
description: Automate weekly competitor Search, Display, and unlisted YouTube ad alerts from Google Ads Transparency Center with stateful onlyNewAds deduplication.
tags: python, n8n, webscraping, marketing
canonical_url: https://ralf9090.github.io/n8n-apify-b2b-workflows/google-ads-transparency-scraper-guide.html
---

Checking Google Ads Transparency Center manually every week does not scale once you track more than two competitors. Worse, most browser-based scrapers spin up heavy 4 GB headless Chrome containers, time out on pagination, and bill you again every week for the exact same ads.

Here is a clean, lightweight architecture that tracks competitor Search, Display, and **unlisted YouTube video ads** on **512 MB HTTP compute**, uses **stateful deduplication (`onlyNewAds: true`)**, and costs roughly **$0.09/month** for weekly alerts.

## Architecture
1. **Trigger:** Weekly cron (n8n, Make.com, or Python cron).
2. **Extraction:** [KioskLabs Google Ads Transparency Scraper](https://apify.com/kiosklabs/google-ads-transparency-scraper?utm_source=devto&utm_medium=article&utm_campaign=kiosklabs-google-ads) (`512 MB`, flat `$1.50 / 1,000 ads` all-inclusive — `includeCreativeDetails: true` has zero extra fee).
3. **Deduplication:** `onlyNewAds: true` + `monitorStoreName` persists seen creative IDs in an Apify Key-Value Store so repeat runs only return brand-new ads.
4. **Delivery:** Single Slack digest or Google Sheets append.

## Zero-Dependency Python Script

```python
import json, os, sys, urllib.request

ACTOR_ID = "tsdhsrhZaEXwJh6uQ"
TOKEN = os.environ["APIFY_TOKEN"]

payload = {
    "domains": sys.argv[1:] or ["hubspot.com"],
    "region": "US",
    "maxAdsPerTarget": 20,
    "includeCreativeDetails": True,
    "analyzeLandingPage": False,
    "onlyNewAds": True,
    "monitorStoreName": "weekly-google-ads-watch",
}

req = urllib.request.Request(
    f"https://api.apify.com/v2/acts/{ACTOR_ID}/run-sync-get-dataset-items?memory=512",
    data=json.dumps(payload).encode("utf-8"),
    method="POST",
    headers={"Authorization": f"Bearer {TOKEN}", "Content-Type": "application/json"},
)

with urllib.request.urlopen(req, timeout=180) as resp:
    ads = json.loads(resp.read().decode("utf-8"))

for ad in ads:
    print(ad.get("advertiserName"), "|", ad.get("format"), "|", ad.get("youtubeVideoUrl") or ad.get("landingPageUrl"))
```

## 1-Click n8n & Make.com Templates (MIT License)
- **n8n Import URL:** `https://raw.githubusercontent.com/ralf9090/n8n-apify-b2b-workflows/main/workflows/google-ads-competitor-funnel-spy.n8n.json`
- **Make.com Blueprint:** `https://raw.githubusercontent.com/ralf9090/n8n-apify-b2b-workflows/main/make-com/blueprints/google-ads-weekly-slack.blueprint.json`
- **Apify MCP (Claude / Cursor):** `https://mcp.apify.com/?actors=kiosklabs/google-ads-transparency-scraper`

Full documentation and JSON output schema: [Google Ads Transparency Technical Guide](https://ralf9090.github.io/n8n-apify-b2b-workflows/google-ads-transparency-scraper-guide.html).
