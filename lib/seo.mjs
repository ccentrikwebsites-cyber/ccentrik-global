// One deployment setting drives canonicals, sitemap, social URLs and entity IDs.
// Never infer the public origin from a request Host header or a preview URL.
const configuredUrl = process.env.SITE_URL?.trim();
function readOrigin(value) {
  if (!value) return null;
  const url = new URL(value);
  if (url.protocol !== "https:" || url.username || url.password ||
      url.pathname !== "/" || url.search || url.hash || url.port ||
      !url.hostname.includes(".") ||
      /(^|\.)(localhost|local|test|invalid)$/.test(url.hostname) ||
      /^\d+\.\d+\.\d+\.\d+$/.test(url.hostname)) {
    throw new Error("SITE_URL must be the final public HTTPS origin, without a path, port, query or credentials.");
  }
  return url.origin;
}

export const siteUrl = readOrigin(configuredUrl);
export const isIndexable = Boolean(siteUrl) && process.env.NODE_ENV === "production" && process.env.SITE_INDEXABLE !== "false";
export const brand = "Ccentrik Global";
export const seoPages = {
  "/": {
    title: "Staffing, Recruitment & Workforce Solutions",
    description: "Build your team with Ccentrik Global: contractual staffing, permanent recruitment, executive search, C2C, contract-to-hire and staff augmentation.",
    name: "Home", image: "/assets/team.webp", imageAlt: "Professionals collaborating",
  },
  "/about-us": {
    title: "About Our Workforce & Talent Solutions Team",
    description: "Learn how Ccentrik Global connects organisations with talent through role discovery, thoughtful matching and flexible workforce solutions.",
    name: "About", type: "AboutPage", image: "/assets/generated/about-hero.webp", imageAlt: "A workforce planning team discussing a project board",
  },
  "/our-services": {
    title: "Staffing & Recruitment Services",
    description: "Explore C2C, contract-to-hire, contractual staffing, permanent recruitment, executive search and staff augmentation with Ccentrik Global.",
    name: "Solutions", image: "/assets/generated/services-hero.webp", imageAlt: "A recruitment specialist interviewing a professional candidate",
  },
  "/industries-we-serve": {
    title: "Staffing for Technology, Retail, Finance & More",
    description: "Workforce support for technology, retail, banking and financial services, manufacturing, professional services and executive leadership teams.",
    name: "Industries", image: "/assets/generated/industries-hero.webp", imageAlt: "An engineer and production supervisor on a manufacturing floor",
  },
  "/why-ccentrik": {
    title: "Why Ccentrik | Our Hiring Approach",
    description: "See how Ccentrik Global approaches hiring through requirement discovery, focused sourcing, talent assessment, clear communication and joining support.",
    name: "Why Ccentrik", image: "/assets/generated/why-hero.webp", imageAlt: "A consultant and hiring manager reviewing a role brief",
  },
  "/contact-us": {
    title: "Contact Our Recruitment Team in Noida",
    description: "Discuss your hiring needs with Ccentrik Global in Sector 63, Noida. Share roles, skills, location and timelines or email reachus@ccentrik.com.",
    name: "Contact", type: "ContactPage", image: "/assets/generated/contact-hero.webp", imageAlt: "A client relationship professional taking a headset call",
  },
};

export function absoluteUrl(path = "/") {
  return siteUrl ? new URL(path, `${siteUrl}/`).href : undefined;
}

export function pageMetadata(path) {
  const page = seoPages[path];
  if (!page) throw new Error(`Missing SEO configuration for ${path}`);
  const title = `${page.title} | ${brand}`;
  return {
    title: { absolute: title },
    description: page.description,
    ...(siteUrl ? { alternates: { canonical: absoluteUrl(path) } } : {}),
    openGraph: {
      type: "website", locale: "en_IN", siteName: brand, title,
      description: page.description,
      ...(siteUrl ? { url: absoluteUrl(path), images: [{ url: absoluteUrl(page.image), alt: page.imageAlt }] } : {}),
    },
    twitter: {
      card: siteUrl ? "summary_large_image" : "summary", title, description: page.description,
      ...(siteUrl ? { images: [{ url: absoluteUrl(page.image), alt: page.imageAlt }] } : {}),
    },
  };
}

export function organizationGraph() {
  if (!siteUrl) return null;
  return { "@context": "https://schema.org", "@graph": [
    {
      "@type": "Organization", "@id": absoluteUrl("/#organization"), name: brand,
      url: absoluteUrl(), logo: absoluteUrl("/assets/ccentrik-logo-circular.png"),
      email: "reachus@ccentrik.com",
      address: { "@type": "PostalAddress", streetAddress: "G18, G-Block, Sector 63", addressLocality: "Noida", addressRegion: "Uttar Pradesh", postalCode: "201301", addressCountry: "IN" },
    },
    { "@type": "WebSite", "@id": absoluteUrl("/#website"), url: absoluteUrl(), name: brand, inLanguage: "en", publisher: { "@id": absoluteUrl("/#organization") } },
  ] };
}

export function pageGraph(path, services = []) {
  if (!siteUrl) return null;
  const page = seoPages[path];
  const url = absoluteUrl(path);
  const graph = [{
    "@type": page.type || "WebPage", "@id": `${url}#webpage`, url,
    name: `${page.title} | ${brand}`, description: page.description, inLanguage: "en",
    isPartOf: { "@id": absoluteUrl("/#website") },
    about: { "@id": absoluteUrl("/#organization") },
    ...(path !== "/" ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
    ...(services.length ? { mainEntity: { "@id": `${url}#services` } } : {}),
  }];
  if (path !== "/") graph.push({
    "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl() },
      { "@type": "ListItem", position: 2, name: page.name, item: url },
    ],
  });
  if (services.length) graph.push({
    "@type": "ItemList", "@id": `${url}#services`, name: "Staffing and recruitment services",
    itemListElement: services.map(([name, description], index) => ({
      "@type": "ListItem", position: index + 1,
      item: { "@type": "Service", name, description, provider: { "@id": absoluteUrl("/#organization") } },
    })),
  });
  return { "@context": "https://schema.org", "@graph": graph };
}

export function serializeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
