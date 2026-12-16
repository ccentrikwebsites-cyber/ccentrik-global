import Image from "next/image";
import Link from "next/link";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";
import CareersBoard from "../../components/CareersBoard";

export const metadata = {
  title: "Careers | Ccentrik Global",
  description: "Explore career opportunities with Ccentrik Global and find a role that fits your experience and ambitions.",
  // Keep the new careers route out of search results until live integration QA.
  robots: { index: false, follow: true },
};

export default function CareersPage() {
  return <>
    <SiteHeader />
    <main className="careers-page">
      <section className="careers-hero">
        <div className="careers-hero-copy">
          <nav className="page-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Careers</span></nav>
          <p className="careers-label">Careers at Ccentrik</p>
          <h1>Your experience.<br />A new possibility.</h1>
          <p>Good work starts with the right opportunity. Find a role where your skills can make a difference.</p>
          <a className="careers-button careers-button-light" href="#opportunities">Explore opportunities <span aria-hidden="true">↓</span></a>
        </div>
        <div className="careers-hero-image">
          <Image src="/assets/team.webp" alt="People working together at an office table" width={1440} height={960} priority sizes="(max-width: 760px) 100vw, 47vw" />
          <div><span>A people-first workforce partner</span><strong>Find your place.<br />Bring your perspective.</strong></div>
        </div>
      </section>
      <CareersBoard />
      <section className="careers-process" aria-labelledby="careers-process-title">
        <div><p className="careers-label">A clear next step</p><h2 id="careers-process-title">From finding a role<br />to starting a conversation.</h2></div>
        <ol>
          <li><strong>Find your fit</strong><p>Read the role, responsibilities and skills before applying.</p></li>
          <li><strong>Tell us about yourself</strong><p>Share your experience and resume with our recruitment team.</p></li>
          <li><strong>Take it forward</strong><p>If your profile matches, our team will contact you about next steps.</p></li>
        </ol>
      </section>
    </main>
    <SiteFooter />
  </>;
}
