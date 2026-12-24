"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { NAV_LINKS } from "@/data/content";
import PkClock from "./PkClock";
import { MenuIcon, CloseIcon } from "./Icons";

export default function Nav() {
  const pathname = usePathname();
  const onBlog = pathname?.startsWith("/blog") ?? false;
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const h = document.documentElement;
        const max = h.scrollHeight - h.clientHeight;
        const ratio = max > 0 ? h.scrollTop / max : 0;
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${ratio})`;
        }
        setScrolled(h.scrollTop > 10);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        }),
      { rootMargin: "-35% 0px -55% 0px" }
    );
    NAV_LINKS.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`topbar${scrolled ? " is-scrolled" : ""}`}>
      <div ref={progressRef} className="top-progress" aria-hidden="true" />
      <div className="topbar-inner wrap-wide">
        <Link href="/" className="wordmark" aria-label="Zaheer Ahmed — home">
          ZAHEER<span className="wordmark-dot">.</span>AHMED<sup>®</sup>
        </Link>

        <nav className="top-links" aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <a
              key={l.id}
              href={`/#${l.id}`}
              className={`top-link${!onBlog && active === l.id ? " is-active" : ""}`}
              aria-current={active === l.id ? "location" : undefined}
            >
              <span className="top-link-num">{l.num}</span> {l.label}
            </a>
          ))}
          <Link
            href="/blog"
            className={`top-link${onBlog ? " is-active" : ""}`}
            aria-current={onBlog ? "page" : undefined}
          >
            <span className="top-link-num">06</span> Blog
          </Link>
        </nav>

        <div className="top-right">
          <PkClock />
          <button
            type="button"
            className="top-burger"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" className="top-mobile" aria-label="Mobile">
          {NAV_LINKS.map((l) => (
            <a
              key={l.id}
              href={`/#${l.id}`}
              onClick={() => setOpen(false)}
              className={`top-mobile-link${!onBlog && active === l.id ? " is-active" : ""}`}
              aria-current={active === l.id ? "location" : undefined}
            >
              <span className="top-link-num">{l.num}</span> {l.label}
            </a>
          ))}
          <Link
            href="/blog"
            onClick={() => setOpen(false)}
            className={`top-mobile-link${onBlog ? " is-active" : ""}`}
            aria-current={onBlog ? "page" : undefined}
          >
            <span className="top-link-num">06</span> Blog
          </Link>
        </nav>
      )}
    </header>
  );
}
