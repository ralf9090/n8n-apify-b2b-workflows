# Compare weekly Google Ads with Apify and Google Sheets, then alert Slack and email

## Who this helps

PPC teams can track changes across a shortlist of competitors without reading every creative every Monday. A Slack summary highlights changes. Email carries a longer report with sample copy and available video or Transparency Center links.

[Watch the 96-second setup tutorial](https://youtu.be/r2p0LfxuQ6U)

## Try the offline example

Import `google-ads-competitor-funnel-spy.n8n.json` into n8n and keep the workflow inactive. Run **Run offline example**. Inspect **Preview**. Alpha has one new video, one repeated text ad and one duplicate filtered out. Beta establishes a first baseline. Gamma simulates an unavailable service. This route never sends a message or writes history.

## Connect real accounts

Before scheduling the weekly report, [check advertiser IDs in a sample export](https://ralf9090.github.io/n8n-apify-b2b-workflows/google-ads-advertiser-check.html?utm_source=n8n&utm_medium=guide&utm_campaign=advertiser-check). If a domain returns multiple accounts, confirm which ones belong in your competitor report.

1. Import `Watchlist.csv` into Google Sheets. Name the tab **Watchlist** and keep the headers `domain`, `region` and `enabled`. Replace sample rows. Connect **Read Watchlist** to the spreadsheet. Use bare domains, two-letter regions such as US or GB and TRUE/FALSE. Empty region defaults to US. Blank enabled means active.
2. Create a Header Auth credential for **Sample ads by domain**. Use `Authorization` and `Bearer YOUR_APIFY_TOKEN`. Keep secrets in credentials. Review [Apify pricing](https://apify.com/kiosklabs/google-ads-transparency-scraper). One request per distinct enabled domain and region retrieves up to 20 ads, including repeats. Ten pairs can request up to 200 results per scheduled run. Repeated results can incur charges.
3. Leave **Optional OpenAI analysis** disabled for a rules-only digest. If enabled, use a separate OpenAI Header Auth credential. Up to three new examples per pair, including ad text, domain, region, format and days running, go to OpenAI. Check data permissions and cost first. Treat generated analysis as a hypothesis.
4. Connect Slack, replace the sample channel ID, configure SMTP and replace both example addresses. Test with a private destination. Review the timezone and Monday 09:00 schedule before publishing. Scheduled executions access live services. Avoid overlaps.
5. Check Executions after each run. Sheets errors and invalid rows stop before Apify. Empty or failed ad samples keep history and add a warning. If both deliveries succeed, valid samples advance. Check Slack before retrying after an email failure. A retry may post twice. Configure an n8n error workflow if delivery failures need separate alerts.

## How to interpret the report

A first successful sample sets a baseline. Creative identity combines advertiser ID and creative ID within a domain and region. A repeat appears in the last valid sample. A returning creative was seen earlier but missed the last sample. New means absent from retained history. Disappearance from the sample does not establish that an ad stopped. For example, a small or partial sample can miss a running creative.

The workflow keeps the latest sample and up to 500 distinct identities per pair for up to 50 pairs in workflow static data. Old entries can age out. Dates use UTC. History is local to the workflow. [n8n static data](https://docs.n8n.io/code/cookbook/builtin/get-workflow-static-data/) is experimental and persists on successful production executions. Manual previews are isolated.

## Review notes

This revision adds multi-domain tracking, historical comparisons, per-target failure handling, optional AI analysis, two delivery channels and a credential-free demo. KioskLabs publishes the linked paid Actor. Import and offline execution were tested locally on n8n 2.50.20. External services were simulated for the delivery test. Live credentials, scheduling and persistence across production runs remain unverified.
