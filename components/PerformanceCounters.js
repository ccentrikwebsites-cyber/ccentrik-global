"use client";

import { useEffect, useRef } from "react";

export default function PerformanceCounters({ metrics }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const counters = [...section.querySelectorAll("[data-count]")];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const finish = () => counters.forEach((counter) => {
      counter.textContent = `${counter.dataset.count}+`;
    });

    if (reducedMotion.matches) return;
    counters.forEach((counter) => { counter.textContent = "0+"; });

    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min(1, (now - start) / 1800);
        counters.forEach((counter) => {
          counter.textContent = `${Math.floor(Number(counter.dataset.count) * progress)}+`;
        });
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.2 });

    const onMotionChange = () => {
      if (!reducedMotion.matches) return;
      observer.disconnect();
      cancelAnimationFrame(frame);
      finish();
    };
    reducedMotion.addEventListener("change", onMotionChange);
    observer.observe(section);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      reducedMotion.removeEventListener("change", onMotionChange);
    };
  }, [metrics]);

  return (
    <section ref={sectionRef} className="tm-metrics tm-shell" aria-label="Our service coverage">
      {metrics.map(({ value, label }) => (
        <div key={label} aria-label={`${value}+ ${label}`}>
          <strong data-count={value} aria-hidden="true">{value}+</strong>
          <span aria-hidden="true">{label}</span>
        </div>
      ))}
      <p>More than filling roles. Building capability.</p>
    </section>
  );
}
