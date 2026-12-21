"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Icon from "../ui/Icon";
import User from "@/data/user.json";

const NAV_SECTIONS = [
  { name: "intro", href: "#home" },
  { name: "work", href: "#projects" },
  { name: "approach", href: "#about" },
  { name: "toolkit", href: "#skills" },
  { name: "journey", href: "#achievements" },
  { name: "contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [progress, setProgress] = useState(0);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  /* Scroll state — throttled via rAF */
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 24);
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(y / max, 1) : 0);
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Scrollspy — highlight current section (nav-state-active) */
  useEffect(() => {
    const sections = NAV_SECTIONS.map((s) =>
      document.querySelector(s.href)
    ).filter(Boolean) as Element[];
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0, 0.1, 0.25] }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  /* Mobile menu — lock scroll, Esc closes, focus management */
  useEffect(() => {
    if (!menuOpen) return;
    const opener = toggleRef.current;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      opener?.focus();
    };
  }, [menuOpen]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      {/* ── Floating glass capsule ── */}
      <header
        className={`fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-3 sm:pt-4 transition-[padding] duration-300 ${
          scrolled ? "pb-3" : "pb-4"
        }`}
      >
        <nav
          className={`relative mx-auto flex items-center justify-between gap-3 rounded-[22px] transition-all duration-300 ${
            scrolled
              ? "glass-strong max-w-4xl px-3 py-2"
              : "max-w-6xl px-3 sm:px-4 py-2.5"
          }`}
          aria-label="Main navigation"
        >
          {/* Brand */}
          <a
            href="#home"
            className="flex items-center gap-2.5 rounded-full pl-1 pr-2 py-1 group focus-visible:outline-none"
            aria-label="Zaheer Ahmed — go to top"
          >
            <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#174a3b] to-[#a34f2b] flex items-center justify-center font-bold text-[11px] text-white tracking-tight shadow-[0_4px_12px_-2px_rgba(23,74,59,0.5)] group-hover:shadow-[0_6px_16px_-2px_rgba(23,74,59,0.6)] transition-shadow duration-300 select-none">
              ZA
            </span>
            <span className="hidden sm:block text-sm font-semibold text-[#1d1d1f] tracking-tight">
              {User.name}
            </span>
          </a>

          {/* Desktop links — pill segmented control look */}
          <div className="hidden md:flex items-center gap-0.5" role="list">
            {NAV_SECTIONS.map((section) => (
              <a
                key={section.name}
                href={section.href}
                className="nav-link capitalize"
                aria-current={active === section.href.slice(1) ? "true" : undefined}
                role="listitem"
              >
                {section.name}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-[#1d1d1f] hover:bg-[#000] text-white text-[13px] font-semibold px-4 py-2 transition-all duration-200 hover:shadow-lg active:scale-[0.97] cursor-pointer"
          >
            <Icon icon="lucide:mail" className="w-3.5 h-3.5" aria-hidden="true" />
            Hire me
          </a>

          {/* Mobile hamburger — 44px target */}
          <button
            ref={toggleRef}
            aria-label={menuOpen ? "Close menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden w-11 h-11 -mr-1 flex items-center justify-center text-[#3a3a3c] hover:text-[#1d1d1f] transition-colors rounded-full hover:bg-black/5 active:scale-95 cursor-pointer"
          >
            <Icon
              icon={menuOpen ? "lucide:x" : "lucide:menu"}
              className="w-5 h-5"
            />
          </button>

          {/* Scroll progress */}
          <span
            className="nav-progress"
            style={{ transform: `scaleX(${progress})`, opacity: scrolled ? 1 : 0 }}
            aria-hidden="true"
          />
        </nav>
      </header>

      {/* ── Mobile full-screen glass sheet ── */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-40 md:hidden animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          {/* Backdrop */}
          <button
            aria-label="Close navigation menu"
            onClick={closeMenu}
            className="absolute inset-0 w-full h-full bg-[#f6f4ec]/94 backdrop-blur-3xl cursor-default"
            tabIndex={-1}
          />

          {/* Menu content */}
          <div className="relative h-full flex flex-col items-center justify-center gap-3 px-8">
            {NAV_SECTIONS.map((section, i) => (
              <a
                key={section.name}
                href={section.href}
                onClick={closeMenu}
                className={`text-[1.75rem] font-semibold capitalize tracking-tight transition-colors duration-200 animate-fade-in-up py-2 ${
                  active === section.href.slice(1)
                    ? "text-[#174a3b]"
                    : "text-[#3a3a3c] hover:text-[#1d1d1f]"
                }`}
                style={{ animationDelay: `${i * 55}ms` }}
              >
                {section.name}
              </a>
            ))}

            {/* Social links in menu */}
            <div
              className="mt-8 flex items-center gap-3 animate-fade-in-up"
              style={{ animationDelay: "380ms" }}
            >
              <a
                href={User.social.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 text-[#5f5f63] hover:text-[#1d1d1f] transition-colors min-w-11 min-h-11 flex items-center justify-center rounded-full hover:bg-black/5"
                aria-label="GitHub profile"
              >
                <Icon icon="lucide:github" className="w-5 h-5" />
              </a>
              <a
                href={User.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 text-[#5f5f63] hover:text-[#0a66c2] transition-colors min-w-11 min-h-11 flex items-center justify-center rounded-full hover:bg-black/5"
                aria-label="LinkedIn profile"
              >
                <Icon icon="lucide:linkedin" className="w-5 h-5" />
              </a>
            </div>

            {/* Close hint */}
            <button
              ref={closeRef}
              onClick={closeMenu}
              className="absolute bottom-12 text-sm text-[#86868b] hover:text-[#1d1d1f] transition-colors cursor-pointer"
            >
              Tap anywhere or press{" "}
              <kbd className="mx-1 px-2 py-0.5 rounded-md bg-black/5 text-[11px] font-semibold">
                Esc
              </kbd>{" "}
              to close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
