/* global React */
const { useState, useEffect, useRef } = React;
const SITE = window.SITE;

// ============ ICONS ============
const Icon = {
  Arrow: (p) => <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><path d="M5 12h14M13 6l6 6-6 6"/></svg>,
  ArrowUp: (p) => <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><path d="M7 17L17 7M9 7h8v8"/></svg>,
  Plus: (p) => <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" {...p}><path d="M12 5v14M5 12h14"/></svg>,
  Menu: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><path d="M4 7h16M4 17h16"/></svg>,
  Close: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><path d="M6 6l12 12M6 18L18 6"/></svg>,
  Whatsapp: (p) => <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22" {...p}><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1s-.8.9-1 1.1c-.2.2-.4.2-.6.1-.7-.3-1.5-.8-2.3-1.5-.7-.7-1.2-1.5-1.4-1.8-.2-.3 0-.4.1-.6l.4-.5c.2-.2.2-.3.4-.5.1-.2.1-.4 0-.5l-.9-2.2c-.2-.5-.4-.5-.6-.5h-.5c-.2 0-.5.1-.7.3-.3.3-.9.9-.9 2.3 0 1.3 1 2.6 1.1 2.8.1.2 2 3 4.8 4.2.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12.1 22h-.1c-1.9 0-3.7-.5-5.3-1.4l-.4-.2-3.9 1 1-3.8-.2-.4C2.3 15.5 1.7 13.6 1.7 11.6 1.7 6 6.3 1.4 12 1.4c2.8 0 5.4 1.1 7.3 3 1.9 2 3 4.5 3 7.3 0 5.7-4.6 10.3-10.2 10.3zM20.4 3.4C18.2 1.2 15.2 0 12 0 5.5 0 .1 5.4.1 11.9c0 2.1.5 4.1 1.6 5.9L0 24l6.4-1.7c1.7.9 3.6 1.4 5.6 1.4 6.6 0 11.9-5.4 11.9-11.9 0-3.2-1.2-6.2-3.5-8.4z"/></svg>,
  Mail: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" width="18" height="18" {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 7 9-7"/></svg>,
  Pin: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" width="18" height="18" {...p}><path d="M12 22s-7-6.5-7-12a7 7 0 1114 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>,
  Clock: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" width="18" height="18" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  Shield: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" width="16" height="16" {...p}><path d="M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4z"/><path d="M9 12l2 2 4-4"/></svg>,
  Scales: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" width="16" height="16" {...p}><path d="M12 3v18M5 21h14M7 6l-3 7a3 3 0 006 0l-3-7zm10 0l-3 7a3 3 0 006 0l-3-7zM5 6h14"/></svg>,
  Heart: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" width="16" height="16" {...p}><path d="M12 21s-7-4.5-9-9a5 5 0 019-3 5 5 0 019 3c-2 4.5-9 9-9 9z"/></svg>,
};

// ============ HOOK: reveal on scroll ============
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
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

    // Fallback duplo:
    // 1) força a classe .in caso o IO não dispare (iframe pausado, no-JS-ready)
    // 2) força estilo inline visível caso até as transições estejam paradas
    const fallback1 = setTimeout(() => {
      els.forEach((el) => el.classList.add("in"));
    }, 1500);
    const fallback2 = setTimeout(() => {
      els.forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "none";
        // Em iframes pausados as transições ficam congeladas em t=0.
        // Forçamos a finalização para que html-to-image / screenshots capturem
        // o estado final.
        if (el.getAnimations) {
          el.getAnimations().forEach((a) => {
            try { a.finish(); } catch (e) {}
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
}

// ============ MONOGRAM ============
function Monogram({ size = 44 }) {
  return (
    <div className="monogram" style={{ width: size, height: size, fontSize: size * 0.42 }}>
      <span style={{ display: "inline-block", transform: "translateY(1px)" }}>
        <em>A</em><span style={{ opacity: 0.55 }}>M</span><em>V</em>
      </span>
    </div>
  );
}

const waLink = (msg) =>
  `https://wa.me/${SITE.contact.whatsappRaw}?text=${encodeURIComponent(msg || "Olá, Dra. Alice. Gostaria de falar sobre meu caso.")}`;

// ============ NAV ============
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  const links = [
    ["Sobre", "#sobre"],
    ["Atuação", "#areas"],
    ["Processo", "#processo"],
    ["Artigos", "#artigos"],
    ["Contato", "#contato"],
  ];
  return (
    <React.Fragment>
      <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
        <div className="container nav-inner">
          <a href="#top" className="brand" aria-label={`${SITE.brand.name} — início`}>
            <Monogram />
            <div className="brand-text">
              <span className="brand-name">{SITE.brand.name}</span>
              <span className="brand-sub">{SITE.brand.practice}</span>
            </div>
          </a>
          <div className="nav-links">
            {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          </div>
          <a className="nav-cta" href={waLink()} target="_blank" rel="noopener">
            <Icon.Whatsapp style={{ width: 14, height: 14 }} /> Falar agora
          </a>
          <button className="nav-burger" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <Icon.Close /> : <Icon.Menu />}
          </button>
        </div>
      </nav>
      <div className={`mobile-menu ${open ? "open" : ""}`}>
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <a className="nav-cta" href={waLink()} target="_blank" rel="noopener">
          <Icon.Whatsapp style={{ width: 14, height: 14 }} /> Falar no WhatsApp
        </a>
      </div>
    </React.Fragment>
  );
}

// ============ HERO ============
// h1 is "Sua família merece a melhor orientação jurídica."
// Each word gets a staggered fade-in.
const HERO_WORDS = [
  { t: "Sua", italic: false },
  { t: "família", italic: false },
  { t: "merece", italic: false },
  { t: "a", italic: false },
  { t: "melhor", italic: true },
  { t: "orientação", italic: true },
  { t: "jurídica.", italic: false },
];

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div>
          <span className="eyebrow reveal">
            {SITE.hero.eyebrow}
          </span>
          <h1 style={{ marginTop: 14 }}>
            {HERO_WORDS.map((w, i) => (
              <React.Fragment key={i}>
                <span className="word reveal" style={{ transitionDelay: `${0.1 + i * 0.07}s` }}>
                  {w.italic ? <em>{w.t}</em> : w.t}
                </span>{" "}
              </React.Fragment>
            ))}
          </h1>
          <p className="lead reveal" style={{ transitionDelay: "0.55s" }}>{SITE.hero.lead}</p>
          <div className="hero-actions reveal" style={{ transitionDelay: "0.7s" }}>
            <a className="btn btn-wa" href={waLink()} target="_blank" rel="noopener">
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
            <div className="hero-meta-item">
              <span className="label">Artigos publicados</span>
              <span className="value"><em>30K+</em> leituras</span>
            </div>
          </div>
        </div>
        <div className="hero-portrait reveal reveal-delay-2">
          <div className="img-wrap">
            <img src={SITE.images.heroPortrait} alt="Dra. Alice Vargas, advogada de família e sucessões" loading="eager" />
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

// ============ TRUST STRIP ============
function Trust() {
  const items = [
    { ic: <Icon.Scales />, t: <React.Fragment>Inscrita na <strong>OAB</strong></React.Fragment>, s: SITE.brand.oab },
    { ic: <Icon.Shield />, t: <React.Fragment>Atuação <strong>exclusiva</strong></React.Fragment>, s: "Família e Sucessões" },
    { ic: <Icon.Heart />, t: <React.Fragment>Abordagem <strong>humanizada</strong></React.Fragment>, s: "Sem juridiquês, sem pressa" },
    { ic: <Icon.Clock />, t: <React.Fragment>Atendimento <strong>presencial e online</strong></React.Fragment>, s: SITE.contact.hours },
  ];
  return (
    <div className="trust">
      <div className="container trust-inner">
        {items.map((it, i) => (
          <div className={`trust-item reveal reveal-delay-${(i % 4) + 1}`} key={i}>
            <span className="ic">{it.ic}</span>
            <div>{it.t}<small>{it.s}</small></div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============ ABOUT ============
function About() {
  return (
    <section id="sobre">
      <div className="container about-grid">
        <div className="about-portrait reveal">
          <img src={SITE.images.aboutPortrait} alt="Dra. Alice Vargas em atendimento" loading="lazy" />
        </div>
        <div className="about-body">
          <span className="eyebrow reveal">Sobre</span>
          <h2 className="reveal reveal-delay-1">Direito de família com <em>escuta</em>, técnica e <em>respeito</em> pelo seu momento.</h2>
          <p className="reveal reveal-delay-2">
            Sou {SITE.brand.lawyer}, advogada dedicada exclusivamente ao Direito de Família e Sucessões.
            Acredito que processos que envolvem família não se resolvem só com leis — eles pedem escuta,
            sensibilidade e estratégia. Por isso cada caso que aceito recebe atenção integral, do primeiro
            café da manhã difícil até a última assinatura.
          </p>
          <p className="reveal reveal-delay-3">
            Atendo casais que estão se separando, famílias atravessando inventários, pais negociando guarda
            e pessoas que querem organizar o próprio patrimônio com tranquilidade. Quando possível, busco
            soluções consensuais. Quando o litígio é inevitável, defendo seus interesses com firmeza técnica.
          </p>
          <p className="muted reveal reveal-delay-4" style={{ fontSize: 15 }}>
            Escrevo regularmente sobre temas práticos do dia a dia — divórcio, pensão, herança e inventário —
            para que mais pessoas tenham informação clara antes de tomar decisões importantes.
          </p>
          <div className="credentials reveal reveal-delay-4">
            <div className="cred">
              <div className="label">Formação</div>
              <div className="value">Bacharel em Direito<br/>Pós-graduação em Direito de Família</div>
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
              <div className="value">Mais de 30 mil leituras<br/>em artigos jurídicos</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============ AREAS ============
function Areas() {
  return (
    <section id="areas" className="areas">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow reveal">Áreas de atuação</span>
            <h2 className="reveal reveal-delay-1">Tudo o que envolve <em>família e patrimônio</em>, em um só escritório.</h2>
          </div>
          <p className="lead reveal reveal-delay-2">
            Cada serviço é conduzido pessoalmente por mim, com plano de ação claro,
            prazos realistas e comunicação transparente do começo ao fim.
          </p>
        </div>
        <div className="areas-grid">
          {SITE.areas.map((a, i) => (
            <a key={a.n} href="#contato" className={`area reveal reveal-delay-${(i % 4) + 1}`}>
              <span className="area-num">{a.n}</span>
              <h3 className="area-title">{a.title}</h3>
              <p className="area-desc">{a.desc}</p>
              <span className="area-arrow"><Icon.ArrowUp /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============ PROCESS ============
function Process() {
  const [open, setOpen] = useState(0);
  return (
    <section id="processo">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow reveal">Como trabalho</span>
            <h2 className="reveal reveal-delay-1">Um <em>caminho claro</em> em quatro etapas.</h2>
          </div>
          <p className="lead reveal reveal-delay-2">
            Você não precisa entender de direito para tomar boas decisões sobre a sua vida.
            Meu papel é traduzir, organizar e caminhar com você.
          </p>
        </div>
        <div className="process-list">
          {SITE.process.map((p, i) => (
            <div key={i} className={`process-item reveal reveal-delay-${(i % 4) + 1} ${open === i ? "open" : ""}`} onClick={() => setOpen(open === i ? -1 : i)}>
              <span className="step">— {p.step}</span>
              <div>
                <h3>{p.title}</h3>
                <div className="body">{p.body}</div>
              </div>
              <span className="toggle"><Icon.Plus /></span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============ ARTICLES ============
function Articles() {
  return (
    <section id="artigos" className="articles">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow reveal">Artigos &amp; conteúdo</span>
            <h2 className="reveal reveal-delay-1">Informação <em>clara</em> antes de decisões importantes.</h2>
          </div>
          <p className="lead reveal reveal-delay-2">
            Seleção dos artigos mais lidos que escrevi sobre família, sucessões e patrimônio.
            Conteúdo direto, em linguagem acessível, para te ajudar a entender seus direitos.
          </p>
        </div>
        <div className="articles-grid">
          {SITE.articles.map((art, i) => (
            <a key={i} className={`article reveal reveal-delay-${(i % 3) + 1}`} href={waLink(`Olá, gostei do artigo "${art.title}" e queria entender melhor.`)} target="_blank" rel="noopener">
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

// ============ FAQ ============
function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow reveal">Perguntas frequentes</span>
            <h2 className="reveal reveal-delay-1">Dúvidas <em>comuns</em> de quem chega até aqui.</h2>
          </div>
          <p className="lead reveal reveal-delay-2">
            Se a sua pergunta não está abaixo, é só me chamar no WhatsApp — respondo pessoalmente.
          </p>
        </div>
        <div className="faq-list">
          {SITE.faq.map((f, i) => (
            <div key={i} className={`faq-item reveal ${open === i ? "open" : ""}`} onClick={() => setOpen(open === i ? -1 : i)}>
              <h3>{f.q}</h3>
              <span className="toggle"><Icon.Plus /></span>
              <div className="body">{f.a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============ CTA BAND ============
function CtaBand() {
  return (
    <div className="cta-band">
      <div className="container cta-band-inner">
        <h2 className="reveal">Vamos conversar sobre o <em>seu caso</em>. A primeira escuta é sempre acolhedora.</h2>
        <div className="cta-band-actions reveal reveal-delay-1">
          <a className="btn btn-wa" href={waLink()} target="_blank" rel="noopener">
            <Icon.Whatsapp style={{ width: 16, height: 16 }} /> Chamar no WhatsApp
          </a>
          <a className="btn btn-primary" href="#contato">Agendar consulta</a>
        </div>
      </div>
    </div>
  );
}

// ============ CONTACT ============
function Contact() {
  const [form, setForm] = useState({ nome: "", contato: "", area: "", mensagem: "" });
  const [errs, setErrs] = useState({});
  const [sent, setSent] = useState(false);

  function update(k, v) {
    setForm(f => ({ ...f, [k]: v }));
    if (errs[k]) setErrs(e => ({ ...e, [k]: undefined }));
  }
  function submit(e) {
    e.preventDefault();
    const er = {};
    if (!form.nome.trim()) er.nome = "Informe seu nome";
    if (!form.contato.trim()) er.contato = "E-mail ou telefone";
    if (!form.mensagem.trim()) er.mensagem = "Descreva brevemente sua situação";
    setErrs(er);
    if (Object.keys(er).length === 0) setSent(true);
  }

  return (
    <section id="contato">
      <div className="container contact-grid">
        <div className="contact-info">
          <span className="eyebrow reveal">Contato</span>
          <h2 className="reveal reveal-delay-1">Pronta para <em>te ouvir</em>.</h2>
          <p className="lead reveal reveal-delay-2">
            Você pode me chamar no WhatsApp, ligar, enviar e-mail ou usar o formulário ao lado.
            Todo contato é tratado com sigilo profissional.
          </p>

          <div className="contact-block reveal">
            <span className="ic"><Icon.Whatsapp style={{ width: 18, height: 18 }} /></span>
            <div>
              <div className="label">WhatsApp</div>
              <div className="value">
                <a href={waLink()} target="_blank" rel="noopener">{SITE.contact.whatsappDisplay}</a>
              </div>
              <div className="sub">Resposta em até 2h úteis</div>
            </div>
          </div>
          <div className="contact-block reveal">
            <span className="ic"><Icon.Mail /></span>
            <div>
              <div className="label">E-mail</div>
              <div className="value"><a href={`mailto:${SITE.contact.email}`}>{SITE.contact.email}</a></div>
            </div>
          </div>
          <div className="contact-block reveal">
            <span className="ic"><Icon.Pin /></span>
            <div>
              <div className="label">Escritório</div>
              <div className="value">
                <a href={SITE.contact.address.mapsUrl} target="_blank" rel="noopener">
                  {SITE.contact.address.line1}
                </a>
              </div>
              <div className="sub">{SITE.contact.address.line2}</div>
            </div>
          </div>
          <div className="contact-block reveal">
            <span className="ic"><Icon.Clock /></span>
            <div>
              <div className="label">Horário</div>
              <div className="value" style={{ fontSize: 17 }}>{SITE.contact.hours}</div>
              <div className="sub">Atendimentos fora desse horário sob agendamento</div>
            </div>
          </div>

          <a className="map-card reveal" href={SITE.contact.address.mapsUrl} target="_blank" rel="noopener" aria-label="Ver localização no Google Maps">
            <img className="map-img" src={SITE.images.mapBackdrop} alt="Localização do escritório" loading="lazy" />
            <div className="map-pin"><span className="pulse"/><span className="dot"/></div>
            <div className="map-label">
              <Icon.Pin />
              <div>
                {SITE.contact.address.line1}
                <small>Ver rota no Google Maps</small>
              </div>
            </div>
          </a>
        </div>

        <form className="contact-form reveal reveal-delay-2" onSubmit={submit} noValidate>
          {sent ? (
            <div className="form-success">
              <span className="check">✓</span>
              <div>
                <strong style={{ display: "block", marginBottom: 4 }}>Mensagem registrada</strong>
                Recebi sua mensagem e retorno o quanto antes — geralmente no mesmo dia útil.
                Se preferir agilizar, pode me chamar direto no WhatsApp.
              </div>
            </div>
          ) : (
            <React.Fragment>
              <h3>Conte um pouco sobre o seu caso</h3>
              <p className="sub">Preencha rapidinho. Tudo é confidencial.</p>
              <div className="field-row">
                <div className={`field ${errs.nome ? "err" : ""}`}>
                  <label>Seu nome</label>
                  <input type="text" value={form.nome} onChange={e => update("nome", e.target.value)} placeholder="Como prefere ser chamada(o)" />
                  {errs.nome && <span className="field-err">{errs.nome}</span>}
                </div>
                <div className={`field ${errs.contato ? "err" : ""}`}>
                  <label>E-mail ou telefone</label>
                  <input type="text" value={form.contato} onChange={e => update("contato", e.target.value)} placeholder="Como posso te responder" />
                  {errs.contato && <span className="field-err">{errs.contato}</span>}
                </div>
              </div>
              <div className="field">
                <label>Sobre qual tema</label>
                <select value={form.area} onChange={e => update("area", e.target.value)}>
                  <option value="">Selecione (opcional)</option>
                  <option>Divórcio ou dissolução</option>
                  <option>Pensão alimentícia</option>
                  <option>Guarda e convivência</option>
                  <option>Inventário e partilha</option>
                  <option>União estável / pacto</option>
                  <option>Planejamento sucessório</option>
                  <option>Outro</option>
                </select>
              </div>
              <div className={`field ${errs.mensagem ? "err" : ""}`}>
                <label>Sua mensagem</label>
                <textarea value={form.mensagem} onChange={e => update("mensagem", e.target.value)} placeholder="Conte brevemente o que está acontecendo. Sem se preocupar com termos técnicos." />
                {errs.mensagem && <span className="field-err">{errs.mensagem}</span>}
              </div>
              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  Enviar mensagem <Icon.Arrow />
                </button>
                <span style={{ fontSize: 13.5, color: "var(--muted)" }}>
                  ou <a href={waLink()} target="_blank" rel="noopener" style={{ color: "var(--ink)", fontWeight: 500, textDecoration: "underline", textUnderlineOffset: 3 }}>chame no WhatsApp →</a>
                </span>
              </div>
            </React.Fragment>
          )}
        </form>
      </div>
    </section>
  );
}

// ============ FOOTER ============
function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="foot-grid">
          <div className="foot-brand">
            <Monogram />
            <div className="brand-name" style={{ marginTop: 8 }}>{SITE.brand.name}</div>
            <p className="desc">
              Advocacia dedicada ao Direito de Família e Sucessões. Atendimento humanizado,
              presencial ou online.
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
            <a href={waLink()} target="_blank" rel="noopener">WhatsApp · {SITE.contact.whatsappDisplay}</a>
            <a href={`mailto:${SITE.contact.email}`}>{SITE.contact.email}</a>
            <a href={SITE.contact.address.mapsUrl} target="_blank" rel="noopener">
              {SITE.contact.address.line1}<br/>{SITE.contact.address.line2}
            </a>
            <p style={{ marginTop: 12 }}>{SITE.contact.hours}</p>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© {new Date().getFullYear()} {SITE.brand.name} — {SITE.brand.lawyer} · {SITE.brand.oab}</span>
          <span className="disclaimer">
            Este site possui caráter meramente informativo e segue as normas do Provimento 205/2021 do CFOAB.
            Não é permitida a captação de clientela ou mercantilização da advocacia.
          </span>
        </div>
      </div>
    </footer>
  );
}

// ============ WHATSAPP FLOAT ============
function WhatsappFloat() {
  const [bubble, setBubble] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setBubble(true), 2200);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="wa-float">
      {bubble && (
        <div className="wa-bubble" role="status">
          <button className="wa-bubble-close" onClick={() => setBubble(false)} aria-label="Fechar">×</button>
          <strong>Posso te ajudar?</strong>
          Me chame no WhatsApp — respondo pessoalmente.
          <small>Resposta em até 2h úteis</small>
        </div>
      )}
      <a className="wa-btn" href={waLink()} target="_blank" rel="noopener" aria-label="Falar no WhatsApp">
        <Icon.Whatsapp />
      </a>
    </div>
  );
}

// ============ APP ============
function App() {
  useReveal();
  return (
    <React.Fragment>
      <Nav />
      <Hero />
      <Trust />
      <About />
      <Areas />
      <Process />
      <Articles />
      <FAQ />
      <CtaBand />
      <Contact />
      <Footer />
      <WhatsappFloat />
    </React.Fragment>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
