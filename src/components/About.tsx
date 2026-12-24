import { PROFILE } from "@/data/content";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import { ArrowUpRightIcon } from "./Icons";

const FACTS: [string, string][] = [
  ["Role", PROFILE.title],
  ["Base", `${PROFILE.location} — 25.3792° N, 68.3683° E`],
  ["Degree", "B.E. Software Engineering · MUET Jamshoro (2022–2026)"],
  ["Application layer", "Next.js · React · Hono · Node.js"],
  ["Data layer", "PostgreSQL · MongoDB · Redis"],
  ["AI systems", "LangChain · Pinecone · PyTorch"],
];

export default function About() {
  return (
    <section id="profile" className="section section-alt">
      <div className="wrap-wide">
        <SectionHead
          num="02"
          label="Profile"
          title={<>Engineer first,<br /><em>frameworks second</em><span className="title-dot">.</span></>}
        />

        <div className="about-grid">
          <Reveal>
            <blockquote className="about-quote">
              <p>“{PROFILE.about[0]}”</p>
              <cite>— Zaheer Ahmed</cite>
            </blockquote>
          </Reveal>

          <Reveal delay={120}>
            <div className="about-rest">
              <p>{PROFILE.about[1]}</p>
              <p>{PROFILE.about[2]}</p>

              <table className="fact-table">
                <tbody>
                  {FACTS.map(([k, v]) => (
                    <tr key={k}>
                      <th scope="row">{k}</th>
                      <td>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="about-links">
                <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                  GitHub — @{PROFILE.githubHandle} <ArrowUpRightIcon size={15} />
                </a>
                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn <ArrowUpRightIcon size={15} />
                </a>
                <a href={PROFILE.resume} download="Zaheer_Ahmed_Resume.pdf">
                  Download CV <ArrowUpRightIcon size={15} />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
