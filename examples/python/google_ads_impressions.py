"""Review a KioskLabs JSON export offline. No credentials or network access."""
import json
import sys
from collections import Counter


def summarize(rows):
    seen, groups = set(), Counter()
    for row in rows:
        if row.get("recordType") != "AD_CREATIVE":
            continue
        owner, market, ad = (row.get(k) for k in ("advertiserId", "region", "creativeId"))
        key = (owner, market, ad)
        if not all(key) or key in seen:
            continue
        seen.add(key)
        lo, hi = row.get("impressionsMin"), row.get("impressionsMax")
        label = "unavailable"
        if type(lo) is int and type(hi) is int and 0 <= lo < hi:
            label = f"{lo:,}–{hi:,}"
        groups[owner, market, label] += 1
    return [{"advertiserId": owner, "country": market, "impressionRange": label, "creatives": n}
            for (owner, market, label), n in sorted(groups.items())]


if __name__ == "__main__":
    with open(sys.argv[1], encoding="utf-8-sig") as source:
        print(json.dumps(summarize(json.load(source)), indent=2, ensure_ascii=False))
