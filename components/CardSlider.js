"use client";

import { useEffect, useRef, useState } from "react";

export default function CardSlider({
  children,
  className = "",
  label = "cards",
}) {
  const trackRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const move = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({
      left: direction * Math.max(280, track.clientWidth * 0.72),
      behavior: "smooth",
    });
  };

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    if (trackRef.current?.closest('[data-scroll-pin="approach"], [data-scroll-pin="cards"]')) return;
    const timer = window.setInterval(() => {
      const track = trackRef.current;
      if (!track || document.hidden) return;
      if (track.scrollWidth <= track.clientWidth + 8) return;
      const reachedEnd =
        track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
      if (reachedEnd) track.scrollTo({ left: 0, behavior: "smooth" });
      else move(1);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <div
      className="card-slider"
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="slider-controls">
        <button onClick={() => move(-1)} aria-label={`Previous ${label}`}>
          &#8592;
        </button>
        <button onClick={() => move(1)} aria-label={`Next ${label}`}>
          &#8594;
        </button>
      </div>
      <div className={`slider-track ${className}`} ref={trackRef}>
        {children}
      </div>
    </div>
  );
}
