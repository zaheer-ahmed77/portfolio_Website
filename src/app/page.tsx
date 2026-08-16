import { Home, Toggle, Contact, About, Projects, Achievements, Skills, Footer } from "@/components";

export default function Page() {
  return (
    <>
      <Home />
      <Toggle />
      <main id="main">
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
