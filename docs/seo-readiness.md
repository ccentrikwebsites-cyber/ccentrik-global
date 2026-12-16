# Ccentrik Global: search and AI discovery readiness

Reviewed 15 December 2026. This work prepares the six existing staffing-site pages for discovery; rankings, indexing and AI citations are not guaranteed.

## Implemented

- Unique, descriptive titles and summaries for all six routes, with Open Graph and Twitter metadata using existing images.
- A shared `lib/seo.mjs` controls the public origin, canonical URLs, sitemap URLs and stable entity IDs. Contact query parameters canonicalize to `/contact-us`.
- Server-rendered Organization, WebSite, WebPage/AboutPage/ContactPage and breadcrumb JSON-LD. The services page describes the same six services shown in its visible content. No invented reviews, pricing, accreditations or JobPosting markup.
- `/sitemap.xml` lists only the six real canonical pages; no invented modification dates. `/robots.txt` permits public content and OAI-SearchBot when indexing is enabled and excludes `/api/` from crawling. Robots rules are not access control.
- Missing origin, local development and explicitly disabled staging builds use noindex, block crawling and emit an empty sitemap. Public staging deployments should also use hosting authentication; robots alone cannot protect them.
- Unknown routes continue to return 404. Existing readable content, internal links, design and original imagery are retained.

## Required before public launch

1. Confirm the final URL for **this staffing website**. The research snapshot of `ccentrik.com` currently shows an SAP/Infotech site, so that origin is not assumed here. Set `SITE_URL=https://your-actual-domain` and `SITE_INDEXABLE=true` in the hosting build environment. Rebuild after any change; the home page and metadata routes can be cached at build time. `.env.example` documents the settings. Do not ship an example domain.
2. Configure hosting redirects so HTTP and the nonpreferred www/non-www host permanently redirect to that exact HTTPS origin. Confirm there is no accidental password wall, CDN bot challenge or `X-Robots-Tag: noindex` on the public site. Canonical tags do not replace redirects.
3. Verify ownership in Google Search Console and Bing Webmaster Tools, submit `/sitemap.xml`, and inspect the home, services and contact URLs. Check rendered HTML and HTTP status, then request indexing where appropriate. Account verification tokens must come from those dashboards; none are fabricated in code.
4. Validate deployed JSON-LD in Schema.org Validator and applicable Google Rich Results Test features. Generic Organization/WebPage/Service data does not guarantee a rich result. Test social previews with the final public image URLs.
5. Verify that the displayed Noida office and contact details are current. Keep the same business identity and details on company profiles; link verified official profiles when confirmed. Do not copy the different Infotech site's office details into this site.
6. If replacing an existing site, map its actual indexed URLs to relevant new routes with individual permanent redirects. Do not blindly redirect every removed page to the homepage. No migration redirects are invented without that URL inventory.

## Content and ongoing work

The current site explains its hiring models, sectors and delivery process in server-rendered text. The next useful content investment is original, reviewed information: service-specific scope and exclusions, engagement steps, real sector experience, and permission-cleared case studies with evidence. Add separate pages only when there is enough distinct useful material; avoid thin location/keyword pages and unsupported superlatives. Keep public content accurate and review it when services change. Publish actual job pages with JobPosting markup only when real, maintained vacancies exist.

After launch, monitor query impressions, indexed pages, crawl errors, enquiries and available AI citation reports. Establish a baseline and review changes over several weeks. Search demand, competition, site performance, reputation and genuine external references also affect results; code alone cannot establish authority. Measure Core Web Vitals on the deployed site before claiming any performance result.

## Verification commands

Current local result: production build passed on Next.js 15.5.28. Configuration checks and HTTP checks passed for all six pages in the unconfigured/noindex build, including existing social image assets, both unknown-route 404 cases, robots and the empty sitemap. Public-origin metadata/entity logic is covered by configuration checks; rendered indexing-enabled URLs, external validators and live search-engine access remain to be checked after the final domain is supplied. No visual layout changes were made and no browser/performance/ranking result is claimed.

`npm run check:seo` validates metadata and entity consistency, invalid origin rejection, staging safeguards and JSON-LD escaping.

`npm run build` is required after source changes. Do not run a dev server concurrently with the build.

After starting the production server, run `npm run check:seo -- http://localhost:3000`. For an indexing-enabled build, first set `SEO_EXPECT_ORIGIN` to its configured public origin; this checks six rendered pages, canonical URLs, schema, social images, query normalization, sitemap, robots and unknown-route 404s. Without that setting, the HTTP check expects an unconfigured/nonindexable build. This is HTTP/source evidence, not browser, search-engine indexing or ranking evidence.

## Research informing the implementation

- [Google: AI search optimization](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide): established SEO and useful content remain relevant. No special AI schema or new AI-specific file is needed for eligibility. `llms.txt` is not added as a ranking tactic.
- [Google: canonical URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls): align canonicals, sitemap and redirects to consolidate duplicate URL signals.
- [Bing Webmaster Guidelines](https://www.bing.com/webmasters/help/bing-webmaster-guidelines-30fba23a): make information crawlable, focused and verifiable; avoid keyword stuffing, misleading structured data and AI manipulation.
- [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots): OAI-SearchBot controls search discovery separately from GPTBot's training purpose. Search readiness does not require a training opt-in. The explicit search group follows the site's general crawl policy; no separate training preference is introduced.
- [Next.js sitemap conventions](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap): use native metadata routes rather than hand-maintained public XML.
