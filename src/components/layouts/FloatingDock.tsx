"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "@/components/ui/Icon";

const ITEMS = [
  { href: "/", label: "Home", icon: "lucide:house" },
  { href: "/work", label: "Work", icon: "lucide:panels-top-left" },
  { href: "/about", label: "About", icon: "lucide:user-round" },
  { href: "/skills", label: "Skills", icon: "lucide:blocks" },
  { href: "/journey", label: "Journey", icon: "lucide:milestone" },
  { href: "/contact", label: "Contact", icon: "lucide:send" },
];

export default function FloatingDock() {
  const pathname = usePathname();
  return (
    <nav className="floating-dock" aria-label="Main navigation">
      {ITEMS.map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`dock-item${active ? " dock-active" : ""}`}
            aria-current={active ? "page" : undefined}
            aria-label={item.label}
            title={item.label}
          >
            <Icon icon={item.icon} className="dock-icon" aria-hidden="true" />
            <span className="dock-label">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
