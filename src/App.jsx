import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Intro from "./components/Intro";
import Treatments from "./components/Treatments";
import About from "./components/About";
import Results from "./components/Results";
import Experience from "./components/Experience";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppFloatButton from "./components/WhatsAppFloatButton";
import { treatments } from "./data/siteData";
import { useMotion } from "./hooks/useMotion";

// Ordem das seções do site. O tratamento escolhido na seção "Tratamentos"
// já chega marcado no agendamento (Contact).
export default function App() {
  const [topic, setTopic] = useState(treatments[0].title);
  useMotion();

  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Navbar />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Intro />
        <Treatments topic={topic} setTopic={setTopic} />
        <About />
        <Results />
        <Experience />
        <Testimonials />
        <Contact topic={topic} setTopic={setTopic} />
      </main>
      <Footer />
      <WhatsAppFloatButton />
    </>
  );
}
