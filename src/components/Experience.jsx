import { experienceSteps } from "../data/siteData";

// Etapas do atendimento, em ordem (vêm de experienceSteps em siteData.js).
export default function Experience() {
  return (
    <section className="steps" id="atendimento">
      <div className="wrap">
        <header className="head">
          <h2>Como funciona o atendimento</h2>
        </header>
        <ol>
          {experienceSteps.map((s, i) => (
            <li key={s.title}>
              <b aria-hidden="true">{i + 1}</b>
              <div>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
