#!/usr/bin/env node
/**
 * KioskLabs — Google Ads Transparency Scraper (Node.js 18+ Example)
 * Actor: https://apify.com/kiosklabs/google-ads-transparency-scraper?utm_source=github&utm_medium=node-example&utm_campaign=kiosklabs-google-ads
 *
 * Zero dependencies (uses built-in fetch).
 * Usage:
 *   APIFY_TOKEN="apify_api_..." node google-ads-monitor.mjs hubspot.com klaviyo.com
 */

const ACTOR_ID = 'tsdhsrhZaEXwJh6uQ';
const token = process.env.APIFY_TOKEN;
if (!token) {
  console.error('Set APIFY_TOKEN environment variable first.');
  process.exit(1);
}

const domains = process.argv.slice(2);
const targets = domains.length > 0 ? domains : ['hubspot.com'];

const res = await fetch(
  `https://api.apify.com/v2/acts/${ACTOR_ID}/run-sync-get-dataset-items?memory=512`,
  {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      domains: targets,
      region: 'US',
      maxAdsPerTarget: 20,
      includeCreativeDetails: true, // Included in flat $1.50/1K rate
      analyzeLandingPage: false,
      onlyNewAds: true,
      monitorStoreName: 'node-google-ads-monitor',
    }),
  },
);

if (!res.ok) {
  console.error(`Apify API error: HTTP ${res.status}`, await res.text());
  process.exit(1);
}

const ads = await res.json();
console.log(`Found ${ads.length} new Google ads for ${targets.join(', ')}:`);
for (const ad of ads.slice(0, 10)) {
  console.log(
    `- [${ad.format}] ${ad.advertiserName} | days=${ad.daysRunning} | ${ad.landingPageUrl || ad.transparencyUrl}`,
  );
}
