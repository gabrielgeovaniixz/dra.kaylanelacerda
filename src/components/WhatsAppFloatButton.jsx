import { useEffect, useState } from "react";
import { SiWhatsapp } from "react-icons/si";
import { whatsappLink } from "../data/siteData";

// Atalho fixo. Some na abertura e no agendamento, onde já existe um botão de WhatsApp.
export default function WhatsAppFloatButton() {
  const [covered, setCovered] = useState(true);

  useEffect(() => {
    const seen = new Map();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => seen.set(e.target, e.isIntersecting));
      setCovered([...seen.values()].some(Boolean));
    });
    document.querySelectorAll(".hero-copy .btn, .compare, #contato, .footer").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  if (!whatsappLink) return null;
  return (
    <a className="float" data-hidden={covered} href={whatsappLink} target="_blank" rel="noopener noreferrer" aria-label="Agendar pelo WhatsApp">
      <SiWhatsapp size={24} aria-hidden="true" />
    </a>
  );
}
