import { serializeJsonLd } from "../lib/seo.mjs";

export default function StructuredData({ data }) {
  if (!data) return null;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}
