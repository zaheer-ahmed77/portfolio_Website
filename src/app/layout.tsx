import type { Metadata, Viewport } from "next";
import { Archivo, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import { PROFILE, SITE_URL } from "@/data/content";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-grotesk",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-mono",
  display: "swap",
});

const description =
  "Full-Stack & AI Software Engineer specializing in Next.js, React, Node.js, multi-model AI agents, and explainable deep learning. Building scalable, high-performance web and AI systems from Hyderabad, Pakistan.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${PROFILE.name} | ${PROFILE.title}`,
  description,
  keywords: [
    "Full Stack Developer", "AI Software Engineer", "React Developer",
    "Next.js Developer", "Node.js", "TypeScript", "AI Agents",
    "Web Development", "Zaheer Ahmed", "Pakistan", "Software Engineer",
  ],
  authors: [{ name: PROFILE.name, url: SITE_URL }],
  creator: PROFILE.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: `${PROFILE.name} — ${PROFILE.title}`,
    description:
      "Full-Stack & AI Software Engineer building modern, scalable web applications and AI-powered systems.",
    siteName: `${PROFILE.name} Portfolio`,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.title}`,
    description:
      "Full-Stack & AI Software Engineer building modern, scalable web applications and AI-powered systems.",
  },
  robots: { index: true, follow: true },
  verification: { google: "vUIqGf6mB00I7CNsfFRaZHe_LU4BRKJZh7IXNZxFHds" },
  icons: { shortcut: "/favicon.svg", icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f4f1ea",
  colorScheme: "light",
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: PROFILE.name,
      url: SITE_URL,
      jobTitle: PROFILE.title,
      email: `mailto:${PROFILE.email}`,
      telephone: PROFILE.phone.replace(/\s+/g, ""),
      image: `${SITE_URL}/img/me.webp`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Hyderabad",
        addressCountry: "PK",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Mehran University of Engineering & Technology",
        url: "https://www.muet.edu.pk/",
      },
      sameAs: [PROFILE.github, PROFILE.linkedin],
      knowsAbout: [
        "Next.js", "React", "TypeScript", "Node.js", "Hono", "FastAPI",
        "PostgreSQL", "LangChain", "PyTorch", "RAG Pipelines",
        "Explainable AI", "System Design",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: `${PROFILE.name} Portfolio`,
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: SITE_URL,
      name: `${PROFILE.name} | ${PROFILE.title}`,
      description,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <noscript>
          <style>{`.reveal,.hero-fade{opacity:1!important;transform:none!important}.hero-line{transform:none!important}`}</style>
        </noscript>
        <a href="#main" className="skip-link">Skip to main content</a>
        <Nav />
        {children}
      </body>
    </html>
  );
}
