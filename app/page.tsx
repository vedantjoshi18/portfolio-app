import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Achievements from "@/components/sections/Achievements";
import OpenSource from "@/components/sections/OpenSource";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="min-h-screen pb-20 lg:pb-0">
      <Hero />
      <Projects />
      <Experience />
      <Skills />
      <About />
      <Achievements />
      <OpenSource />
      <Contact />
      <Footer />
    </main>
  );
}
