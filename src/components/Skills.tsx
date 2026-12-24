"use client";

import { useState } from "react";
import { SKILL_GROUPS } from "@/data/content";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";

/** Real brand logos live in public/img/logos (Devicon / Simple Icons SVGs).
 *  Practices without a brand mark (RAG, ML…) get a monogram tile instead. */
const LOGO_FILES: Record<string, string> = {
  "React.js": "reactjs", "Next.js": "nextjs", Vite: "vite",
  TypeScript: "typescript", JavaScript: "javascript",
  "Tailwind CSS": "tailwindcss", Flutter: "flutter",
  "Node.js": "nodejs", "Express.js": "expressjs", Hono: "hono",
  FastAPI: "fastapi", Python: "python", Nginx: "nginx",
  "GitHub Actions": "githubactions", PostgreSQL: "postgresql",
  MongoDB: "mongodb", MySQL: "mysql", Redis: "redis",
  LangChain: "langchain", "OpenAI API": "openaiapi",
  PyTorch: "pytorch", TensorFlow: "tensorflow",
  AWS: "aws", Docker: "docker", "Clerk Auth": "clerkauth",
};

const MONOGRAMS: Record<string, string> = {
  Pinecone: "PI", "RAG Pipelines": "RAG",
  "Machine Learning": "ML", "Deep Learning": "DL",
  "System Design": "SD", "Problem Solving": "PS",
};

function SkillTile({ name }: { name: string }) {
  const file = LOGO_FILES[name];
  return (
    <span className="skill-tile" aria-hidden="true">
      {file ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img src={`/img/logos/${file}.svg`} alt="" loading="lazy" width={26} height={26} />
      ) : (
        <span className="skill-tile-mono">{MONOGRAMS[name] ?? name.slice(0, 2).toUpperCase()}</span>
      )}
    </span>
  );
}

export default function Skills() {
  const [activeId, setActiveId] = useState(SKILL_GROUPS[0].id);
  const active = SKILL_GROUPS.find((g) => g.id === activeId) ?? SKILL_GROUPS[0];
  const total = SKILL_GROUPS.reduce((n, g) => n + g.skills.length, 0);

  return (
    <section id="toolkit" className="section">
      <div className="wrap-wide">
        <SectionHead
          num="03"
          label="Toolkit"
          title={<>Thirty-one tools,<br />five <em>stacks</em><span className="title-dot">.</span></>}
          note={`${total} entries — select a stack`}
        />

        <Reveal>
          <div className="skills-layout">
            <div className="skills-tabs" role="group" aria-label="Skill categories">
              {SKILL_GROUPS.map((g, i) => (
                <button
                  key={g.id}
                  type="button"
                  aria-pressed={activeId === g.id}
                  aria-controls="skills-panel"
                  className={`skill-tab${activeId === g.id ? " is-active" : ""}`}
                  onClick={() => setActiveId(g.id)}
                >
                  <span className="skill-tab-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="skill-tab-name">{g.title}</span>
                  <span className="skill-tab-count">{g.skills.length}</span>
                </button>
              ))}
            </div>

            <div className="skills-panel" id="skills-panel" aria-live="polite" aria-label={`${active.title} skills`}>
              <p className="skills-panel-head">
                <span>{active.title}</span>
                <span>{String(active.skills.length).padStart(2, "0")} entries</span>
              </p>
              <ul className="skills-big-list" key={active.id}>
                {active.skills.map((s, i) => (
                  <li key={s} style={{ animationDelay: `${i * 55}ms` }}>
                    <span className="skills-big-index">{String(i + 1).padStart(2, "0")}</span>
                    <SkillTile name={s} />
                    <span className="skills-big-name">{s}</span>
                    <span className="skills-big-sq" aria-hidden="true" />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
