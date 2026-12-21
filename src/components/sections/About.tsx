import Image from "next/image";
import Icon from "@/components/ui/Icon";
import ScrollReveal from "@/components/ui/ScrollReveal";
import User from "@/data/user.json";

const STATS = [
  { value: "3+", label: "Years building" },
  { value: "10+", label: "Projects" },
  { value: "10+", label: "Certifications" },
];

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="section-shell about-layout">
        <ScrollReveal>
          <div className="about-copy reveal">
            <p className="section-label">A little about me</p>
            <h2 className="text-headline">Engineering with <span className="gradient-text">intent.</span></h2>
            <p className="about-lead">I&apos;m {User.name}—a software engineer who enjoys turning complex ideas into clear, dependable products.</p>
            <div className="about-paragraphs">
              {User.about.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </div>
            <div className="about-stats">
              {STATS.map((stat) => <div key={stat.label} className="about-stat"><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
            </div>
            <p className="about-location"><Icon icon="lucide:map-pin" className="w-4 h-4" aria-hidden="true" />{User.location}</p>
          </div>
        </ScrollReveal>
        <ScrollReveal>
          <div className="about-portrait reveal">
            <div className="about-photo-wrap">
              <Image src="/img/me.webp" alt={`${User.name} — ${User.title}`} fill sizes="(max-width: 767px) 78vw, 440px" className="about-photo" />
              <span className="about-photo-index">ZA / 01</span>
            </div>
            <div className="about-caption">
              <span className="about-caption-mark"><Icon icon="lucide:code-xml" className="w-5 h-5" aria-hidden="true" /></span>
              <div><strong>People first. Systems always.</strong><span>Software · AI · Product thinking</span></div>
              <Icon icon="lucide:arrow-up-right" className="about-caption-arrow w-5 h-5" aria-hidden="true" />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
