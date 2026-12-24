import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTICLES, formatDate, getArticle, readingMinutes } from "@/data/blog";
import { PROFILE, SITE_URL } from "@/data/content";
import Footer from "@/components/Footer";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/Icons";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  const title = `${article.title} | ${PROFILE.name}`;
  return {
    title,
    description: article.description,
    keywords: [...article.tags, PROFILE.name, "software engineering"],
    authors: [{ name: PROFILE.name, url: SITE_URL }],
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: {
      type: "article",
      url: `/blog/${article.slug}`,
      title,
      description: article.description,
      siteName: `${PROFILE.name} Portfolio`,
      publishedTime: article.date,
      authors: [PROFILE.name],
      tags: article.tags,
    },
    twitter: { card: "summary_large_image", title, description: article.description },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const url = `${SITE_URL}/blog/${article.slug}`;
  const related = ARTICLES.filter((a) => a.slug !== article.slug)
    .sort(
      (a, b) =>
        b.tags.filter((t) => article.tags.includes(t)).length -
        a.tags.filter((t) => article.tags.includes(t)).length
    )
    .slice(0, 3);

  const articleLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: article.title,
        description: article.description,
        url,
        datePublished: article.date,
        dateModified: article.date,
        author: { "@id": `${SITE_URL}/#person` },
        publisher: { "@id": `${SITE_URL}/#person` },
        mainEntityOfPage: url,
        keywords: article.tags.join(", "),
        articleSection: article.tags[0],
        inLanguage: "en",
        image: `${SITE_URL}/opengraph-image`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          { "@type": "ListItem", position: 3, name: article.title, item: url },
        ],
      },
    ],
  };

  const shareText = encodeURIComponent(`${article.title} — by ${PROFILE.name}`);
  const shareUrl = encodeURIComponent(url);

  return (
    <>
      <main id="main" className="blog-main">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
        />
        <article className="wrap-wide">
          <nav className="article-crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/blog">Blog</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{article.tags[0]}</span>
          </nav>

          <header className="article-head">
            <p className="blog-card-meta">
              {formatDate(article.date)} · {readingMinutes(article)} min read ·{" "}
              {article.tags.join(" · ")}
            </p>
            <h1 className="article-title">{article.title}</h1>
            <p className="article-intro">{article.intro}</p>
            <p className="article-byline">
              By{" "}
              <Link href="/" rel="author">
                {PROFILE.name}
              </Link>{" "}
              — {PROFILE.title}, {PROFILE.location}
            </p>
          </header>

          <div className="article-body">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                {section.list && (
                  <ul>
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {section.code && (
                  <figure className="article-code">
                    {section.code.title && (
                      <figcaption>
                        {section.code.title} · {section.code.lang}
                      </figcaption>
                    )}
                    <pre>
                      <code>{section.code.snippet}</code>
                    </pre>
                  </figure>
                )}
              </section>
            ))}

            <aside className="article-takeaways">
              <h2>Key takeaways</h2>
              <ul>
                {article.takeaways.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </aside>

            <div className="article-share">
              <span>Share this article</span>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn <ArrowUpRightIcon size={14} />
              </a>
              <a
                href={`https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                X / Twitter <ArrowUpRightIcon size={14} />
              </a>
              <a
                href={`https://wa.me/?text=${shareText}%20${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp <ArrowUpRightIcon size={14} />
              </a>
            </div>

            <aside className="author-box">
              <p className="author-box-name">{PROFILE.name}</p>
              <p>
                {PROFILE.title} building multi-model AI agents, explainable ML
                systems and full-stack products. {PROFILE.availability}.
              </p>
              <p className="author-box-links">
                <Link href="/#work">
                  Selected work <ArrowRightIcon size={14} />
                </Link>
                <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                  GitHub <ArrowUpRightIcon size={14} />
                </a>
                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn <ArrowUpRightIcon size={14} />
                </a>
                <Link href="/#contact">
                  Get in touch <ArrowRightIcon size={14} />
                </Link>
              </p>
            </aside>
          </div>

          <section className="article-related" aria-label="Related articles">
            <h2 className="article-related-title">Keep reading</h2>
            <div className="blog-grid blog-grid-3">
              {related.map((a) => (
                <Link key={a.slug} href={`/blog/${a.slug}`} className="blog-card">
                  <span className="blog-card-meta">
                    {formatDate(a.date)} · {readingMinutes(a)} min
                  </span>
                  <span className="blog-card-title">{a.title}</span>
                  <span className="blog-card-desc">{a.description}</span>
                </Link>
              ))}
            </div>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
