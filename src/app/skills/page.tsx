import type { Metadata } from "next";
import Skills from "@/components/sections/Skills";
export const metadata: Metadata = { title: "Skills | Zaheer Ahmed", description: "Technology stack and engineering skills across frontend, backend, and AI." };
export default function SkillsPage() { return <main id="main"><Skills /></main>; }
