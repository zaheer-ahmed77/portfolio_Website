import Image from "next/image";
import Icon from "@/components/ui/Icon";
import ScrollReveal from "@/components/ui/ScrollReveal";
import User from "@/data/user.json";

const STATS = [
  { value: "3+", label: "Years Coding" },
  { value: "10+", label: "Projects Built" },
  { value: "5+", label: "Certifications" },
];

/* ── Orbital tech icons around profile image ─────────────────────── */
const ORBIT_ICONS: {
  icon: string;
  label: string;
  angle: number;   // degrees on ring (0=top, CW)
  ring: 1 | 2;    // which orbit ring
  delay: string;
}[] = [
  { icon: "devicon:react",       label: "React",       angle:  20,  ring: 2, delay: "0s"    },
  { icon: "devicon:nodejs",      label: "Node.js",     angle: 155,  ring: 2, delay: "0.6s"  },
  { icon: "devicon:docker",      label: "Docker",      angle: 285,  ring: 2, delay: "1.2s"  },
  { icon: "devicon:javascript",  label: "JS",          angle:  85,  ring: 1, delay: "0.3s"  },
  { icon: "devicon:typescript",  label: "TS",          angle: 220,  ring: 1, delay: "0.9s"  },
  { icon: "devicon:tailwindcss", label: "Tailwind",    angle: 340,  ring: 1, delay: "1.5s"  },
];

function orbitPosition(angleDeg: number, radiusPx: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180; // -90 so 0 = top
  return {
    left: `calc(50% + ${Math.cos(rad) * radiusPx}px)`,
    top:  `calc(50% + ${Math.sin(rad) * radiusPx}px)`,
    transform: "translate(-50%, -50%)",
  };
}

export default function About() {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-24 bg-[#FAFAFA] dark:bg-[#07060f] overflow-hidden"
    >
      {/* Background accent */}
      <div
        className="absolute top-0 right-0 w-[480px] h-[480px] bg-violet-700/5 rounded-full blur-[140px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <ScrollReveal stagger>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

            {/* ── Left: Content ─────────────────────────────── */}
            <div className="reveal">
              <p className="section-label">Who I am</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#1e1b4b] dark:text-[#f1f5f9] leading-tight tracking-tight">
                Crafting digital experiences
                <br />
                that <span className="gradient-text">scale</span>
              </h2>

              <div className="mt-7 space-y-3.5">
                <p className="text-base font-semibold text-[#1e1b4b] dark:text-[#e2e8f0]">
                  Hey! I&apos;m {User.name}
                </p>
                {User.about.map((text, i) => (
                  <p key={i} className="text-[#475569] dark:text-[#94a3b8] leading-relaxed text-sm">
                    {text}
                  </p>
                ))}
              </div>

              {/* Stats row */}
              <div className="mt-8 grid grid-cols-3 gap-3">
                {STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="p-4 rounded-xl bg-[#f0ebff] dark:bg-[#100d2a] border border-violet-200/60 dark:border-violet-900/30 text-center"
                  >
                    <p className="text-2xl font-bold gradient-text font-display leading-none">
                      {stat.value}
                    </p>
                    <p className="mt-1.5 text-[11px] text-[#6d28d9] dark:text-[#7c3aed] font-semibold uppercase tracking-wider">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Location */}
              <div className="mt-6 inline-flex items-center gap-2 text-sm text-[#64748b]">
                <Icon icon="tdesign:location" className="w-4 h-4 text-violet-600 dark:text-violet-400 flex-shrink-0" />
                <span>{User.location}</span>
              </div>
            </div>

            {/* ── Right: Circular profile + orbital icons ── */}
            <div className="reveal reveal-delay-2 relative flex items-center justify-center select-none">
              {/*
                  Orbital layout — 2 concentric dashed rings
                  with tech icons placed at calculated positions.
                  Image is a circle in the centre.
              */}
              <div
                className="relative flex items-center justify-center"
                style={{ width: 400, height: 400 }}
                aria-label="Profile picture with tech stack icons"
              >
                {/* ── Outermost ring — cyan, spins clockwise ── */}
                <div
                  className="absolute rounded-full border border-dashed animate-spin-slow"
                  style={{
                    width: 380,
                    height: 380,
                    borderColor: "rgba(34,211,238,0.45)",   /* cyan-400 */
                    borderWidth: "1.5px",
                  }}
                  aria-hidden="true"
                />

                {/* ── Middle ring — violet, spins counter-clockwise ── */}
                <div
                  className="absolute rounded-full border border-dashed animate-spin-slow-reverse"
                  style={{
                    width: 285,
                    height: 285,
                    borderColor: "rgba(167,139,250,0.55)",  /* violet-400 */
                    borderWidth: "1.5px",
                  }}
                  aria-hidden="true"
                />

                {/* ── Innermost ring — teal glow, spins clockwise slower ── */}
                <div
                  className="absolute rounded-full border animate-spin-slow"
                  style={{
                    width: 205,
                    height: 205,
                    borderColor: "rgba(45,212,191,0.30)",   /* teal-400 */
                    borderWidth: "1px",
                    animationDuration: "28s",
                  }}
                  aria-hidden="true"
                />

                {/* ── Glow backdrop behind image ── */}
                <div
                  className="absolute rounded-full bg-violet-600/10 dark:bg-violet-500/15 blur-2xl"
                  style={{ width: 200, height: 200 }}
                  aria-hidden="true"
                />

                {/* ── Circular profile image ── */}
                <div
                  className="relative rounded-full overflow-hidden z-10 ring-2 ring-violet-500/30 dark:ring-violet-400/25 shadow-2xl shadow-violet-900/30"
                  style={{ width: 172, height: 172 }}
                >
                  <Image
                    src="/img/me.webp"
                    alt={`${User.name} — Full Stack Developer`}
                    fill
                    className="object-cover object-top"
                    priority
                    sizes="172px"
                  />
                  {/* subtle inner vignette */}
                  <div
                    className="absolute inset-0 rounded-full"
                    style={{
                      background:
                        "radial-gradient(circle at 60% 90%, rgba(109,40,217,0.18) 0%, transparent 65%)",
                    }}
                    aria-hidden="true"
                  />
                </div>

                {/* ── Orbital tech icons ── */}
                {ORBIT_ICONS.map((item) => {
                  const radius = item.ring === 1 ? 142 : 190;
                  const pos    = orbitPosition(item.angle, radius);
                  return (
                    <div
                      key={item.label}
                      className="absolute z-20 animate-float"
                      style={{ ...pos, animationDelay: item.delay }}
                      aria-label={item.label}
                    >
                      <div className="glass-panel flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#5b21b6] dark:text-[#c4b5fd] shadow-lg">
                        <Icon icon={item.icon} width="15" height="15" />
                        <span className="hidden sm:block">{item.label}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
