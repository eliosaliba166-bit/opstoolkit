// Find dentists in Beirut that have a phone number.
// Run: APIFY_TOKEN=... node 01-local-business-leads.mjs
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const run = await client.actor('opstoolkit/local-business-leads').call({
  categories: ['dentist'],
  location: 'Beirut',
  mode: 'leads',
  maxResults: 20,
  requirePhone: true,
});

const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const lead of items) {
  console.log(lead.name, '|', lead.phone, '|', lead.website);
}
