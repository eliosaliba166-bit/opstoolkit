"""Find dentists in Beirut that have a phone number.

Run: APIFY_TOKEN=... python 01_local_business_leads.py
"""
import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run = client.actor("opstoolkit/local-business-leads").call(
    run_input={
        "categories": ["dentist"],
        "location": "Beirut",
        "mode": "leads",
        "maxResults": 20,
        "requirePhone": True,
    }
)

for lead in client.dataset(run["defaultDatasetId"]).iterate_items():
    print(lead["name"], "|", lead.get("phone"), "|", lead.get("website"))
