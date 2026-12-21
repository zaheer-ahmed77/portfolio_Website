import Icon from "@/components/ui/Icon";
import ScrollReveal from "@/components/ui/ScrollReveal";
import achievements from "@/data/achivements.json";

/* ── Item type detection: education / award / leadership / cert ── */
const EDUCATION_KEYWORDS = [
  "bachelor",
  "university",
  "degree",
  "college",
  "engineering",
];
const LEADERSHIP_KEYWORDS = ["captain", "hackathon participant"];

function getItemType(
  name: string,
  place: string
): "education" | "award" | "leadership" | "cert" {
  const combined = (name + " " + place).toLowerCase();
  if (EDUCATION_KEYWORDS.some((kw) => combined.includes(kw))) return "education";
  if (
    combined.includes("top performer") ||
    combined.includes("award") ||
    combined.includes("3rd place") ||
    combined.includes("place among")
  )
    return "award";
  if (LEADERSHIP_KEYWORDS.some((kw) => combined.includes(kw)))
    return "leadership";
  return "cert";
}

const TYPE_META = {
  education: {
    icon: "lucide:graduation-cap",
    color: "text-[#0f766e]",
    bg: "bg-[#14b8a6]/10",
    border: "border-[#14b8a6]/25",
    label: "Education",
  },
  award: {
    icon: "lucide:trophy",
    color: "text-[#b45309]",
    bg: "bg-[#f59e0b]/10",
    border: "border-[#f59e0b]/30",
    label: "Award",
  },
  leadership: {
    icon: "lucide:users",
    color: "text-[#6d28d9]",
    bg: "bg-[#6d28d9]/8",
    border: "border-[#6d28d9]/20",
    label: "Leadership",
  },
  cert: {
    icon: "lucide:badge-check",
    color: "text-[#1d4ed8]",
    bg: "bg-[#3b82f6]/10",
    border: "border-[#3b82f6]/25",
    label: "Certification",
  },
};

/* ── Individual timeline item ────────────────────────────────────── */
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
        className="absolute left-0 top-5 flex items-center justify-center w-9 h-9 rounded-full bg-white border z-10 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.1)]"
        style={{ borderColor: "rgba(109,40,217,0.25)" }}
      >
        <Icon icon={meta.icon} className={`w-4 h-4 ${meta.color}`} aria-hidden="true" />
      </div>

      {/* Card */}
      <div className="card-surface p-5 sm:p-6 rounded-[18px] ml-2">
        {/* Header row */}
        <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${meta.bg} ${meta.color} ${meta.border}`}
          >
            {meta.label}
          </span>
          <div className="flex items-center gap-1.5 text-xs text-[#5f5f63]">
            <Icon
              icon="lucide:calendar"
              className="w-3.5 h-3.5 flex-shrink-0"
              aria-hidden="true"
            />
            <span>{achievement.time}</span>
          </div>
        </div>

        {/* Name */}
        <h3 className="text-base sm:text-lg font-bold text-[#1d1d1f] leading-snug tracking-tight">
          {achievement.name}
        </h3>

        {/* Place */}
        {achievement.url ? (
          <a
            href={achievement.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link mt-1 inline-flex items-center gap-1 text-sm text-[#5f5f63] hover:text-[#6d28d9] transition-colors duration-200 cursor-pointer"
          >
            {achievement.place}
            <Icon
              icon="lucide:arrow-up-right"
              className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        ) : (
          <p className="mt-1 text-sm text-[#5f5f63]">{achievement.place}</p>
        )}

        {/* Short description */}
        {achievement.shortDesc && (
          <p className="mt-3 text-body-sm text-[#5f5f63]">
            {achievement.shortDesc}
          </p>
        )}

        {/* Key achievements */}
        {achievement.KeyAchievement.length > 0 && (
          <ul className="mt-4 space-y-2">
            {achievement.KeyAchievement.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 text-body-sm text-[#5f5f63]"
              >
                <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-[#6d28d9]/60" />
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

/* ── Main Achievements section ───────────────────────────────────── */
export default function Achievements() {
  return (
    <section
      id="achievements"
      className="relative py-[var(--section-y)] bg-[#f5f5f7] overflow-hidden"
    >
      {/* Accent */}
      <div
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#6d28d9]/25 to-transparent"
        aria-hidden="true"
      />
      <div
        className="aurora top-16 right-[-4%] w-96 h-96 bg-[#ddd6fe]/45"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <ScrollReveal>
          <div className="reveal">
            <p className="section-label">My journey</p>
            <h2 className="text-headline text-[#1d1d1f]">
              Achievements &amp; <span className="gradient-text">Education</span>
            </h2>
            <p className="mt-4 text-[#5f5f63] max-w-lg text-body-sm">
              Academic foundations, professional certifications, hackathon
              wins, and leadership roles that have shaped my technical journey.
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
