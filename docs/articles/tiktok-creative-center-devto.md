---
title: How to Auto-Export TikTok Creative Center Top CTR Ads & Direct MP4 URLs to Google Sheets
published: true
description: Build a weekly automated pipeline that pulls high-CTR TikTok Creative Center conversion ads with playable MP4 links into Google Sheets using n8n, Make, or Python.
tags: tiktok, n8n, automation, python
canonical_url: https://ralf9090.github.io/n8n-apify-b2b-workflows/tiktok-creative-center-top-ads-guide.html
---

Creative strategists and paid social teams spend hours scrolling TikTok Creative Center every week just to collect winning hooks into a spreadsheet. You can automate that entire workflow in 5 minutes with stateful deduplication so only net-new winning ads get appended to Google Sheets.

## What You Extract Automatically
- `ctr`, `likes`, `comments`, `shares`, `durationSeconds`, `objectiveKey`
- Direct playable TikTok CDN MP4 `videoUrl` + `landingPageUrl`
- `onlyNewAds: true` + `monitorStoreName` deduplication across scheduled weekly runs

Powered by [KioskLabs TikTok Creative Center Top Ads Scraper](https://apify.com/kiosklabs/tiktok-creative-center-scraper?utm_source=devto&utm_medium=article&utm_campaign=kiosklabs-tiktok) (`$2.00 / 1,000 ads`, fits easily inside Apify's free `$5/mo` starter credit).

## Zero-Dependency Node.js 18+ Script

```javascript
const res = await fetch(
  'https://api.apify.com/v2/acts/Oi9mZBilDUzOcKayY/run-sync-get-dataset-items?memory=1024',
  {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.APIFY_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      countries: ['US'],
      period: '7',
      sortBy: 'ctr',
      maxAdsPerCountry: 15,
      includeAdDetails: true,
      analyzeLandingPage: false,
      onlyNewAds: true,
      monitorStoreName: 'weekly-tiktok-us-ctr',
    }),
  },
);

const ads = await res.json();
for (const ad of ads) {
  console.log({ id: ad.adId, ctr: ad.ctr, likes: ad.likes, mp4: ad.videoUrl });
}
```

## Import-Ready Automation Templates (MIT License)
- **n8n Import URL:** `https://raw.githubusercontent.com/ralf9090/n8n-apify-b2b-workflows/main/workflows/tiktok-winning-hooks-spy.n8n.json`
- **Make.com Blueprint:** `https://raw.githubusercontent.com/ralf9090/n8n-apify-b2b-workflows/main/make-com/blueprints/tiktok-top-ctr-sheets.blueprint.json`
- **Apify MCP (Claude / Cursor):** `https://mcp.apify.com/?actors=kiosklabs/tiktok-creative-center-scraper`

Full guide: [TikTok Creative Center Top Ads Technical Guide](https://ralf9090.github.io/n8n-apify-b2b-workflows/tiktok-creative-center-top-ads-guide.html).
