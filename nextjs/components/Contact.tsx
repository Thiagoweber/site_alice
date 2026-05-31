"use client";

import { useState } from "react";
import { SITE, waLink } from "@/lib/site";
import { Icon } from "./Icons";

type Form = { nome: string; contato: string; area: string; mensagem: string };
type Errs = Partial<Record<keyof Form, string>>;

export default function Contact() {
  const [form, setForm] = useState<Form>({ nome: "", contato: "", area: "", mensagem: "" });
  const [errs, setErrs] = useState<Errs>({});
  const [sent, setSent] = useState(false);

  function update<K extends keyof Form>(k: K, v: Form[K]) {
    setForm((f) => ({ ...f, [k]: v }));
    if (errs[k]) setErrs((e) => ({ ...e, [k]: undefined }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const er: Errs = {};
    if (!form.nome.trim()) er.nome = "Informe seu nome";
    if (!form.contato.trim()) er.contato = "E-mail ou telefone";
    if (!form.mensagem.trim()) er.mensagem = "Descreva brevemente sua situação";
    setErrs(er);
    if (Object.keys(er).length === 0) {
      // TODO: conectar a um endpoint real (Resend, Formspree, ou /api/contact).
      // Por enquanto apenas mostra a tela de sucesso.
      setSent(true);
    }
  }

  return (
    <section id="contato" className="section">
      <div className="container-x contact-grid">
        <div className="contact-info">
          <span className="eyebrow reveal">Contato</span>
          <h2 className="reveal" style={{ transitionDelay: "0.1s" }}>
            Pronta para <em>te ouvir</em>.
          </h2>
          <p className="lead reveal" style={{ transitionDelay: "0.2s" }}>
            Você pode me chamar no WhatsApp, ligar, enviar e-mail ou usar o formulário ao lado. Todo
            contato é tratado com sigilo profissional.
          </p>

          <div className="contact-block reveal">
            <span className="ic">
              <Icon.Whatsapp style={{ width: 18, height: 18 }} />
            </span>
            <div>
              <div className="label">WhatsApp</div>
              <div className="value">
                <a href={waLink()} target="_blank" rel="noopener noreferrer">
                  {SITE.contact.whatsappDisplay}
                </a>
              </div>
              <div className="sub">Resposta em até 2h úteis</div>
            </div>
          </div>

          <div className="contact-block">
            <span className="ic">
              <Icon.Mail />
            </span>
            <div>
              <div className="label">E-mail</div>
              <div className="value">
                <a href={`mailto:${SITE.contact.email}`}>{SITE.contact.email}</a>
              </div>
            </div>
          </div>

          <div className="contact-block">
            <span className="ic">
              <Icon.Pin />
            </span>
            <div>
              <div className="label">Escritório</div>
              <div className="value">
                <a href={SITE.address.mapsUrl} target="_blank" rel="noopener noreferrer">
                  {SITE.address.line1}
                </a>
              </div>
              <div className="sub">{SITE.address.line2}</div>
            </div>
          </div>

          <div className="contact-block">
            <span className="ic">
              <Icon.Clock />
            </span>
            <div>
              <div className="label">Horário</div>
              <div className="value" style={{ fontSize: 17 }}>
                {SITE.contact.hours}
              </div>
              <div className="sub">Atendimentos fora desse horário sob agendamento</div>
            </div>
          </div>

          {/* Mapa estilizado — substitua por iframe do Google Maps quando tiver o endereço final.
              Ex.: <iframe src="https://www.google.com/maps/embed?..." /> */}
          <div className="map-card">
            <svg className="map-grid-svg" viewBox="0 0 400 225" preserveAspectRatio="none">
              <defs>
                <pattern id="g" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#c9b89a" strokeWidth="0.4" />
                </pattern>
              </defs>
              <rect width="400" height="225" fill="url(#g)" />
              <path d="M0 130 Q 100 100 200 120 T 400 110" stroke="#b8956a" strokeWidth="1.2" fill="none" opacity="0.6" />
              <path d="M180 0 Q 200 80 210 225" stroke="#b8956a" strokeWidth="1.2" fill="none" opacity="0.6" />
              <path d="M0 60 L 400 90" stroke="#b8956a" strokeWidth="0.8" fill="none" opacity="0.4" />
            </svg>
            <div className="map-pin">
              <span className="pulse" />
              <span className="dot" />
            </div>
            <a className="map-label" href={SITE.address.mapsUrl} target="_blank" rel="noopener noreferrer">
              <Icon.Pin />
              <div>
                {SITE.address.line1}
                <small>Ver rota no Google Maps</small>
              </div>
            </a>
          </div>
        </div>

        <form className="contact-form reveal" style={{ transitionDelay: "0.2s" }} onSubmit={submit} noValidate>
          {sent ? (
            <div className="form-success">
              <span className="check">✓</span>
              <div>
                <strong style={{ display: "block", marginBottom: 4 }}>Mensagem registrada</strong>
                Recebi sua mensagem e retorno o quanto antes — geralmente no mesmo dia útil. Se preferir
                agilizar, pode me chamar direto no WhatsApp.
              </div>
            </div>
          ) : (
            <>
              <h3>Conte um pouco sobre o seu caso</h3>
              <p className="sub">Preencha rapidinho. Tudo é confidencial.</p>

              <div className="field-row">
                <div className={`field ${errs.nome ? "err" : ""}`}>
                  <label htmlFor="nome">Seu nome</label>
                  <input
                    id="nome"
                    type="text"
                    value={form.nome}
                    onChange={(e) => update("nome", e.target.value)}
                    placeholder="Como prefere ser chamada(o)"
                  />
                  {errs.nome && <span className="field-err">{errs.nome}</span>}
                </div>
                <div className={`field ${errs.contato ? "err" : ""}`}>
                  <label htmlFor="contato">E-mail ou telefone</label>
                  <input
                    id="contato"
                    type="text"
                    value={form.contato}
                    onChange={(e) => update("contato", e.target.value)}
                    placeholder="Como posso te responder"
                  />
                  {errs.contato && <span className="field-err">{errs.contato}</span>}
                </div>
              </div>

              <div className="field">
                <label htmlFor="area">Sobre qual tema</label>
                <select id="area" value={form.area} onChange={(e) => update("area", e.target.value)}>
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
                <label htmlFor="mensagem">Sua mensagem</label>
                <textarea
                  id="mensagem"
                  value={form.mensagem}
                  onChange={(e) => update("mensagem", e.target.value)}
                  placeholder="Conte brevemente o que está acontecendo. Sem se preocupar com termos técnicos."
                />
                {errs.mensagem && <span className="field-err">{errs.mensagem}</span>}
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  Enviar mensagem <Icon.Arrow />
                </button>
                <span style={{ fontSize: 13.5, color: "var(--muted)" }}>
                  ou{" "}
                  <a
                    href={waLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "var(--bronze)", fontWeight: 500 }}
                  >
                    chame no WhatsApp →
                  </a>
                </span>
              </div>
            </>
          )}
        </form>
      </div>
    </section>
  );
}
