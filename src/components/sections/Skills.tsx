import type { CSSProperties } from "react";
import Icon from "@/components/ui/Icon";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { SKILLS } from "@/data/skills";

/* ── Skill categories ─────────────────────────────────────────────── */
const CATEGORIES: {
  label: string;
  names: string[];
  duration: string;
  reverse?: boolean;
}[] = [
  {
    label: "Backend",
    names: ["Node.js", "Express.js", "Python", "Fast API", "Nginx", "GitHub Actions"],
    duration: "34s",
  },
  {
    label: "Frontend & Styling",
    names: ["React.js", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS"],
    duration: "26s",
    reverse: true,
  },
  {
    label: "Databases",
    names: ["MongoDB", "PostgreSQL", "MySQL", "Redis"],
    duration: "22s",
  },
  {
    label: "AI, ML & Architecture",
    names: ["Machine Learning", "Deep Learning", "System Design", "Problem Solving"],
    duration: "28s",
    reverse: true,
  },
];

/* ── Marquee row component ────────────────────────────────────────── */
function MarqueeRow({
  skills,
  reverse = false,
  duration,
}: {
  skills: typeof SKILLS;
  reverse?: boolean;
  duration: string;
}) {
  // Two copies for seamless infinite scroll
  const doubled = [...skills, ...skills];

  return (
    <div className="flex overflow-hidden gap-3 py-1" aria-hidden="true">
      <div
        className={`flex gap-3 ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}
        style={{ "--marquee-duration": duration } as CSSProperties}
      >
        {doubled.map((skill, i) => (
          <div key={`${skill.name}-${i}`} className="skill-chip">
            {/* Dark mode icon (alternative) */}
            <Icon
              icon={skill.dark ? skill.dark : skill.icon}
              className="dark:block hidden flex-shrink-0"
              width="17"
              height="17"
            />
            {/* Light mode icon */}
            <Icon
              icon={skill.icon}
              className="dark:hidden flex-shrink-0"
              width="17"
              height="17"
            />
            <span>{skill.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Main Skills section ──────────────────────────────────────────── */
export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-20 sm:py-24 bg-[#f0ebff] dark:bg-[#0a0818] overflow-hidden"
    >
      {/* Accent blob */}
      <div
        className="absolute bottom-0 left-0 w-96 h-96 bg-violet-500/5 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-0 right-0 w-72 h-72 bg-violet-600/5 rounded-full blur-[100px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <ScrollReveal>
          <div className="reveal">
            <p className="section-label">What I work with</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#1e1b4b] dark:text-[#f1f5f9] tracking-tight">
              Technical{" "}
              <span className="gradient-text">Skills</span>
            </h2>
            <p className="mt-4 text-[#64748B] dark:text-[#64748B] max-w-lg text-sm leading-relaxed">
              A snapshot of the technologies I use to build scalable, modern systems
              — from the frontend to infrastructure and AI.
            </p>
          </div>
        </ScrollReveal>
      </div>

      {/* Marquee rows */}
      <div className="mt-14 space-y-5">
        {CATEGORIES.map((cat) => {
          const catSkills = cat.names
            .map((name) => SKILLS.find((s) => s.name === name))
            .filter(Boolean) as typeof SKILLS;

          if (!catSkills.length) return null;

          return (
            <div key={cat.label}>
              {/* Category label */}
              <p className="max-w-7xl mx-auto px-6 md:px-10 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6d28d9] dark:text-[#7c3aed] mb-3">
                {cat.label}
              </p>

              {/* Edge fades for marquee */}
              <div className="relative">
                <div className="absolute left-0 inset-y-0 w-20 bg-gradient-to-r from-[#f0ebff] dark:from-[#0a0818] to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 inset-y-0 w-20 bg-gradient-to-l from-[#f0ebff] dark:from-[#0a0818] to-transparent z-10 pointer-events-none" />
                <MarqueeRow
                  skills={catSkills}
                  reverse={cat.reverse}
                  duration={cat.duration}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
