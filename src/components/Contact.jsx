import { useState } from "react";
import { SiWhatsapp } from "react-icons/si";
import { contact, dentist, periods, treatments, whatsappWith } from "../data/siteData";
import { useSlider } from "../hooks/useSlider";
import Words from "./Words";

// Grupo de opções com destaque deslizante (são radios de verdade).
function Choice({ legend, name, options, value, onChange }) {
  const { box, thumb } = useSlider(value);
  return (
    <fieldset>
      <legend>{legend}</legend>
      <div className="chips" ref={box}>
        <i className="thumb" ref={thumb} aria-hidden="true" />
        {options.map((o) => (
          <label key={o} data-active={value === o}>
            <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} />
            <span>{o}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function Contact({ topic, setTopic }) {
  const [period, setPeriod] = useState(periods[periods.length - 1]);
  const when = /qualquer/i.test(period) ? "Posso em qualquer horário." : `Prefiro o período da ${period.toLowerCase()}.`;
  const message = `${contact.whatsappMessage} Motivo: ${topic}. ${when}`;
  const hours = contact.openingHours.filter((d) => d.hours);

  return (
    <section className="contact" id="contato">
      <div className="wrap contact-grid">
        <div className="book" id="agendar" data-reveal>
          <h2><Words>Agende sua avaliação</Words></h2>
          <Choice legend="O que você procura?" name="motivo" options={treatments.map((t) => t.title)} value={topic} onChange={setTopic} />
          <Choice legend="Melhor período" name="periodo" options={periods} value={period} onChange={setPeriod} />
          <div className="preview">
            <span>Sua mensagem</span>
            <p aria-live="polite"><span className="swap" key={message}>{message}</span></p>
          </div>
          <a className="btn btn-rose" href={whatsappWith(message)} target="_blank" rel="noopener noreferrer">
            <SiWhatsapp size={18} aria-hidden="true" /> Enviar pelo WhatsApp
          </a>
          <p className="note">O WhatsApp abre com a mensagem pronta. O horário é confirmado por lá.</p>
        </div>
        <dl className="contact-list" data-reveal>
          <div><dt>Telefone e WhatsApp</dt><dd><a href={`tel:+${contact.whatsapp}`}>{contact.phone}</a></dd></div>
          <div><dt>Instagram</dt><dd><a href={contact.instagram} target="_blank" rel="noopener noreferrer">{contact.instagramHandle}</a></dd></div>
          <div><dt>E-mail</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>
          <div><dt>{contact.address ? "Endereço" : "Cidade"}</dt><dd>{contact.address || contact.city}</dd></div>
          {hours.length > 0 && (
            <div><dt>Horários</dt><dd>{hours.map((d) => <span key={d.day}>{d.day}: {d.hours}<br /></span>)}</dd></div>
          )}
          <div><dt>Responsável</dt><dd>{dentist.fullName}<br />{dentist.profession}, {dentist.cro}</dd></div>
        </dl>
      </div>
    </section>
  );
}
