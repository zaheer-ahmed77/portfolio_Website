"use client";

import { useState, useEffect } from "react";
import Icon from "../ui/Icon";
import User from "@/data/user.json";

const NAV_SECTIONS = [
  { name: "home", href: "#home" },
  { name: "about", href: "#about" },
  { name: "skills", href: "#skills" },
  { name: "projects", href: "#projects" },
  { name: "achievements", href: "#achievements" },
  { name: "contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      {/* ── Fixed navigation bar ── */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? "glass-nav py-3" : "bg-transparent py-5"
        }`}
      >
        <nav
          className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between"
          aria-label="Main navigation"
        >
          {/* Logo / Brand */}
          <a
            href="#home"
            className="flex items-center gap-2.5 group focus-visible:outline-none"
            aria-label="Zaheer Ahmed — go to top"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-purple-700 flex items-center justify-center font-bold text-xs text-white font-display tracking-tight shadow-lg shadow-violet-600/25 group-hover:shadow-violet-600/40 transition-shadow duration-300 select-none">
              ZA
            </div>
            <span className="hidden sm:block text-sm font-semibold text-[#1e1b4b] dark:text-[#f1f5f9] tracking-tight">
              {User.name}
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-7" role="list">
            {NAV_SECTIONS.map((section) => (
              <a
                key={section.name}
                href={section.href}
                className="nav-link capitalize"
                role="listitem"
              >
                {section.name}
              </a>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            aria-label={menuOpen ? "Close menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden w-9 h-9 flex items-center justify-center text-[#94A3B8] dark:text-[#94A3B8] text-[#475569] hover:text-[#0F172A] dark:hover:text-[#F8FAFC] transition-colors rounded-lg"
          >
            <Icon
              icon={menuOpen ? "charm:cross" : "charm:menu-hamburger"}
              className="w-5 h-5"
            />
          </button>
        </nav>
      </header>

      {/* ── Mobile full-screen overlay ── */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-40 md:hidden animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-[#050810]/97 dark:bg-[#050810]/97 bg-[#FAFAFA]/97 backdrop-blur-xl" />

          {/* Menu content */}
          <div className="relative h-full flex flex-col items-center justify-center gap-6 px-8">
            {NAV_SECTIONS.map((section, i) => (
              <a
                key={section.name}
                href={section.href}
                onClick={() => setMenuOpen(false)}
                className="text-2xl font-semibold capitalize text-[#94A3B8] dark:text-[#94A3B8] text-[#475569] hover:text-[#6366F1] dark:hover:text-[#818CF8] transition-colors duration-200 animate-fade-in-up"
                style={{ animationDelay: `${i * 55}ms` }}
              >
                {section.name}
              </a>
            ))}

            {/* Social links in menu */}
            <div
              className="mt-6 flex items-center gap-4 animate-fade-in-up"
              style={{ animationDelay: "360ms" }}
            >
              <a
                href={User.social.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 text-[#64748B] hover:text-[#F8FAFC] transition-colors"
                aria-label="GitHub profile"
              >
                <Icon icon="lucide:github" className="w-5 h-5" />
              </a>
              <a
                href={User.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 text-[#64748B] hover:text-[#60A5FA] transition-colors"
                aria-label="LinkedIn profile"
              >
                <Icon icon="meteor-icons:linkedin" className="w-5 h-5" />
              </a>
            </div>

            {/* Divider label */}
            <p
              className="absolute bottom-10 text-xs text-[#334155] dark:text-[#334155] animate-fade-in-up"
              style={{ animationDelay: "420ms" }}
            >
              Press <kbd className="mx-1 px-1.5 py-0.5 rounded bg-white/5 text-[10px]">Esc</kbd> to close
            </p>
          </div>
        </div>
      )}
    </>
  );
}
