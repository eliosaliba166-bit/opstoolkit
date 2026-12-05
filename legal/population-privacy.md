# Population privacy and data-handling statement

Population is a Forge app that runs on Atlassian's platform. This statement covers what it reads, what it stores,
who can see it, how long it is kept and how to leave. Purpose: control testing of change tickets. It is not
performance monitoring of people.

## What Population reads

- **Jira change tickets in the scope an admin picks**: summary, created date, reporter, assignee, status, issue type,
  priority, labels, project, components and the status changelog.
- **Issue properties Population defines**: `population.approvals`, `population.prs` and `population.change`.
- **Jira project and status lists**, and **user display names and permissions**, so it can show who did what and
  hide tickets a viewer may not browse.
- **Its own Confluence evidence pages**, read back when a seal is verified.

## What Population stores

All storage is Forge app storage (key-value) on Atlassian's infrastructure, in the data residency region of your site.

- **Per change ticket**: the computed control results, the route, approver and deployer account ids and display
  names, timestamps, and pull-request evidence references.
- **Exceptions**: the owner, the status history and the notes users type.
- **Approvals and post-implementation reviews made in the issue panel**: account id, display name, role and server
  time, kept in app storage so they cannot be edited through Jira.
- **Seals**: the seal hash, the Merkle root, the header and a compact copy of the sealed evidence items.
- **Audit trail**: every state-changing action in Population (who, effective identity, target, before/after, time,
  rule-set version), hash-chained and append-only.
- **Settings**, the demo-data state and a per-owner weekly notification counter.
- **A deployment list**, only if an admin imports one (issue key, deployment time, system name) for the optional
  reconciliation. It is replaced by the next import, cleared by an empty import, exported with everything else and
  deleted by Prepare to uninstall.

Population does not store ticket descriptions, comments, attachments or email addresses. Logs contain issue keys and
counts only.

## What Population writes to your site

- **The `population.prs` issue property** on the demo tickets only (mock pull-request evidence).
- **Jira comments**, only when an admin turns on owner notifications (then only for changes created after that
  moment, at most 10 per owner per week, never for backfilled history) or a user clicks "Comment on ticket".
- **Confluence evidence pages**, when a Jira admin or a member of the compliance group clicks Seal evidence.
  Everyone who can view the evidence space can read the page, including failing ticket keys, so results from real
  Jira projects are published only to a space an admin chose in settings. Demo-only seals may use the first site
  space. Population never creates spaces.
- **The `CHGDEMO` demo project and its tickets**, only when an admin confirms Load demo data. All demo people are
  fictional; nobody is mentioned, assigned or emailed.

## Sharing

- Population sends no data outside your Atlassian site. It declares no external hosts (no egress), uses no analytics
  or tracking, makes no LLM calls and needs no API keys or secrets.
- GitHub and Bitbucket evidence arrives only if your own CI writes it to a Jira issue property.

## Who can see results

- The dashboard, the Rovo actions and the MCP tools show a real Jira ticket only to users who can browse that
  ticket. Population checks this per ticket with Jira's bulk permission API, which honours project permissions and
  issue security levels; if Jira cannot answer, every real ticket is hidden.
- Simulated demo records are visible to all users of the app and are labelled Simulated everywhere.
- Settings changes, demo data, export, the audit trail and the uninstall clean-up are limited to Jira administrators.
  Running tests and sealing evidence are limited to Jira administrators and the optional compliance group. The JQL
  filter is shown only to Jira administrators.
- Exception actions check that the user can browse the ticket's project. Accepting an exception needs a reviewer
  (Jira admin or compliance group) who is not the owner, the explainer, or the change's requester, approver or
  deployer.
- Every permission check fails closed: if Jira cannot confirm a permission, the action is refused.
- Rovo and MCP tools are read-only and run with the calling user's permissions.

## Retention, export and deletion

- Data is kept until you remove it, or until the retention period set in Population settings prunes changes created
  before the window (their results and exceptions go at the next full test; sealed packs never change). 0 = keep.
- **Erasure** (Population settings > Privacy): replaces a person's stored display names with "Removed user" in
  results, exceptions and panel records; audited. Account ids stay (the separation-of-duties checks need them) and
  sealed packs and the audit trail are immutable evidence, so they are not rewritten.
- **Export** (Population settings): everything Population stores, as JSON, one part at a time.
- **Remove demo data** deletes the simulated records and the demo tickets' results and exceptions, and leaves real
  results unchanged.
- **Prepare to uninstall** (Population settings): a dry run lists what would be deleted and what stays behind; the
  confirm step deletes every key Population owns. Then uninstall the app in Jira. Population does not rely on an
  uninstall hook. After an uninstall, Atlassian keeps Forge app storage for a limited retention window before
  deleting it; the current figure is in Atlassian's Forge storage documentation and we have not verified it
  independently. A reinstall does not restore data.
- What stays in your site on purpose: published evidence pages, the `CHGDEMO` project, Jira comments you asked for,
  and issue properties written by your own tools. Delete them like any other content.

## Contact

Contact the app owner through the Atlassian Marketplace listing or the submission page. See `SECURITY.md` for
security reports.
