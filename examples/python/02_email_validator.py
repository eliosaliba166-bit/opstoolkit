"""Check a few email addresses for syntax, MX records, disposable domains and typos.

Run: APIFY_TOKEN=... python 02_email_validator.py
"""
import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run = client.actor("opstoolkit/email-syntax-mx-validator").call(
    run_input={
        "emails": ["info@apify.com", "someone@gmial.com", "not-an-email"],
        "flagRoleAccounts": True,
    }
)

for row in client.dataset(run["defaultDatasetId"]).iterate_items():
    print(row["email"], "->", row["status"], row.get("reason", ""))
