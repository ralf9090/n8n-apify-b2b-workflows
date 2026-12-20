#!/usr/bin/env python3
"""
KioskLabs — Google Ads Transparency Scraper (Python Example)
Actor: https://apify.com/kiosklabs/google-ads-transparency-scraper?utm_source=github&utm_medium=python-example&utm_campaign=kiosklabs-google-ads

Zero external dependencies (uses Python stdlib).
Usage:
    export APIFY_TOKEN="apify_api_..."
    python3 google_ads_monitor.py hubspot.com klaviyo.com
"""

import json
import os
import sys
import urllib.request

ACTOR_ID = "tsdhsrhZaEXwJh6uQ"


def fetch_new_google_ads(domains: list[str], region: str = "US", max_ads: int = 20) -> list[dict]:
    token = os.environ.get("APIFY_TOKEN")
    if not token:
        raise SystemExit("Set APIFY_TOKEN environment variable first.")

    url = f"https://api.apify.com/v2/acts/{ACTOR_ID}/run-sync-get-dataset-items?memory=512"
    payload = {
        "domains": domains,
        "region": region,
        "maxAdsPerTarget": max_ads,
        "includeCreativeDetails": True,  # Included in flat $1.50/1K rate
        "analyzeLandingPage": False,
        "onlyNewAds": True,
        "monitorStoreName": "python-google-ads-monitor",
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
    targets = sys.argv[1:] or ["hubspot.com"]
    ads = fetch_new_google_ads(targets)
    print(f"Found {len(ads)} new Google ads for {', '.join(targets)}:")
    for ad in ads[:10]:
        print(
            f"- [{ad.get('format')}] {ad.get('advertiserName')} | "
            f"days={ad.get('daysRunning')} | "
            f"landing={ad.get('landingPageUrl') or ad.get('transparencyUrl')}"
        )
