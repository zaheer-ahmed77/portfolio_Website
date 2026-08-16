"use client";

import { useState, useEffect } from "react";
import Header from "@/components/layouts/Header";
import Image from "next/image";
import Icon from "@/components/ui/Icon";
import User from "@/data/user.json";

const ROLES = [
  "Full Stack Developer",
  "Backend Engineer",
  "AI Builder",
  "System Architect",
];

const TECH_CHIPS = ["React", "Next.js", "Node.js", "TypeScript", "PostgreSQL", "AI/ML"];

/* ────────────────────────────────────────────────────────────────────
   HERO RIGHT — Developer Terminal + Stats Cards
   A rich visual element that directly represents developer identity:
   - A styled terminal window showing real stack / skills
   - Two floating stat cards anchored below
   - Orbital glow blobs for depth
   ───────────────────────────────────────────────────────────────── */

const TERMINAL_LINES = [
  { prompt: "~", cmd: "whoami",           out: "zaheer-ahmed"               },
  { prompt: "~", cmd: "cat stack.json",   out: null                         },
  { prompt: null, cmd: null,              out: '{'                          },
  { prompt: null, cmd: null,              out: '  "frontend": ["React", "Next.js", "TypeScript"],' },
  { prompt: null, cmd: null,              out: '  "backend":  ["Node.js", "Express", "FastAPI"],'  },
  { prompt: null, cmd: null,              out: '  "database": ["PostgreSQL", "MongoDB", "Redis"],'  },
  { prompt: null, cmd: null,              out: '  "devops":   ["Docker", "GitHub Actions", "Nginx"]' },
  { prompt: null, cmd: null,              out: '}'                          },
  { prompt: "~", cmd: "git log --oneline -3", out: null                   },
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
      visibleLines === 0 ? 400 : 120
    );
    return () => clearTimeout(t);
  }, [visibleLines]);

  return (
    <div
      className="hidden lg:flex absolute inset-y-0 right-0 w-[50%] items-center justify-center pr-10 pointer-events-none"
      aria-hidden="true"
    >
      {/* Glow orbs */}
      <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-violet-700/10 rounded-full blur-[90px]" />
      <div className="absolute bottom-1/4 right-1/3 w-48 h-48 bg-violet-900/8 rounded-full blur-[70px]" />

      {/* Main terminal card */}
      <div
        className="relative w-full max-w-[460px] animate-fade-in"
        style={{ animationDelay: "0.4s" }}
      >
        <div className="terminal-card">
          {/* Title bar */}
          <div className="terminal-bar">
            <span className="terminal-dot bg-[#ff5f57]" />
            <span className="terminal-dot bg-[#febc2e]" />
            <span className="terminal-dot bg-[#28c840]" />
            <span className="ml-3 text-[11px] font-mono text-violet-400/60 dark:text-violet-400/50 flex-1 text-center">
              zaheer@dev:~
            </span>
            <Icon icon="lucide:terminal" className="w-3.5 h-3.5 text-violet-500/40" />
          </div>

          {/* Terminal body */}
          <div className="p-5 font-mono text-[12.5px] leading-[1.75] min-h-[280px] overflow-hidden">
            {TERMINAL_LINES.slice(0, visibleLines).map((line, i) => {
              const isLast = i === visibleLines - 1;
              const isCursorLine = line.cmd === "" && !line.out;

              if (isCursorLine) {
                return (
                  <div key={i} className="flex items-center gap-1.5">
                    <span className="text-violet-400/70 dark:text-violet-400/60">~</span>
                    <span className="text-violet-300/80 dark:text-violet-300/70">$</span>
                    <span
                      className="inline-block w-2 h-[14px] bg-violet-400/70 ml-0.5"
                      style={{ animation: "terminalCursor 1.1s step-end infinite" }}
                    />
                  </div>
                );
              }

              if (line.prompt && line.cmd !== null) {
                return (
                  <div key={i} className="flex gap-1.5">
                    <span className="text-violet-400/70 dark:text-violet-400/60 flex-shrink-0">{line.prompt}</span>
                    <span className="text-violet-300/80 dark:text-violet-300/70 flex-shrink-0">$</span>
                    <span className="text-slate-200/90 dark:text-slate-200/80">{line.cmd}</span>
                    {isLast && !isCursorLine && (
                      <span
                        className="inline-block w-2 h-[14px] bg-violet-400/70 ml-0.5 self-center"
                        style={{ animation: "terminalCursor 1.1s step-end infinite" }}
                      />
                    )}
                  </div>
                );
              }

              if (line.out !== null) {
                // colour-code JSON keys / strings
                const isJson = line.out.startsWith("  \"") || line.out === "{" || line.out === "}";
                const isGitHash = /^[a-f0-9]{7} /.test(line.out);

                return (
                  <div key={i} className="pl-4">
                    {isJson ? (
                      <span
                        className="text-emerald-400/70 dark:text-emerald-400/60"
                        dangerouslySetInnerHTML={{
                          __html: line.out
                            .replace(/"([^"]+)":/g, '<span style="color:#a78bfa">"$1"</span>:')
                            .replace(/\[([^\]]+)\]/g, '[<span style="color:#67e8f9">$1</span>]'),
                        }}
                      />
                    ) : isGitHash ? (
                      <span className="text-amber-400/70 dark:text-amber-400/60">{line.out}</span>
                    ) : (
                      <span className="text-violet-300/80 dark:text-violet-300/70 font-bold">{line.out}</span>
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
            { icon: "lucide:code-2",     label: "Projects",  value: "10+" },
            { icon: "lucide:award",      label: "Certs",     value: "5+"  },
            { icon: "lucide:clock",      label: "Experience",value: "3yr" },
          ].map((card, i) => (
            <div
              key={card.label}
              className="glass-panel rounded-xl p-3.5 text-center animate-fade-in-up"
              style={{ animationDelay: `${0.8 + i * 0.12}s` }}
            >
              <Icon icon={card.icon} className="w-4 h-4 text-violet-400 dark:text-violet-400 mx-auto mb-1.5" />
              <p className="text-base font-bold gradient-text font-display leading-none">{card.value}</p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider font-medium">{card.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Edge fade toward left */}
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#07060f] to-transparent dark:from-[#07060f]" />
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#f5f3ff] to-transparent html-light" style={{ display: "var(--light-fade-display, none)" }} />
    </div>
  );
}

/* ── Main Hero Section ─────────────────────────────────────────────── */
export default function Home() {
  const [displayedRole, setDisplayedRole] = useState("");
  const [roleIndex, setRoleIndex]         = useState(0);
  const [isDeleting, setIsDeleting]       = useState(false);

  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    if (!isDeleting && displayedRole === currentRole) {
      const t = setTimeout(() => setIsDeleting(true), 2400);
      return () => clearTimeout(t);
    }
    if (isDeleting && displayedRole === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
      return;
    }
    const speed = isDeleting ? 42 : 72;
    const t = setTimeout(() => {
      setDisplayedRole(
        isDeleting
          ? displayedRole.slice(0, -1)
          : currentRole.slice(0, displayedRole.length + 1)
      );
    }, speed);
    return () => clearTimeout(t);
  }, [displayedRole, roleIndex, isDeleting]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col overflow-hidden
                 bg-[#f5f3ff] dark:bg-[#07060f]"
    >
      {/* ── Background texture ── */}
      <Image
        src="/img/homeBg.webp"
        alt="" fill priority sizes="100vw"
        className="object-cover object-center opacity-[0.03] mix-blend-luminosity select-none pointer-events-none dark:block hidden"
        aria-hidden="true"
      />

      {/* Dot grid */}
      <div className="absolute inset-0 dot-grid opacity-60" aria-hidden="true" />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#07060f] dark:to-[#07060f] hidden dark:block" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#f5f3ff] dark:hidden" aria-hidden="true" />

      {/* Glow orb — top right */}
      <div
        className="absolute top-[-8%] right-[-4%] w-[550px] h-[550px] bg-violet-700/6 dark:bg-violet-700/8 rounded-full blur-[140px] pointer-events-none"
        aria-hidden="true"
      />
      {/* Glow orb — bottom left */}
      <div
        className="absolute bottom-[-4%] left-[-3%] w-[380px] h-[380px] bg-violet-600/5 dark:bg-violet-600/6 rounded-full blur-[110px] pointer-events-none"
        aria-hidden="true"
      />

      {/* Terminal visual — right side */}
      <HeroTerminal />

      {/* Fixed header */}
      <Header />

      {/* ── Hero content ── */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="max-w-7xl mx-auto w-full px-6 md:px-10 pt-28 pb-16">
          <div className="max-w-[600px]">

            {/* Availability badge */}
            <div className="animate-fade-in-up delay-75">
              <span className="section-label">Open to opportunities</span>
            </div>

            {/* Name */}
            <h1
              className="font-display font-bold leading-[1.04] tracking-tight mt-1 animate-fade-in-up delay-150"
              style={{ fontSize: "clamp(2.6rem, 7vw, 5rem)" }}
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
                className="font-semibold text-[#334155] dark:text-[#cbd5e1]"
                style={{ fontSize: "clamp(1.05rem, 2.8vw, 1.5rem)" }}
              >
                {displayedRole}
              </span>
              <span
                className="inline-block w-[2px] h-[1.1em] ml-[3px] bg-violet-500 dark:bg-violet-400 animate-blink rounded-[1px] flex-shrink-0"
                aria-hidden="true"
              />
            </div>

            {/* Description */}
            <p
              className="mt-5 text-[#475569] dark:text-[#64748b] leading-relaxed max-w-[480px] animate-fade-in-up delay-300"
              style={{ fontSize: "clamp(0.875rem, 1.8vw, 1rem)" }}
            >
              {User.intro} Based in{" "}
              <span className="text-[#334155] dark:text-[#94a3b8] font-medium">{User.location}</span>
              , building scalable systems and intelligent web experiences.
            </p>

            {/* Tech chips */}
            <div className="flex flex-wrap gap-2 mt-7 animate-fade-in-up delay-400">
              {TECH_CHIPS.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 text-xs font-semibold rounded-full
                             bg-violet-100 dark:bg-[#100d2a]
                             border border-violet-200 dark:border-violet-900/40
                             text-violet-700 dark:text-[#a78bfa]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3 animate-fade-in-up delay-500">
              <a href="#contact" className="btn-primary">
                <Icon icon="lucide:mail" className="w-4 h-4" />
                Get in Touch
              </a>
              <a
                href="/pdf/resume.pdf"
                download={`${User.name.split(" ").join("_")}_Resume.pdf`}
                className="btn-secondary"
              >
                <Icon icon="bx:file" className="w-4 h-4" />
                View Resume
              </a>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-1 mt-7 animate-fade-in-up delay-600">
              <a
                href={User.social.github.url}
                target="_blank" rel="noopener noreferrer"
                aria-label={`${User.name}'s GitHub`}
                className="p-2.5 rounded-lg text-[#64748b] dark:text-[#475569] hover:text-[#1e1b4b] dark:hover:text-[#f1f5f9] hover:bg-violet-100 dark:hover:bg-white/5 transition-all duration-200"
              >
                <Icon icon="lucide:github" className="w-5 h-5" />
              </a>
              <a
                href={User.social.linkedin}
                target="_blank" rel="noopener noreferrer"
                aria-label={`${User.name}'s LinkedIn`}
                className="p-2.5 rounded-lg text-[#64748b] dark:text-[#475569] hover:text-[#0f62fe] hover:bg-blue-50 dark:hover:bg-blue-500/5 transition-all duration-200"
              >
                <Icon icon="meteor-icons:linkedin" className="w-5 h-5" />
              </a>
              {User.social.website && (
                <a
                  href={`https://${User.social.website}`}
                  target="_blank" rel="noopener noreferrer"
                  aria-label={`${User.name}'s Website`}
                  className="p-2.5 rounded-lg text-[#64748b] dark:text-[#475569] hover:text-violet-700 dark:hover:text-[#a78bfa] hover:bg-violet-50 dark:hover:bg-violet-500/5 transition-all duration-200"
                >
                  <Icon icon="mdi:web" className="w-5 h-5" />
                </a>
              )}
              <div className="ml-3 h-px w-8 bg-gradient-to-r from-violet-300/40 dark:from-violet-900/60 to-transparent" aria-hidden="true" />
              <span className="ml-2 text-[11px] text-[#94a3b8] dark:text-[#334155]">Find me online</span>
            </div>

          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="relative z-10 flex justify-center pb-8 animate-fade-in-up delay-700">
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="flex flex-col items-center gap-1.5 text-[#94a3b8] dark:text-[#334155] hover:text-violet-600 dark:hover:text-violet-400 transition-colors duration-200 group"
        >
          <div
            className="w-[1px] h-7 bg-gradient-to-b from-transparent to-violet-500/60 group-hover:to-violet-500 transition-all duration-300"
            aria-hidden="true"
          />
          <Icon icon="lucide:chevron-down" className="w-3.5 h-3.5 animate-bounce" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
