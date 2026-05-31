"use client";

import { useEffect } from "react";

/**
 * Reveals — monta um IntersectionObserver global que adiciona a classe `.in`
 * a qualquer elemento com a classe `.reveal` quando ele entra na viewport.
 *
 * Inclui dois fallbacks:
 *  1) Após 1.5s, força `.in` em todos os elementos `.reveal`. Garante que
 *     conteúdo apareça mesmo se o IO não disparar (iframes inativos,
 *     prefers-reduced-motion, etc.).
 *  2) Após 3s, força inline `opacity: 1; transform: none` e finaliza
 *     transições congeladas. Última linha de defesa para casos extremos
 *     (e.g. ferramentas de captura de tela que congelam o iframe).
 *
 * Renderiza null — é só efeito colateral.
 */
export default function Reveals() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => io.observe(el));

    const fallback1 = setTimeout(() => {
      els.forEach((el) => el.classList.add("in"));
    }, 1500);

    const fallback2 = setTimeout(() => {
      els.forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "none";
        if (el.getAnimations) {
          el.getAnimations().forEach((a) => {
            try { a.finish(); } catch (_) {}
          });
        }
      });
    }, 3000);

    return () => {
      io.disconnect();
      clearTimeout(fallback1);
      clearTimeout(fallback2);
    };
  }, []);

  return null;
}
