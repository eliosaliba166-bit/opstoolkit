# CreditClaw: instructions for judges

Plan about 10 minutes for a first run. Everything below uses a fresh Jira site; Confluence and Rovo are optional extras. The demo creates fictional data only and can be removed (step 11).

**Five-minute path (Jira only):** Check an SLA now > Try an example > Use these > receipt. Then, optionally, Load demo data > Nimbus Identity receipt (fictional vendor) > Packet > Build claim packet. Confluence, Rovo and MCP are optional.

**What you need:** a Jira Cloud site where you are a **Jira administrator** (CreditClaw creates a demo project and reads project data). Confluence on the same site is optional (it turns the claim packet into a Confluence page; without it the packet lives in the Jira task). Rovo is optional (step 8). A Rovo-enabled site is needed only for the agent bonus check.

## Install

1. Open the **installation link** from the Devpost "Try it out" field. Choose your Jira site and review the consent screen. CreditClaw lists 9 scopes (Jira work and user read, Jira work write, Jira configuration for the demo project, Confluence space and page read, Confluence page write and delete, and personal-data reporting); these are described in SCOPES.md in the repository. If Confluence is not on the site, install on Jira only.
2. After installing, open **Apps > CreditClaw** in Jira. The first open after a quiet period can take up to 20 seconds. If the placeholder is still there after a minute, reload the page once. A placeholder screen shows first; wait for the Overview.

## Five 90-second moments (three need no demo data)

Try these straight after installing, on the empty site, before loading anything.

- **Check (paste to receipt).** A fresh site opens on a **Check an SLA now** button (the Overview shows it as a card once data exists); the tab is also first in the strip. Press **Try an example** (a fictional vendor), then **Use these**. You get the tiers, claim window and outage times with the exact sentence each came from, a nine-step receipt and the claim-by date. Then paste a real SLA paragraph and a status post of your own and type the monthly fee. Whatever it cannot read is shown as not found and no figure is built on it; it never guesses an amount and saves nothing. The text only proposes the outage window(s), the type, the period and the credit base, each with its quote; check them and press **Use these**, and only then does the credit appear. A vague post ("elevated latency") has no default type: you pick Outage or Degraded. Challenge mode tests five edits; receipts fingerprint, refusals show why. Measured counts: STATUS.md (our own wordings). If it cannot read the times, type them as a window row (Add a window) and press Use these.
- **Verify this receipt (90 seconds).** After **Use these** on the example, find **Receipt fingerprint** (12 of 64 characters of a SHA-256 over the confirmed inputs, the calculator version and the result). Press **Copy receipt record**, then **Verify this receipt**, paste it and press **Verify**: Same. Change one character anywhere (for example a 10 in a tier to 11) and press **Verify**: Differs, with the field named. It proves the figure follows from the listed inputs, not that the inputs are true; there is no ledger or signature. The same check runs offline in `tools/verify-receipt.html`.
- **Exposure radar (90 seconds, needs demo data).** After loading the demo, the Overview shows **Exposure radar**: estimated credits still inside their claim window and not yet filed, per vendor, one block per currency (never added together), with the days left. Open a vendor to reach its receipt. A user without access to amounts (Settings, commercial access) does not see it.
- **Same outage, eight public contracts.** Open **Replay**, choose **Same outage, eight contracts** and drag the outage length. Each row applies one vendor's public SLA to the same assumed outage: credit as a percent of the fee, claim window, source link and retrieval date. Rows marked **Check the vendor page** use terms read on 2026-12-06 and not re-read since; two rows are marked re-read on 2026-12-07. Press **Prepare the renewal sheet (CSV)**.
- **The claim finds you (administrator, optional).** In **CreditClaw settings** turn on **When a vendor-outage ticket is resolved, add a suggestion comment** and type a project key. In that project create a ticket titled "AWS DynamoDB outage 05:48 to 08:40 UTC" and move it to Done. Within a minute it has one comment (likely below the commitment, claim-by date, no amounts, nothing sent). Moving it back and forth adds no second comment.

## Load the demo data

3. On the empty first screen (or under Jira settings > Apps > **CreditClaw settings** > Demo data) click **Load demo data** and confirm. It creates a Jira project named "CreditClaw Demo" with the key **CCDEMO**, 14 simulated tickets, 6 fictional vendors and their claims. Keep the page open until the progress bar finishes; if it stops, click **Load demo data** again and it continues where it stopped.
   - **If the key CCDEMO is already taken** by another project on your site, loading stops with the message "A project with key CCDEMO already exists and is not the CreditClaw demo project." Change that project's key (Project settings > Details) or use a fresh site, then click **Load demo data** again. Do not rename the other project to "CreditClaw Demo": CreditClaw would then reuse it and put the demo tickets in it.
   - Demo tickets have no assignee or watchers, but your project's notification scheme still applies.
4. Confirm the **Demo data** chip (or "Simulated") is visible. The Overview should show **$7,500.00 expired**, **$4,200.00 due within 7 days** (Stratus Compute, about 5 days left; 3 to 6 over a weekend) and **$25,750.00 + EUR 1,470.00 open across 4 claims**. The demo sets every deadline from the day you load it, so these figures read the same on any date; the contract clauses quote the same day counts.

## The 60-second loop (outage, receipt, packet, deadline)

5. Under the headline the Overview draws the Nimbus Identity outage windows (ticket, minutes, tier, credit). Click **Open the Nimbus Identity receipt**. The receipt numbers nine steps, from 380 minutes of raw outage to the estimated credit of **$18,750.00** (step 9). Its timeline draws each outage on its own day with the minutes written out (380 in all), then the 60 min of overlap and 30 min of degraded weighting that leave 290 counted (4h 50m), with a Reconciles badge (Needs reconciliation when the figures do not tie). It also shows the quoted contract clause and the deadline with days left. The demo contract says a month is 30 days (43,200 minutes), so the uptime line reads 99.327% on 43,140 eligible minutes (43,200 less 60 minutes of noticed maintenance) whatever day you install; a real vendor entered with calendar months follows its own calendar. All figures are modelled estimates from fictional data; this is not legal advice.
6. Open the **Packet** tab; its **Deadline watch** lists the reminders the daily check posts as comments on the claim task (14, 7, 3, 1 days before; no email). Click **Build claim packet**. CreditClaw creates an internal Jira task in CCDEMO and, if Confluence is connected, a Confluence page in the first global space it can see. Click both links; the page shows a 12-character evidence fingerprint and a checklist. CreditClaw never contacts the vendor: sending the claim stays a human step.
7. Open the **Replay** tab (seven real, public outages on assumed spend, labelled upper bounds; historical, every claim window closed). Switch the company size (small, mid-size, large) and read the AWS case at mid-size ($1,000.00) and large ($5,000.00) side by side. Then open the **Vendors** tab and pick November: Nimbus Identity is below its target. Last, open the **Agent** tab and click **Check the agent tools**. It runs the eight read-only tools (the eighth on a fictional sample text) and compares their totals with the Overview. The **Turn on MCP** card on the same tab has the administrator path (step 9).

## Rovo agent (Best Agents check)

8. Needs Rovo on the site. In Rovo chat pick the **Credit Recovery Agent** (if it is not listed, Rovo is not active on the site; Check the agent tools in step 7 shows what the agent receives). Ask "What is my credit exposure?" (a read-only answer ending in "Based on"). Ask "Build the claim packet for Nimbus Identity, last month": Rovo shows a **confirmation card**; click **Confirm selected** and the answer returns the Confluence and Jira links. Ask "Send the claim to the vendor": the agent refuses. The agent has no admin switch; the exact menu path to open it differs by Rovo version.

## MCP tools (Best app with Atlassian MCP check)

9. **The MCP switch is OFF by default.** A site or organisation administrator turns it on at **Atlassian Administration > Apps > Sites > (your site) > Connected apps > CreditClaw > View app details > Tools**, then enables the CreditClaw tools. MCP is an Atlassian Preview feature; CreditClaw cannot see or change this switch.
10. Connect an MCP client to `https://mcp.atlassian.com/forge/f3630bbe-2bcf-441f-9785-66341304885c` and approve OAuth consent with a licensed user. Example for Claude Code: `claude mcp add --transport http creditclaw https://mcp.atlassian.com/forge/f3630bbe-2bcf-441f-9785-66341304885c`, then authenticate in `/mcp`. Call `get-app-status`, then `get-credit-summary` (it should match the Overview totals). Eight tools exist, all read-only: `check-claim-from-text`, `explain-credit-calculation`, `get-app-status`, `get-credit-summary`, `get-vendor-uptime`, `list-claim-deadlines`, `list-outages-needing-data`, `preview-claim-packet`. If a client sees no CreditClaw tools, the admin switch is still off.

## Clean up

11. Under **CreditClaw settings > Demo data** (administrators; the Overview also offers it while demo data is loaded) click **Remove demo data** and confirm. It deletes the demo vendors, claims, tickets and the demo packet pages (the app reports the counts). The CCDEMO project itself is kept: delete it in Jira project settings if you no longer need it. To remove the app, first click **Export all data** on the same settings page if you want a JSON copy, then uninstall CreditClaw from Atlassian Administration > Apps > Manage apps; Atlassian deletes the app's stored data after uninstall.

## Using your own data instead

Choose **Add first vendor** and enter a contract's terms (a person confirms them). CreditClaw does not detect outages: tag a Jira ticket with the outage window in the issue panel, or use **Needs data** to review suggestions. For real claims, pick the Jira claims project (and optionally a Confluence space) in **CreditClaw settings**.

## What is real

Real: the app, the engine, the Jira tasks and Confluence pages it creates on your site, the Rovo agent and the MCP tools. Simulated: the vendors, tickets, fees and claims loaded by **Load demo data**. Historical replay: seven public outages with assumed spend. See "What is real, simulated or replayed" in devpost.md. Support contact: see SECURITY.md.
