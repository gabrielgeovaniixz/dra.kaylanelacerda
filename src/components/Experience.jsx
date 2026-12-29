import { experienceSteps } from "../data/siteData";
import Words from "./Words";

// Etapas do atendimento, em ordem (vêm de experienceSteps em siteData.js).
export default function Experience() {
  return (
    <section className="steps" id="atendimento">
      <div className="wrap">
        <header className="head" data-reveal>
          <h2><Words>Como funciona o atendimento</Words></h2>
        </header>
        <ol>
          {experienceSteps.map((s, i) => (
            <li key={s.title} data-reveal style={{ "--i": i }}>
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
