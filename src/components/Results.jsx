import { useCallback, useEffect, useRef, useState } from "react";
import { dentist, results } from "../data/siteData";
import { useSlider } from "../hooks/useSlider";
import Words from "./Words";

// Leva a divisória por uma sequência de posições, com aceleração suave.
const STEP = 600;
const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

// Antes e depois. Só aparece quando houver casos reais e autorizados em siteData.js.
// Arrastar a divisória (ou usar as setas do teclado) revela cada lado.
export default function Results() {
  const [active, setActive] = useState(0);
  const [pos, setPos] = useState(50);
  const { box, thumb } = useSlider(active);
  const compare = useRef(null);
  const frame = useRef(0);

  const stop = useCallback(() => cancelAnimationFrame(frame.current), []);
  const sweep = useCallback((stops) => {
    stop();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPos(stops.at(-1));
      return;
    }
    let start;
    const tick = (now) => {
      start ??= now;
      const t = Math.min((now - start) / STEP, stops.length - 1);
      const i = Math.min(Math.floor(t), stops.length - 2);
      setPos(stops[i] + (stops[i + 1] - stops[i]) * ease(t - i));
      if (t < stops.length - 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }, [stop]);

  // Na primeira vez que aparece, a divisória passeia sozinha e mostra que é arrastável
  useEffect(() => {
    if (!compare.current) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      sweep([50, 50, 60, 42, 50]);
    }, { threshold: 0.6 });
    io.observe(compare.current);
    return () => {
      io.disconnect();
      stop();
    };
  }, [sweep, stop]);

  if (!results.length) return null;

  return (
    <section className="results" id="resultados">
      <div className="wrap">
        <header className="head" data-reveal>
          <h2><Words>Antes e depois</Words></h2>
          <p>Escolha um caso e arraste a divisória.</p>
        </header>
        <div className="results-grid" data-reveal>
          <div className="cases-menu" ref={box}>
            <i className="thumb" ref={thumb} aria-hidden="true" />
            {results.map((r, i) => (
              <button key={r.before} type="button" data-active={i === active} aria-pressed={i === active} onClick={() => { setActive(i); sweep([62, 50]); }}>
                {r.title}
              </button>
            ))}
          </div>
          <div className="compare" ref={compare} onPointerDown={stop} style={{ "--x": `${pos}%` }}>
            {results.map((r, i) => (
              <div className="case" key={r.before} data-on={i === active} aria-hidden={i !== active}>
                <img src={r.after} width="1080" height="720" loading="lazy" decoding="async" alt={`Depois: ${r.title}`} />
                <img className="before" src={r.before} width="1080" height="720" loading="lazy" decoding="async" alt={`Antes: ${r.title}`} />
              </div>
            ))}
            <span className="tag tag-a" style={{ opacity: pos < 30 ? 0 : 1 }} aria-hidden="true">Antes</span>
            <span className="tag tag-b" style={{ opacity: pos > 70 ? 0 : 1 }} aria-hidden="true">Depois</span>
            <input type="range" min="0" max="100" value={Math.round(pos)} onChange={(e) => { stop(); setPos(+e.target.value); }} aria-label="Comparar antes e depois" aria-valuetext={`${Math.round(pos)}% antes, ${100 - Math.round(pos)}% depois`} />
            <i className="handle" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 6-6 6 6 6M15 6l6 6-6 6" /></svg>
            </i>
          </div>
        </div>
        <p className="results-note">{dentist.fullName}, {dentist.profession.toLowerCase()}, {dentist.cro}. Cada caso é único e os resultados variam de pessoa para pessoa.</p>
      </div>
    </section>
  );
}
