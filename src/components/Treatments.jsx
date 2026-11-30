import { dentist, images, treatments } from "../data/siteData";
import { useSlider } from "../hooks/useSlider";

// Tratamentos ao redor do retrato. O destaque desliza até o item escolhido,
// que também fica marcado no agendamento.
export default function Treatments({ topic, setTopic }) {
  const { box, thumb } = useSlider(topic);
  const half = Math.ceil(treatments.length / 2);

  const item = (t) => (
    <li key={t.title}>
      <button type="button" className="treat" data-active={topic === t.title} aria-pressed={topic === t.title} onClick={() => setTopic(t.title)}>
        <strong>{t.title}</strong>
        <span>{t.description}</span>
      </button>
    </li>
  );

  return (
    <section className="treats" id="tratamentos">
      <div className="wrap">
        <header className="head">
          <h2>Tratamentos</h2>
          <p>Escolha o que você procura. Sua opção já vai marcada para o agendamento.</p>
        </header>
        <div className="treat-grid" ref={box}>
          <i className="thumb" ref={thumb} aria-hidden="true" />
          <ul>{treatments.slice(0, half).map(item)}</ul>
          <figure className="treat-photo">
            <img src={images.cutout} width="590" height="1012" loading="lazy" decoding="async" alt={`${dentist.fullName} de jaleco azul-marinho com seu nome bordado`} />
            <a className="btn btn-dark" href="#agendar">Agendar: {topic}</a>
          </figure>
          <ul>{treatments.slice(half).map(item)}</ul>
        </div>
      </div>
    </section>
  );
}
