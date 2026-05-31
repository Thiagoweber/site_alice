"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";
import { Icon } from "./Icons";

export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="section">
      <div className="container-x">
        <div className="section-head">
          <div>
            <span className="eyebrow reveal">Perguntas frequentes</span>
            <h2 className="reveal" style={{ transitionDelay: "0.1s" }}>
              Dúvidas <em>comuns</em> de quem chega até aqui.
            </h2>
          </div>
          <p className="lead reveal" style={{ transitionDelay: "0.2s" }}>
            Se a sua pergunta não está abaixo, é só me chamar no WhatsApp — respondo pessoalmente.
          </p>
        </div>
        <div className="faq-list">
          {SITE.faq.map((f, i) => (
            <div
              key={i}
              className={`faq-item reveal ${open === i ? "open" : ""}`}
              onClick={() => setOpen(open === i ? -1 : i)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setOpen(open === i ? -1 : i);
                }
              }}
            >
              <h3>{f.q}</h3>
              <span className="toggle" aria-hidden="true">
                <Icon.Plus />
              </span>
              <div className="body">{f.a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
