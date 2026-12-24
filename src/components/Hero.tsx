import Image from "next/image";
import { PROFILE } from "@/data/content";
import { ArrowRightIcon, ArrowUpRightIcon, DownloadIcon, PlusIcon } from "./Icons";
import HeroCoords from "./HeroCoords";

const STATS = [
  { value: "03", label: "Flagship systems shipped" },
  { value: "31", label: "Tools across five stacks" },
  { value: "14", label: "Credentials & honors" },
  { value: "’26", label: "B.E. MUET — class of" },
];

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="wrap-wide hero-inner">
        {/* meta strip */}
        <div className="hero-meta hero-fade" style={{ animationDelay: "0ms" }}>
          <span>Portfolio — Index / {new Date().getFullYear()}</span>
          <span className="hero-meta-mid">{PROFILE.title}</span>
          <span>25.3792° N · 68.3683° E</span>
        </div>

        <div className="hero-grid">
          <div className="hero-left">
            <p className="hero-availability hero-fade" style={{ animationDelay: "60ms" }}>
              <span className="availability-dot" aria-hidden="true" />
              {PROFILE.availability}
            </p>

            <h1 className="hero-title">
              <span className="hero-line-mask">
                <span className="hero-line" style={{ animationDelay: "120ms" }}>
                  ZAHEER
                  <span className="hero-chip" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round">
                      <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" />
                    </svg>
                  </span>
                </span>
              </span>
              <span className="hero-line-mask">
                <span className="hero-line hero-line-outline" style={{ animationDelay: "260ms" }}>
                  AHMED<span className="hero-asterisk">*</span>
                </span>
              </span>
            </h1>

            <p className="hero-lede hero-fade" style={{ animationDelay: "480ms" }}>
              {PROFILE.intro}
            </p>

            <div className="hero-actions hero-fade" style={{ animationDelay: "580ms" }}>
              <a href="#work" className="cta-btn cta-solid">
                View selected work <ArrowRightIcon size={17} />
              </a>
              <a href={PROFILE.resume} download="Zaheer_Ahmed_Resume.pdf" className="cta-btn cta-line">
                Download CV <DownloadIcon size={17} />
              </a>
              <a href="#contact" className="cta-btn cta-ghost">
                Get in touch <ArrowUpRightIcon size={17} />
              </a>
            </div>

            <dl className="hero-facts hero-fade" style={{ animationDelay: "680ms" }}>
              <div>
                <dt>Focus</dt>
                <dd>Multi-model AI agents · Explainable ML</dd>
              </div>
              <div>
                <dt>Stack</dt>
                <dd>Next.js · Hono · PyTorch · PostgreSQL</dd>
              </div>
              <div>
                <dt>Open to</dt>
                <dd>Remote roles · Freelance builds</dd>
              </div>
              <div>
                <dt>Base</dt>
                <dd>Hyderabad, PK — UTC+5</dd>
              </div>
            </dl>
          </div>

          {/* portrait plate */}
          <figure className="hero-plate hero-fade" style={{ animationDelay: "420ms" }}>
            <span className="tick tick-tl"><PlusIcon size={14} /></span>
            <span className="tick tick-tr"><PlusIcon size={14} /></span>
            <span className="tick tick-bl"><PlusIcon size={14} /></span>
            <span className="tick tick-br"><PlusIcon size={14} /></span>
            <Image
              src="/img/me.webp"
              alt="Zaheer Ahmed wearing sunglasses and a striped blue shirt, arms crossed"
              className="hero-photo"
              width={720}
              height={900}
              sizes="(max-width: 1100px) 430px, 360px"
              priority
            />
            <figcaption className="hero-plate-cap">
              <span><i className="cap-square" /> Fig. 00 — The engineer</span>
              <span>{PROFILE.location}</span>
            </figcaption>
          </figure>
        </div>

        {/* stats strip */}
        <dl className="hero-stats hero-fade" style={{ animationDelay: "700ms" }}>
          {STATS.map((s) => (
            <div className="hero-stat" key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>

        <HeroCoords />
        <p className="hero-scroll" aria-hidden="true">
          Scroll <span>↓</span>
        </p>
      </div>
    </section>
  );
}
