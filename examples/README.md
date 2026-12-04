# Examples

Five Actors, called with the official Apify client. Each file is one short script you can run as it is.

You need an Apify account and an API token (Apify Console, Settings, API and integrations). Set it as `APIFY_TOKEN`. Running an Actor costs what its Store page says. The scripts use small limits, so a test run should cost a few cents at most.

| Script | Actor | What it does |
|---|---|---|
| `01` | [local-business-leads](https://apify.com/opstoolkit/local-business-leads) | Dentists in Beirut with a phone number |
| `02` | [email-syntax-mx-validator](https://apify.com/opstoolkit/email-syntax-mx-validator) | A verdict per email address |
| `03` | [website-to-markdown-rag](https://apify.com/opstoolkit/website-to-markdown-rag) | The first 5 pages of a site as markdown |
| `04` | [site-seo-link-audit](https://apify.com/opstoolkit/site-seo-link-audit) | SEO and broken-link audit of 10 pages |
| `05` | [product-price-monitor](https://apify.com/opstoolkit/product-price-monitor) | Price, and the change since the last run |

## Python

```bash
cd python
pip install -r requirements.txt
export APIFY_TOKEN=your_token      # PowerShell: $env:APIFY_TOKEN="your_token"
python 01_local_business_leads.py
```

## JavaScript (Node 18 or newer)

```bash
cd javascript
npm install
export APIFY_TOKEN=your_token
node 01-local-business-leads.mjs
```

Input field names come from each Actor's input schema. The Input tab on the Actor's Store page lists every field with its default.
