import { SITE, waLink } from "@/lib/site";
import { Icon } from "./Icons";

// H1 com stagger em cada palavra (reveal via IntersectionObserver/fallback)
const HERO_WORDS: { t: string; italic?: boolean }[] = [
  { t: "Sua" },
  { t: "família" },
  { t: "merece" },
  { t: "a" },
  { t: "melhor", italic: true },
  { t: "orientação", italic: true },
  { t: "jurídica." },
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="container-x hero-grid">
        <div>
          <span className="eyebrow reveal">
            Advocacia · Direito de Família e Sucessões
          </span>
          <h1 style={{ marginTop: 14 }}>
            {HERO_WORDS.map((w, i) => (
              <span key={i}>
                <span className="word reveal" style={{ transitionDelay: `${0.1 + i * 0.07}s` }}>
                  {w.italic ? <em>{w.t}</em> : w.t}
                </span>{" "}
              </span>
            ))}
          </h1>
          <p className="lead reveal" style={{ transitionDelay: "0.55s" }}>
            Conduzo divórcios, inventários, pensão alimentícia, guarda e planejamento sucessório com
            escuta, técnica apurada e respeito pelo seu momento. Atendimento humanizado, presencial ou
            online.
          </p>
          <div className="hero-actions reveal" style={{ transitionDelay: "0.7s" }}>
            <a className="btn btn-wa" href={waLink()} target="_blank" rel="noopener noreferrer">
              <Icon.Whatsapp style={{ width: 16, height: 16 }} /> Conversar no WhatsApp
            </a>
            <a className="btn btn-ghost" href="#contato">
              Agendar consulta <Icon.Arrow />
            </a>
          </div>
          <div className="hero-meta reveal" style={{ transitionDelay: "0.85s" }}>
            <div className="hero-meta-item">
              <span className="label">Atuação</span>
              <span className="value">Família &amp; Sucessões</span>
            </div>
            <div className="hero-meta-item">
              <span className="label">Atendimento</span>
              <span className="value">Presencial &amp; online</span>
            </div>
          </div>
        </div>

        <div className="hero-portrait reveal" style={{ transitionDelay: "0.2s" }}>
          {/* TODO: trocar pelo retrato real. Sugestão: <Image fill /> do Next
              apontando para /portrait.jpg (4:5, ex.: 800x1000). */}
          <div className="img-wrap">
            <img
              src={SITE.images.heroPortrait}
              alt="Dra. Alice Vargas, advogada de família e sucessões"
              loading="eager"
            />
          </div>
          <div className="hero-badge">
            <span className="dot" />
            <div className="txt">
              Atendendo novos casos
              <small>Resposta no WhatsApp em até 2h úteis</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
