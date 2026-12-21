import Icon from "@/components/ui/Icon";
import ScrollReveal from "@/components/ui/ScrollReveal";
import achievements from "@/data/achivements.json";

const EDUCATION_WORDS = ["bachelor", "university", "degree", "college", "engineering"];
const LEADERSHIP_WORDS = ["captain", "hackathon participant"];
type Kind = "education" | "award" | "leadership" | "certification";
function kindOf(name: string, place: string): Kind {
  const value = `${name} ${place}`.toLowerCase();
  if (EDUCATION_WORDS.some((word) => value.includes(word))) return "education";
  if (["top performer", "award", "3rd place", "place among"].some((word) => value.includes(word))) return "award";
  if (LEADERSHIP_WORDS.some((word) => value.includes(word))) return "leadership";
  return "certification";
}
const META: Record<Kind, { icon: string; label: string; className: string }> = {
  education: { icon: "lucide:graduation-cap", label: "Education", className: "journey-education" },
  award: { icon: "lucide:award", label: "Award", className: "journey-award" },
  leadership: { icon: "lucide:users-round", label: "Leadership", className: "journey-leadership" },
  certification: { icon: "lucide:badge-check", label: "Certification", className: "journey-certification" },
};

function Entry({ item, featured = false }: { item: (typeof achievements)[number]; featured?: boolean }) {
  const kind = kindOf(item.name, item.place);
  const meta = META[kind];
  return (
    <article className={`journey-card ${meta.className}${featured ? " journey-featured" : ""}`}>
      <div className="journey-card-top"><span className="journey-type"><Icon icon={meta.icon} className="w-4 h-4" aria-hidden="true" />{meta.label}</span><time>{item.time}</time></div>
      <h3>{item.name}</h3>
      {item.url ? <a className="journey-place" href={item.url} target="_blank" rel="noopener noreferrer">{item.place}<Icon icon="lucide:arrow-up-right" className="w-3.5 h-3.5" aria-hidden="true" /></a> : <p className="journey-place">{item.place}</p>}
      {item.shortDesc && <p className="journey-description">{item.shortDesc}</p>}
      {!!item.KeyAchievement.length && <ul>{item.KeyAchievement.map((fact, index) => <li key={index}>{fact}</li>)}</ul>}
    </article>
  );
}

export default function Achievements() {
  const education = achievements.filter((item) => kindOf(item.name, item.place) === "education");
  const highlights = achievements.filter((item) => kindOf(item.name, item.place) !== "education");
  return (
    <section id="achievements" className="journey-section">
      <div className="section-shell">
        <ScrollReveal><div className="section-heading reveal"><p className="section-label">The path so far</p><h2 className="text-headline">Learning, leading &amp; <span className="gradient-text">building.</span></h2><p className="section-intro">A record of the education, recognition, and communities that have shaped my work.</p></div></ScrollReveal>
        {education.length > 0 && <div className="journey-subsection"><div className="journey-subheading"><span>01</span><h3>Education</h3></div><div className="education-grid">{education.map((item) => <Entry key={item.id} item={item} featured />)}</div></div>}
        <div className="journey-subsection"><div className="journey-subheading"><span>02</span><h3>Achievements &amp; community</h3></div><div className="achievement-grid">{highlights.map((item) => <Entry key={item.id} item={item} />)}</div></div>
      </div>
    </section>
  );
}
