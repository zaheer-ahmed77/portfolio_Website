import type { CSSProperties } from "react";
import Icon from "@/components/ui/Icon";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { SKILLS } from "@/data/skills";

/* ── Skill categories (from CV skill groups) ─────────────────────── */
const CATEGORIES: {
  label: string;
  names: string[];
  duration: string;
  reverse?: boolean;
}[] = [
  {
    label: "Frontend & Mobile",
    names: [
      "React.js",
      "Next.js",
      "Vite",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Flutter",
    ],
    duration: "36s",
  },
  {
    label: "Backend & Frameworks",
    names: [
      "Node.js",
      "Express.js",
      "Hono",
      "FastAPI",
      "Python",
      "Nginx",
      "GitHub Actions",
    ],
    duration: "34s",
    reverse: true,
  },
  {
    label: "Databases & Vector Stores",
    names: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Pinecone"],
    duration: "24s",
  },
  {
    label: "AI, ML & Architecture",
    names: [
      "LangChain",
      "OpenAI API",
      "PyTorch",
      "TensorFlow",
      "RAG Pipelines",
      "Machine Learning",
      "Deep Learning",
      "AWS",
      "Docker",
      "Clerk Auth",
      "System Design",
      "Problem Solving",
    ],
    duration: "46s",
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
    <div
      className="marquee-row flex overflow-hidden gap-3 py-1"
      aria-hidden="true"
    >
      <div
        className={`flex gap-3 ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}
        style={{ "--marquee-duration": duration } as CSSProperties}
      >
        {doubled.map((skill, i) => (
          <div key={`${skill.name}-${i}`} className="skill-chip">
            <Icon
              icon={skill.icon}
              className="flex-shrink-0"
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
      className="relative py-[var(--section-y)] bg-[#f5f5f7] overflow-hidden"
    >
      {/* Accent blobs */}
      <div
        className="aurora bottom-0 left-[-4%] w-96 h-96 bg-[#bfdbfe]/45"
        aria-hidden="true"
      />
      <div
        className="aurora top-0 right-[-2%] w-72 h-72 bg-[#ddd6fe]/45"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <ScrollReveal>
          <div className="reveal">
            <p className="section-label">What I work with</p>
            <h2 className="text-headline text-[#1d1d1f]">
              Technical <span className="gradient-text">Skills</span>
            </h2>
            <p className="mt-4 text-[#5f5f63] max-w-lg text-body-sm">
              A snapshot of the technologies I use to build scalable, modern
              systems — from the frontend to infrastructure and AI.
            </p>
          </div>
        </ScrollReveal>
      </div>

      {/* Marquee rows — pause on hover/focus (CSS .marquee-row) */}
      <div className="mt-14 space-y-5">
        {CATEGORIES.map((cat) => {
          const catSkills = cat.names
            .map((name) => SKILLS.find((s) => s.name === name))
            .filter(Boolean) as typeof SKILLS;

          if (!catSkills.length) return null;

          return (
            <div key={cat.label}>
              {/* Category label */}
              <p className="max-w-7xl mx-auto px-6 md:px-10 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6d28d9] mb-3">
                {cat.label}
              </p>

              {/* Edge fades for marquee */}
              <div className="relative">
                <div
                  className="absolute left-0 inset-y-0 w-16 sm:w-24 bg-gradient-to-r from-[#f5f5f7] to-transparent z-10 pointer-events-none"
                  aria-hidden="true"
                />
                <div
                  className="absolute right-0 inset-y-0 w-16 sm:w-24 bg-gradient-to-l from-[#f5f5f7] to-transparent z-10 pointer-events-none"
                  aria-hidden="true"
                />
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
