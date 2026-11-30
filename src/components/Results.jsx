import { useState } from "react";
import { dentist, results } from "../data/siteData";
import { useSlider } from "../hooks/useSlider";

// Antes e depois. Só aparece quando houver casos reais e autorizados em siteData.js.
// Arrastar a divisória (ou usar as setas do teclado) revela cada lado.
export default function Results() {
  const [active, setActive] = useState(0);
  const [pos, setPos] = useState(50);
  const { box, thumb } = useSlider(active);
  if (!results.length) return null;

  return (
    <section className="results" id="resultados">
      <div className="wrap">
        <header className="head">
          <h2>Antes e depois</h2>
          <p>Escolha um caso e arraste a divisória.</p>
        </header>
        <div className="results-grid">
          <div className="cases-menu" ref={box}>
            <i className="thumb" ref={thumb} aria-hidden="true" />
            {results.map((r, i) => (
              <button key={r.before} type="button" data-active={i === active} aria-pressed={i === active} onClick={() => { setActive(i); setPos(50); }}>
                {r.title}
              </button>
            ))}
          </div>
          <div className="compare" style={{ "--x": `${pos}%` }}>
            {results.map((r, i) => (
              <div className="case" key={r.before} data-on={i === active} aria-hidden={i !== active}>
                <img src={r.after} width="1080" height="720" loading="lazy" decoding="async" alt={`Depois: ${r.title}`} />
                <img className="before" src={r.before} width="1080" height="720" loading="lazy" decoding="async" alt={`Antes: ${r.title}`} />
              </div>
            ))}
            <span className="tag tag-a" style={{ opacity: pos < 30 ? 0 : 1 }} aria-hidden="true">Antes</span>
            <span className="tag tag-b" style={{ opacity: pos > 70 ? 0 : 1 }} aria-hidden="true">Depois</span>
            <input type="range" min="0" max="100" value={pos} onChange={(e) => setPos(+e.target.value)} aria-label="Comparar antes e depois" aria-valuetext={`${pos}% antes, ${100 - pos}% depois`} />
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
