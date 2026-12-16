import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";
import GlobalSignal from "../../components/GlobalSignal";
import ContactEnquiry from "../../components/ContactEnquiry";
import { pageVisuals, PageDetails, DeliveryStory, HiringGuide } from "../../components/DeliveryExperience";
import BusinessStrip from "../../components/BusinessStrip";
import DirectorStrip from "../../components/DirectorStrip";
import StructuredData from "../../components/StructuredData";
import { pageGraph, pageMetadata } from "../../lib/seo.mjs";

const pages = {
  "about-us": {
    label: "Who we are",
    title: "People are the force behind every business.",
    intro:
      "Ccentrik Global connects organisations with the people who help them move forward.",
    heading: "Workforce solutions shaped around your goals.",
    body: "Every business has different ambitions, challenges and workforce needs. From individual critical hires to broader workforce requirements, we focus on finding the right fit for the role and the business.",
    items: [
      [
        "Our Mission",
        "Help businesses access the right talent through thoughtful, flexible and dependable workforce solutions.",
      ],
      [
        "Our Vision",
        "Become a trusted workforce partner for organisations building stronger teams and preparing for what comes next.",
      ],
      [
        "Our Focus",
        "Understand the role, the team and the business context before identifying the right talent.",
      ],
    ],
  },
  "our-services": {
    label: "Our expertise",
    title: "Talent solutions built around your business.",
    intro: "Different business needs require different hiring models.",
    heading: "Flexible models. Thoughtful talent matching.",
    body: "Our solutions help organisations access talent with the flexibility and structure their requirements demand.",
    items: [
      [
        "Corporation-to-Corporation",
        "Support talent engagement through business-to-business contractual arrangements aligned to the agreed structure.",
      ],
      [
        "Contract-to-Hire",
        "Evaluate professional and role fit through a contractual engagement before considering permanent employment.",
      ],
      [
        "Contractual Staffing",
        "Access professionals for defined projects, temporary requirements and changing workforce demands.",
      ],
      [
        "Permanent Recruitment",
        "Identify and hire professionals for long-term roles that support business growth and continuity.",
      ],
      [
        "Executive Search",
        "Find experienced senior leaders and C-suite talent for critical leadership positions.",
      ],
      [
        "Staff Augmentation",
        "Extend existing teams with skilled professionals for projects, specialist needs and evolving workloads.",
      ],
    ],
  },
  "industries-we-serve": {
    label: "Where we add value",
    title: "Talent for different industries. One thoughtful approach.",
    intro:
      "Workforce requirements change by sector, operating model and stage of growth.",
    heading: "Context matters when the right hire matters.",
    body: "We approach each requirement with attention to the business environment, role expectations and capabilities needed to contribute.",
    items: [
      [
        "Retail and Consumer",
        "Talent aligned to fast-moving customer, store and corporate operations.",
      ],
      [
        "Technology and Digital",
        "Professionals for product, engineering, data and digital transformation teams.",
      ],
      [
        "Banking and Financial Services",
        "Talent for regulated, customer-focused and operationally critical roles.",
      ],
      [
        "Manufacturing and Operations",
        "Workforce support across production, supply chain and business operations.",
      ],
      [
        "Professional Services",
        "Specialists who strengthen client delivery and internal capability.",
      ],
      [
        "Corporate and Executive Leadership",
        "Experienced leaders for consequential roles and long-term direction.",
      ],
    ],
  },
  "why-ccentrik": {
    label: "Why Ccentrik",
    title: "More than filling roles. Building capability.",
    intro:
      "The right workforce partner brings clarity, flexibility and momentum to hiring.",
    heading: "A people-first approach to business-focused delivery.",
    body: "We combine careful requirement discovery with responsive sourcing, clear communication and support through the agreed hiring or engagement process.",
    items: [
      [
        "Precision",
        "A considered approach to matching talent with role requirements and business priorities.",
      ],
      [
        "Flexibility",
        "Hiring and engagement models designed around changing workforce needs.",
      ],
      [
        "Responsiveness",
        "A focused approach to understanding requirements and moving hiring processes forward.",
      ],
      [
        "Partnership",
        "Clear communication, collaboration and long-term working relationships.",
      ],
    ],
  },
  "contact-us": {
    label: "Start a conversation",
    title: "Let’s talk talent.",
    intro:
      "Tell us what your business needs. We’ll explore the right workforce solution together.",
    heading: "Your next chapter starts with the right people.",
    body: "Share the role, project or workforce challenge you are planning for, and our team will help identify a practical next step.",
    items: [
      ["Email", "reachus@ccentrik.com"],
      ["Office", "G18, G-Block, Sector 63, Noida, Uttar Pradesh 201301"],
      [
        "Hiring needs",
        "C2C, C2H, contractual staffing, permanent recruitment, executive search and staff augmentation.",
      ],
    ],
  },
};

const pageStrips = {
  "about-us": {
    title: "Your ambition. Our people-first approach.",
    copy: "Build the team your business needs with a workforce partner who takes time to understand the role, your priorities and the people behind them.",
    href: "/why-ccentrik", action: "Discover our approach", image: "about-cta", alt: "Colleagues walking and talking in a sunlit office courtyard",
  },
  "our-services": {
    title: "The right talent. The right hiring model.",
    copy: "From contractual staffing and C2H to permanent recruitment and executive search, let's shape a workforce solution around your next requirement.",
    href: "/contact-us", action: "Discuss your hiring needs", image: "services-cta", alt: "An executive and HR adviser considering a workforce plan",
  },
  "industries-we-serve": {
    title: "Your industry moves. Your team should too.",
    copy: "Retail, technology, financial services or manufacturing. Connect your sector's challenges with the skills and experience your business needs.",
    href: "/our-services", action: "Explore talent solutions", image: "industries-cta", alt: "Retail operations colleagues checking stock in a fashion store",
  },
  "why-ccentrik": {
    title: "A partnership built around your people.",
    copy: "Clear requirements, thoughtful talent matching and responsive support. Work with Ccentrik to move your next hire forward with confidence.",
    href: "/contact-us", action: "Start a conversation", image: "why-cta", alt: "A business owner and workforce adviser exchanging a project folder",
  },
  "contact-us": {
    title: "Let's find your next great hire.",
    copy: "Tell us about the role, your project or your workforce plans. Our team will help you explore a practical next step.",
    href: "mailto:reachus@ccentrik.com", action: "Email our team", image: "contact-cta", alt: "A recruiter preparing for a client call by an office window",
  },
};

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = pages[slug.join("/")];
  if (!data) notFound();
  return pageMetadata(`/${slug.join("/")}`);
}

export default async function GlobalContentPage({ params, searchParams }) {
  const { slug } = await params;
  const pageKey = slug.join("/");
  const data = pages[pageKey];
  if (!data) notFound();
  const isContact = pageKey === "contact-us";
  const isServices = pageKey === "our-services";
  const isIndustries = pageKey === "industries-we-serve";
  const visual = pageVisuals[pageKey];
  const query = await searchParams;
  const initial = Object.fromEntries(["name", "email", "phone", "solution", "industry", "companySize", "country", "website"].map(key => [key, typeof query?.[key] === "string" ? query[key].slice(0, 254) : ""]));

  return (
    <>
      <StructuredData data={pageGraph(`/${pageKey}`, isServices ? data.items : [])} />
      <SiteHeader />
      <main>
        <section className={`inner-hero inner-hero-${pageKey}`}>
          <div className="inner-copy">
            <nav className="page-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{isContact ? "Contact" : isServices ? "Solutions" : isIndustries ? "Industries" : data.label}</span></nav>
            <p className="kicker">{data.label}</p>
            <h1>{data.title}</h1>
            <p className="inner-summary">{data.intro}</p>
            <a className="inner-hero-action" href="#page-details">{visual.action} <span aria-hidden="true">↓</span></a>
          </div>
          <div className="inner-image">
            <Image src={`/assets/${visual.image}`} alt={visual.alt} width={1440} height={960} priority sizes="(max-width: 800px) 100vw, 46vw" />
            <p className="inner-visual-caption">{visual.caption}</p>
          </div>
        </section>
        <GlobalSignal />
        <section className={`inner-intro inner-intro-${pageKey} section-shell`}>
          <p className="kicker dark">Ccentrik Global</p>
          <div>
            <h2>{data.heading}</h2>
            <p>{data.body}</p>
          </div>
        </section>
        <PageDetails pageKey={pageKey} items={data.items} />
        {isContact ? <ContactEnquiry initial={initial} /> : <DeliveryStory pageKey={pageKey} />}
        {isServices && <HiringGuide />}
        {pageKey === "about-us" ? (
          <>
            <DirectorStrip aboutPage together />
            <BusinessStrip {...pageStrips[pageKey]} />
          </>
        ) : <BusinessStrip {...pageStrips[pageKey]} />}
      </main>
      <SiteFooter />
    </>
  );
}
