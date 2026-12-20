#!/usr/bin/env node
/**
 * KioskLabs — TikTok Creative Center Top Ads Scraper (Node.js 18+ Example)
 * Actor: https://apify.com/kiosklabs/tiktok-creative-center-scraper?utm_source=github&utm_medium=node-example&utm_campaign=kiosklabs-tiktok
 *
 * Zero dependencies (uses built-in fetch).
 * Usage:
 *   APIFY_TOKEN="apify_api_..." node tiktok-top-ads.mjs US 10
 */

const ACTOR_ID = 'Oi9mZBilDUzOcKayY';
const token = process.env.APIFY_TOKEN;
if (!token) {
  console.error('Set APIFY_TOKEN environment variable first.');
  process.exit(1);
}

const country = process.argv[2] || 'US';
const maxAds = Number(process.argv[3] || 10);

const res = await fetch(
  `https://api.apify.com/v2/acts/${ACTOR_ID}/run-sync-get-dataset-items?memory=1024`,
  {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      countries: [country],
      period: '7',
      sortBy: 'ctr',
      maxAdsPerCountry: maxAds,
      includeAdDetails: true,
      analyzeLandingPage: false,
      onlyNewAds: true,
      monitorStoreName: `node-tiktok-${country.toLowerCase()}`,
    }),
  },
);

if (!res.ok) {
  console.error(`Apify API error: HTTP ${res.status}`, await res.text());
  process.exit(1);
}

const ads = await res.json();
console.log(`Found ${ads.length} new TikTok Top Ads (${country}):`);
for (const ad of ads.slice(0, 10)) {
  console.log(
    `- ${ad.brandName || 'Unknown'} | CTR=${ad.ctr} | likes=${ad.likes} | mp4=${ad.videoUrl}`,
  );
}
