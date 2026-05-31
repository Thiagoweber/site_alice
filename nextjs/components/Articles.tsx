import { SITE, waLink } from "@/lib/site";
import { Icon } from "./Icons";

export default function Articles() {
  return (
    <section id="artigos" className="section articles">
      <div className="container-x">
        <div className="section-head">
          <div>
            <span className="eyebrow reveal">Artigos &amp; conteúdo</span>
            <h2 className="reveal" style={{ transitionDelay: "0.1s" }}>
              Informação <em>clara</em> antes de decisões importantes.
            </h2>
          </div>
          <p className="lead reveal" style={{ transitionDelay: "0.2s" }}>
            Seleção dos artigos mais lidos que escrevi sobre família, sucessões e patrimônio. Conteúdo
            direto, em linguagem acessível, para te ajudar a entender seus direitos.
          </p>
        </div>
        <div className="articles-grid">
          {SITE.articles.map((art, i) => (
            <a
              key={i}
              className="article reveal"
              style={{ transitionDelay: `${(i % 3) * 0.08}s` }}
              href={waLink(`Olá, gostei do artigo "${art.title}" e queria entender melhor.`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="article-img">
                <img src={art.img} alt={art.title} loading="lazy" />
              </div>
              <div className="article-body">
                <div className="article-meta">
                  <span>{art.topic}</span>
                  <span className="reads">{art.reads} leituras</span>
                </div>
                <h3>{art.title}</h3>
                <div className="article-foot">
                  Tirar dúvida sobre este tema <Icon.Arrow />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
