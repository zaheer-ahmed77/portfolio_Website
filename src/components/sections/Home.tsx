"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Icon from "@/components/ui/Icon";
import User from "@/data/user.json";

/* 3D scene — client-only, code-split out of the initial bundle */
const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => null,
});

const TECH_CHIPS = ["React", "Next.js", "Node.js", "TypeScript", "PostgreSQL", "AI/ML"];

/* ── Main Hero Section ─────────────────────────────────────────────── */
export default function Home() {
  const displayedRole = "Full-Stack & AI Software Engineer";

  return (
    <section
      id="home"
      className="relative min-h-[92svh] flex flex-col overflow-hidden bg-[#f6f4ec]"
    >
      {/* ── 3D Liquid Glass scene (decorative, aria-labelled) ── */}
      <HeroScene />

      {/* Bottom fade into the next section */}
      <div
        className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#f6f4ec] z-[1]"
        aria-hidden="true"
      />

      {/* Updated profile portrait; single-file image replacement point. */}
      <div className="hero-portrait" aria-hidden="true">
        <Image src="/img/me.webp" alt="" fill priority sizes="(max-width: 768px) 0px, 46vw" className="object-contain object-bottom" />
      </div>

      {/* ── Hero content ── */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="max-w-7xl mx-auto w-full px-6 md:px-10 pt-32 pb-16">
          <div className="hero-copy max-w-[600px]">
            {/* Availability badge — iOS status pill */}
            <div className="animate-fade-in-up delay-75">
              <span className="inline-flex items-center gap-2.5 rounded-full bg-white/80 border border-black/[0.08] px-3.5 py-2 text-[13px] font-medium text-[#3a3a3c]">
                <span className="w-2 h-2 rounded-full bg-[#174a3b]" aria-hidden="true" />
                Open to opportunities
              </span>
            </div>

            {/* Name */}
            <h1
              className="font-display text-display mt-5 animate-fade-in-up delay-150"
            >
              <span className="gradient-text">{User.name}</span>
            </h1>

            {/* Typing role */}
            <div
              className="mt-3 flex items-center animate-fade-in-up delay-200"
              aria-live="polite"
              aria-label={`Role: ${displayedRole}`}
            >
              <span
                className="font-semibold text-[#3a3a3c] tracking-tight"
                style={{ fontSize: "clamp(1.1rem, 2.6vw, 1.5rem)" }}
              >
                {displayedRole}
              </span>
            </div>

            {/* Description */}
            <p className="mt-5 text-[#5f5f63] leading-relaxed max-w-[480px] text-body animate-fade-in-up delay-300">
              {User.intro} Based in{" "}
              <span className="text-[#1d1d1f] font-medium">{User.location}</span>,
              building scalable systems and intelligent web experiences.
            </p>

            {/* Tech chips */}
            <div className="flex flex-wrap gap-2 mt-7 animate-fade-in-up delay-400">
              {TECH_CHIPS.map((tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-1.5 text-[13px] font-medium rounded-full bg-white/75 backdrop-blur-md border border-black/[0.06] text-[#3a3a3c] shadow-[0_1px_4px_rgba(0,0,0,0.04)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3 animate-fade-in-up delay-500">
              <a href="#contact" className="btn-primary">
                <Icon icon="lucide:mail" className="w-4 h-4" aria-hidden="true" />
                Get in Touch
              </a>
              <a
                href="/pdf/resume.pdf"
                download={`${User.name.split(" ").join("_")}_Resume.pdf`}
                className="btn-secondary"
              >
                <Icon icon="lucide:file-text" className="w-4 h-4" aria-hidden="true" />
                View Resume
              </a>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-1 mt-7 animate-fade-in-up delay-600">
              <a
                href={User.social.github.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${User.name}'s GitHub`}
                className="p-2.5 rounded-full text-[#5f5f63] hover:text-[#1d1d1f] hover:bg-black/5 transition-all duration-200 min-w-11 min-h-11 flex items-center justify-center"
              >
                <Icon icon="lucide:github" className="w-5 h-5" />
              </a>
              <a
                href={User.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${User.name}'s LinkedIn`}
                className="p-2.5 rounded-full text-[#5f5f63] hover:text-[#0a66c2] hover:bg-[#0a66c2]/8 transition-all duration-200 min-w-11 min-h-11 flex items-center justify-center"
              >
                <Icon icon="lucide:linkedin" className="w-5 h-5" />
              </a>
              {User.social.website && (
                <a
                  href={`https://${User.social.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${User.name}'s Website`}
                  className="p-2.5 rounded-full text-[#5f5f63] hover:text-[#174a3b] hover:bg-[#174a3b]/8 transition-all duration-200 min-w-11 min-h-11 flex items-center justify-center"
                >
                  <Icon icon="lucide:globe" className="w-5 h-5" />
                </a>
              )}
              <div
                className="ml-3 h-px w-8 bg-gradient-to-r from-black/15 to-transparent"
                aria-hidden="true"
              />
              <span className="ml-2 text-[11px] text-[#86868b]">
                Find me online
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="relative z-10 flex justify-center pb-8 animate-fade-in-up delay-700">
        <a
          href="#projects"
          aria-label="Explore selected work"
          className="flex flex-col items-center gap-1.5 text-[#86868b] hover:text-[#174a3b] transition-colors duration-200 group"
        >
          <div
            className="w-[1.5px] h-7 bg-gradient-to-b from-transparent to-[#174a3b]/50 group-hover:to-[#174a3b] transition-all duration-300"
            aria-hidden="true"
          />
          <Icon
            icon="lucide:chevron-down"
            className="w-4 h-4 animate-bounce"
            aria-hidden="true"
          />
        </a>
      </div>
    </section>
  );
}
