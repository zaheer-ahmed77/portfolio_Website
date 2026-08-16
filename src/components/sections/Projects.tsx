import ProjectCard from "@/components/cards/ProjectCard";
import ScrollReveal from "@/components/ui/ScrollReveal";

type Repo = {
  name: string;
  html_url: string;
  description: string;
  topics: string[];
  fork: boolean;
  created_at: string;
  updated_at: string;
  full_name: string;
  homepage: string;
  image?: string;
};

const PROJECTS: Repo[] = [
  {
    name: "Zaheer's AI",
    html_url: "https://github.com/zaheer-ahmed77/zaheers-ai",
    description:
      "Built a powerful, full-stack AI platform featuring a Multi-Model Agent supporting GPT-4o, Gemini 2.0 Pro, and Llama 3.3. Integrated real-time web search, RAG capabilities with Pinecone, and secure authentication via Clerk, all powered by a robust Hono and Node.js backend.",
    topics: [
      "react",
      "vite",
      "tailwind-css",
      "hono",
      "node.js",
      "prisma",
      "postgresql",
      "pinecone",
      "redis",
      "langchain",
      "clerk",
    ],
    fork: false,
    created_at: "2026-07-01T00:00:00Z",
    updated_at: new Date().toISOString(),
    full_name: "zaheer-ahmed77/zaheers-ai",
    homepage: "https://ai.zaheer.tech",
    image: "/img/Zaheer-AI.webp",
  },
  {
    name: "Medinsight",
    html_url: "https://github.com/zaheer-ahmed77/Medinsight-Web",
    description:
      "Developed an AI-driven medical information platform leveraging Next.js and React. Integrated OpenRouter's API for intelligent medical assistance, secured with Clerk authentication, and optimized with Neon Database.",
    topics: [
      "next.js",
      "react.js",
      "clerk",
      "openrouter",
      "neon-database",
      "html5",
      "css3",
      "javascript",
    ],
    fork: false,
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-02-01T00:00:00Z",
    full_name: "zaheer-ahmed77/Medinsight-Web",
    homepage: "https://med.zaheer.tech",
    image: "/img/medinsight.webp",
  },
  {
    name: "NeuroMed",
    html_url: "https://github.com/zaheer-ahmed77/NeuroMed",
    description:
      "Engineered a robust backend system for brain tumor classification using Python and advanced CNN architectures (EfficientNetV2-S). Integrated Explainable AI (XAI) to provide transparent, interpretable diagnostic insights for medical professionals.",
    topics: ["python", "efficientnetv2-s", "cnn", "explainable-ai"],
    fork: false,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: new Date().toISOString(),
    full_name: "zaheer-ahmed77/NeuroMed",
    homepage: "",
  },
];

export default async function Projects() {
  const [featured, ...rest] = PROJECTS;

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-24 bg-[#faf8ff] dark:bg-[#07060f] overflow-hidden"
    >
      {/* Accent */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[500px] bg-violet-600/4 rounded-full blur-[200px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <ScrollReveal>
          <div className="reveal">
            <p className="section-label">What I&apos;ve built</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#0F172A] dark:text-[#F8FAFC] tracking-tight">
              Featured{" "}
              <span className="gradient-text">Projects</span>
            </h2>
            <p className="mt-4 text-[#64748B] dark:text-[#64748B] max-w-lg text-sm leading-relaxed">
              A selection of projects showcasing my range — from AI platforms to
              medical intelligence systems.
            </p>
          </div>
        </ScrollReveal>

        {/* Featured project — full width */}
        {featured && (
          <ScrollReveal className="mt-12">
            <div className="reveal">
              <ProjectCard project={featured} featured />
            </div>
          </ScrollReveal>
        )}

        {/* Remaining projects — 2-column grid */}
        {rest.length > 0 && (
          <ScrollReveal stagger className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
            {rest.map((project, i) => (
              <div key={project.name} className={`reveal reveal-delay-${i + 1}`}>
                <ProjectCard project={project} />
              </div>
            ))}
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}
