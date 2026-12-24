/**
 * ZAHEER AHMED — portfolio content (v2 redesign)
 * Every fact, project, skill and credential below is carried over verbatim
 * from the original portfolio (user.json / skills.ts / achievements.json /
 * curated projects). Only the presentation changed.
 */

export const SITE_URL = "https://www.zaheer.tech";

export const PROFILE = {
  name: "Zaheer Ahmed",
  title: "Full-Stack & AI Software Engineer",
  availability: "Available for software & AI opportunities",
  resume: "/pdf/resume.pdf",
  intro:
    "I design scalable web platforms, multi-model AI agents, and explainable deep learning systems.",
  location: "Hyderabad, Pakistan",
  email: "za5528788@gmail.com",
  phone: "+92 325 2399549",
  github: "https://github.com/zaheer-ahmed77",
  githubHandle: "zaheer-ahmed77",
  linkedin: "https://linkedin.com/in/zaheer-ahmed77/",
  about: [
    "I am a Full-Stack & AI Software Engineer dedicated to architecting scalable, production-grade web ecosystems — from multi-model AI agents to real-time platforms used by real users.",
    "My technical expertise spans Next.js, React, Hono, and Node.js on the application layer, PostgreSQL, MongoDB, and Redis underneath, and AI systems built with LangChain, Pinecone, and PyTorch — enabling me to deliver seamless end-to-end solutions.",
    "I thrive on writing clean, maintainable code, optimizing performance bottlenecks, and collaborating with cross-functional teams to bring innovative ideas to life.",
  ],
};

export const NAV_LINKS = [
  { id: "home", num: "00", label: "Index" },
  { id: "work", num: "01", label: "Work" },
  { id: "profile", num: "02", label: "Profile" },
  { id: "toolkit", num: "03", label: "Toolkit" },
  { id: "record", num: "04", label: "Record" },
  { id: "contact", num: "05", label: "Contact" },
] as const;

export type Project = {
  id: string;
  index: string;
  name: string;
  year: string;
  period: string;
  flag?: string;
  description: string;
  tags: string[];
  live: string;
  repo: string;
  image: string;
  imageCaption: string;
};

export const PROJECTS: Project[] = [
  {
    id: "zaheers-ai",
    index: "P-01",
    name: "Zaheer's AI",
    year: "2026",
    period: "Jul 2026 — Present",
    flag: "Flagship",
    description:
      "Built a powerful, full-stack AI platform featuring a Multi-Model Agent supporting GPT-4o, Gemini 2.0 Pro, and Llama 3.3. Integrated real-time web search, RAG capabilities with Pinecone, and secure authentication via Clerk, all powered by a robust Hono and Node.js backend.",
    tags: [
      "react", "vite", "tailwind-css", "hono", "node.js", "prisma",
      "postgresql", "pinecone", "redis", "langchain", "clerk",
    ],
    live: "https://ai.zaheer.tech",
    repo: "https://github.com/zaheer-ahmed77/zaheers-ai",
    image: "/img/Zaheer-AI.webp",
    imageCaption: "Fig. 01 — Zaheer's AI product interface",
  },
  {
    id: "medinsight",
    index: "P-02",
    name: "Medinsight",
    year: "2025",
    period: "Jan – Feb 2025",
    description:
      "Developed an AI-driven medical information platform leveraging Next.js and React. Integrated OpenRouter's API for intelligent medical assistance, secured with Clerk authentication, and optimized with Neon Database.",
    tags: [
      "next.js", "react.js", "clerk", "openrouter",
      "neon-database", "html5", "css3", "javascript",
    ],
    live: "https://med.zaheer.tech",
    repo: "https://github.com/zaheer-ahmed77/Medinsight-Web",
    image: "/img/medinsight.webp",
    imageCaption: "Fig. 02 — Medinsight platform interface",
  },
  {
    id: "neuromed",
    index: "P-03",
    name: "NeuroMed",
    year: "2026",
    period: "Jan – Dec 2026",
    description:
      "Architected a clinical-grade multimodal AI system for brain tumor diagnostics: 4-class MRI classification with a Swin Transformer, calibrated clinical symptom evaluation, Grad-CAM heatmaps, SHAP attribution, and late probability fusion — shipped with a React/FastAPI dashboard and automated PDF medical reporting.",
    tags: [
      "react", "python", "fastapi", "swin-transformer",
      "grad-cam", "shap", "explainable-ai",
    ],
    live: "https://neuromedpk.app",
    repo: "https://github.com/zaheer-ahmed77/NeuroMed",
    // Same preview asset the live site already serves, from the NeuroMed repo.
    // (The redesign zip's local copy can't go through the GitHub connector's
    // text-only push; swap this back to /img/neuromed.webp after a manual upload.)
    image:
      "https://raw.githubusercontent.com/zaheer-ahmed77/NeuroMed/main/assets/preview.webp",
    imageCaption: "Fig. 03 — NeuroMed dashboard",
  },
];

export const SKILL_GROUPS = [
  {
    id: "frontend",
    title: "Frontend & Mobile",
    skills: ["React.js", "Next.js", "Vite", "TypeScript", "JavaScript", "Tailwind CSS", "Flutter"],
  },
  {
    id: "backend",
    title: "Backend & Frameworks",
    skills: ["Node.js", "Express.js", "Hono", "FastAPI", "Python", "Nginx", "GitHub Actions"],
  },
  {
    id: "data",
    title: "Databases & Vector Stores",
    skills: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Pinecone"],
  },
  {
    id: "ai",
    title: "AI & Machine Learning",
    skills: ["LangChain", "OpenAI API", "PyTorch", "TensorFlow", "RAG Pipelines", "Machine Learning", "Deep Learning"],
  },
  {
    id: "cloud",
    title: "Cloud, DevOps & Architecture",
    skills: ["AWS", "Docker", "Clerk Auth", "System Design", "Problem Solving"],
  },
];

export type CredentialCategory = "All" | "Education" | "Awards" | "Certifications" | "Leadership";

export type Credential = {
  time: string;
  name: string;
  place: string;
  url?: string;
  shortDesc: string;
  points?: string[];
  category: Exclude<CredentialCategory, "All">;
};

export const CREDENTIALS: Credential[] = [
  {
    time: "Dec 2022 – Nov 2026",
    name: "B.E. in Software Engineering",
    place: "Mehran University of Engineering & Technology — Jamshoro, Pakistan",
    url: "https://www.muet.edu.pk/",
    shortDesc:
      "Core coursework covered Software Engineering, Web Technologies, Database Architecture, AI, and Systems Design.",
    points: [
      "Designed and deployed various real-time systems and web applications as part of academic projects.",
      "Acquired strong foundational knowledge in DSA, complex system design, and industry-standard software development lifecycles.",
    ],
    category: "Education",
  },
  {
    time: "Oct 2026",
    name: "3rd Place Among 50+ Teams — Hacktoberfest Hackathon",
    place: "National Hackathon",
    shortDesc:
      "Secured 3rd position out of 50+ competing teams in a national-level hackathon.",
    category: "Awards",
  },
  {
    time: "2026",
    name: "Top Performer — Pak Angels Gen AI Program",
    place: "ASPIRE Pakistan",
    shortDesc: "Recognized as a Top Performer in the Pak Angels Generative AI Program.",
    category: "Awards",
  },
  {
    time: "2026",
    name: "Mobile Application Development (Android)",
    place: "NAVTTC / PM's Youth Skills Development Program",
    shortDesc:
      "Certified training in native Android application development under the national skills initiative.",
    category: "Certifications",
  },
  {
    time: "Dec 2025",
    name: "Meta Full-Stack Developer: Front-End & Back-End from Scratch",
    place: "Coursera — Meta",
    shortDesc:
      "An intensive certification program covering modern frontend frameworks and scalable backend integrations.",
    category: "Certifications",
  },
  {
    time: "2025",
    name: "AWS Cloud Quest: Cloud Practitioner & Essentials",
    place: "Amazon Web Services",
    shortDesc:
      "Hands-on cloud practitioner training covering core AWS services, architecture, and billing concepts.",
    category: "Certifications",
  },
  {
    time: "Oct 2025",
    name: "Pak Angels' PEC Generative AI Training Course — Top Performer Certificate",
    place: "Pakistan Engineering Council",
    shortDesc:
      "Recognized as a Top Performer during an advanced Generative AI workshop.",
    category: "Awards",
  },
  {
    time: "2025",
    name: "Certified Cybersecurity Educator Professional (CCEP)",
    place: "Red Team Leaders",
    shortDesc:
      "Professional certification in cybersecurity education, defensive fundamentals, and secure practices.",
    category: "Certifications",
  },
  {
    time: "2025",
    name: "Fundamentals of Machine Learning for Software Engineers",
    place: "Educative",
    shortDesc:
      "Applied machine learning foundations tailored to production software engineering workflows.",
    category: "Certifications",
  },
  {
    time: "2025",
    name: "Google AI Essentials & Prompting Essentials",
    place: "Coursera — Google",
    shortDesc:
      "Explored core Artificial Intelligence paradigms, modern AI tools, and effective prompt engineering techniques.",
    category: "Certifications",
  },
  {
    time: "Aug 2025",
    name: "Agile Project Management — Certification",
    place: "HP Foundation",
    shortDesc:
      "Certified in implementing Agile frameworks and iterative project management strategies.",
    category: "Certifications",
  },
  {
    time: "Jul 2023",
    name: "Web Development Course — NFTP",
    place: "National Freelance Training Program",
    url: "https://nftp.pitb.gov.pk/",
    shortDesc: "Mastered the fundamentals of web programming.",
    points: [
      "Gained hands-on experience with core web technologies including HTML, CSS, and JavaScript.",
      "Developed a clear understanding of server-side operations and RESTful API development.",
      "Learned relational database management and optimized data structuring using MySQL.",
    ],
    category: "Certifications",
  },
  {
    time: "2022 – 2026",
    name: "Cricket Team Captain",
    place: "MUET Jamshoro",
    shortDesc:
      "Led the university cricket team, fostering leadership, discipline, and team coordination.",
    category: "Leadership",
  },
  {
    time: "2022 – 2026",
    name: "Hackathon Participant",
    place: "AWS Student Builder Group — MUET",
    shortDesc:
      "Participated in hackathons with the AWS Student Builder Group, building under pressure with cross-functional teams.",
    category: "Leadership",
  },
];

export const MARQUEE_ITEMS = [
  "Next.js", "React", "TypeScript", "Node.js", "Hono", "FastAPI",
  "PostgreSQL", "MongoDB", "Redis", "Pinecone", "LangChain", "PyTorch",
  "TensorFlow", "Docker", "AWS", "System Design",
];
