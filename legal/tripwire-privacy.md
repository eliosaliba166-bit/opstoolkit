# Tripwire privacy and data handling

Last updated: 2026-12-05

Tripwire is a Forge app that runs entirely on Atlassian's platform ("Runs on Atlassian" eligibility is to be confirmed with `forge eligibility` once the app is registered). It has no egress permissions, does not call external services or AI models, and has no servers of its own. The app's developer cannot see your data.

## What Tripwire stores (in Forge storage on your site)

| Data | Contents | Why |
|---|---|---|
| Canary register | Label (for example `FALCON-02`), where the bait was planted (page or issue id and path), who planted it and when, the home audience count at planting, a redacted hint (`Q••••••e`), whether it is demo or drill content, and **HMAC-SHA256 fingerprints** of the bait facts | To recognise bait when it reappears, without keeping the bait itself |
| Install key | 32 random bytes in Forge **secret** storage | Keys the fingerprints, so they cannot be matched outside your installation |
| Incidents | Canary label, match tier and fact count, which kinds of fake fact matched (fixed names such as "Amount", never the values), location id, key, title and path, audience counts and method, writer type and account id, detection time and path, status, demo flag, containment state and the previous restriction or visibility settings (for undo) | Evidence for your security team |
| Settings and audit log | Security groups, thresholds and modes; a log of actions (who, what, when), with **no content** | Configuration and accountability |
| Health counters | Number of events and scans, last backup scan time, scan lag | Shows Tripwire is not blind |

## What Tripwire never stores

- The text of any page, comment, issue or ticket, whether it is the home of the bait or the place it leaked to.
- The bait values themselves (code names, contacts, account numbers, amounts, references). There is one brief exception: while **demo data** loads, the sample leak sentences are held for a few seconds between two loading stages and then deleted.
- Text sent to the `scan-text-for-canaries` agent or MCP tool, or typed into the **Check text** tab (which runs the same tool). Only the fact that a call happened, the caller's account id, the result and the text length are logged.
- Logs: trigger and scan log lines contain ids, counts, tiers and labels only; never page text, bait values or e-mail addresses.

## Who can see what

- Incident details, canaries, settings, containment and the audit log are restricted to **Tripwire security admins**: members of the configured groups, or site and product admins. Tripwire checks this on the server for every request.
- Everyone else sees only counts and a coverage statement.
- Alerts and agent answers never include bait values or restricted page titles. Writer names are shown only to security admins.
- Agent and MCP tools run with the calling user's permissions and apply the same server-side check.

## What Tripwire changes on your site

- **Planting** adds one "Reference counterparties" row of fake facts to a page or issue that an admin chooses. **Retire** or **Remove all canary rows** removes it again and checks that it is gone.
- **Containment**, only when an admin confirms it or has explicitly turned on automatic mode, restricts one page or limits one Jira comment to a project role. It never deletes content, and **Undo** restores the previous access.
- **Demo data** and the **leak drill** create clearly labelled sample content (labelled "(Tripwire demo)" on the site and "Demo, simulated" or "Drill, simulated" in the app), which **Remove demo data** and **Clean up drill** delete. Demo issues are created in an existing Jira project; Tripwire does not create projects.

## Data residency, retention and deletion

- Data lives in Forge storage and follows your site's data residency (for multi-product installs, the residency of the required product, Confluence).
- **Retention**: data is kept until you delete it. Settings › Prepare to uninstall › **Delete Tripwire's stored data** removes every record and the install key; it is refused while canary rows are still planted, so no fake row is left on a page without its record.
- **Uninstall**: there is no uninstall hook. After you uninstall, Atlassian removes the app's storage at the end of the Forge hosted-storage retention period (figures of 14 to 30 days have been quoted; verify the current figure in the Forge documentation and record the date). **A reinstall does not restore data**; it starts empty.
- **Export first**: Settings › Prepare to uninstall › **Export everything (JSON)** produces one document with settings, the canary register, incidents, health counters and the audit log. It contains no bait values and no fingerprints, and all dates are ISO 8601 in UTC.
- Before uninstalling, use **Remove all canary rows**. Uninstalling does not remove bait rows from your pages. What intentionally remains afterwards (page and issue history entries, the demo space, trashed pages) is listed in the dry run shown before the removal.

## What we do not claim

Tripwire is not a certification, not an audit control and not a replacement for Atlassian Guard or any data-classification product. It detects copies of the facts it planted; it does not detect every leak.

## Contact

Questions about this app: see the Marketplace listing or the repository README.
