import { About, Achievements, Contact, Projects, Skills, Footer } from "@/components";
import Home from "@/components/sections/Home";
import SectionDivider from "@/components/ui/SectionDivider";

export default function Page() {
  return (
    <>
      <main id="main">
        <Home />
        <SectionDivider />
        <Projects />
        <SectionDivider />
        <About />
        <SectionDivider />
        <Skills />
        <SectionDivider />
        <Achievements />
        <SectionDivider />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
