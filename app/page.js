import Image from "next/image";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import CardSlider from "../components/CardSlider";
import ClientSlider from "../components/ClientSlider";
import HeroLeadForm from "../components/HeroLeadForm";
import GlobalSignal from "../components/GlobalSignal";
import BusinessStrip from "../components/BusinessStrip";
import { DirectorSequence } from "../components/DirectorStrip";
import StructuredData from "../components/StructuredData";
import PerformanceCounters from "../components/PerformanceCounters";
import { pageGraph, pageMetadata } from "../lib/seo.mjs";

export const metadata = pageMetadata("/");

const solutions = [
  [
    "C2C",
    "Corporation-to-Corporation",
    "Business-to-business contractual talent engagements aligned to your operating model.",
  ],
  [
    "C2H",
    "Contract-to-Hire",
    "Evaluate professional and role fit before considering permanent employment.",
  ],
  [
    "Flexible",
    "Contractual Staffing",
    "Access professionals for projects, temporary requirements and changing workforce demand.",
  ],
  [
    "Long-term",
    "Permanent Recruitment",
    "Hire professionals for roles that support growth and continuity.",
  ],
  [
    "Leadership",
    "Executive Search",
    "Find senior leaders and C-suite talent for critical positions.",
  ],
  [
    "Specialist",
    "Staff Augmentation",
    "Extend teams with skilled professionals for evolving workloads.",
  ],
];

const industries = [
  [
    "Retail & Consumer",
    "Customer-facing and corporate talent for fast-moving businesses.",
  ],
  [
    "Technology & Digital",
    "Professionals for product, engineering, data and digital teams.",
  ],
  [
    "Banking & Financial Services",
    "Talent for regulated and operationally critical roles.",
  ],
  [
    "Manufacturing & Operations",
    "Workforce support across production, supply chain and operations.",
  ],
  [
    "Professional Services",
    "Specialists who strengthen client delivery and internal capability.",
  ],
  [
    "Executive Leadership",
    "Experienced leaders for consequential roles and long-term direction.",
  ],
];

const steps = [
  ["Understand", "Understand the business, role and workforce requirement.", ["Business priorities", "Role & team context"], "A shared hiring brief", "M8 4h12v16H4V8m4-4v4H4m4 4h8m-8 4h6"],
  ["Source", "Identify potential talent aligned with the brief.", ["Focused talent search", "Relevant experience"], "A considered talent pool", "M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z"],
  ["Assess", "Evaluate experience, skills and role fit.", ["Skills & capability", "Motivation & alignment"], "An informed shortlist", "M9 4H5v17h14V4h-4M9 2h6v5H9zM8 13l2 2 6-6m-8 9h8"],
  ["Connect", "Coordinate shortlisting and client conversations.", ["Candidate introductions", "Feedback & next steps"], "Meaningful conversations", "M4 3h16v12H9l-5 5V3Zm4 5h8m-8 3h5"],
  ["Support", "Support the agreed engagement or hiring process.", ["Engagement coordination", "Joining & follow-through"], "A supported transition", "M12 3l9 4v5c0 5-9 9-9 9s-9-4-9-9V7l9-4Zm-4 9 3 3 5-6"],
];

const clients = [
  ["Zara", "/assets/client-zara-grey.png"],
  ["BIBA", "/assets/client-biba-grey.png"],
  ["Pakka", "/assets/client-pakka-grey.png"],
  ["VA", "/assets/client-va-grey.png"],
  ["CLOG London", "/assets/client-clog-london-grey.png"],
  ["CBSPL India", "/assets/client-cbspl-india-grey.png"],
  ["AMOYA", "/assets/client-amoya-grey.png"],
];

const sectionId = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default function Home() {
  return (
    <>
      <StructuredData data={pageGraph("/")} />
      <SiteHeader />
      <main>
        <section className="tm-hero">
          <Image
            src="/assets/team.webp"
            alt="Professionals collaborating"
            fill
            priority
            sizes="100vw"
          />
          <div className="tm-hero-shade" />
          <div className="tm-hero-content">
          <div className="tm-hero-copy">
            <p>Global Workforce &amp; Talent Solutions</p>
            <h1>
              The right talent.
              <br />
              <em>For what comes next.</em>
            </h1>
            <span>
              From frontline professionals to executive leadership, build,
              strengthen and scale your teams with confidence.
            </span>
            <Link className="tm-button hero-explore" href="#solutions">
              Explore our solutions <b aria-hidden="true">&#8599;</b>
            </Link>
          </div>
          <HeroLeadForm />
          </div>
          <div className="tm-hero-footer">
            <strong>
              Flexible workforce models. Thoughtful talent matching.
            </strong>
            <div>
              <span>Business-focused delivery</span>
              <Link href="/our-services">Explore solutions →</Link>
            </div>
          </div>
        </section>

        <div className="clients-scroll-pin" data-scroll-pin="clients">
          <section className="clients-pinned-panel tm-shell">
            <div className="clients-heading">
              <p className="tm-label">Our clients</p>
              <h2>Trusted by brands that shape everyday experiences.</h2>
              <p>
                Scroll to meet the organisations that trust Ccentrik with
                their talent needs.
              </p>
            </div>
            <ClientSlider>
              {clients.map(([name, src], index) => (
                <article
                  className="client-logo-card"
                  data-client-card
                  data-client-pair={Math.floor(index / 2)}
                  data-client-side={index % 2}
                  key={name}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div className="client-logo-frame">
                    <Image
                      src={src}
                      alt={`${name} logo`}
                      fill
                      sizes="(max-width: 700px) 80vw, 28vw"
                    />
                  </div>
                  <p>{name}</p>
                </article>
              ))}
            </ClientSlider>
            <div className="clients-progress" aria-hidden="true">
              <span>Our client portfolio</span>
              <i><b /></i>
            </div>
          </section>
        </div>

        <GlobalSignal expanded />

        <section className="tm-promise tm-shell">
          <div>
            <p className="tm-label">Who we are</p>
            <h2>
              People are the force behind <span>every business.</span>
            </h2>
            <p className="tm-lead">
              Workforce solutions aligned with your ambitions, challenges and
              goals.
            </p>
            <p>
              Ccentrik Global connects organisations with the people who help
              them move forward. From individual critical hires to broader
              workforce requirements, we focus on the right fit for the role and
              the business.
            </p>
            <Link className="tm-button dark" href="/about-us">
              Discover Ccentrik Global <b>↗</b>
            </Link>
          </div>
          <div className="tm-promise-photo">
            <Image
              src="/assets/generated/home-who-we-are.webp"
              alt="Three talent consultants discussing a workforce plan around an office table"
              width={1440}
              height={960}
              sizes="(max-width: 700px) 88vw, 42vw"
            />
            <p><small>OUR MISSION</small><span>Thoughtful. Flexible. Dependable.</span></p>
          </div>
        </section>

        <DirectorSequence />

        <div className="card-scroll-pin" data-scroll-pin="cards">
        <section id="solutions" className="tm-thinking tm-shell lined-section scroll-card-panel">
          <div className="tm-heading">
            <div>
              <p className="tm-label">Our expertise</p>
              <h2>Talent solutions built around your business.</h2>
            </div>
            <p>
              Different needs require different hiring models. Choose the
              flexibility and structure your requirement demands.
            </p>
          </div>
          <CardSlider className="tm-industry-grid" label="talent solutions">
            {solutions.map(([label, title, copy]) => (
              <Link href={`/our-services#${sectionId(title)}`} key={title}>
                <span>{label}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
                <b>↗</b>
              </Link>
            ))}
          </CardSlider>
        </section>
        </div>

        <PerformanceCounters metrics={[
          { value: solutions.length, label: "Talent solutions" },
          { value: clients.length, label: "Client brands" },
          { value: steps.length, label: "Hiring stages" },
        ]} />

        <section className="why-partner tm-shell" aria-labelledby="why-partner-title">
          <figure className="why-partner-photo">
            <img
              src="/assets/generated/why-ccentrik-people-first-v2.webp"
              alt="Illustration of a talent advisory team discussing a hiring plan in a sunlit office"
              width="1536"
              height="1024"
              loading="lazy"
            />
            <figcaption>
              <span>People first. Business focused.</span>
              <p>Better connections begin with a clear understanding.</p>
            </figcaption>
          </figure>
          <div className="why-partner-content">
            <p className="tm-label">Why Ccentrik</p>
            <h2 id="why-partner-title">The right people.<br />A stronger business.</h2>
            <p className="why-partner-intro">
              We take the time to understand your business, then bring the
              people and perspective to help it move forward.
            </p>
            <div className="why-partner-grid">
              {[
                [
                  "Precision",
                  "Match talent with role requirements and priorities.",
                ],
                [
                  "Flexibility",
                  "Models designed around changing workforce needs.",
                ],
                [
                  "Responsiveness",
                  "Move requirements and hiring processes forward.",
                ],
                [
                  "Partnership",
                  "Clear communication and long-term relationships.",
                ],
              ].map(([title, copy], index) => (
                <Link className="why-partner-benefit" href={`/why-ccentrik#${sectionId(title)}`} key={title}>
                  <svg className="why-partner-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {index === 0 && <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /><path d="M12 2v3m0 14v3M2 12h3m14 0h3" /></>}
                    {index === 1 && <><path d="M4 7h16M4 17h16" /><circle cx="9" cy="7" r="3" fill="currentColor" stroke="none" /><circle cx="15" cy="17" r="3" fill="currentColor" stroke="none" /></>}
                    {index === 2 && <><path d="M15 3 5 14h7l-3 7 10-11h-7l3-7Z" /></>}
                    {index === 3 && <><circle cx="8" cy="8" r="3" /><circle cx="17" cy="9" r="2.5" /><path d="M2 21v-3a6 6 0 0 1 12 0v3m2-7a5 5 0 0 1 6 5v2" /></>}
                  </svg>
                  <span className="why-partner-benefit-title">{title}<span aria-hidden="true">↗</span></span>
                  <p>{copy}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <div className="card-scroll-pin" data-scroll-pin="cards">
        <section className="tm-industries tm-shell lined-section scroll-card-panel">
          <div className="tm-heading">
            <div>
              <p className="tm-label">Where we add value</p>
              <h2>Talent for different industries.</h2>
            </div>
            <p>
              One thoughtful approach, informed by the realities of each
              business.
            </p>
          </div>
          <CardSlider className="tm-industry-grid" label="industries">
            {industries.map(([title, copy]) => (
              <Link href={`/industries-we-serve#${sectionId(title.replace(" & ", " and ").replace("Executive Leadership", "Corporate and Executive Leadership"))}`} key={title}>
                <span>○</span>
                <h3>{title}</h3>
                <p>{copy}</p>
                <b>↗</b>
              </Link>
            ))}
          </CardSlider>
        </section>
        </div>

        <div className="approach-scroll-pin" data-scroll-pin="approach">
        <section className="tm-approach tm-shell lined-section approach-pinned-panel scroll-card-panel">
          <div className="tm-heading">
            <div>
              <p className="tm-label">Our approach</p>
              <h2>A clearer path from requirement to right fit.</h2>
            </div>
            <p>
              Focused steps keep expectations, conversations and decisions
              moving.
            </p>
          </div>
          <CardSlider className="tm-industry-grid tm-approach-track" label="approach">
            {steps.map(([title, copy, details, outcome], index) => (
              <article key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
                <ul className="approach-card-details">
                  {details.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
                <div className="approach-card-outcome">
                  <span>What this creates</span>
                  <strong>{outcome}</strong>
                </div>
              </article>
            ))}
          </CardSlider>
        </section>
        </div>

        <BusinessStrip
          image="home-cta"
          alt="A new colleague being welcomed at an office reception"
          title="Stronger teams. Greater possibilities."
          copy="One critical hire or a team ready to scale. Find the right fit with Ccentrik's permanent recruitment, flexible staffing and executive search solutions."
          href="/contact-us"
          action="Let's talk talent"
        />
      </main>
      <SiteFooter />
    </>
  );
}
