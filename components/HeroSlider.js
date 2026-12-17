"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import HeroLeadForm from "./HeroLeadForm";

const slides = [
  { image: "talent-ribbons", title: "The right talent. For what comes next.", description: "From frontline professionals to executive leadership, build, strengthen and scale your teams with confidence.", label: "Explore our solutions", href: "/our-services" },
  { image: "global-landscape", title: "People at the heart of your growth.", description: "Flexible workforce solutions that grow with your business, your people and your ambitions.", label: "Meet Ccentrik Global", href: "/about-us" },
  { image: "digital-architecture", title: "Specialist talent. Stronger possibilities.", description: "Connect with the skills and experience your business needs, from technology and digital to operations and leadership.", label: "Explore our industries", href: "/industries-we-serve" },
];

export default function HeroSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [engaged, setEngaged] = useState(false);
  const [reduced, setReduced] = useState(true);
  const touch = useRef(null);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    if (paused || engaged || reduced) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive(value => (value + 1) % slides.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused, engaged, reduced, active]);
  const move = delta => setActive(value => (value + delta + slides.length) % slides.length);

  return (
    <section className="banner-hero" aria-label="Ccentrik Global highlights" aria-roledescription="carousel"
      onMouseEnter={() => setEngaged(true)} onMouseLeave={() => setEngaged(false)}
      onFocusCapture={() => setEngaged(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setEngaged(false); }}>
      <div className="banner-track" style={{ transform: `translateX(-${active * 100}%)` }} aria-hidden="true">
        {slides.map((slide, index) => <div className="banner-image" key={slide.image}>
          <Image src={`/assets/generated/hero/${slide.image}.webp`} alt="" fill sizes="100vw" priority={index === 0} />
        </div>)}
      </div>
      <div className="banner-shade" />
      <div className="banner-layout">
        <div className="banner-copy-viewport" onTouchStart={event => { touch.current = event.touches[0].clientX; }} onTouchEnd={event => {
          if (touch.current !== null) { const delta = touch.current - event.changedTouches[0].clientX; if (Math.abs(delta) > 55) move(delta > 0 ? 1 : -1); } touch.current = null;
        }}>
          {slides.map((slide, index) => {
            const Heading = index === 0 ? "h1" : "h2";
            return <div className={`banner-copy${active === index ? " is-active" : ""}`} key={slide.image} aria-hidden={active !== index} inert={active !== index ? true : undefined} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${slides.length}`}>
              <Heading>{slide.title}</Heading>
              <p>{slide.description}</p>
              <Link href={slide.href} className="banner-link">{slide.label}</Link>
            </div>;
          })}
        </div>
        <HeroLeadForm />
      </div>
      <div className="banner-pagination">
      <span className="banner-count" aria-hidden="true">{String(active + 1).padStart(2, "0")} <span>/ {String(slides.length).padStart(2, "0")}</span></span>
      <div className="banner-markers" aria-label="Choose a banner">
        {slides.map((slide, index) => <button key={slide.image} type="button" aria-label={`Show slide ${index + 1}: ${slide.title}`} aria-current={active === index ? "true" : undefined} onClick={() => setActive(index)}><span /></button>)}
      </div>
      <div className="banner-controls">
        <button type="button" onClick={() => setPaused(value => !value)} aria-label={paused ? "Play slideshow" : "Pause slideshow"}>{paused ? "▷" : "Ⅱ"}</button>
        <button type="button" onClick={() => move(-1)} aria-label="Previous slide">‹</button>
        <button type="button" onClick={() => move(1)} aria-label="Next slide">›</button>
      </div>
      </div>
    </section>
  );
}
