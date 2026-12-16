"use client";

import { useRef } from "react";

export default function ClientSlider({ children }) {
  const trackRef = useRef(null);

  function move(direction) {
    const track = trackRef.current;
    const card = track?.firstElementChild;
    if (!card) return;
    const step = card.nextElementSibling
      ? card.nextElementSibling.offsetLeft - card.offsetLeft
      : card.offsetWidth;
    track.scrollBy({
      left: direction * step,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }

  return (
    <>
      <div className="clients-slider-controls slider-controls">
        <button type="button" onClick={() => move(-1)} aria-label="Previous clients" aria-controls="client-logo-track">&#8592;</button>
        <button type="button" onClick={() => move(1)} aria-label="Next clients" aria-controls="client-logo-track">&#8594;</button>
      </div>
      <div className="client-logo-stage" id="client-logo-track" role="region" aria-label="Our clients" tabIndex={0} ref={trackRef}>
        {children}
      </div>
    </>
  );
}
