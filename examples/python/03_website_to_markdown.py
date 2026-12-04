"""Turn the first pages of a website into markdown for a RAG pipeline.

Run: APIFY_TOKEN=... python 03_website_to_markdown.py
"""
import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run = client.actor("opstoolkit/website-to-markdown-rag").call(
    run_input={
        "startUrls": [{"url": "https://crawlee.dev"}],
        "maxPages": 5,
        "outputMode": "pages",
    }
)

for page in client.dataset(run["defaultDatasetId"]).iterate_items():
    print(page["url"], "|", page.get("wordCount"), "words |", page.get("chunkCount"), "chunks")
