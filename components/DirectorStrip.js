import Image from "next/image";
import Link from "next/link";

const directors = {
  vineet: {
    name: "Vineet Baweja",
    image: "vineet-baweja-director.png",
    headline: ["Building businesses.", "Connecting people."],
    description: "A people-first perspective on recruitment, workforce solutions and the partnerships that help businesses move forward.",
    anchor: "leadership",
  },
  anushree: {
    name: "Anushree Pethiya",
    image: "anushree-pethiya-director.png",
    headline: ["Recognising potential.", "Creating opportunity."],
    description: "Connecting the ambitions of people with the needs of businesses through thoughtful recruitment and meaningful workforce partnerships.",
    anchor: "leadership-anushree",
  },
};

export default function DirectorStrip({ aboutPage = false, director = "vineet", together = false }) {
  const person = directors[director];
  const people = together ? [directors.vineet, directors.anushree] : [person];
  const titleId = `${aboutPage ? "about-" : ""}${together ? "leadership" : director}-director-title`;
  return (
    <section className={`director-strip${together ? " director-strip-together" : ""}`} id={aboutPage ? person.anchor : undefined} aria-labelledby={titleId}>
      <div className="director-strip-lines" aria-hidden="true">
        {Array.from({ length: 37 }, (_, index) => <span key={index} />)}
      </div>
      <div className="director-strip-inner">
        <div className="director-strip-copy">
          <p className="director-strip-label">The people behind Ccentrik</p>
          <h2 id={titleId}>{person.headline[0]}<br />{person.headline[1]}</h2>
          <p className="director-strip-description">{together ? "A shared commitment to connecting people with opportunity and helping businesses build stronger teams through thoughtful, dependable workforce partnerships." : person.description}</p>
          {people.map((leader) => <div className="director-strip-person" key={leader.anchor} id={together && leader === directors.anushree ? leader.anchor : undefined}>
            <span aria-hidden="true" />
            <div><h3>{leader.name}</h3><p>Director, Ccentrik Global</p></div>
          </div>)}
          <Link className="director-strip-button" href={aboutPage ? "/contact-us" : `/about-us#${person.anchor}`}>
            {aboutPage ? "Connect with Ccentrik" : "Discover our leadership"}
          </Link>
        </div>
        <div className="director-strip-portrait">
          {together ? <Image src="/assets/anushree-vineet-portrait-transparent.webp" alt="Anushree Pethiya and Vineet Baweja, Directors of Ccentrik Global, standing together" fill sizes="(max-width: 700px) 88vw, 55vw" /> : <Image src={`/assets/${person.image}`} alt={`${person.name}, Director of Ccentrik Global, in professional business attire`} fill sizes="(max-width: 700px) 90vw, 42vw" />}
        </div>
      </div>
    </section>
  );
}

export function DirectorSequence() {
  return (
    <div className="director-sequence" data-director-sequence>
      <div className="director-sequence-stage">
        <DirectorStrip />
        <DirectorStrip director="anushree" />
      </div>
    </div>
  );
}
