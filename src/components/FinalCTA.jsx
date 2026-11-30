import { dentist } from "../data/siteData";
import { useReveal } from "../hooks/useReveal";

// =========================================================================
// CTA FINAL — chamada de destaque antes do footer
// =========================================================================
export default function FinalCTA() {
  const ref = useReveal();

  return (
    <section className="relative bg-secondary text-white py-24 md:py-32 overflow-hidden">
      <div className="blob bg-white/10 w-[460px] h-[460px] -bottom-32 -right-32" aria-hidden="true" />
      <div className="blob bg-white/10 w-[300px] h-[300px] -top-24 -left-16" aria-hidden="true" />

      <div ref={ref} className="reveal relative max-w-content mx-auto px-6 md:px-10 text-center">
        <p className="font-body text-sm font-bold tracking-wide text-white/80 mb-5">
          {dentist.fullName} · {dentist.cro}
        </p>
        <h2 className="font-heading font-medium text-[clamp(2rem,5vw,3.75rem)] leading-tight max-w-2xl mx-auto">
          O cuidado com o seu sorriso <span className="italic">começa aqui</span>.
        </h2>
        <a
          href="#contato"
          className="inline-flex items-center gap-2 mt-10 bg-white text-secondary font-semibold text-sm px-8 h-14 rounded-full shadow-float hover:scale-105 active:scale-95 transition-all duration-300"
        >
          Agendar avaliação
        </a>
      </div>
    </section>
  );
}
