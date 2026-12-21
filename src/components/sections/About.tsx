import Image from "next/image";
import Icon from "@/components/ui/Icon";
import ScrollReveal from "@/components/ui/ScrollReveal";
import User from "@/data/user.json";

const STATS = [
  { value: "3+", label: "Years Coding" },
  { value: "10+", label: "Projects Built" },
  { value: "10+", label: "Certifications" },
];

/* ── Orbital tech icons around profile image ─────────────────────── */
const ORBIT_ICONS: {
  icon: string;
  label: string;
  angle: number; // degrees on ring (0=top, CW)
  ring: 1 | 2; // which orbit ring
  delay: string;
}[] = [
  { icon: "devicon:react",       label: "React",    angle: 20,  ring: 2, delay: "0s"   },
  { icon: "devicon:nodejs",      label: "Node.js",  angle: 155, ring: 2, delay: "0.6s" },
  { icon: "devicon:docker",      label: "Docker",   angle: 285, ring: 2, delay: "1.2s" },
  { icon: "devicon:javascript",  label: "JS",       angle: 85,  ring: 1, delay: "0.3s" },
  { icon: "devicon:typescript",  label: "TS",       angle: 220, ring: 1, delay: "0.9s" },
  { icon: "devicon:tailwindcss", label: "Tailwind", angle: 340, ring: 1, delay: "1.5s" },
];

function orbitPosition(angleDeg: number, radiusPx: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180; // -90 so 0 = top
  return {
    left: `calc(50% + ${Math.cos(rad) * radiusPx}px)`,
    top: `calc(50% + ${Math.sin(rad) * radiusPx}px)`,
    transform: "translate(-50%, -50%)",
  };
}

export default function About() {
  return (
    <section
      id="about"
      className="relative py-[var(--section-y)] bg-white overflow-hidden"
    >
      {/* Background accent */}
      <div
        className="aurora top-0 right-[-8%] w-[480px] h-[480px] bg-[#ddd6fe]/50"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <ScrollReveal stagger>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* ── Left: Content ─────────────────────────────── */}
            <div className="reveal">
              <p className="section-label">Who I am</p>
              <h2 className="text-headline text-[#1d1d1f]">
                Crafting digital experiences
                <br />
                that <span className="gradient-text">scale</span>
              </h2>

              <div className="mt-7 space-y-3.5">
                <p className="text-[#1d1d1f] font-semibold text-body">
                  Hey! I&apos;m {User.name}
                </p>
                {User.about.map((text, i) => (
                  <p key={i} className="text-[#5f5f63] text-body-sm">
                    {text}
                  </p>
                ))}
              </div>

              {/* Stats row */}
              <div className="mt-8 grid grid-cols-3 gap-3">
                {STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="p-4 rounded-2xl bg-[#f5f5f7] border border-black/[0.06] text-center"
                  >
                    <p className="text-2xl font-bold gradient-text leading-none tracking-tight">
                      {stat.value}
                    </p>
                    <p className="mt-1.5 text-[11px] text-[#6d28d9] font-semibold uppercase tracking-wider">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Location */}
              <div className="mt-6 inline-flex items-center gap-2 text-sm text-[#5f5f63]">
                <Icon
                  icon="lucide:map-pin"
                  className="w-4 h-4 text-[#6d28d9] flex-shrink-0"
                  aria-hidden="true"
                />
                <span>{User.location}</span>
              </div>
            </div>

            {/* ── Right: Circular profile + orbital icons ── */}
            <div className="reveal reveal-delay-2 relative flex items-center justify-center select-none">
              {/*
                  Orbital layout — concentric rings with tech chips,
                  circular photo in the centre (preserved concept,
                  re-skinned for the light Liquid Glass system).
              */}
              <div
                className="relative flex items-center justify-center"
                style={{ width: 400, height: 400 }}
                aria-label="Profile picture with tech stack icons"
              >
                {/* ── Outer ring — indigo, spins clockwise ── */}
                <div
                  className="absolute rounded-full border border-dashed animate-spin-slow"
                  style={{
                    width: 380,
                    height: 380,
                    borderColor: "rgba(99,102,241,0.35)",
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
                    borderColor: "rgba(109,40,217,0.4)",
                    borderWidth: "1.5px",
                  }}
                  aria-hidden="true"
                />

                {/* ── Inner ring — teal, slow ── */}
                <div
                  className="absolute rounded-full border animate-spin-slow"
                  style={{
                    width: 205,
                    height: 205,
                    borderColor: "rgba(20,184,166,0.3)",
                    borderWidth: "1px",
                    animationDuration: "28s",
                  }}
                  aria-hidden="true"
                />

                {/* ── Soft glow behind image ── */}
                <div
                  className="absolute rounded-full bg-[#c4b5fd]/40 blur-2xl"
                  style={{ width: 210, height: 210 }}
                  aria-hidden="true"
                />

                {/* ── Circular profile image ── */}
                <div
                  className="relative rounded-full overflow-hidden z-10 ring-[3px] ring-white shadow-[0_16px_48px_-12px_rgba(109,40,217,0.35)]"
                  style={{ width: 172, height: 172 }}
                >
                  <Image
                    src="/img/me.webp"
                    alt={`${User.name} — ${User.title}`}
                    fill
                    className="object-cover object-top"
                    priority
                    sizes="172px"
                  />
                </div>

                {/* ── Orbital tech chips ── */}
                {ORBIT_ICONS.map((item) => {
                  const radius = item.ring === 1 ? 142 : 190;
                  const pos = orbitPosition(item.angle, radius);
                  return (
                    <div
                      key={item.label}
                      className="absolute z-20 animate-float"
                      style={{ ...pos, animationDelay: item.delay }}
                      aria-label={item.label}
                    >
                      <div className="glass-panel flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-semibold text-[#3a3a3c]">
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
