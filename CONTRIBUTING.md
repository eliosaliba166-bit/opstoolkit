# Contributing

This repo is small on purpose: examples, n8n workflows and Make blueprints for the Actors and plugins listed in the README.

Useful contributions:

- A workflow or script that chains our Actors in a way the existing ones do not.
- A fix when an input field name no longer matches an Actor's input schema.
- A correction to a price, link or description in the README.

Before you open a pull request:

1. Keep one idea per pull request.
2. Use input field names exactly as they appear in the Actor's input schema (the Input tab on its Apify Store page).
3. n8n and Make files must be valid JSON and must not contain real tokens, spreadsheet IDs or email addresses. Use placeholders like `YOUR_APIFY_TOKEN`.
4. Say how you tested it: which Actor, which input, what came back.
5. Write plainly. Short sentences, no hype.

Bugs in an Actor or a plugin belong on its Apify Store page (Issues tab) or its JetBrains Marketplace page, not here.

By contributing you agree that your contribution is released under the MIT license in this repo.
