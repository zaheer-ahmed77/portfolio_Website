import type { Metadata } from "next";
import About from "@/components/sections/About";
export const metadata: Metadata = { title: "About | Zaheer Ahmed", description: "Background and engineering approach of Zaheer Ahmed, Full-Stack and AI Software Engineer." };
export default function AboutPage() { return <main id="main"><About /></main>; }
