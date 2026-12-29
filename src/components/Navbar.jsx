import { useEffect, useRef, useState } from "react";
import { SiInstagram } from "react-icons/si";
import { contact, dentist, navLinks } from "../data/siteData";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [here, setHere] = useState("");
  const toggle = useRef(null);

  // Sublinha no menu a seção que está no meio da tela
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        const href = `#${e.target.id}`;
        setHere((h) => (e.isIntersecting ? href : h === href ? "" : h));
      }),
      { rootMargin: "-45% 0px -54% 0px" }
    );
    navLinks.forEach((l) => {
      const section = document.querySelector(l.href);
      if (section) io.observe(section);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    // Voltar ao layout de computador fecha o menu do celular
    const wide = window.matchMedia("(min-width: 900px)");
    const onWide = () => setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span>{contact.city}</span>
          <a href={`tel:+${contact.whatsapp}`}>{contact.phone}</a>
        </div>
      </div>
      <header className="nav" data-open={open}>
        <div className="wrap nav-row">
          <a className="brand" href="#inicio" onClick={() => setOpen(false)}>{dentist.name}</a>
          <nav id="menu" className="nav-links" aria-label="Principal">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} aria-current={here === l.href ? "location" : undefined} onClick={() => setOpen(false)}>{l.label}</a>
            ))}
          </nav>
          <div className="nav-actions">
            <a className="icon-link" href={contact.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram (abre em nova aba)">
              <SiInstagram size={20} aria-hidden="true" />
            </a>
            <a className="btn btn-light" href="#agendar" onClick={() => setOpen(false)}>
              <span>Agendar<span className="wide-only"> avaliação</span></span>
            </a>
            <button ref={toggle} className="burger" aria-expanded={open} aria-controls="menu" aria-label={open ? "Fechar menu" : "Abrir menu"} onClick={() => setOpen(!open)}>
              <i /><i />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
