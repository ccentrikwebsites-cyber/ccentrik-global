import "./globals.css";
import MotionController from "../components/MotionController";
import StructuredData from "../components/StructuredData";
import { isIndexable, organizationGraph, siteUrl } from "../lib/seo.mjs";

export const metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: "Ccentrik Global | Workforce & Talent Solutions",
    template: "%s | Ccentrik Global",
  },
  description:
    "Ccentrik Global helps businesses build, strengthen and scale their teams with flexible workforce and talent solutions.",
  robots: isIndexable
    ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } }
    : { index: false, follow: false },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <StructuredData data={organizationGraph()} />
        {children}
        <MotionController />
      </body>
    </html>
  );
}
