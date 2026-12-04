// Audit the first 10 pages of a site for SEO problems and broken links.
// Run: APIFY_TOKEN=... node 04-seo-link-audit.mjs
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const run = await client.actor('opstoolkit/site-seo-link-audit').call({
  startUrl: 'https://example.com',
  discovery: 'sitemap-then-crawl',
  maxPages: 10,
  checkExternalLinks: true,
});

const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const page of items) {
  console.log(page.url, '|', page.issueCount, 'issues |', page.brokenLinksCount, 'broken links');
}
