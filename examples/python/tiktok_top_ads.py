#!/usr/bin/env python3
"""
KioskLabs — TikTok Creative Center Top Ads Scraper (Python Example)
Actor: https://apify.com/kiosklabs/tiktok-creative-center-scraper?utm_source=github&utm_medium=python-example&utm_campaign=kiosklabs-tiktok

Zero external dependencies (uses Python stdlib).
Usage:
    export APIFY_TOKEN="apify_api_..."
    python3 tiktok_top_ads.py US 10
"""

import json
import os
import sys
import urllib.request

ACTOR_ID = "Oi9mZBilDUzOcKayY"


def fetch_tiktok_top_ads(country: str = "US", max_ads: int = 10) -> list[dict]:
    token = os.environ.get("APIFY_TOKEN")
    if not token:
        raise SystemExit("Set APIFY_TOKEN environment variable first.")

    url = f"https://api.apify.com/v2/acts/{ACTOR_ID}/run-sync-get-dataset-items?memory=1024"
    payload = {
        "countries": [country],
        "period": "7",
        "sortBy": "ctr",
        "maxAdsPerCountry": max_ads,
        "includeAdDetails": True,
        "analyzeLandingPage": False,
        "onlyNewAds": True,
        "monitorStoreName": f"python-tiktok-{country.lower()}",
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
    with urllib.request.urlopen(req, timeout=240) as resp:
        return json.loads(resp.read().decode("utf-8"))


if __name__ == "__main__":
    country = sys.argv[1] if len(sys.argv) > 1 else "US"
    limit = int(sys.argv[2]) if len(sys.argv) > 2 else 10
    ads = fetch_tiktok_top_ads(country, limit)
    print(f"Found {len(ads)} new TikTok Top Ads ({country}):")
    for ad in ads[:10]:
        print(
            f"- {ad.get('brandName') or 'Unknown'} | CTR={ad.get('ctr')} | "
            f"likes={ad.get('likes')} | mp4={ad.get('videoUrl')}"
        )
