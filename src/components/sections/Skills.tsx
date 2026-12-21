import Icon from "@/components/ui/Icon";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { SKILLS } from "@/data/skills";

const GROUPS = [
  { number: "01", title: "Frontend & mobile", copy: "Interfaces people enjoy using.", names: ["React.js", "Next.js", "Vite", "TypeScript", "JavaScript", "Tailwind CSS", "Flutter"] },
  { number: "02", title: "Backend & platforms", copy: "Reliable APIs and application foundations.", names: ["Node.js", "Express.js", "Hono", "FastAPI", "Python", "Nginx", "GitHub Actions"] },
  { number: "03", title: "Data & storage", copy: "Structured, flexible, and vector data.", names: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Pinecone"] },
  { number: "04", title: "AI, cloud & architecture", copy: "Intelligence that can ship and scale.", names: ["LangChain", "OpenAI API", "PyTorch", "TensorFlow", "RAG Pipelines", "Machine Learning", "Deep Learning", "AWS", "Docker", "Clerk Auth", "System Design", "Problem Solving"] },
];

export default function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="section-shell">
        <ScrollReveal><div className="section-heading reveal">
          <p className="section-label">Tools of the trade</p>
          <h2 className="text-headline">A practical <span className="gradient-text">toolkit.</span></h2>
          <p className="section-intro">Thirty-one technologies and practices I use across product engineering, infrastructure, and applied AI.</p>
        </div></ScrollReveal>
        <div className="skill-groups">
          {GROUPS.map((group, index) => (
            <ScrollReveal key={group.number}>
              <article className={`skill-group reveal skill-group-${index + 1}`}>
                <div className="skill-group-top"><span>{group.number}</span><Icon icon={["lucide:panels-top-left", "lucide:server", "lucide:database", "lucide:brain-circuit"][index]} className="w-5 h-5" aria-hidden="true" /></div>
                <h3>{group.title}</h3><p className="skill-group-copy">{group.copy}</p>
                <ul className="skill-list">
                  {group.names.map((name) => {
                    const skill = SKILLS.find((entry) => entry.name === name);
                    return skill ? <li key={name}><Icon icon={skill.icon} width="17" height="17" aria-hidden="true" /><span>{name}</span></li> : null;
                  })}
                </ul>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
