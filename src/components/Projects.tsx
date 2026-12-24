"use client";

import { useState } from "react";
import Image from "next/image";
import { PROJECTS, type Project } from "@/data/content";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import { ArrowUpRightIcon, GithubMark, PlusIcon } from "./Icons";

function ProjectRow({
  project,
  open,
  onToggle,
}: {
  project: Project;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <article className={`proj-row${open ? " is-open" : ""}`}>
      <h3 className="proj-heading">
        <button
          type="button"
          className="proj-head"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`panel-${project.id}`}
        >
          <span className="proj-index">{project.index}</span>
          <span className="proj-name">
            {project.name}
            {project.flag && <span className="proj-flag">{project.flag}</span>}
            <span className="proj-period-mobile">{project.period}</span>
          </span>
          <span className="proj-year">{project.period}</span>
          <span className={`proj-toggle${open ? " is-open" : ""}`} aria-hidden="true">
            <PlusIcon size={19} />
          </span>
        </button>
      </h3>

      <div id={`panel-${project.id}`} className="proj-panel" inert={!open}>
        <div className="proj-panel-inner">
          <div className="proj-panel-inner-grid">
            <figure className="proj-media">
              {/* Real project screenshots — natural 16:9 aspect, never cropped */}
              <Image
                src={project.image}
                alt={project.imageCaption}
                loading="lazy"
                width={1370}
                height={768}
                sizes="(max-width: 680px) 100vw, (max-width: 1100px) 55vw, 640px"
              />
              <figcaption>{project.imageCaption}</figcaption>
            </figure>

            <div className="proj-body">
              <p className="proj-desc">{project.description}</p>
              <ul className="proj-tags" aria-label="Technologies">
                {project.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="proj-links">
                <a className="proj-link proj-link-solid" href={project.live} target="_blank" rel="noopener noreferrer">
                  Live site <ArrowUpRightIcon size={16} />
                </a>
                <a className="proj-link proj-link-line" href={project.repo} target="_blank" rel="noopener noreferrer">
                  <GithubMark size={16} /> Source code
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [openId, setOpenId] = useState<string>(PROJECTS[0].id);

  return (
    <section id="work" className="section">
      <div className="wrap-wide">
        <SectionHead
          num="01"
          label="Selected work"
          title={<>Systems,<br />not screenshots<span className="title-dot">.</span></>}
          note="Three builds — open a row to inspect"
        />
        <Reveal>
          <div className="proj-list">
            {PROJECTS.map((p) => (
              <ProjectRow
                key={p.id}
                project={p}
                open={openId === p.id}
                onToggle={() => setOpenId((cur) => (cur === p.id ? "" : p.id))}
              />
            ))}
          </div>
        </Reveal>
        <Reveal delay={100}>
          <p className="proj-footnote">
            More experiments live on{" "}
            <a href="https://github.com/zaheer-ahmed77" target="_blank" rel="noopener noreferrer">
              github.com/zaheer-ahmed77 <ArrowUpRightIcon size={14} />
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
