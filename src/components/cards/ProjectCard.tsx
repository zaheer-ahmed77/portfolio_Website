import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { TECH_MAPPING } from "@/data/tech_mapping";
import { ProjectImage } from "@/components/cards/ProjectImage";

type ProjectData = {
  html_url: string;
  created_at: string;
  updated_at: string;
  full_name: string;
  description: string;
  topics: string[];
  name: string;
  homepage: string;
  image?: string;
};

type Props = {
  project: ProjectData;
  /** Featured variant — larger, horizontal layout on md+ */
  featured?: boolean;
};

/* ── Utilities ──────────────────────────────────────────────────── */

/**
 * Auto-generates the GitHub raw image URL.
 * Convention: every repo must have assets/preview.webp on main branch.
 * If file doesn't exist, ProjectImage shows a styled fallback.
 */
function generateImageUrl(repo: string) {
  return `https://raw.githubusercontent.com/${repo}/main/assets/preview.webp`;
}

function formatDate(start: string, end: string): string {
  const startDate = new Date(start);
  const endDate = new Date(end);

  const startStr = startDate.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });

  const isPresent =
    Math.abs(Date.now() - endDate.getTime()) < 1000 * 60 * 60 * 24 * 7;
  if (isPresent) return `${startStr} — Present`;

  const endStr = endDate.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });

  const sameMonth =
    startDate.getMonth() === endDate.getMonth() &&
    startDate.getFullYear() === endDate.getFullYear();
  if (sameMonth) return startStr;

  return `${startStr} – ${endStr}`;
}

function formatTechName(tech: string): string {
  const lower = tech.toLowerCase();
  if (TECH_MAPPING[lower]) return TECH_MAPPING[lower];
  return tech
    .split("-")
    .map((word) => {
      const lw = word.toLowerCase();
      return TECH_MAPPING[lw] || word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}

/* ── Card ───────────────────────────────────────────────────────── */
export default function ProjectCard({ project, featured = false }: Props) {
  /*
   * Image resolution priority:
   *  1. project.image field (local /img/ or any URL) — if explicitly set
   *  2. GitHub auto-fetch: raw.githubusercontent.com/{repo}/main/assets/preview.webp
   *
   * To use GitHub auto-fetch for a new project:
   *   → Don't add an `image` field in Projects.tsx
   *   → Add assets/preview.webp to the GitHub repo
   */
  const imageUrl = project.image || generateImageUrl(project.full_name);
  const href = project.homepage || project.html_url;
  const visibleTopics = project.topics
    .filter((t) => t !== "include")
    .slice(0, featured ? 7 : 5);
  const dateLabel = formatDate(project.created_at, project.updated_at);

  if (featured) {
    /* ── Featured (full-width, 2-col on md+) ── */
    return (
      <article className="group relative card-surface overflow-hidden rounded-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2 min-h-[320px]">
          {/* Image */}
          <div className="relative h-56 md:h-auto overflow-hidden bg-[#0c0a1e]">
            <ProjectImage
              src={imageUrl}
              alt={`Screenshot of ${project.name}`}
              projectName={project.name}
              topics={project.topics}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0c0a1e]/60 md:block hidden" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0c0a1e]/80 to-transparent md:hidden" />
          </div>

          {/* Content */}
          <div className="flex flex-col justify-center p-7 sm:p-10 gap-4">
            {/* Meta */}
            <div className="flex items-center justify-between gap-3">
              <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-violet-500/10 text-violet-400 dark:text-violet-400 border border-violet-500/20 dark:border-violet-500/20">
                {dateLabel}
              </span>
              <div className="flex items-center gap-2">
                {project.homepage && (
                  <a
                    href={project.homepage}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit live site for ${project.name}`}
                    className="p-1.5 rounded-lg text-[#64748B] hover:text-[#60A5FA] hover:bg-blue-500/8 transition-all duration-200"
                  >
                    <Icon icon="lucide:external-link" className="w-4 h-4" />
                  </a>
                )}
                <a
                  href={project.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.name} on GitHub`}
                  className="p-1.5 rounded-lg text-[#64748B] hover:text-[#F8FAFC] hover:bg-white/5 transition-all duration-200"
                >
                  <Icon icon="lucide:github" className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Title */}
            <h3 className="text-2xl sm:text-3xl font-bold font-display text-[#1e1b4b] dark:text-[#f1f5f9] leading-tight">
              <Link
                href={href}
                target="_blank"
                className="hover:text-violet-600 dark:hover:text-violet-300 transition-colors duration-200 after:absolute after:inset-0 after:z-10"
              >
                {formatTechName(project.name)}
              </Link>
              <Icon
                icon="heroicons:arrow-up-right-16-solid"
                className="inline-block ml-2 text-violet-500 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                width="20"
                height="20"
              />
            </h3>

            {/* Description */}
            <p className="text-sm leading-relaxed text-[#475569] dark:text-[#64748B] line-clamp-4">
              {project.description}
            </p>

            {/* Tech tags */}
            <div className="flex flex-wrap gap-2 pt-1">
              {visibleTopics.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium bg-violet-100 dark:bg-[#100d2a] border border-violet-200 dark:border-violet-900/30 text-violet-700 dark:text-violet-300"
                >
                  {formatTechName(tech)}
                </span>
              ))}
            </div>
          </div>
        </div>
      </article>
    );
  }

  /* ── Standard card ── */
  return (
    <article className="group relative card-surface overflow-hidden rounded-2xl flex flex-col h-full">
      {/* Image */}
      <div className="relative h-44 overflow-hidden bg-[#0c0a1e] flex-shrink-0">
        <ProjectImage
          src={imageUrl}
          alt={`Screenshot of ${project.name}`}
          projectName={project.name}
          topics={project.topics}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0a1e]/70 to-transparent" />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6 gap-3">
        {/* Meta */}
        <div className="flex items-center justify-between gap-2">
          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-violet-500/10 text-violet-400 dark:text-violet-400 border border-violet-500/20 dark:border-violet-500/20 leading-none">
            {dateLabel}
          </span>
          <div className="flex items-center gap-1.5">
            {project.homepage && (
              <a
                href={project.homepage}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Live site for ${project.name}`}
                className="p-1.5 rounded-lg text-[#64748B] hover:text-[#60A5FA] hover:bg-blue-500/8 transition-all duration-200"
              >
                <Icon icon="lucide:external-link" className="w-3.5 h-3.5" />
              </a>
            )}
            <a
              href={project.html_url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} on GitHub`}
              className="p-1.5 rounded-lg text-[#64748B] hover:text-[#F8FAFC] hover:bg-white/5 transition-all duration-200"
            >
              <Icon icon="lucide:github" className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold font-display text-[#1e1b4b] dark:text-[#f1f5f9] leading-tight">
          <Link
            href={href}
            target="_blank"
            className="hover:text-violet-600 dark:hover:text-violet-300 transition-colors duration-200 after:absolute after:inset-0 after:z-10"
          >
            {formatTechName(project.name)}
          </Link>
          <Icon
            icon="heroicons:arrow-up-right-16-solid"
            className="inline-block ml-1.5 text-violet-500 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            width="16"
            height="16"
          />
        </h3>

        {/* Description */}
        <p className="text-sm leading-relaxed text-[#475569] dark:text-[#64748B] line-clamp-3 flex-1">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {visibleTopics.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-lg text-xs font-medium bg-violet-100 dark:bg-[#100d2a] border border-violet-200 dark:border-violet-900/30 text-violet-700 dark:text-violet-300"
            >
              {formatTechName(tech)}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
