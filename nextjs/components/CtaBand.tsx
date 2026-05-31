import { waLink } from "@/lib/site";
import { Icon } from "./Icons";

export default function CtaBand() {
  return (
    <div className="cta-band">
      <div className="container-x cta-band-inner">
        <h2 className="reveal">
          Vamos conversar sobre o <em>seu caso</em>. A primeira escuta é sempre acolhedora.
        </h2>
        <div className="cta-band-actions reveal" style={{ transitionDelay: "0.1s" }}>
          <a className="btn btn-wa" href={waLink()} target="_blank" rel="noopener noreferrer">
            <Icon.Whatsapp style={{ width: 16, height: 16 }} /> Chamar no WhatsApp
          </a>
          <a className="btn btn-primary" href="#contato">
            Agendar consulta
          </a>
        </div>
      </div>
    </div>
  );
}
