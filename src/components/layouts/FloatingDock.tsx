"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/ui/Icon";

const ITEMS = [
  { href: "#home", label: "Home", icon: "lucide:house" },
  { href: "#projects", label: "Work", icon: "lucide:panels-top-left" },
  { href: "#about", label: "About", icon: "lucide:user-round" },
  { href: "#skills", label: "Skills", icon: "lucide:blocks" },
  { href: "#achievements", label: "Journey", icon: "lucide:milestone" },
  { href: "#contact", label: "Contact", icon: "lucide:send" },
];

export default function FloatingDock() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const sections = ITEMS.map(({ href }) => document.querySelector(href)).filter(Boolean) as Element[];
    const observer = new IntersectionObserver((entries) => {
      const current = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (current?.target.id) setActive(current.target.id);
    }, { rootMargin: "-25% 0px -55% 0px", threshold: [0, .15, .35, .6] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  return (
    <nav className="floating-dock" aria-label="Page sections">
      {ITEMS.map((item) => {
        const selected = active === item.href.slice(1);
        return (
          <a key={item.href} href={item.href} className={`dock-item${selected ? " dock-active" : ""}`} aria-current={selected ? "location" : undefined} aria-label={item.label} title={item.label}>
            <Icon icon={item.icon} className="dock-icon" aria-hidden="true" />
            <span className="dock-label">{item.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
