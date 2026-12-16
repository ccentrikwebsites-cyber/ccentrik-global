import Image from "next/image";
import Link from "next/link";

export const pageVisuals = {
  "about-us": { image: "generated/about-hero.webp", alt: "A workforce planning team discussing a project board", caption: "People at the centre. Business goals in focus.", action: "Meet our approach" },
  "our-services": { image: "generated/services-hero.webp", alt: "A recruitment specialist interviewing a professional candidate", caption: "One critical hire. A project team. A long-term partner.", action: "Find your hiring model" },
  "industries-we-serve": { image: "generated/industries-hero.webp", alt: "An engineer and production supervisor on a manufacturing floor", caption: "Behind every operation, the right people make the difference.", action: "Explore our sectors" },
  "why-ccentrik": { image: "generated/why-hero.webp", alt: "A consultant and hiring manager reviewing a role brief", caption: "A clearer brief. A considered shortlist. A supported hire.", action: "See how we deliver" },
  "contact-us": { image: "generated/contact-hero.webp", alt: "A client relationship professional taking a headset call", caption: "Your next team starts with a conversation.", action: "Share your requirement" },
};

const serviceDetails = [
  ["Business-to-business engagement", "When your organisation needs a company-based contractual arrangement.", ["Agree the scope", "Align the engagement", "Connect talent"]],
  ["Fit before a long-term decision", "When you want to assess a professional in the role before considering a permanent hire.", ["Contract engagement", "Evaluate role fit", "Consider conversion"]],
  ["Capacity for a defined need", "When a project, seasonal demand or temporary requirement needs additional people.", ["Define the duration", "Match professionals", "Support the project"]],
  ["People for the long term", "When you are building a core team or filling a role with lasting responsibility.", ["Understand the role", "Assess candidates", "Support the hire"]],
  ["Leadership with context", "When a senior appointment needs careful attention to mandate, experience and direction.", ["Align the mandate", "Identify leaders", "Enable conversations"]],
  ["Specialist skills in your team", "When your existing team needs specific capabilities or extra delivery capacity.", ["Identify skill gaps", "Add expertise", "Strengthen delivery"]],
];
const sectors = [
  ["retail", "Store operations · Customer experience · Corporate teams", "People who keep the customer experience moving, from the shop floor to business support."],
  ["digital", "Engineering · Product · Data · IT operations", "Specialist capability for building products, supporting platforms and moving digital work forward."],
  ["finance", "Customer operations · Finance · Risk support", "Role matching informed by the care, accuracy and responsibilities of financial services."],
  ["manufacturing", "Production · Quality · Supply chain · Operations", "People aligned to the practical demands of production, operational continuity and delivery."],
  ["services", "Client delivery · Consulting · Business support", "Professionals who bring relevant expertise to client work and internal business functions."],
  ["leadership", "Business leadership · Functional heads · C-suite", "Experienced decision-makers matched to the business mandate and the team they will lead."],
];
const principles = [
  ["A brief with substance", "We clarify responsibilities, essential capabilities and the business context before a search begins."],
  ["A model that fits", "We discuss the scope and duration of your requirement to identify an appropriate hiring or engagement model."],
  ["Progress you can follow", "Candidate conversations, feedback and next steps stay connected to the agreed requirement."],
  ["Support through the decision", "We coordinate with your team through interviews, selection and the agreed engagement process."],
];

export function SectorArt({ type }) {
  const drawings = {
    retail: <><path d="M30 56h100v60H30zM23 56l12-29h90l12 29M30 56q10 20 20 0 10 20 20 0 10 20 20 0 10 20 20 0 10 20 20 0M45 116V79h28v37M87 78h27v22" /></>,
    digital: <><rect x="22" y="26" width="116" height="77" rx="5" /><path d="M66 116h28M80 103v13M61 48L46 63l15 15m38-30 15 15-15 15M88 44L73 82" /></>,
    finance: <><path d="M22 49l58-27 58 27H22Zm8 61h100M23 120h114M41 61v38m26-38v38m26-38v38m26-38v38" /><circle cx="80" cy="38" r="3" /></>,
    manufacturing: <><path d="M24 116V68l36-22v22l36-22v70H24Zm72 0V60h20l8 56M104 60l3-35h10l-1 35M37 87h10m23 0h10m-43 14h10m23 0h10" /></>,
    services: <><rect x="23" y="48" width="114" height="68" rx="4" /><path d="M59 48V29h42v19M23 73q57 31 114 0M73 85h14v13H73z" /></>,
    leadership: <><circle cx="80" cy="38" r="15" /><path d="M53 82V71c0-23 54-23 54 0v11M80 89v15M40 105h80M40 105v15m40-15v15m40-15v15" /></>,
  };
  return <svg viewBox="0 0 160 144" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{drawings[type] || drawings.services}</svg>;
}

export function PageDetails({ pageKey, items }) {
  if (pageKey === "contact-us") return null;
  const services = pageKey === "our-services";
  const industries = pageKey === "industries-we-serve";
  return <section id="page-details" className={`delivery-details section-shell ${industries ? "sector-details" : ""}`} aria-label={industries ? "Industry expertise" : "Our capabilities"}>
    <div className={services || industries ? "delivery-grid" : "belief-grid"}>
      {items.map(([title, copy], index) => <article className="delivery-card" key={title} id={title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}>
        {industries ? <div className="sector-art"><SectorArt type={sectors[index][0]} /><span>{sectors[index][1]}</span></div> : services ? <div className="model-flow" aria-label="Engagement journey">{serviceDetails[index][2].map((step, i) => <div key={step}><span>{i + 1}</span><p>{step}</p></div>)}</div> : <div className="belief-mark" aria-hidden="true"><SectorArt type={pageKey === "about-us" ? ["services", "leadership", "digital"][index] : ["digital", "services", "manufacturing", "leadership"][index]} /></div>}
        <div className="delivery-card-copy"><h3>{title}</h3><p>{copy}</p>
          {services && <><h4>{serviceDetails[index][0]}</h4><p>{serviceDetails[index][1]}</p></>}
          {industries && <p>{sectors[index][2]}</p>}
          {pageKey === "why-ccentrik" && <><h4>{principles[index][0]}</h4><p>{principles[index][1]}</p></>}
          {(services || industries) && <Link className="delivery-link" href={`/contact-us?solution=${encodeURIComponent(services ? title : "")}&industry=${encodeURIComponent(industries ? title : "")}`}>Discuss {services ? "this solution" : "your team"}<span aria-hidden="true">↗</span></Link>}
        </div>
      </article>)}
    </div>
  </section>;
}

const journeys = {
  home: ["Good teams begin with a shared direction.", "From an individual specialist to a project team, shared context helps people contribute from the start.", "generated/home-story.webp", "A specialist joining a product team for a project kickoff", [["Set the direction", "Connect the work with your business priorities."], ["Bring the skills", "Find experience that complements your team."], ["Start together", "Give new colleagues a clear place to contribute."]]],
  "about-us": ["A partnership that begins with listening.", "We connect business needs with human potential. Understanding your team is the starting point for everything that follows.", "generated/about-story.webp", "A workforce adviser listening to a client and taking notes", [["Your business", "Priorities, challenges and plans."], ["Your people", "Skills, experience and team context."], ["Our role", "Bring the right connections together."]]],
  "our-services": ["From a requirement to a considered shortlist.", "Whichever hiring model you choose, the journey starts with clarity and moves forward through informed conversations.", "generated/services-story.webp", "A recruiter carefully reviewing candidate profiles for a shortlist", [["Understand", "Align the role, skills, location and engagement."], ["Match", "Source and assess relevant professionals."], ["Connect", "Coordinate interviews, feedback and next steps."]]],
  "industries-we-serve": ["Technology changes. The need for capable people stays.", "An industry label is only the starting point. We look at your operating environment, the work to be done and the experience that matters.", "generated/industries-story.webp", "Data centre professionals inspecting server infrastructure", [["Business context", "Understand how your organisation operates."], ["Role context", "Identify the capabilities the work demands."], ["Team context", "Find experience that complements your people."]]],
  "why-ccentrik": ["You should know what happens next.", "A structured approach keeps your hiring team and candidates aligned, from the initial brief through the agreed hiring process.", "generated/why-story.webp", "A hiring coordinator explaining next steps to a candidate", [["Agree the brief", "Set priorities and expectations together."], ["Review the fit", "Consider relevant candidates and feedback."], ["Move forward", "Coordinate decisions and the next stage."]]],
};
export function DeliveryStory({ pageKey = "our-services" }) {
  const [title, copy, image, alt, steps] = journeys[pageKey];
  return <section className="delivery-story section-shell"><div className="story-photo"><Image src={`/assets/${image}`} alt={alt} width={1440} height={960} sizes="(max-width: 800px) 100vw, 45vw" /><div className="story-photo-caption">Business understanding.<br />Human connections.</div></div><div className="story-copy"><p className="tm-label">How we work</p><h2>{title}</h2><p>{copy}</p><ol>{steps.map(([heading, description]) => <li key={heading}><h3>{heading}</h3><p>{description}</p></li>)}</ol><Link className="delivery-link" href="/contact-us">Let’s discuss your requirement <span aria-hidden="true">↗</span></Link></div></section>;
}

export function HiringGuide() {
  return <section className="hiring-guide section-shell"><div><p className="tm-label">Find your starting point</p><h2>What does your next team need?</h2><p>Start with the work you need to do. We’ll help you explore the right way to bring people on board.</p></div><div className="hiring-options">{[["A lasting addition", "Permanent recruitment or executive search", "permanent-recruitment"], ["Support for a project", "Contractual staffing, C2C or staff augmentation", "contractual-staffing"], ["Time to assess the fit", "Contract-to-hire", "contract-to-hire"]].map(([title, text, id]) => <Link href={`/our-services#${id}`} key={title}><strong>{title}</strong><span>{text}</span><b aria-hidden="true">↗</b></Link>)}</div></section>;
}
