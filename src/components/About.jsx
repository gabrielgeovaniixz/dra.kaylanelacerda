import { dentist, images } from "../data/siteData";
import Words from "./Words";

// Cada frase longa de dentist.aboutText vira um parágrafo, para facilitar a leitura.
const sentences = dentist.aboutText.match(/[^.]+\.\s*/g) ?? [dentist.aboutText];
const paragraphs = [];
for (const s of sentences) {
  const last = paragraphs.length - 1;
  if (last >= 0 && paragraphs[last].length < 120) paragraphs[last] += s;
  else paragraphs.push(s);
}

export default function About() {
  return (
    <section className="about" id="sobre">
      <div className="wrap about-grid">
        <div className="about-photo">
          <img src={images.about} srcSet={images.aboutSet} sizes="(max-width: 800px) 92vw, 540px" width="1706" height="2152" loading="lazy" decoding="async" alt={`${dentist.fullName} sorrindo, com a mão no bolso do jaleco`} />
        </div>
        <div className="about-text" data-reveal>
          <h2><Words>{dentist.fullName}</Words></h2>
          <p className="lead">{dentist.profession}, {dentist.cro}</p>
          {paragraphs.map((p) => <p key={p}>{p.trim()}</p>)}
        </div>
      </div>
    </section>
  );
}
