"""Check two product pages and print any price change since the last run.

Run it twice to see changes: the first run only stores the prices.

Run: APIFY_TOKEN=... python 05_product_price_monitor.py
"""
import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run = client.actor("opstoolkit/product-price-monitor").call(
    run_input={
        "urls": [
            "https://web-scraping.dev/product/1",
            "https://web-scraping.dev/product/2",
        ],
        "historyStore": "example-price-watch",
        "dropThresholdPercent": 5,
    }
)

for product in client.dataset(run["defaultDatasetId"]).iterate_items():
    if product.get("status") != "ok":
        print(product["url"], "->", product.get("status"), product.get("reason", ""))
        continue
    print(product["name"], product["price"], product["currency"], "| alert:", product.get("alert") or "none")
