# Compare TikTok Creative Center Top Ads in Google Sheets

1. Import tiktok-weekly-comparison.n8n.json into n8n. Keep it inactive and run **Run offline example**. Preview shows two fictional ads after removing one duplicate. One CTR changes from 0.06 to 0.09. The other has no earlier observation.
2. Import Weekly.csv into a blank Google Sheets tab named Weekly. Keep the header in row 1. Connect both Sheets nodes to the same document and tab, replacing YOUR_GOOGLE_SPREADSHEET_ID. Confirm the matching column is rowKey and cell format is RAW.
3. In Sample Top Ads use an n8n Header Auth credential named Authorization with value Bearer followed by a space and your Apify token. Keep the token out of the workflow JSON.
4. Review [Apify charges](https://apify.com/kiosklabs/tiktok-creative-center-scraper) and your n8n timezone before activating the Friday 10 am schedule. Each run requests up to 20 US ads ranked by CTR over seven days. Repeat results may be billed. Landing page analysis is off.
5. Check the first scheduled run in Sheets. The first week establishes a baseline. Later runs compare each ad to its latest earlier observation for the same country, window and ranking. Keep onlyNewAds off. Use a new tab if you change objective or industry filters.

Weeks start Monday UTC. Running twice in a week updates matching rows and leaves previously sampled ads in place. Avoid overlapping runs. Preserve the raw numeric CTR and ISO week columns. Missing values remain blank. A first observation does not establish a launch date. Destination hosts may belong to intermediaries. Video links may expire.
