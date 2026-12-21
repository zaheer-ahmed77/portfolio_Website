"use client";

import { useEffect, useRef } from "react";

export default function SectionDivider() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        element.classList.add("divider-visible");
        observer.disconnect();
      }
    }, { threshold: 0.6 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className="section-divider" aria-hidden="true"><span /></div>;
}
