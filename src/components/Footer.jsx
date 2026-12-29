import { SiInstagram, SiWhatsapp } from "react-icons/si";
import { contact, credit, dentist, navLinks, whatsappLink } from "../data/siteData";
import Words from "./Words";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-top">
        <p className="footer-name" data-reveal><Words>{dentist.name}</Words></p>
        <nav aria-label="Rodapé">
          {navLinks.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        </nav>
        <div className="footer-social">
          <a className="icon-link" href={contact.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram (abre em nova aba)"><SiInstagram size={22} aria-hidden="true" /></a>
          <a className="icon-link" href={whatsappLink} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp (abre em nova aba)"><SiWhatsapp size={22} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="wrap footer-end">
        <span>{dentist.fullName}, {dentist.profession.toLowerCase()}, {dentist.cro}</span>
        {credit.agency && (
          <span>Site por {credit.url ? <a href={credit.url} target="_blank" rel="noopener noreferrer">{credit.agency}</a> : credit.agency}</span>
        )}
      </div>
    </footer>
  );
}
