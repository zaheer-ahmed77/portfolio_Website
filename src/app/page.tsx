import { Home, Contact, About, Projects, Achievements, Skills, Footer } from "@/components";

export default function Page() {
  return (
    <>
      <Home />
      <main id="main">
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
