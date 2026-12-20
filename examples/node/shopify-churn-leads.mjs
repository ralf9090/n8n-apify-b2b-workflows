#!/usr/bin/env node
/**
 * KioskLabs — Shopify App Store Scraper (1-2 Star Churn Leads, Node.js 18+ Example)
 * Actor: https://apify.com/kiosklabs/shopify-app-store-scraper?utm_source=github&utm_medium=node-example&utm_campaign=kiosklabs-shopify
 *
 * Zero dependencies (uses built-in fetch).
 * Usage:
 *   APIFY_TOKEN="apify_api_..." node shopify-churn-leads.mjs klaviyo-email-marketing
 */

const ACTOR_ID = 'K8dbxvC63ovXWi6wk';
const token = process.env.APIFY_TOKEN;
if (!token) {
  console.error('Set APIFY_TOKEN environment variable first.');
  process.exit(1);
}

const slugs = process.argv.slice(2);
const apps = slugs.length > 0 ? slugs : ['klaviyo-email-marketing'];

const res = await fetch(
  `https://api.apify.com/v2/acts/${ACTOR_ID}/run-sync-get-dataset-items?memory=512`,
  {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      apps,
      includeAppDetails: false,
      includeReviews: true,
      maxReviewsPerApp: 15,
      reviewStarFilter: 'churn_1_to_2',
      reviewSort: 'newest',
      enrichDeveloperContacts: false,
    }),
  },
);

if (!res.ok) {
  console.error(`Apify API error: HTTP ${res.status}`, await res.text());
  process.exit(1);
}

const rows = await res.json();
const churn = rows.filter((r) => r.isChurnCandidate);
console.log(`Fetched ${rows.length} 1-2 star reviews (${churn.length} churn candidates):`);
for (const r of churn.slice(0, 10)) {
  console.log(
    `- [${r.rating}★] ${r.merchantName} (${r.merchantCountry}) | signals=${(r.churnSignals || []).join(',')} | ${r.reviewDate}`,
  );
}
