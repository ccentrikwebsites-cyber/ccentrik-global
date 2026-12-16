import { absoluteUrl, isIndexable } from "../lib/seo.mjs";

export default function robots() {
  if (!isIndexable) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: ["*", "OAI-SearchBot"].map(userAgent => ({ userAgent, allow: "/", disallow: "/api/" })),
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
