import { useEffect, useRef } from "react";

// Profundidade com o mouse: cada filho com data-depth se move alguns pixels em
// relação ao cursor. Só em telas com mouse e sem "reduzir movimento".
export function useParallax() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const ok = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!ok.matches) return;
    const layers = [...el.querySelectorAll("[data-depth]")];
    const now = { x: 0, y: 0 };
    const goal = { x: 0, y: 0 };
    let frame = 0;

    const tick = () => {
      now.x += (goal.x - now.x) * 0.07;
      now.y += (goal.y - now.y) * 0.07;
      layers.forEach((l) => {
        const d = +l.dataset.depth;
        l.style.transform = `translate3d(${(now.x * d).toFixed(2)}px, ${(now.y * d * 0.5).toFixed(2)}px, 0)`;
      });
      const moving = Math.abs(goal.x - now.x) + Math.abs(goal.y - now.y) > 0.002;
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const aim = (x, y) => {
      goal.x = x;
      goal.y = y;
      frame ||= requestAnimationFrame(tick);
    };
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      // Limite inferior em 0: a base do retrato nunca descola da borda
      aim(((e.clientX - r.left) / r.width) * 2 - 1, Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)));
    };
    const onLeave = () => aim(0, 0);
    const area = el.parentElement;
    area.addEventListener("pointermove", onMove);
    area.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return ref;
}
