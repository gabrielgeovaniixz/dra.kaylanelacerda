import { SiWhatsapp } from "react-icons/si";
import { dentist, contact, images, whatsappLink } from "../data/siteData";

// Abertura em camadas, como o pôster da Dra. Kaylane: o nome fica atrás do
// retrato recortado. As duas linhas do letreiro vêm de dentist.name.
export default function Hero() {
  const [first, ...rest] = dentist.name.toUpperCase().split(" ");
  return (
    <section className="hero" id="inicio">
      <div className="hero-stage">
        <svg className="hero-name" viewBox="0 0 1000 330" aria-hidden="true" focusable="false">
          <g className="line-a"><text x="0" y="150" textLength="1000">{first}</text></g>
          <g className="line-b"><text x="0" y="322" textLength="1000">{rest.join(" ")}</text></g>
        </svg>
        <img
          className="hero-portrait"
          src={images.portrait}
          srcSet={images.portraitSet}
          sizes="(orientation: portrait) and (max-width: 899px) min(100vw, calc(74.4svh - 141px), 640px), (max-height: 560px) 357px, clamp(357px, min(74.4svh - 92px, 40.2vw), 803px)"
          width="1210"
          height="1628"
          fetchPriority="high"
          alt={`${dentist.fullName} sorrindo, em retrato preto e branco, de vestido preto com uma flor de tecido`}
        />
      </div>
      <div className="wrap hero-copy">
        <div className="hero-main">
          <h1>
            <span className="sr">{dentist.fullName}, {dentist.profession.toLowerCase()} em Brasília. </span>
            Odontologia que respeita a sua individualidade
          </h1>
          <a className="btn btn-light" href={whatsappLink} target="_blank" rel="noopener noreferrer">
            <SiWhatsapp size={18} aria-hidden="true" /> Agendar pelo WhatsApp
          </a>
        </div>
        <p className="hero-side">
          <strong>{dentist.fullName}</strong>
          <span>{dentist.profession}</span>
          <span>{dentist.cro}</span>
          <span>{contact.city}</span>
        </p>
      </div>
    </section>
  );
}
