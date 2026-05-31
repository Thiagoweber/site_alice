import { SITE, waLink } from "@/lib/site";
import Monogram from "./Monogram";

export default function Footer() {
  return (
    <footer className="footer-x">
      <div className="container-x">
        <div className="foot-grid">
          <div className="foot-brand">
            <Monogram />
            <div className="brand-name" style={{ marginTop: 8 }}>
              {SITE.brand.name}
            </div>
            <p className="desc">
              Advocacia dedicada ao Direito de Família e Sucessões. Atendimento humanizado, presencial
              ou online.
            </p>
          </div>

          <div>
            <h4>Navegar</h4>
            <a href="#sobre">Sobre</a>
            <a href="#areas">Áreas de atuação</a>
            <a href="#processo">Como trabalho</a>
            <a href="#artigos">Artigos</a>
            <a href="#faq">Perguntas frequentes</a>
          </div>

          <div>
            <h4>Atuação</h4>
            <a href="#contato">Divórcio</a>
            <a href="#contato">Pensão alimentícia</a>
            <a href="#contato">Inventário</a>
            <a href="#contato">União estável</a>
            <a href="#contato">Planejamento sucessório</a>
          </div>

          <div>
            <h4>Contato</h4>
            <a href={waLink()} target="_blank" rel="noopener noreferrer">
              WhatsApp · {SITE.contact.whatsappDisplay}
            </a>
            <a href={`mailto:${SITE.contact.email}`}>{SITE.contact.email}</a>
            <a href={SITE.address.mapsUrl} target="_blank" rel="noopener noreferrer">
              {SITE.address.line1}
              <br />
              {SITE.address.line2}
            </a>
            <p style={{ marginTop: 12 }}>{SITE.contact.hours}</p>
          </div>
        </div>

        <div className="foot-bottom">
          <span>
            © {new Date().getFullYear()} {SITE.brand.name} — {SITE.brand.lawyer} · {SITE.brand.oab}
          </span>
          <span className="disclaimer">
            Este site possui caráter meramente informativo e segue as normas do Provimento 205/2021 do
            CFOAB. Não é permitida a captação de clientela ou mercantilização da advocacia.
          </span>
        </div>
      </div>
    </footer>
  );
}
