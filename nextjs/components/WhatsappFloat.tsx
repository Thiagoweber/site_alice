"use client";

import { useEffect, useState } from "react";
import { waLink } from "@/lib/site";
import { Icon } from "./Icons";

export default function WhatsappFloat() {
  const [bubble, setBubble] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setBubble(true), 1800);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="wa-float">
      {bubble && (
        <div className="wa-bubble" role="status">
          <button
            className="wa-bubble-close"
            onClick={() => setBubble(false)}
            aria-label="Fechar mensagem"
          >
            ×
          </button>
          <strong>Posso te ajudar?</strong>
          Me chame no WhatsApp — respondo pessoalmente.
          <small>Resposta em até 2h úteis</small>
        </div>
      )}
      <a
        className="wa-btn"
        href={waLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
      >
        <Icon.Whatsapp />
      </a>
    </div>
  );
}
