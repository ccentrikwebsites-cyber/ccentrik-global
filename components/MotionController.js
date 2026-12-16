"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const revealSelector = [
  ".tm-promise > div",
  ".tm-feature > div",
  ".tm-thinking .tm-heading",
  ".tm-capabilities .tm-heading",
  ".tm-cap-layout > *",
  ".tm-industries .tm-heading",
  ".tm-approach .tm-heading",
  ".tm-contact > div",
  ".inner-intro > *",
  ".inner-card-section .card-slider",
  ".page-next > *",
].join(",");

export default function MotionController() {
  const pathname = usePathname();
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const pins = [...document.querySelectorAll("[data-scroll-pin]")];
    const directorSequences = [...document.querySelectorAll("[data-director-sequence]")].map((section) => {
      section.classList.add("is-scroll-ready");
      return { section, stage: section.querySelector(".director-sequence-stage"), panels: [...section.querySelectorAll(".director-strip")], current: null, lastTime: performance.now() };
    });
    const directors = [...document.querySelectorAll(".director-strip")].map((section) => {
      const lines = [...section.querySelectorAll(".director-strip-lines > span")];
      // Shuffle once per visit so scrolling always follows the same random sequence.
      for (let index = lines.length - 1; index > 0; index -= 1) {
        const other = Math.floor(Math.random() * (index + 1));
        [lines[index], lines[other]] = [lines[other], lines[index]];
      }
      return {
        portrait: section.querySelector(".director-strip-portrait"),
        lines,
        current: 0,
        lastTime: performance.now(),
      };
    });
    const pinMotion = new WeakMap();
    const marketScenes = pins.filter((pin) => pin.dataset.scrollPin === "markets").map((pin) => ({
      pin,
      panel: pin.querySelector(".global-signal-pinned"),
      content: [...pin.querySelector(".global-signal-pinned").children],
      viewport: "",
    }));
    let frame = 0;
    const updatePins = (timestamp = performance.now()) => {
      frame = 0;
      let keepAnimating = false;
      directorSequences.forEach((sequence) => {
        const { section, stage, panels } = sequence;
        // Keep the compact strip centered while the scroll distance runs its transition.
        const height = stage.offsetHeight;
        const start = window.innerHeight >= height
          ? (window.innerHeight - height) / 2
          : window.innerHeight - height;
        const distance = Math.max(360, Math.min(720, window.innerHeight * 0.6));
        section.style.setProperty("--director-stage-height", `${height}px`);
        section.style.setProperty("--director-pin-top", `${start}px`);
        section.style.setProperty("--director-travel", `${distance}px`);
        const raw = Math.min(1, Math.max(0, (start - section.getBoundingClientRect().top) / distance));
        // Hold Vineet on entry and finish Anushree before the sticky stage releases.
        const target = Math.min(1, Math.max(0, (raw - 0.12) / 0.68));
        const elapsed = Math.min(32, Math.max(0, timestamp - sequence.lastTime));
        sequence.lastTime = timestamp;
        sequence.current = sequence.current === null || raw <= 0 || raw >= 0.94
          ? target
          : sequence.current + (target - sequence.current) * (1 - Math.exp(-elapsed / 110));
        if (Math.abs(target - sequence.current) < 0.0002) sequence.current = target;
        else keepAnimating = true;
        const progress = sequence.current * sequence.current * (3 - 2 * sequence.current);
        section.style.setProperty("--director-mix", progress.toFixed(5));
        // Only the readable panel participates in keyboard navigation and the accessibility tree.
        panels.forEach((panel, index) => {
          const inactive = index === 0 ? progress >= 0.5 : progress < 0.5;
          panel.inert = inactive;
          panel.setAttribute("aria-hidden", String(inactive));
        });
      });
      directors.forEach((director) => {
        const { portrait, lines } = director;
        const rect = portrait.getBoundingClientRect();
        // Start while the portrait is visible, rather than at the oversized backdrop's top.
        const travel = Math.max(0, window.innerHeight * 0.7 - rect.top);
        const target = Math.min(lines.length, travel / 7);
        const elapsed = Math.min(32, Math.max(0, timestamp - director.lastTime));
        director.lastTime = timestamp;
        // Preserve each start-to-end stroke even when one wheel event skips many pixels.
        const step = elapsed / 40;
        director.current += Math.sign(target - director.current) * Math.min(Math.abs(target - director.current), step);
        if (rect.bottom <= 0 || rect.top >= window.innerHeight) director.current = target;
        if (Math.abs(target - director.current) > 0.001) keepAnimating = true;
        lines.forEach((line, order) => {
          const draw = Math.min(1, Math.max(0, director.current - order));
          line.style.setProperty("--line-draw", draw.toFixed(4));
        });
      });
      pins.forEach((pin) => {
        if (!window.matchMedia("(min-width: 901px)").matches) {
          pin.querySelectorAll("[data-market-index]").forEach((market) => {
            market.classList.toggle("is-active", market.dataset.marketIndex === "0");
          });
          return;
        }
        const rect = pin.getBoundingClientRect();
        const distance = Math.max(1, pin.offsetHeight - window.innerHeight);
        const rawProgress = Math.min(1, Math.max(0, -rect.top / distance));
        const enterDistance = Math.max(120, window.innerHeight * 0.22);
        const enterProgress = Math.min(
          1,
          Math.max(0, 1 - Math.max(0, rect.top) / enterDistance),
        );
        const releaseProgress = Math.min(
          1,
          Math.max(0, (rawProgress - 0.9) / 0.1),
        );
        pin.style.setProperty("--pin-enter", enterProgress.toFixed(4));
        pin.style.setProperty("--pin-release", releaseProgress.toFixed(4));
        pin.style.setProperty(
          "--pin-transition-y",
          `${((1 - enterProgress) * 18 - releaseProgress * 24).toFixed(2)}px`,
        );
        pin.style.setProperty(
          "--pin-transition-opacity",
          (0.92 + enterProgress * 0.08 - releaseProgress * 0.08).toFixed(4),
        );
        const motion = pinMotion.get(pin) || {
          current: rawProgress,
          target: rawProgress,
          lastTime: timestamp,
        };
        motion.target = rawProgress;
        const elapsed = Math.min(32, Math.max(0, timestamp - motion.lastTime));
        // The client cards travel furthest, so they get a longer glide between wheel steps.
        const glide = pin.dataset.scrollPin === "clients" ? 170 : 90;
        const smoothing = 1 - Math.exp(-elapsed / glide);
        motion.current += (motion.target - motion.current) * smoothing;
        if (Math.abs(motion.target - motion.current) < 0.00015) {
          motion.current = motion.target;
        } else {
          keepAnimating = true;
        }
        motion.lastTime = timestamp;
        pinMotion.set(pin, motion);
        const progress = motion.current;
        pin.style.setProperty("--pin-progress", progress.toFixed(4));

        if (pin.dataset.scrollPin === "markets") {
          const scene = marketScenes.find((scene) => scene.pin === pin);
          const viewport = `${window.innerWidth}:${window.innerHeight}`;
          if (scene.viewport !== viewport) {
            scene.content.forEach((element) => {
              element.style.setProperty("--market-content-left", `${element.offsetLeft}px`);
            });
            scene.viewport = viewport;
          }
          // The C's centre and the soft erase edge share one smoothed timeline.
          // A spatial mask naturally prints the same content back on reverse scroll.
          const diameter = Math.min(window.innerHeight * 0.78, 680);
          const start = Math.min(-window.innerWidth * 0.32, -diameter / 2 - 40);
          const end = Math.max(window.innerWidth * 0.72, window.innerWidth - diameter / 2 + 40);
          const left = start + (end - start) * progress;
          scene.panel.style.setProperty("--market-c-left", `${left.toFixed(2)}px`);
          scene.panel.style.setProperty("--market-wipe-x", `${(left + diameter / 2).toFixed(2)}px`);
          scene.panel.classList.add("is-market-wipe-ready");
          const activeIndex = Math.round(progress * 4);
          pin.querySelectorAll("[data-market-index]").forEach((market) => {
            market.classList.toggle(
              "is-active",
              Number(market.dataset.marketIndex) === activeIndex,
            );
          });
        }

        if (pin.dataset.scrollPin === "clients") {
          const cards = [...pin.querySelectorAll("[data-client-card]")];
          const heading = pin.querySelector(".clients-heading");
          const stage = pin.querySelector(".client-logo-stage");
          const panel = stage.parentElement;
          const pairCount = Math.ceil(cards.length / 2);
          // Pairs overlap: the next one starts arriving while the previous one is still docking.
          // All cards are docked by 90% progress, before the panel starts to release.
          const pairSpan = 1.4;
          const timeline = Math.min(1, progress / 0.9) * (pairCount - 1 + pairSpan);
          const ease = (x) => x * x * x * (x * (x * 6 - 15) + 10);

          // The bottom row spans from the heading's left edge to the stage's right edge.
          const rowLeft = heading.offsetLeft;
          const rowWidth = stage.offsetLeft + stage.offsetWidth - rowLeft;
          const gap = 12;
          const slot = (rowWidth - gap * (cards.length - 1)) / cards.length;
          const stageCenterX = stage.offsetLeft + stage.offsetWidth / 2;
          const stageCenterY = stage.offsetTop + stage.offsetHeight / 2;

          cards.forEach((card, index) => {
            const side = card.dataset.clientSide === "0" ? -1 : 1;
            const isSolo = card.matches(":last-child:nth-child(odd)");
            const local = Math.min(1, Math.max(0, (timeline - Math.floor(index / 2)) / pairSpan));
            const enter = Math.min(1, local / 0.48);
            const dock = Math.min(1, Math.max(0, (local - 0.52 - (index % 2) * 0.05) / 0.43));
            const eased = ease(enter);
            const docked = ease(dock);

            const entryX = side * (1 - eased) * Math.min(window.innerWidth * 0.25, 330);
            const entryY = -(1 - eased) * Math.min(window.innerHeight * 0.46, 390)
              - Math.sin(eased * Math.PI) * 28;
            const restingRotation = isSolo ? 0 : side * 3;
            const entryRotation = restingRotation + side * (1 - eased) * 14;

            const dockScale = Math.min(1, slot / card.offsetWidth, 130 / card.offsetHeight);
            const offsetX = isSolo ? 0 : side * 0.48 * card.offsetWidth;
            const offsetY = isSolo ? 0 : side * 0.04 * card.offsetHeight;
            const rowCenterX = rowLeft + index * (slot + gap) + slot / 2;
            const rowCenterY = panel.clientHeight - 66 - (card.offsetHeight * dockScale) / 2;
            const dockX = rowCenterX - stageCenterX - offsetX;
            const dockY = rowCenterY - stageCenterY - offsetY;

            const slideX = entryX + (dockX - entryX) * docked;
            const slideY = entryY + (dockY - entryY) * docked - Math.sin(docked * Math.PI) * 24;
            const entryScale = 0.86 + eased * 0.14;
            const scale = entryScale + (dockScale - entryScale) * docked;
            const rotation = entryRotation * (1 - docked);

            card.style.setProperty("--client-pop", Math.min(1, enter * 1.6).toFixed(4));
            card.style.setProperty("--client-dock", docked.toFixed(4));
            card.style.setProperty("--client-scale", scale.toFixed(4));
            card.style.setProperty("--client-slide-x", `${slideX.toFixed(2)}px`);
            card.style.setProperty("--client-slide-y", `${slideY.toFixed(2)}px`);
            card.style.setProperty("--client-rotation", `${rotation.toFixed(2)}deg`);
            card.classList.toggle("is-revealed", enter > 0.92);
          });
          pin.style.setProperty("--clients-progress", progress.toFixed(4));
        }

        if (pin.dataset.scrollPin === "approach" || pin.dataset.scrollPin === "cards") {
          const track = pin.querySelector(".slider-track");
          if (track) {
            const target = progress * (track.scrollWidth - track.clientWidth);
            track.scrollLeft = target;

            const viewportCenter = track.clientWidth / 2;
            const cards = [...track.children];
            let focusedCard = null;
            let closestDistance = Number.POSITIVE_INFINITY;
            cards.forEach((card) => {
              const cardCenter = card.offsetLeft - target + card.offsetWidth / 2;
              const distanceFromCenter = Math.abs(cardCenter - viewportCenter);
              const focus = Math.max(
                0,
                1 - distanceFromCenter / (track.clientWidth * 0.58),
              );
              if (distanceFromCenter < closestDistance) {
                closestDistance = distanceFromCenter;
                focusedCard = card;
              }
              card.style.setProperty("--card-lift", `${16 - focus * 30}px`);
              card.style.setProperty("--card-scale", (0.955 + focus * 0.045).toFixed(4));
              card.style.setProperty("--card-opacity", (0.62 + focus * 0.38).toFixed(3));
            });
            cards.forEach((card) => card.classList.toggle("is-focused", card === focusedCard));
          }
        }
      });
      if (keepAnimating) frame = window.requestAnimationFrame(updatePins);
    };
    const requestPinUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updatePins);
    };
    updatePins();
    window.addEventListener("scroll", requestPinUpdate, { passive: true });
    window.addEventListener("resize", requestPinUpdate);

    const elements = [...document.querySelectorAll(revealSelector)];
    elements.forEach((element, index) => {
      element.classList.add("motion-reveal");
      element.style.setProperty("--motion-order", String(index % 4));
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -10%", threshold: 0.12 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      marketScenes.forEach(({ panel }) => panel.classList.remove("is-market-wipe-ready"));
      directorSequences.forEach(({ section, panels }) => {
        section.classList.remove("is-scroll-ready");
        panels.forEach((panel) => { panel.inert = false; panel.removeAttribute("aria-hidden"); });
      });
      window.removeEventListener("scroll", requestPinUpdate);
      window.removeEventListener("resize", requestPinUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return null;
}
