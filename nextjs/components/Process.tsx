"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";
import { Icon } from "./Icons";

export default function Process() {
  const [open, setOpen] = useState(0);
  return (
    <section id="processo" className="section">
      <div className="container-x">
        <div className="section-head">
          <div>
            <span className="eyebrow reveal">Por onde começar?</span>
            <h2 className="reveal" style={{ transitionDelay: "0.1s" }}>
              Um <em>caminho claro</em> para a sua solução.
            </h2>
          </div>
          <p className="lead reveal" style={{ transitionDelay: "0.2s" }}>
            Você não precisa entender de direito para tomar boas decisões sobre a sua vida. Meu papel é
            traduzir, organizar e caminhar com você.
          </p>
        </div>
        <div className="process-list">
          {SITE.process.map((p, i) => (
            <div
              key={i}
              className={`process-item reveal ${open === i ? "open" : ""}`}
              style={{ transitionDelay: `${(i % 4) * 0.06}s` }}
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
              <span className="step">— {p.step}</span>
              <div>
                <h3>{p.title}</h3>
                <div className="body">{p.body}</div>
              </div>
              <span className="toggle" aria-hidden="true">
                <Icon.Plus />
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
