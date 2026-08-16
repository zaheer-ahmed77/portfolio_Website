import Icon from "@/components/ui/Icon";
import ScrollReveal from "@/components/ui/ScrollReveal";
import achievements from "@/data/achivements.json";

/* ── Education vs Certification type detection ── */
const EDUCATION_KEYWORDS = [
  "bachelor",
  "university",
  "degree",
  "college",
  "engineering",
];

function getItemType(name: string, place: string): "education" | "award" | "cert" {
  const combined = (name + " " + place).toLowerCase();
  if (EDUCATION_KEYWORDS.some((kw) => combined.includes(kw))) return "education";
  if (combined.includes("top performer") || combined.includes("award"))
    return "award";
  return "cert";
}

const TYPE_META = {
  education: {
    icon: "lucide:graduation-cap",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/25",
    label: "Education",
  },
  award: {
    icon: "lucide:award",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/25",
    label: "Award",
  },
  cert: {
    icon: "lucide:badge-check",
    color: "text-indigo-400",
    bg: "bg-indigo-500/10",
    border: "border-indigo-500/20",
    label: "Certification",
  },
};

/* ── Individual timeline item ── */
function TimelineItem({
  achievement,
  index,
}: {
  achievement: (typeof achievements)[0];
  index: number;
}) {
  const type = getItemType(achievement.name, achievement.place);
  const meta = TYPE_META[type];

  return (
    <div className={`reveal reveal-delay-${Math.min(index + 1, 6)} relative pl-12 sm:pl-14`}>
      {/* Timeline dot */}
      <div
        className="absolute left-0 top-5 flex items-center justify-center w-9 h-9 rounded-full border bg-[#0D1117] dark:bg-[#0D1117] bg-white z-10"
        style={{ borderColor: "rgba(99, 102, 241, 0.3)" }}
      >
        <Icon icon={meta.icon} className={`w-4 h-4 ${meta.color}`} />
      </div>

      {/* Connector line segment */}
      {/* (global .timeline-line handles the continuous vertical line) */}

      {/* Card */}
      <div className="card-surface p-5 sm:p-6 rounded-xl ml-2">
        {/* Header row */}
        <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${meta.bg} ${meta.color} ${meta.border}`}
            >
              {meta.label}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-[#64748B]">
            <Icon icon="uil:calender" className="w-3.5 h-3.5 flex-shrink-0" />
            <span>{achievement.time}</span>
          </div>
        </div>

        {/* Name */}
        <h3 className="text-base sm:text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC] leading-snug">
          {achievement.name}
        </h3>

        {/* Place */}
        {achievement.url ? (
          <a
            href={achievement.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link mt-1 inline-flex items-center gap-1 text-sm text-[#64748B] hover:text-[#818CF8] transition-colors duration-200"
          >
            {achievement.place}
            <Icon
              icon="heroicons:arrow-up-right-16-solid"
              className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
            />
          </a>
        ) : (
          <p className="mt-1 text-sm text-[#64748B]">{achievement.place}</p>
        )}

        {/* Short description */}
        {achievement.shortDesc && (
          <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-[#64748B]">
            {achievement.shortDesc}
          </p>
        )}

        {/* Key achievements */}
        {achievement.KeyAchievement.length > 0 && (
          <ul className="mt-4 space-y-2">
            {achievement.KeyAchievement.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 text-sm text-[#475569] dark:text-[#64748B]"
              >
                <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-indigo-500/70" />
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

/* ── Main Achievements section ── */
export default function Achievements() {
  return (
    <section
      id="achievements"
      className="relative py-20 sm:py-24 bg-[#f0ebff] dark:bg-[#0a0818] overflow-hidden"
    >
      {/* Accent */}
      <div
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute top-16 right-0 w-96 h-96 bg-violet-600/5 rounded-full blur-[130px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <ScrollReveal>
          <div className="reveal">
            <p className="section-label">My journey</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#1e1b4b] dark:text-[#f1f5f9] tracking-tight">
              Achievements &{" "}
              <span className="gradient-text">Education</span>
            </h2>
            <p className="mt-4 text-[#64748B] dark:text-[#64748B] max-w-lg text-sm leading-relaxed">
              Academic foundations, professional certifications, and
              recognitions that have shaped my technical journey.
            </p>
          </div>
        </ScrollReveal>

        {/* Timeline */}
        <ScrollReveal stagger className="mt-14">
          <div className="relative">
            {/* Vertical connector line */}
            <div className="timeline-line" aria-hidden="true" />

            {/* Items */}
            <div className="space-y-6">
              {achievements.map((achievement, index) => (
                <TimelineItem
                  key={achievement.id}
                  achievement={achievement}
                  index={index}
                />
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
