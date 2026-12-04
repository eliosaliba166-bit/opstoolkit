"""Audit the first 10 pages of a site for SEO problems and broken links.

Run: APIFY_TOKEN=... python 04_seo_link_audit.py
"""
import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run = client.actor("opstoolkit/site-seo-link-audit").call(
    run_input={
        "startUrl": "https://example.com",
        "discovery": "sitemap-then-crawl",
        "maxPages": 10,
        "checkExternalLinks": True,
    }
)

for page in client.dataset(run["defaultDatasetId"]).iterate_items():
    print(page["url"], "|", page.get("issueCount"), "issues |", page.get("brokenLinksCount"), "broken links")
