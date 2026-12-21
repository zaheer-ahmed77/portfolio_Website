import { About, Achievements, Contact, Projects, Skills, Footer } from "@/components";
import Home from "@/components/sections/Home";

export default function Page() {
  return (
    <>
      <main id="main">
        <Home />
        <Projects />
        <About />
        <Skills />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
