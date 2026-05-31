import { SITE } from "@/lib/site";
import { Icon } from "./Icons";

const ITEMS = [
  { ic: <Icon.Scales />, t: <>Inscrita na <strong>OAB</strong></>, s: SITE.brand.oab },
  { ic: <Icon.Shield />, t: <>Atuação <strong>exclusiva</strong></>, s: "Família e Sucessões" },
  { ic: <Icon.Heart />, t: <>Abordagem <strong>humanizada</strong></>, s: "Sem juridiquês, sem pressa" },
  { ic: <Icon.Clock />, t: <>Atendimento <strong>presencial e online</strong></>, s: SITE.contact.hours },
];

export default function Trust() {
  return (
    <div className="trust">
      <div className="container-x trust-inner">
        {ITEMS.map((it, i) => (
          <div className="trust-item reveal" style={{ transitionDelay: `${i * 0.08}s` }} key={i}>
            <span className="ic">{it.ic}</span>
            <div>
              {it.t}
              <small>{it.s}</small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
