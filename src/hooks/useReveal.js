import { useEffect, useRef } from "react";

// =========================================================================
// useReveal
//
// Hook simples que adiciona a classe "is-visible" a um elemento quando
// ele entra na tela, criando um efeito discreto de fade-up (ver a
// classe .reveal em src/index.css).
//
// Uso:
//   const ref = useReveal();
//   <div ref={ref} className="reveal">conteúdo</div>
// =========================================================================
export function useReveal(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add("is-visible");
          observer.unobserve(node);
        }
      },
      { threshold: 0.15, ...options }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [options]);

  return ref;
}
