"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import Header from "@/components/layouts/Header";
import Icon from "@/components/ui/Icon";
import User from "@/data/user.json";

/* Reduced-motion media query as an external store (SSR-safe) */
function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}
function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function getReducedMotionServerSnapshot() {
  return false;
}

/* 3D scene — client-only, code-split out of the initial bundle */
const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => null,
});

const ROLES = [
  "Full Stack Developer",
  "Backend Engineer",
  "AI Builder",
  "System Architect",
];

const TECH_CHIPS = ["React", "Next.js", "Node.js", "TypeScript", "PostgreSQL", "AI/ML"];

/* ────────────────────────────────────────────────────────────────────
   HERO RIGHT — Developer Terminal + Stats Cards
   Preserved from the original site, re-skinned as iOS Liquid Glass:
   a frosted console over the live 3D scene + floating stat cards.
   ───────────────────────────────────────────────────────────────── */
const TERMINAL_LINES = [
  { prompt: "~", cmd: "whoami",           out: "zaheer-ahmed"               },
  { prompt: "~", cmd: "cat stack.json",   out: null                         },
  { prompt: null, cmd: null,              out: "{"                          },
  { prompt: null, cmd: null,              out: '  "frontend": ["React", "Next.js", "TypeScript"],' },
  { prompt: null, cmd: null,              out: '  "backend":  ["Node.js", "Hono", "FastAPI"],'      },
  { prompt: null, cmd: null,              out: '  "database": ["PostgreSQL", "MongoDB", "Redis"],'  },
  { prompt: null, cmd: null,              out: '  "ai":       ["LangChain", "Pinecone", "PyTorch"]' },
  { prompt: null, cmd: null,              out: "}"                          },
  { prompt: "~", cmd: "git log --oneline -3", out: null                     },
  { prompt: null, cmd: null,              out: "a3f91d2 feat: AI chat platform v2" },
  { prompt: null, cmd: null,              out: "b72c8e1 feat: brain tumor CNN model" },
  { prompt: null, cmd: null,              out: "c01a5f9 feat: medical AI assistant" },
  { prompt: "~", cmd: "",                 out: null                         }, // cursor line
];

function HeroTerminal() {
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    if (visibleLines >= TERMINAL_LINES.length) return;
    const t = setTimeout(
      () => setVisibleLines((v) => v + 1),
      visibleLines === 0 ? 500 : 130
    );
    return () => clearTimeout(t);
  }, [visibleLines]);

  return (
    <div
      className="hidden lg:flex absolute inset-y-0 right-0 w-[50%] items-center justify-center pr-10 pointer-events-none z-10"
      aria-hidden="true"
    >
      <div
        className="relative w-full max-w-[452px] animate-fade-in"
        style={{ animationDelay: "0.5s" }}
      >
        {/* Main terminal card — glass over the 3D scene */}
        <div className="terminal-card">
          {/* Title bar */}
          <div className="terminal-bar">
            <span className="terminal-dot bg-[#ff5f57]" />
            <span className="terminal-dot bg-[#febc2e]" />
            <span className="terminal-dot bg-[#28c840]" />
            <span className="ml-3 text-[11px] font-mono text-[#86868b] flex-1 text-center">
              zaheer@dev:~
            </span>
            <Icon icon="lucide:terminal" className="w-3.5 h-3.5 text-[#86868b]" />
          </div>

          {/* Terminal body */}
          <div className="p-5 font-mono text-[12.5px] leading-[1.75] min-h-[280px] overflow-hidden">
            {TERMINAL_LINES.slice(0, visibleLines).map((line, i) => {
              const isLast = i === visibleLines - 1;
              const isCursorLine = line.cmd === "" && !line.out;

              if (isCursorLine) {
                return (
                  <div key={i} className="flex items-center gap-1.5">
                    <span className="text-[#86868b]">~</span>
                    <span className="text-[#174a3b]">$</span>
                    <span
                      className="inline-block w-2 h-[14px] bg-[#174a3b] ml-0.5"
                      style={{ animation: "terminalCursor 1.1s step-end infinite" }}
                    />
                  </div>
                );
              }

              if (line.prompt && line.cmd !== null) {
                return (
                  <div key={i} className="flex gap-1.5">
                    <span className="text-[#86868b] flex-shrink-0">{line.prompt}</span>
                    <span className="text-[#174a3b] flex-shrink-0">$</span>
                    <span className="text-[#1d1d1f] font-medium">{line.cmd}</span>
                    {isLast && !isCursorLine && (
                      <span
                        className="inline-block w-2 h-[14px] bg-[#174a3b] ml-0.5 self-center"
                        style={{ animation: "terminalCursor 1.1s step-end infinite" }}
                      />
                    )}
                  </div>
                );
              }

              if (line.out !== null) {
                const isJson =
                  line.out.startsWith('  "') || line.out === "{" || line.out === "}";
                const isGitHash = /^[a-f0-9]{7} /.test(line.out);

                return (
                  <div key={i} className="pl-4">
                    {isJson ? (
                      <span
                        className="text-[#0f766e]"
                        dangerouslySetInnerHTML={{
                          __html: line.out
                            .replace(
                              /"([^"]+)":/g,
                              '<span style="color:#174a3b">"$1"</span>:'
                            )
                            .replace(
                              /\[([^\]]+)\]/g,
                              '[<span style="color:#0369a1">$1</span>]'
                            ),
                        }}
                      />
                    ) : isGitHash ? (
                      <span className="text-[#b45309]">{line.out}</span>
                    ) : (
                      <span className="text-[#4c1d95] font-bold">{line.out}</span>
                    )}
                  </div>
                );
              }

              return null;
            })}
          </div>
        </div>

        {/* Floating stat cards below terminal */}
        <div className="mt-4 grid grid-cols-3 gap-3 pointer-events-none">
          {[
            { icon: "lucide:layers",     label: "Projects",   value: "10+" },
            { icon: "lucide:badge-check", label: "Certs",     value: "10+" },
            { icon: "lucide:clock",      label: "Experience", value: "3yr" },
          ].map((card, i) => (
            <div
              key={card.label}
              className="glass-panel rounded-2xl p-3.5 text-center animate-fade-in-up"
              style={{ animationDelay: `${0.9 + i * 0.12}s` }}
            >
              <Icon
                icon={card.icon}
                className="w-4 h-4 text-[#174a3b] mx-auto mb-1.5"
              />
              <p className="text-base font-bold text-[#1d1d1f] leading-none tracking-tight">
                {card.value}
              </p>
              <p className="text-[10px] text-[#86868b] mt-1 uppercase tracking-wider font-semibold">
                {card.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Main Hero Section ─────────────────────────────────────────────── */
export default function Home() {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const [typedRole, setTypedRole] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  /* Static first role under reduced motion; typewriter otherwise */
  const displayedRole = reducedMotion ? ROLES[0] : typedRole;

  /* Typing effect — skipped entirely under reduced motion */
  useEffect(() => {
    if (reducedMotion) return;

    const currentRole = ROLES[roleIndex];
    if (!isDeleting && typedRole === currentRole) {
      const t = setTimeout(() => setIsDeleting(true), 2400);
      return () => clearTimeout(t);
    }
    if (isDeleting && typedRole === "") {
      const t = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      }, 80);
      return () => clearTimeout(t);
    }
    const speed = isDeleting ? 42 : 72;
    const t = setTimeout(() => {
      setTypedRole(
        isDeleting
          ? typedRole.slice(0, -1)
          : currentRole.slice(0, typedRole.length + 1)
      );
    }, speed);
    return () => clearTimeout(t);
  }, [typedRole, roleIndex, isDeleting, reducedMotion]);

  return (
    <section
      id="home"
      className="relative min-h-[100dvh] flex flex-col overflow-hidden bg-[#f6f4ec]"
    >
      {/* ── 3D Liquid Glass scene (decorative, aria-labelled) ── */}
      <HeroScene />

      {/* Dot grid */}
      <div
        className="absolute inset-0 dot-grid opacity-70 z-0"
        aria-hidden="true"
      />

      {/* Aurora washes — brand tint */}
      <div
        className="aurora top-[-12%] right-[-6%] w-[560px] h-[560px] bg-[#d6b68a]/45"
        aria-hidden="true"
      />
      <div
        className="aurora bottom-[-8%] left-[-6%] w-[420px] h-[420px] bg-[#cad9cf]/50"
        aria-hidden="true"
      />

      {/* Bottom fade into the next section */}
      <div
        className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-b from-transparent to-[#ffffff] z-[1]"
        aria-hidden="true"
      />

      {/* Terminal visual — right side */}
      <HeroTerminal />

      {/* Fixed header */}
      <Header />

      {/* ── Hero content ── */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="max-w-7xl mx-auto w-full px-6 md:px-10 pt-32 pb-16">
          <div className="max-w-[600px]">
            {/* Availability badge — iOS status pill */}
            <div className="animate-fade-in-up delay-75">
              <span className="inline-flex items-center gap-2.5 rounded-full bg-white/80 backdrop-blur-xl border border-black/[0.06] pl-3 pr-4 py-1.5 shadow-[0_2px_10px_-2px_rgba(0,0,0,0.08)] text-[13px] font-medium text-[#3a3a3c]">
                <span
                  className="w-2 h-2 rounded-full bg-[#22c55e] animate-[pulseDot_2s_ease-in-out_infinite]"
                  aria-hidden="true"
                />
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
              <span
                className="inline-block w-[2px] h-[1.05em] ml-[3px] bg-[#174a3b] animate-blink rounded-[1px] flex-shrink-0"
                aria-hidden="true"
              />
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
          href="#about"
          aria-label="Scroll to About section"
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
