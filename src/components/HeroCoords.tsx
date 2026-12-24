"use client";

import { useEffect, useRef } from "react";

/** Decorative blueprint coordinates that follow the pointer over the hero.
 *  Updates the DOM node directly so mousemove never re-renders React. */
export default function HeroCoords() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const hero = el?.closest("section");
    if (!el || !hero) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = hero.getBoundingClientRect();
        const x = String(Math.max(0, Math.round(e.clientX - r.left))).padStart(4, "0");
        const y = String(Math.max(0, Math.round(e.clientY - r.top))).padStart(4, "0");
        el.textContent = `X:${x} / Y:${y}`;
      });
    };
    hero.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      hero.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div ref={ref} className="hero-coords" aria-hidden="true">
      X:0000 / Y:0000
    </div>
  );
}
