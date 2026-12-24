import Link from "next/link";
import { ARTICLES, formatDate, readingMinutes } from "@/data/blog";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import { ArrowRightIcon, ArrowUpRightIcon } from "./Icons";

export default function Writing() {
  const latest = ARTICLES.slice(0, 3);
  return (
    <section id="writing" className="section section-alt">
      <div className="wrap-wide">
        <SectionHead
          num="06"
          label="Writing"
          title={
            <>
              Field notes,
              <br />
              not <em>hot takes</em>
              <span className="title-dot">.</span>
            </>
          }
          note="Production lessons for software engineers"
        />
        <Reveal>
          <div className="blog-grid blog-grid-3">
            {latest.map((a) => (
              <Link key={a.slug} href={`/blog/${a.slug}`} className="blog-card">
                <span className="blog-card-meta">
                  {formatDate(a.date)} · {readingMinutes(a)} min read
                </span>
                <span className="blog-card-title">{a.title}</span>
                <span className="blog-card-desc">{a.description}</span>
                <span className="blog-read">
                  Read article <ArrowUpRightIcon size={15} />
                </span>
              </Link>
            ))}
          </div>
          <p className="proj-footnote">
            All articles live on the{" "}
            <Link href="/blog">
              blog <ArrowRightIcon size={14} />
            </Link>{" "}
            — AI agents, RAG, explainable ML, Next.js and system design.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
