import type { Metadata } from "next";
import Link from "next/link";
import { ARTICLES, formatDate, readingMinutes } from "@/data/blog";
import { PROFILE, SITE_URL } from "@/data/content";
import Footer from "@/components/Footer";
import { ArrowUpRightIcon } from "@/components/Icons";

const title = `Blog — Software Engineering & AI Articles by ${PROFILE.name}`;
const description =
  "Practical, production-tested articles on AI agents, RAG pipelines, explainable ML, Next.js, TypeScript and system design — written by Zaheer Ahmed, Full-Stack & AI Software Engineer.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "Zaheer Ahmed blog",
    "software engineering blog",
    "AI agents",
    "RAG pipeline",
    "explainable AI",
    "Next.js",
    "TypeScript",
    "system design",
  ],
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    url: "/blog",
    title,
    description,
    siteName: `${PROFILE.name} Portfolio`,
  },
  twitter: { card: "summary_large_image", title, description },
};

const blogLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": `${SITE_URL}/blog#blog`,
  url: `${SITE_URL}/blog`,
  name: `${PROFILE.name} — Blog`,
  description,
  author: { "@id": `${SITE_URL}/#person` },
  publisher: { "@id": `${SITE_URL}/#person` },
  blogPost: ARTICLES.map((a) => ({
    "@type": "BlogPosting",
    headline: a.title,
    url: `${SITE_URL}/blog/${a.slug}`,
    datePublished: a.date,
    author: { "@id": `${SITE_URL}/#person` },
  })),
};

export default function BlogIndex() {
  const [featured, ...rest] = ARTICLES;
  return (
    <>
      <main id="main" className="blog-main">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(blogLd) }}
        />
        <div className="wrap-wide">
          <header className="blog-head">
            <p className="blog-eyebrow">
              <span className="sec-num">06</span>
              <span className="sec-rule" aria-hidden="true" />
              Writing — Field notes
            </p>
            <h1 className="blog-title">
              Engineering,
              <br />
              <em>written down</em>
              <span className="title-dot">.</span>
            </h1>
            <p className="blog-lede">
              Production lessons on AI agents, RAG, explainable ML and full-stack
              systems — by {PROFILE.name}. No fluff, only what survived contact
              with real users.
            </p>
          </header>

          <Link href={`/blog/${featured.slug}`} className="blog-featured">
            <span className="blog-card-meta">
              Latest · {formatDate(featured.date)} · {readingMinutes(featured)} min read
            </span>
            <span className="blog-featured-title">{featured.title}</span>
            <span className="blog-card-desc">{featured.description}</span>
            <span className="blog-read">
              Read article <ArrowUpRightIcon size={16} />
            </span>
          </Link>

          <div className="blog-grid">
            {rest.map((a, i) => (
              <Link key={a.slug} href={`/blog/${a.slug}`} className="blog-card">
                <span className="blog-card-top">
                  <span className="blog-card-index">
                    {String(i + 2).padStart(2, "0")}
                  </span>
                  <span className="blog-card-meta">
                    {formatDate(a.date)} · {readingMinutes(a)} min
                  </span>
                </span>
                <span className="blog-card-title">{a.title}</span>
                <span className="blog-card-desc">{a.description}</span>
                <span className="blog-tags">
                  {a.tags.slice(0, 3).map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
