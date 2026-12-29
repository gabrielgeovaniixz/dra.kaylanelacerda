import { useEffect } from "react";

// Marca com data-in cada [data-reveal] que entra na tela; as animações ficam
// no fim de src/index.css. A classe "motion" vem do script no <head>, e só
// existe com JavaScript ativo e sem a opção "reduzir movimento".
export function useMotion() {
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-motion-ready", "");
    if (!root.classList.contains("motion")) return;

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        // O que já ficou para trás (link direto, recarregar no meio) aparece também
        if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
        e.target.setAttribute("data-in", "");
        io.unobserve(e.target);
      }),
      { rootMargin: "0px 0px -14% 0px" }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
