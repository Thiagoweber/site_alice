"use client";

import { useEffect, useState } from "react";
import { SITE, waLink } from "@/lib/site";
import { Icon } from "./Icons";
import Monogram from "./Monogram";

const LINKS: [string, string][] = [
  ["Sobre", "#sobre"],
  ["Atuação", "#areas"],
  ["Como começar", "#processo"],
  ["Artigos", "#artigos"],
  ["Contato", "#contato"],
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
        <div className="container-x nav-inner">
          <a href="#top" className="brand" aria-label={`${SITE.brand.name} — início`}>
            <Monogram />
            <div className="brand-text">
              <span className="brand-name">{SITE.brand.name}</span>
              <span className="brand-sub">{SITE.brand.practice}</span>
            </div>
          </a>

          <div className="nav-links">
            {LINKS.map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </div>

          <a className="nav-cta" href={waLink()} target="_blank" rel="noopener noreferrer">
            <Icon.Whatsapp style={{ width: 14, height: 14 }} /> Falar agora
          </a>

          <button
            className="nav-burger"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
          >
            {open ? <Icon.Close /> : <Icon.Menu />}
          </button>
        </div>
      </nav>

      <div className={`mobile-menu ${open ? "open" : ""}`}>
        {LINKS.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a className="nav-cta" href={waLink()} target="_blank" rel="noopener noreferrer">
          <Icon.Whatsapp style={{ width: 14, height: 14 }} /> Falar no WhatsApp
        </a>
      </div>
    </>
  );
}
