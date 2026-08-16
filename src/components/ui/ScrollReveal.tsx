"use client";

import { useEffect, useRef, ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
  /** Stagger reveal of children that have .reveal class, by index */
  stagger?: boolean;
  rootMargin?: string;
  threshold?: number;
}

/**
 * Client-side wrapper that observes its children for intersection
 * and adds the "revealed" class to any element with the "reveal" class
 * when it enters the viewport. Works with server-rendered children.
 */
export default function ScrollReveal({
  children,
  className = "",
  stagger = false,
  rootMargin = "0px 0px -60px 0px",
  threshold = 0.08,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Respect reduced-motion preference
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      container.querySelectorAll(".reveal").forEach((el) =>
        el.classList.add("revealed")
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin }
    );

    const revealEls = container.querySelectorAll(".reveal");

    if (stagger) {
      revealEls.forEach((el, i) => {
        (el as HTMLElement).style.transitionDelay = `${i * 80}ms`;
        observer.observe(el);
      });
    } else {
      revealEls.forEach((el) => observer.observe(el));
    }

    return () => observer.disconnect();
  }, [stagger, rootMargin, threshold]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
