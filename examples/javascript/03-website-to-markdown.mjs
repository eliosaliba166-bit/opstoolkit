// Turn the first pages of a website into markdown for a RAG pipeline.
// Run: APIFY_TOKEN=... node 03-website-to-markdown.mjs
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const run = await client.actor('opstoolkit/website-to-markdown-rag').call({
  startUrls: [{ url: 'https://crawlee.dev' }],
  maxPages: 5,
  outputMode: 'pages',
});

const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const page of items) {
  console.log(page.url, '|', page.wordCount, 'words |', page.chunkCount, 'chunks');
}
