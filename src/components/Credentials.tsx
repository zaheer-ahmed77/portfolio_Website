"use client";

import { useMemo, useState } from "react";
import { CREDENTIALS, type CredentialCategory } from "@/data/content";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import { ArrowUpRightIcon } from "./Icons";

const FILTERS: CredentialCategory[] = ["All", "Education", "Awards", "Certifications", "Leadership"];

export default function Credentials() {
  const [filter, setFilter] = useState<CredentialCategory>("All");

  const counts = useMemo(() => {
    const map = new Map<CredentialCategory, number>([["All", CREDENTIALS.length]]);
    CREDENTIALS.forEach((c) => map.set(c.category, (map.get(c.category) ?? 0) + 1));
    return map;
  }, []);

  const visible = filter === "All" ? CREDENTIALS : CREDENTIALS.filter((c) => c.category === filter);

  return (
    <section id="record" className="section section-alt">
      <div className="wrap-wide">
        <SectionHead
          num="04"
          label="The record"
          title={<>Education, awards<br />&amp; <em>everything else</em><span className="title-dot">.</span></>}
          note={`${CREDENTIALS.length} entries — filterable`}
        />

        <Reveal>
          <div className="cred-filters" role="group" aria-label="Filter credentials">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                className={`cred-filter${filter === f ? " is-active" : ""}`}
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
              >
                {f} <sup>{counts.get(f) ?? 0}</sup>
              </button>
            ))}
          </div>

          <ol className="cred-list" key={filter}>
            {visible.map((c, i) => (
              <li className="cred-row" key={`${c.time}-${c.name}`} style={{ animationDelay: `${i * 45}ms` }}>
                <span className="cred-time">{c.time}</span>
                <div className="cred-main">
                  {c.category === "Education" && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      className="muet-logo"
                      src="/img/muet-logo.svg"
                      alt="Mehran University of Engineering and Technology logo"
                      width={855}
                      height={165}
                      loading="lazy"
                    />
                  )}
                  <h3>
                    {c.name}
                    {c.url && (
                      <a
                        href={c.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${c.name} — external link`}
                        className="cred-ext"
                      >
                        <ArrowUpRightIcon size={16} />
                      </a>
                    )}
                  </h3>
                  <p className="cred-place">{c.place}</p>
                  <p className="cred-desc">{c.shortDesc}</p>
                  {c.points && (
                    <ul className="cred-points">
                      {c.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  )}
                </div>
                <span className="cred-cat">{c.category}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
