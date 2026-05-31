// Monograma "AMV" — usado no logo da nav e footer.
// As letras A e V usam itálico do serif para evocar uma assinatura.
export default function Monogram({ size = 44 }: { size?: number }) {
  return (
    <div className="monogram" style={{ width: size, height: size, fontSize: size * 0.42 }}>
      <span style={{ display: "inline-block", transform: "translateY(1px)" }}>
        <em>A</em>
        <span style={{ opacity: 0.55 }}>M</span>
        <em>V</em>
      </span>
    </div>
  );
}
