#!/usr/bin/env python3
"""
KioskLabs — Shopify App Store Scraper (1-2 Star Churn Leads, Python Example)
Actor: https://apify.com/kiosklabs/shopify-app-store-scraper?utm_source=github&utm_medium=python-example&utm_campaign=kiosklabs-shopify

Zero external dependencies (uses Python stdlib).
Usage:
    export APIFY_TOKEN="apify_api_..."
    python3 shopify_churn_leads.py klaviyo-email-marketing
"""

import json
import os
import sys
import urllib.request

ACTOR_ID = "K8dbxvC63ovXWi6wk"


def fetch_churn_leads(app_slugs: list[str], max_reviews: int = 15) -> list[dict]:
    token = os.environ.get("APIFY_TOKEN")
    if not token:
        raise SystemExit("Set APIFY_TOKEN environment variable first.")

    url = f"https://api.apify.com/v2/acts/{ACTOR_ID}/run-sync-get-dataset-items?memory=512"
    payload = {
        "apps": app_slugs,
        "includeAppDetails": False,
        "includeReviews": True,
        "maxReviewsPerApp": max_reviews,
        "reviewStarFilter": "churn_1_to_2",
        "reviewSort": "newest",
        "enrichDeveloperContacts": False,
    }
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        method="POST",
        headers={
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json",
        },
    )
    with urllib.request.urlopen(req, timeout=180) as resp:
        return json.loads(resp.read().decode("utf-8"))


if __name__ == "__main__":
    slugs = sys.argv[1:] or ["klaviyo-email-marketing"]
    rows = fetch_churn_leads(slugs)
    churn = [r for r in rows if r.get("isChurnCandidate")]
    print(f"Fetched {len(rows)} 1-2 star reviews ({len(churn)} churn candidates):")
    for r in churn[:10]:
        print(
            f"- [{r.get('rating')}★] {r.get('merchantName')} ({r.get('merchantCountry')}) | "
            f"signals={','.join(r.get('churnSignals') or [])} | "
            f"date={r.get('reviewDate')}"
        )
