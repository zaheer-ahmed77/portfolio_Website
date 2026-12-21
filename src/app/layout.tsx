import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import User from "@/data/user.json";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${User.name} | ${User.title}`,
  description:
    "Full-Stack & AI Software Engineer specializing in Next.js, React, Node.js, multi-model AI agents, and explainable deep learning. Building scalable, high-performance web and AI systems from Pakistan.",
  keywords: [
    "Full Stack Developer",
    "AI Software Engineer",
    "React Developer",
    "Next.js Developer",
    "Node.js",
    "TypeScript",
    "AI Agents",
    "Web Development",
    "Zaheer Ahmed",
    "Pakistan",
    "Software Engineer",
  ],
  authors: [{ name: User.name, url: "https://zaheer.tech" }],
  creator: User.name,
  openGraph: {
    type: "website",
    url: "https://zaheer.tech",
    title: `${User.name} — ${User.title}`,
    description:
      "Full-Stack & AI Software Engineer building modern, scalable web applications and AI-powered systems.",
    siteName: `${User.name} Portfolio`,
    locale: "en_US",
    images: [
      {
        url: "https://zaheer.tech/img/me.webp",
        width: 1200,
        height: 630,
        alt: `${User.name} — ${User.title}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${User.name} — ${User.title}`,
    description:
      "Full-Stack & AI Software Engineer building modern, scalable web applications and AI-powered systems.",
    images: ["https://zaheer.tech/img/me.webp"],
  },
  icons: {
    shortcut: "/svg/code.svg",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5f5f7",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="bg-[#f5f5f7] text-[#1d1d1f]">
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
