import { SITE } from "@/lib/site";
import { Icon } from "./Icons";

export default function Areas() {
  return (
    <section id="areas" className="section areas">
      <div className="container-x">
        <div className="section-head">
          <div>
            <span className="eyebrow reveal">Áreas de atuação</span>
            <h2 className="reveal" style={{ transitionDelay: "0.1s" }}>
              Tudo o que envolve <em>família e patrimônio</em>, em um só escritório.
            </h2>
          </div>
          <p className="lead reveal" style={{ transitionDelay: "0.2s" }}>
            Cada serviço é conduzido pessoalmente por mim, com plano de ação claro, prazos realistas e
            comunicação transparente do começo ao fim.
          </p>
        </div>
        <div className="areas-grid">
          {SITE.areas.map((a, i) => (
            <a key={a.n} href="#contato" className="area reveal" style={{ transitionDelay: `${(i % 3) * 0.08}s` }}>
              <span className="area-num">{a.n}</span>
              <h3 className="area-title">{a.title}</h3>
              <p className="area-desc">{a.desc}</p>
              <span className="area-arrow">
                <Icon.ArrowUp />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
