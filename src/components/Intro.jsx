import Words from "./Words";

// Texto curto de apresentação, logo após a abertura. As palavras acendem
// conforme a rolagem (ver .intro em index.css).
export default function Intro() {
  return (
    <section className="intro">
      <div className="wrap">
        <p>
          <Words>
            Cada sorriso tem uma história, e cada tratamento parte de um olhar
            atento para as necessidades, o tempo e as expectativas de quem está
            sendo atendido.
          </Words>
        </p>
      </div>
    </section>
  );
}
