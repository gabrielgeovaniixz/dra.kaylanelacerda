import { useLayoutEffect, useRef } from "react";

// Destaque que desliza e muda de tamanho até o item ativo (estilo Smart Animate).
// O container recebe data-ready quando o destaque está posicionado; sem JS, o
// item ativo mantém a própria cor de fundo.
export function useSlider(active) {
  const box = useRef(null);
  const thumb = useRef(null);

  useLayoutEffect(() => {
    const el = box.current;
    const place = () => {
      const item = el.querySelector("[data-active='true']");
      if (!item) {
        el.removeAttribute("data-ready");
        return;
      }
      const a = el.getBoundingClientRect();
      const b = item.getBoundingClientRect();
      Object.assign(thumb.current.style, {
        width: `${b.width}px`,
        height: `${b.height}px`,
        transform: `translate(${b.left - a.left}px, ${b.top - a.top}px)`,
      });
      el.setAttribute("data-ready", "");
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(el);
    document.fonts?.ready.then(place);
    return () => ro.disconnect();
  }, [active]);

  return { box, thumb };
}
