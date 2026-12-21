import type { Metadata } from "next";
import Achievements from "@/components/sections/Achievements";
export const metadata: Metadata = { title: "Journey & Achievements | Zaheer Ahmed", description: "Education, certifications, leadership, and achievements." };
export default function JourneyPage() { return <main id="main"><Achievements /></main>; }
