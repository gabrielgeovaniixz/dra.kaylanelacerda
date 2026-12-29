import { dentist, images, treatments } from "../data/siteData";
import { useSlider } from "../hooks/useSlider";
import Words from "./Words";

// Tratamentos ao redor do retrato. O destaque desliza até o item escolhido,
// que também fica marcado no agendamento.
export default function Treatments({ topic, setTopic }) {
  const { box, thumb } = useSlider(topic);
  const half = Math.ceil(treatments.length / 2);

  const item = (t) => (
    <li key={t.title} style={{ "--i": treatments.indexOf(t) }}>
      <button type="button" className="treat" data-active={topic === t.title} aria-pressed={topic === t.title} onClick={() => setTopic(t.title)}>
        <strong>{t.title}</strong>
        <span>{t.description}</span>
      </button>
    </li>
  );

  return (
    <section className="treats" id="tratamentos">
      <div className="wrap">
        <header className="head" data-reveal>
          <h2><Words>Tratamentos</Words></h2>
          <p>Escolha o que você procura. Sua opção já vai marcada para o agendamento.</p>
        </header>
        <div className="treat-grid" ref={box} data-reveal>
          <i className="thumb" ref={thumb} aria-hidden="true" />
          <ul>{treatments.slice(0, half).map(item)}</ul>
          <figure className="treat-photo" data-reveal>
            <img src={images.cutout} srcSet={images.cutoutSet} sizes="360px" width="1180" height="2024" loading="lazy" decoding="async" alt={`${dentist.fullName} de jaleco azul-marinho com seu nome bordado`} />
            <a className="btn btn-dark" href="#agendar"><span>Agendar: <span className="swap" key={topic}>{topic}</span></span></a>
          </figure>
          <ul>{treatments.slice(half).map(item)}</ul>
        </div>
      </div>
    </section>
  );
}
