import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import User from "@/data/user.json";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: `${User.name} | ${User.title}`,
  description:
    "Full Stack Developer specializing in Next.js, React, Node.js, TypeScript, and AI systems. Building scalable, high-performance web applications from Pakistan.",
  keywords: [
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js",
    "TypeScript",
    "Web Development",
    "Zaheer Ahmed",
    "Pakistan",
    "Software Engineer",
    "AI Developer",
  ],
  authors: [{ name: User.name, url: "https://zaheer.tech" }],
  creator: User.name,
  openGraph: {
    type: "website",
    url: "https://zaheer.tech",
    title: `${User.name} — Full Stack Developer`,
    description:
      "Full Stack Developer building modern, scalable web applications and AI-powered systems.",
    siteName: `${User.name} Portfolio`,
    locale: "en_US",
    images: [
      {
        url: "https://zaheer.tech/img/me.webp",
        width: 1200,
        height: 630,
        alt: `${User.name} — Full Stack Developer`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${User.name} — Full Stack Developer`,
    description:
      "Full Stack Developer building modern, scalable web applications and AI-powered systems.",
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

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} antialiased dark`}
    >
      <body className="bg-[#faf8ff] text-[#1e1b4b] dark:bg-[#07060f] dark:text-[#f1f5f9] transition-colors duration-300">
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
