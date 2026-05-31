import { SITE } from "@/lib/site";

export default function About() {
  return (
    <section id="sobre" className="section">
      <div className="container-x about-grid">
        <div className="about-portrait reveal">
          <img
            src={SITE.images.aboutPortrait}
            alt="Dra. Alice Vargas em atendimento"
            loading="lazy"
          />
        </div>

        <div className="about-body">
          <span className="eyebrow reveal">Sobre</span>
          <h2 className="reveal" style={{ transitionDelay: "0.1s" }}>
            Direito de família com <em>escuta</em>, técnica e <em>respeito</em> pelo seu momento.
          </h2>
          <p className="reveal" style={{ transitionDelay: "0.2s" }}>
            Sou {SITE.brand.lawyer}, advogada dedicada exclusivamente ao Direito de Família e Sucessões.
            Acredito que processos que envolvem família não se resolvem só com leis — eles pedem escuta,
            sensibilidade e estratégia. Por isso cada caso que aceito recebe atenção integral, do primeiro
            café da manhã difícil até a última assinatura.
          </p>
          <p className="reveal" style={{ transitionDelay: "0.3s" }}>
            Atendo casais que estão se separando, famílias atravessando inventários, pais negociando
            guarda e pessoas que querem organizar o próprio patrimônio com tranquilidade. Quando possível,
            busco soluções consensuais. Quando o litígio é inevitável, defendo seus interesses com firmeza
            técnica.
          </p>
          <p className="muted reveal" style={{ fontSize: 15, transitionDelay: "0.4s" }}>
            Escrevo regularmente sobre temas práticos do dia a dia — divórcio, pensão, herança e
            inventário — para que mais pessoas tenham informação clara antes de tomar decisões importantes.
          </p>

          <div className="credentials reveal" style={{ transitionDelay: "0.4s" }}>
            <div className="cred">
              <div className="label">Formação</div>
              <div className="value">
                Bacharel em Direito
                <br />
                Pós-graduação em Direito de Família
              </div>
            </div>
            <div className="cred">
              <div className="label">Registro</div>
              <div className="value">{SITE.brand.oab}</div>
            </div>
            <div className="cred">
              <div className="label">Atuação</div>
              <div className="value">Família, sucessões e inventário</div>
            </div>
            <div className="cred">
              <div className="label">Conteúdo</div>
              <div className="value">
                Mais de 30 mil leituras
                <br />
                em artigos jurídicos
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
