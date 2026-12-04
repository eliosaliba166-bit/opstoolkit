# opstoolkit

OpsToolkit is Elio, an industrial-engineering student at LAU in Lebanon. I build small, pay-per-use [Apify Actors](https://apify.com/opstoolkit) for data and web work, and IDE plugins for JetBrains.

This repo holds ready-to-import automations (n8n and Make), code examples, and the full list of what I have published. Everything under `n8n/`, `make/` and `examples/` is MIT licensed. The Actors and plugins themselves are separate products with their own terms.

- [Apify Actors](#apify-actors) (34)
- [JetBrains plugins](#jetbrains-plugins) (10)
- [Use from AI agents (MCP)](#use-from-ai-agents-mcp)
- [Automations: n8n and Make](#automations-n8n-and-make)
- [Code examples](#code-examples)

## Apify Actors

All Actors are at `https://apify.com/opstoolkit/<name>`. Prices are pay per use and come from each Actor's Store page, so check there before a big run. Where a row says "plus model cost", the AI model is billed to your own Apify account at Apify's price.

### Leads and company data

| Actor | What it does | Price |
|---|---|---|
| [local-business-leads](https://apify.com/opstoolkit/local-business-leads) | Businesses by type and place, with address, phone, website, socials and coordinates. Uses Overture Maps open data, not Google Maps. | $0.40 per 1,000 businesses |
| [company-contact-finder](https://apify.com/opstoolkit/company-contact-finder) | Role emails (info@, sales@), phones, contact page, address and socials from a company website. Company level only, no personal emails. | $2.50 per 1,000 websites, failed sites free |
| [company-profile-from-domain](https://apify.com/opstoolkit/company-profile-from-domain) | One profile per domain: what they sell, B2B or B2C, industry, HQ, size range, socials and tech, each with a source. | From $2 per 1,000 |
| [company-registry-verifier](https://apify.com/opstoolkit/company-registry-verifier) | The official register record for a company: legal name, number, status, address, LEI. UK, France, Norway and GLEIF. | $0.003 per company |
| [sec-edgar-company-data](https://apify.com/opstoolkit/sec-edgar-company-data) | Reported financials with the source filing, filing lists and profiles for US public companies, from SEC EDGAR. | $0.003 per company |

### Monitoring

| Actor | What it does | Price |
|---|---|---|
| [product-price-monitor](https://apify.com/opstoolkit/product-price-monitor) | Price, stock and rating for product pages on independent shops, plus the change since the last run and price-drop flags. | $0.002 per product |
| [ats-jobs-feed](https://apify.com/opstoolkit/ats-jobs-feed) | Open jobs from Greenhouse, Lever, Ashby, Workable, Recruitee, Personio, Teamtailor or any page with Google for Jobs data. Can return only new jobs on a schedule. | $1.20 per 1,000 jobs |
| [feed-extractor](https://apify.com/opstoolkit/feed-extractor) | Every post from an RSS, Atom or JSON feed, or from a blog address. Optional full text as markdown and only-new memory. | $0.0008 per post, $0.0015 with full text |
| [website-tech-stack-detector](https://apify.com/opstoolkit/website-tech-stack-detector) | The CMS, ecommerce platform, analytics, CDN, hosting and email provider behind each domain. | $1 per 1,000 websites, unreachable sites free |

### Clean and validate data

| Actor | What it does | Price |
|---|---|---|
| [dataset-cleaner](https://apify.com/opstoolkit/dataset-cleaner) | Removes duplicates (exact, loose, fuzzy) and normalizes phones, emails, URLs, dates and countries in scraper, CSV or JSON rows. No AI. | $0.0003 per row written |
| [email-syntax-mx-validator](https://apify.com/opstoolkit/email-syntax-mx-validator) | A valid, risky, invalid or unknown verdict per address. Checks syntax, MX records, disposable domains, role addresses and typos. DNS only. | $0.40 per 1,000 addresses |
| [phone-number-validator](https://apify.com/opstoolkit/phone-number-validator) | Valid or not, line type, E.164 and national formats, country, carrier and time zones. Offline, no live lookup. | $0.0003 per number |

### Web content for AI

| Actor | What it does | Price |
|---|---|---|
| [website-to-markdown-rag](https://apify.com/opstoolkit/website-to-markdown-rag) | A site as clean markdown per page, with token counts and overlapping chunks for vector databases. Re-runs charge only for new or changed pages. | $1.50 per 1,000 pages |
| [document-to-markdown-rag](https://apify.com/opstoolkit/document-to-markdown-rag) | PDF, Word, HTML or text files as markdown and chunks with page numbers. Keeps headings and tables. | $1.50 per 1,000 documents, PDF pages after 5 are $0.20 per 1,000 |
| [ai-structured-extractor](https://apify.com/opstoolkit/ai-structured-extractor) | Web pages or text to validated JSON, from a list of fields or a JSON Schema. No selectors. | About $0.005 per page, model included |
| [image-pdf-ocr](https://apify.com/opstoolkit/image-pdf-ocr) | Text from images and scanned PDFs, with line confidence and boxes. English, Arabic, Russian, Hindi, French, Spanish and German. | From $1.50 per 1,000 pages |
| [audio-podcast-transcriber](https://apify.com/opstoolkit/audio-podcast-transcriber) | Transcripts, timed segments and SRT or VTT subtitles from audio, video or a podcast feed. Arabic and about 80 other languages. | $1.50 per 1,000 audio minutes plus model usage |
| [url-metadata-api](https://apify.com/opstoolkit/url-metadata-api) | Link-preview data for a URL: redirect chain, title, description, canonical, Open Graph, favicon and feeds. | $0.60 per 1,000 URLs, failed lookups free |

### SEO and website checks

| Actor | What it does | Price |
|---|---|---|
| [sitemap-url-extractor](https://apify.com/opstoolkit/sitemap-url-extractor) | Every page URL in a site's sitemaps, with lastmod, priority, images and hreflang. | $0.15 per 1,000 URLs, sites with no sitemap free |
| [site-seo-link-audit](https://apify.com/opstoolkit/site-seo-link-audit) | A page-by-page SEO and broken link audit as JSON, CSV or an HTML report. | $3 per 1,000 pages, link checks included |
| [core-web-vitals-checker](https://apify.com/opstoolkit/core-web-vitals-checker) | Real-user LCP, INP and CLS plus Lighthouse scores for many URLs, with pass or fail on your limits. Needs your own free Google API key. | $0.002 per page |
| [structured-data-checker](https://apify.com/opstoolkit/structured-data-checker) | Checks JSON-LD and Microdata: missing required properties, bad dates, prices and ratings, and rich result eligibility. | $2 per 1,000 pages |
| [domain-rank-lookup](https://apify.com/opstoolkit/domain-rank-lookup) | Majestic Million rank, TLD rank and a 0 to 100 authority score per domain. Top 1M domains only. | $0.30 per 1,000 domains |
| [domain-availability-expiry-checker](https://apify.com/opstoolkit/domain-availability-expiry-checker) | Available or registered, registrar, expiry date and name servers for domains, from official RDAP data. | $1 per 1,000 domains |
| [ai-answer-visibility](https://apify.com/opstoolkit/ai-answer-visibility) | Whether Perplexity, Gemini and GPT-5 mention your brand for the questions your buyers ask, with rank, sentiment and cited sources. | $0.01 per answer plus model cost |

### Images and screenshots

| Actor | What it does | Price |
|---|---|---|
| [website-screenshot-pdf](https://apify.com/opstoolkit/website-screenshot-pdf) | PNG, JPEG or PDF of a page or one element, at desktop, tablet or mobile size, light or dark. | $1.20 per 1,000 screenshots, failed pages free |
| [bulk-image-downloader](https://apify.com/opstoolkit/bulk-image-downloader) | Every image on a page as files or ZIP, with size, format, alt text and source. | $0.01 per page that yields images |
| [free-image-finder](https://apify.com/opstoolkit/free-image-finder) | Wikimedia Commons images with the exact license, author and a ready attribution line. | $0.0004 per image |
| [ai-product-photo-editor](https://apify.com/opstoolkit/ai-product-photo-editor) | Product photos with a white background, studio shadow or lifestyle scene, or new images from a prompt. | $0.01 per image plus model cost |

### AI writing and business toolkits

Each toolkit is one Actor with many templates. You pick a template, fill in your facts as fields, and get markdown plus parsed sections. A job with a missing field is not run and costs nothing.

| Actor | What it does | Price |
|---|---|---|
| [ai-marketing-copy-toolkit](https://apify.com/opstoolkit/ai-marketing-copy-toolkit) | 20 templates: Google RSA ads, ad variants, landing pages, cold emails, SEO briefs, meta descriptions, listings, support macros. | $0.01 per answer plus model cost |
| [ai-consulting-toolkit](https://apify.com/opstoolkit/ai-consulting-toolkit) | 19 templates: deck storyline, TAM/SAM/SOM, SWOT, pricing, go-to-market, DCF check, risk register. | $0.01 per answer plus model cost |
| [ai-operations-data-toolkit](https://apify.com/opstoolkit/ai-operations-data-toolkit) | 17 templates: Excel formula fixes, SQL, regex, data cleaning rules, safety stock, RFQ comparison, 5 Whys. | $0.01 per answer plus model cost |
| [ai-hr-careers-toolkit](https://apify.com/opstoolkit/ai-hr-careers-toolkit) | 13 templates: cover letter, CV tailoring, LinkedIn profile, interview answers, job post, scorecard, onboarding. | $0.01 per answer plus model cost |
| [ai-study-writing-toolkit](https://apify.com/opstoolkit/ai-study-writing-toolkit) | 21 templates: flashcards, essay feedback, thesis outline, English-Arabic translation, meeting notes, weekly plan. | $0.01 per answer plus model cost |

## JetBrains plugins

Ten plugins for IntelliJ IDEA, PyCharm, WebStorm and the other JetBrains IDEs. Freemium plugins have a free tier and a Pro tier. Paid plugins start with a trial.

| Plugin | What it does | License |
|---|---|---|
| [Caddyfile Studio](https://plugins.jetbrains.com/plugin/36370) | Editor for Caddy config files: highlighting, completion with docs, a formatter that matches `caddy fmt`, and checks that catch typos before you reload. | Freemium |
| [Cellwise: XLSX Viewer & Diff](https://plugins.jetbrains.com/plugin/36371) | Opens .xlsx and .xlsm in a read-only grid, and shows Git and Compare Files changes cell by cell. | Freemium |
| [BatchPro for .bat and .cmd](https://plugins.jetbrains.com/plugin/36372) | Reads Windows batch scripts the way cmd.exe does and warns about mistakes that fail on a build server. | Paid |
| [Liquid Pro for Shopify](https://plugins.jetbrains.com/plugin/36373) | Shopify theme work: Liquid parsing, schema checks and completion, offline Shopify docs, jumps from render to snippet. | Paid |
| [Logwright Log Viewer](https://plugins.jetbrains.com/plugin/36374) | Opens log files of any size in a colour-coded viewer with filters, stack-trace folding and jump-to-source. | Freemium |
| [Taskwright for Ansible](https://plugins.jetbrains.com/plugin/36680) | Ansible playbooks, roles and Jinja2 templates, with module completion and checks from your own Ansible. | Paid |
| [Shaderwright for GLSL](https://plugins.jetbrains.com/plugin/36682) | GLSL for OpenGL, OpenGL ES and Vulkan: highlighting, completion, navigation, preprocessor and formatting. Pro adds compiler checks, SPIR-V view and live preview. | Freemium |
| [Lingowright: i18n Manager](https://plugins.jetbrains.com/plugin/36683) | Shows, completes, checks and edits translation keys for i18next, vue-i18n, next-intl, Laravel, Rails, Symfony, Flutter, Spring and gettext. | Freemium |
| [Specwright for OpenAPI](https://plugins.jetbrains.com/plugin/36684) | OpenAPI 2.0 to 3.2: completion, validation, `$ref` navigation and rename. Pro adds lint rules, live preview, mock server and breaking-change reports. | Freemium |
| [Tablewright: SQLite Browser](https://plugins.jetbrains.com/plugin/36685) | Opens SQLite files in a table browser that is read-only by default, with a SQL console. | Freemium |

## Use from AI agents (MCP)

Apify runs a hosted MCP server. Add `?tools=` with a comma-separated list of `username/actor-name` and it loads only those Actors, one tool each. Without `?tools=` you get Apify's default set, so list ours explicitly. Running an Actor needs your Apify API token (Apify Console, Settings, API and integrations).

Config for clients that accept a remote server with headers (Cursor, VS Code, Claude Desktop connectors and similar):

```json
{
  "mcpServers": {
    "opstoolkit": {
      "url": "https://mcp.apify.com?tools=opstoolkit/local-business-leads,opstoolkit/company-contact-finder,opstoolkit/website-to-markdown-rag,opstoolkit/ai-structured-extractor,opstoolkit/sitemap-url-extractor,opstoolkit/site-seo-link-audit,opstoolkit/dataset-cleaner,opstoolkit/email-syntax-mx-validator",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

For Claude Code:

```bash
claude mcp add --transport http opstoolkit \
  "https://mcp.apify.com?tools=opstoolkit/local-business-leads,opstoolkit/website-to-markdown-rag,opstoolkit/site-seo-link-audit" \
  --header "Authorization: Bearer $APIFY_TOKEN"
```

Swap in any Actor name from the tables above. Adding an Actor also loads Apify's helper tools for reading run results. The URL format is in [Apify's MCP docs](https://docs.apify.com/integrations/mcp). The config shape for your client may differ slightly, so check its docs if the server does not appear.

### MCP server

Prefer a local server that calls the Actors with your own token? [`mcp/`](mcp/) holds **opstoolkit-mcp**, a stdio MCP server for Claude Desktop, Cursor and other clients with 12 tools (leads, contact finder, email validator, website to markdown, OCR, SEO audit and more). Each tool states its Apify price, runs bill your own Apify account, and a per-call spending cap is on by default. Setup and the tool list: [mcp/README.md](mcp/README.md).

## Automations: n8n and Make

| Folder | What is in it |
|---|---|
| [`n8n/`](n8n) | 6 workflows you can import: leads to a cleaned sheet, site to structured data, sitemap to SEO audit, daily new jobs to Slack, price-drop email, blog posts to social drafts. |
| [`make/`](make) | 3 scenario blueprints: leads to a cleaned sheet, daily new jobs to Slack, price-drop email. |

Both call the Apify API directly, so you only need an Apify token and the apps you send results to.

## Code examples

[`examples/`](examples) has Python and JavaScript scripts using the official `apify-client` for five Actors: local business leads, email validation, website to markdown, SEO audit and price monitoring.

## Contributing and license

See [CONTRIBUTING.md](CONTRIBUTING.md). The examples and automation files are under the [MIT license](LICENSE).
