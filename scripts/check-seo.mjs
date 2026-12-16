import assert from "node:assert/strict";

const saved = { SITE_URL: process.env.SITE_URL, SITE_INDEXABLE: process.env.SITE_INDEXABLE, NODE_ENV: process.env.NODE_ENV };
let sequence = 0;
async function config(origin, indexable = "true", mode = "production") {
  if (origin === undefined) delete process.env.SITE_URL;
  else process.env.SITE_URL = origin;
  process.env.SITE_INDEXABLE = indexable;
  process.env.NODE_ENV = mode;
  return import(`../lib/seo.mjs?check=${sequence++}`);
}

try {
  const production = await config("https://staffing.example.com/");
  assert.equal(production.isIndexable, true);
  const titles = new Set();
  const descriptions = new Set();
  for (const path of Object.keys(production.seoPages)) {
    const metadata = production.pageMetadata(path);
    assert.equal(metadata.alternates.canonical, `https://staffing.example.com${path}`);
    assert.equal(metadata.openGraph.url, metadata.alternates.canonical);
    assert.match(metadata.openGraph.images[0].url, /^https:\/\/staffing\.example\.com\/assets\//);
    assert.ok(!titles.has(metadata.title.absolute), `Duplicate title on ${path}`);
    assert.ok(!descriptions.has(metadata.description), `Duplicate description on ${path}`);
    titles.add(metadata.title.absolute);
    descriptions.add(metadata.description);
    const graph = production.pageGraph(path);
    assert.equal(graph["@graph"][0].url, metadata.alternates.canonical);
    if (path !== "/") assert.equal(graph["@graph"][1].itemListElement[1].item, metadata.alternates.canonical);
  }
  assert.equal(production.organizationGraph()["@graph"][0].name, "Ccentrik Global");
  const malicious = { text: "</script><script>alert(1)</script>" };
  assert.ok(!production.serializeJsonLd(malicious).includes("<"));
  assert.deepEqual(JSON.parse(production.serializeJsonLd(malicious)), malicious);
  assert.equal((await config(undefined)).isIndexable, false);
  assert.equal((await config(undefined)).pageMetadata("/").alternates, undefined);
  assert.equal((await config(undefined)).organizationGraph(), null);
  assert.equal((await config("https://staffing.example.com", "false")).isIndexable, false);
  assert.equal((await config("https://staffing.example.com", "true", "development")).isIndexable, false);
  for (const bad of ["http://company.com", "https://company.com/path", "https://company.com/?token=x", "https://user:pass@company.com", "https://127.0.0.1", "https://preview.local", "not a URL"]) {
    await assert.rejects(config(bad), undefined, `Accepted invalid SITE_URL: ${bad}`);
  }
  console.log("PASS: unique metadata, canonical/entity consistency, preview safeguards, origin validation and safe JSON-LD.");
} finally {
  for (const [key, value] of Object.entries(saved)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
}

const base = process.argv[2];
if (base) {
  const seo = await import("../lib/seo.mjs");
  const publicOrigin = process.env.SEO_EXPECT_ORIGIN;
  const get = path => fetch(new URL(path, base), { signal: AbortSignal.timeout(20000) });
  const titles = new Set();
  for (const path of Object.keys(seo.seoPages)) {
    const response = await get(path);
    assert.equal(response.status, 200, `${path} status`);
    const html = await response.text();
    const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
    assert.ok(title && !titles.has(title), `${path} unique rendered title`);
    titles.add(title);
    assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, `${path} one H1`);
    assert.match(html, /<meta name="description" content="[^"]+"/);
    assert.match(html, /<meta property="og:title"/);
    assert.match(html, /<meta name="twitter:card"/);
    if (publicOrigin) {
      const expected = new URL(path, publicOrigin).href;
      assert.ok(html.includes(`<link rel="canonical" href="${expected}"`), `${path} canonical`);
      assert.match(html, /<meta name="robots" content="index, follow/);
      const graphs = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(match => JSON.parse(match[1]));
      assert.equal(graphs.length, 2, `${path} organization and page schema`);
      assert.equal(graphs[1]["@graph"][0].url, expected);
      if (path === "/our-services") {
        const list = graphs[1]["@graph"].find(node => node["@type"] === "ItemList");
        assert.equal(list.itemListElement.length, 6);
        for (const entry of list.itemListElement) assert.ok(html.includes(entry.item.name), "Service schema matches visible content");
      }
    } else {
      assert.match(html, /<meta name="robots" content="noindex, nofollow/);
    }
    const image = await get(seo.seoPages[path].image);
    assert.equal(image.status, 200, `${path} social image reachable`);
    assert.match(image.headers.get("content-type"), /^image\//);
    console.log(`PASS: rendered SEO ${path}`);
  }
  const queryPage = await get("/contact-us?solution=Executive%20Search&utm_source=check");
  assert.equal(queryPage.status, 200);
  const queryHtml = await queryPage.text();
  if (publicOrigin) assert.ok(queryHtml.includes(`<link rel="canonical" href="${new URL("/contact-us", publicOrigin).href}"`));
  else assert.match(queryHtml, /<meta name="robots" content="noindex, nofollow/);
  assert.equal((await get("/this-page-does-not-exist")).status, 404);
  const missingNested = await get("/our-services/not-a-page");
  assert.equal(missingNested.status, 404);
  const robots = await get("/robots.txt");
  assert.equal(robots.status, 200);
  const robotsText = await robots.text();
  const sitemap = await get("/sitemap.xml");
  assert.equal(sitemap.status, 200);
  const sitemapText = await sitemap.text();
  if (publicOrigin) {
    assert.match(robotsText, /User-Agent: OAI-SearchBot/i);
    assert.ok(robotsText.includes(`Sitemap: ${new URL("/sitemap.xml", publicOrigin).href}`));
    assert.equal((sitemapText.match(/<loc>/g) || []).length, 6);
    for (const path of Object.keys(seo.seoPages)) assert.ok(sitemapText.includes(`<loc>${new URL(path, publicOrigin).href}</loc>`));
  } else {
    assert.match(robotsText, /Disallow: \/\s/);
    assert.equal((sitemapText.match(/<loc>/g) || []).length, 0);
  }
  console.log(`PASS: ${publicOrigin ? "query canonical" : "query-page noindex"}, real 404s, image responses, robots and sitemap.`);
}
