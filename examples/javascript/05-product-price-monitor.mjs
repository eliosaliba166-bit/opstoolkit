// Check two product pages and print any price change since the last run.
// Run it twice to see changes: the first run only stores the prices.
// Run: APIFY_TOKEN=... node 05-product-price-monitor.mjs
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const run = await client.actor('opstoolkit/product-price-monitor').call({
  urls: ['https://web-scraping.dev/product/1', 'https://web-scraping.dev/product/2'],
  historyStore: 'example-price-watch',
  dropThresholdPercent: 5,
});

const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const product of items) {
  if (product.status !== 'ok') {
    console.log(product.url, '->', product.status, product.reason ?? '');
    continue;
  }
  console.log(product.name, product.price, product.currency, '| alert:', product.alert || 'none');
}
