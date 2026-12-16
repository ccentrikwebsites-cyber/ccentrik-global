import { absoluteUrl, isIndexable, seoPages } from "../lib/seo.mjs";

export default function sitemap() {
  // Do not invent lastmod dates; add them only with tracked content revisions.
  return isIndexable ? Object.keys(seoPages).map(path => ({ url: absoluteUrl(path) })) : [];
}
