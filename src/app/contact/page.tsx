import type { Metadata } from "next";
import Contact from "@/components/sections/Contact";
export const metadata: Metadata = { title: "Contact | Zaheer Ahmed", description: "Get in touch with Zaheer Ahmed about software engineering and AI projects." };
export default function ContactPage() { return <main id="main"><Contact /></main>; }
