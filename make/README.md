# Make scenario blueprints

Three Make (Integromat) scenarios. Each blueprint is a JSON file you can import into a new scenario.

| File | Flow | Ends in |
|---|---|---|
| `01-local-business-leads-to-sheet.blueprint.json` | [local-business-leads](https://apify.com/opstoolkit/local-business-leads) then [dataset-cleaner](https://apify.com/opstoolkit/dataset-cleaner) | Google Sheets rows |
| `02-daily-new-jobs-to-slack.blueprint.json` | [ats-jobs-feed](https://apify.com/opstoolkit/ats-jobs-feed) | Slack message |
| `03-product-price-drop-alert.blueprint.json` | [product-price-monitor](https://apify.com/opstoolkit/product-price-monitor) | Email, only on a drop |

## Why HTTP modules and not the Apify app

Make has an official Apify app, but I could not confirm its internal module names from public docs, and a blueprint with a wrong module name will not import. So the Apify calls use Make's built-in **HTTP > Make a request** module against the Apify API (`run-sync-get-dataset-items`). That always imports. The Google Sheets, Slack and Email modules are standard Make apps, but I wrote these blueprints by hand and have not run them inside Make. If Make refuses one of those modules on import, add the same module from the module list and copy the field values from the blueprint.

If you prefer the Apify app, replace each HTTP module with **Apify > Run an Actor**, set the Actor to `opstoolkit/<name>`, turn on **Run synchronously**, paste the same JSON as the input, and add **Apify > Get Dataset Items** after it.

## Import steps

1. In Make, create a new scenario.
2. Click the three dots at the bottom of the canvas, choose **Import Blueprint**, and select one of the JSON files.
3. Open each HTTP module. In the headers, replace `YOUR_APIFY_TOKEN` in `Authorization: Bearer YOUR_APIFY_TOKEN` with your Apify API token (Apify Console, Settings, API and integrations). For anything beyond a test, store the token in a Make custom variable instead of the module.
4. Open the last module (Google Sheets, Slack or Email) and connect your account. Replace `YOUR_SPREADSHEET_ID`, `YOUR_CHANNEL_ID` or the email address.
5. Run the scenario once with **Run once** and check the output bubbles on each module.
6. For scenarios 02 and 03, set the schedule on the first module's clock icon (daily is the intended setting), then switch the scenario on.

## What it looks like on the canvas

Circles joined left to right. Scenario 01 has four: an HTTP circle that finds businesses, an HTTP circle that cleans them, an Iterator circle that splits the cleaned list into rows, and a Google Sheets circle that adds each row. Scenarios 02 and 03 have four as well: HTTP, Iterator, a Text aggregator that joins the rows into one message, and the Slack or Email circle. A small funnel icon on a link shows a filter: "Only when there are jobs" in 02, "Only price drops" in 03.

## Things to know

- **Sheet columns.** Scenario 01 writes eight columns in this order: name, category, address, city, country, phone, website, domain. Give your sheet a header row with those names.
- **Raw response.** In scenario 01 the first HTTP module has **Parse response** off on purpose, so `{{1.data}}` is the raw JSON array and goes straight into the cleaner's `rows` field.
- **Time limit.** The synchronous endpoint waits up to 300 seconds, and Make has its own limit per plan. Keep the limits small, or start the run and read the dataset later.
- **Costs.** You pay Apify per use at each Actor's Store price. Start with the small limits in the blueprints.
- **Memory.** `monitorName` (jobs) and `historyStore` (prices) hold what earlier runs saw. The price alert starts on the second run.
