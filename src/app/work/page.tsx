import type { Metadata } from "next";
import Projects from "@/components/sections/Projects";
export const metadata: Metadata = { title: "Selected Work | Zaheer Ahmed", description: "AI, full-stack, and software projects by Zaheer Ahmed." };
export default function WorkPage() { return <main id="main"><Projects /></main>; }
