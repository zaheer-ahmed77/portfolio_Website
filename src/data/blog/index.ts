import { ARTICLES_A, type BlogArticle } from "./articles-a";
import { ARTICLES_B } from "./articles-b";

export type { BlogArticle, BlogSection } from "./articles-a";

export const ARTICLES: BlogArticle[] = [...ARTICLES_A, ...ARTICLES_B].sort(
  (a, b) => +new Date(b.date) - +new Date(a.date)
);

export function getArticle(slug: string): BlogArticle | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function readingMinutes(article: BlogArticle): number {
  const words = [
    article.intro,
    ...article.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.list ?? [])]),
    ...article.takeaways,
  ]
    .join(" ")
    .split(/\s+/).length;
  return Math.max(4, Math.round(words / 210));
}

export function formatDate(iso: string): string {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
