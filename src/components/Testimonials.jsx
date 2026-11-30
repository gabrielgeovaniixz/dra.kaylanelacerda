import { testimonials } from "../data/siteData";

// Só aparece quando houver depoimentos reais e autorizados em siteData.js.
export default function Testimonials() {
  if (!testimonials.length) return null;
  return (
    <section className="extra">
      <div className="wrap">
        <header className="head"><h2>Quem já passou por aqui</h2></header>
        <div className="cases">
          {testimonials.map((t) => (
            <blockquote key={t.name + t.text}>
              <p>{t.text}</p>
              <footer>{t.name}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
