// Check a few email addresses for syntax, MX records, disposable domains and typos.
// Run: APIFY_TOKEN=... node 02-email-validator.mjs
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const run = await client.actor('opstoolkit/email-syntax-mx-validator').call({
  emails: ['info@apify.com', 'someone@gmial.com', 'not-an-email'],
  flagRoleAccounts: true,
});

const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const row of items) {
  console.log(row.email, '->', row.status, row.reason ?? '');
}
