import { dentist, images } from "../data/siteData";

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
          <img src={images.about} srcSet={`${images.aboutSmall} 480w, ${images.about} 853w`} sizes="(max-width: 800px) 90vw, 520px" width="853" height="1076" loading="lazy" decoding="async" alt={`${dentist.fullName} sorrindo, com a mão no bolso do jaleco`} />
        </div>
        <div className="about-text">
          <h2>{dentist.fullName}</h2>
          <p className="lead">{dentist.profession}, {dentist.cro}</p>
          {paragraphs.map((p) => <p key={p}>{p.trim()}</p>)}
        </div>
      </div>
    </section>
  );
}
