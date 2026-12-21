"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Icon from "@/components/ui/Icon";
import User from "@/data/user.json";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), { ssr: false, loading: () => null });
const TECH_CHIPS = ["React", "Next.js", "Node.js", "TypeScript", "PostgreSQL", "AI / ML"];

export default function Home() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-layout">
        <div className="hero-copy">
          <p className="hero-eyebrow"><span className="availability-dot" /> Available for software &amp; AI opportunities</p>
          <h1 className="hero-title">{User.name}<span className="hero-title-period">.</span></h1>
          <p className="hero-role">Full-Stack &amp; AI Software Engineer</p>
          <p className="hero-intro">
            {User.intro} Based in <strong>{User.location}</strong>, I build useful software—from polished web products to explainable AI systems.
          </p>
          <div className="hero-tech" aria-label="Selected technologies">
            {TECH_CHIPS.map((tech) => <span key={tech}>{tech}</span>)}
          </div>
          <div className="hero-actions">
            <a href="#projects" className="btn-primary"><Icon icon="lucide:arrow-down-right" className="w-4 h-4" aria-hidden="true" />Explore my work</a>
            <a href="/pdf/resume.pdf" download="Zaheer_Ahmed_Resume.pdf" className="btn-secondary"><Icon icon="lucide:download" className="w-4 h-4" aria-hidden="true" />Download CV</a>
          </div>
          <div className="hero-socials">
            <a href={User.social.github.url} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Icon icon="lucide:github" className="w-5 h-5" /></a>
            <a href={User.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Icon icon="lucide:linkedin" className="w-5 h-5" /></a>
            {User.social.website && <a href={`https://${User.social.website}`} target="_blank" rel="noopener noreferrer" aria-label="Website"><Icon icon="lucide:globe" className="w-5 h-5" /></a>}
            <span>Hyderabad, Pakistan</span>
          </div>
        </div>
        <div className="hero-visual" aria-label="Zaheer Ahmed portrait and AI workstation illustration">
          <div className="hero-scene-frame"><HeroScene /></div>
          <div className="hero-photo-frame">
            <Image src="/img/me.webp" alt="Zaheer Ahmed, Full-Stack and AI Software Engineer" fill priority sizes="(max-width: 767px) 76vw, (max-width: 1199px) 45vw, 520px" className="hero-photo" />
          </div>
          <div className="hero-photo-caption"><span>01 / PROFILE</span><span>Building what&apos;s next</span></div>
          <span className="hero-orbit-label" aria-hidden="true">AI · SOFTWARE · SYSTEMS</span>
        </div>
      </div>
      <a className="hero-scroll" href="#projects"><span>Scroll to explore</span><Icon icon="lucide:arrow-down" className="w-4 h-4" aria-hidden="true" /></a>
    </section>
  );
}
