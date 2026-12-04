# n8n workflows

Six workflows that chain our Actors. Each file is a complete n8n workflow you can import.

They call Apify with n8n's HTTP Request node and the `run-sync-get-dataset-items` endpoint: n8n sends the Actor's input, waits for the run to finish, and gets the result rows back in the same call. That keeps the files free of extra installs. If you prefer Apify's own n8n node, replace the HTTP Request nodes with it and paste the same JSON input.

## The workflows

| File | Flow | Ends in |
|---|---|---|
| `01-local-business-leads-to-sheet.json` | [local-business-leads](https://apify.com/opstoolkit/local-business-leads) then [dataset-cleaner](https://apify.com/opstoolkit/dataset-cleaner) | Google Sheets |
| `02-website-to-markdown-then-structured-extract.json` | [website-to-markdown-rag](https://apify.com/opstoolkit/website-to-markdown-rag) then [ai-structured-extractor](https://apify.com/opstoolkit/ai-structured-extractor) | One row per page |
| `03-sitemap-urls-then-seo-audit.json` | [sitemap-url-extractor](https://apify.com/opstoolkit/sitemap-url-extractor) then [site-seo-link-audit](https://apify.com/opstoolkit/site-seo-link-audit) | Google Sheets |
| `04-daily-new-jobs-to-slack.json` | [ats-jobs-feed](https://apify.com/opstoolkit/ats-jobs-feed), every day at 8 | Slack message |
| `05-product-price-drop-alert.json` | [product-price-monitor](https://apify.com/opstoolkit/product-price-monitor), every day at 7 | Email, only on a drop |
| `06-new-blog-posts-to-social-drafts.json` | [feed-extractor](https://apify.com/opstoolkit/feed-extractor) then [ai-marketing-copy-toolkit](https://apify.com/opstoolkit/ai-marketing-copy-toolkit), weekdays at 9 | Google Sheets, for you to review |

## Import steps

1. Get your Apify API token: Apify Console, Settings, API and integrations.
2. In n8n, open Credentials, create a credential of type **Header Auth**. Name it `Apify API token`. Set the header name to `Authorization` and the value to `Bearer YOUR_APIFY_TOKEN`.
3. In n8n, create a new workflow. Open the three-dot menu at the top right and choose **Import from file**. Pick one of the JSON files.
4. The imported nodes show a warning triangle because credential IDs in the file are placeholders. Open each HTTP Request node and select your `Apify API token` credential. Do the same for the Google Sheets, Slack or SMTP node if the workflow has one.
5. Read the yellow note on the canvas. It lists what to change: the search, the spreadsheet ID, the channel ID, the email addresses.
6. Click **Execute workflow** once and check the output of each node before you switch on the schedule. Scheduled workflows are imported switched off.

## What it looks like on the canvas

A row of boxes from left to right, joined by lines. The first box is the trigger: a manual button, or a clock for scheduled flows. The next box is an HTTP Request node named after the Actor's job, for example "Find businesses". A small Code node sits between Actors to reshape rows, and the last box is the destination (Google Sheets, Slack or Email). A yellow sticky note above the first box holds the setup notes.

## Things to know

- **Run time limit.** The synchronous endpoint waits up to 300 seconds. The workflows are sized to finish inside that. For bigger jobs, start the run with the plain `/runs` endpoint and fetch the dataset when it ends, or use a webhook.
- **Costs.** You pay Apify per use at each Actor's Store price. Workflows 02 and 06 also use an AI model, billed to your Apify account. Start with the small limits in the files.
- **Input names.** Every field in the request bodies is an input field from that Actor's input schema. If you add options, check the Input tab on the Actor's Store page for the exact names.
- **Memory.** `ats-jobs-feed` (`monitorName`), `product-price-monitor` (`historyStore`) and `feed-extractor` (`stateStore`) remember earlier runs under the name you give them. Use a different name for each separate watch list. The first run has nothing to compare with, so the price alert starts on the second run.
- **Empty runs.** When there is nothing to report, a Code node returns no items and the workflow stops there. No empty message is sent.
