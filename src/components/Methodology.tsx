"use client";
import { Megaphone, Target, Brain, MessageCircle, ChevronRight } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Geração de Oportunidade",
    desc: "Mais oportunidades todos os dias, menos dependência de indicação e movimento espontâneo, com previsibilidade de novos clientes entrando.",
    bullets: ["Mídia paga estratégica", "Audiências de alta intenção", "Pipeline previsível"],
  },
  {
    number: "02",
    title: "Sistema de Comunicação",
    desc: "Anúncios e mensagens construídos a partir do cliente ideal. Marca mais forte, leads mais qualificados, conversa mais fácil.",
    bullets: ["Posicionamento afiado", "Criativos com tese", "Mensagem que converte"],
  },
  {
    number: "03",
    title: "Fechamento Inteligente",
    desc: "Aumento da taxa de fechamento, melhor aproveitamento do dinheiro investido em tráfego pago, clientes mais satisfeitos e mais faturamento sem necessariamente subir o orçamento de anúncios.",
    bullets: ["Scripts e follow-up", "Automação + IA", "CRM e indicadores"],
  },
];

export default function Methodology() {
  const icons = [
    <Megaphone key="1" size={20} />,
    <Target key="2" size={20} />,
    <Brain key="3" size={20} />,
  ];

  return (
    <div style={{ position: "relative", overflow: "hidden", background: "linear-gradient(180deg, rgba(4, 21, 52) 0%, rgba(2, 9, 27, 1) 100%)", borderTop: "solid 1px rgba(5, 100, 200, 0.5)" }}>
      {/* Glow topo centralizado */}
      <div className="results-glow" style={{
        position: "absolute",
        top: 0,
        left: "50%",
        transform: "translateX(-50%)",
        width: 900,
        height: 340,
        background: "radial-gradient(ellipse at 50% 0%, rgba( 4, 41, 91, 0.4) 0%, rgba( 4, 41, 91, 0.2) 45%, transparent 70%)",
        filter: "blur(24px)",
        pointerEvents: "none",
        zIndex: "-1"
      }} />

      {/* Linha horizontal com glow centralizada */}
      <div className="results-glow" style={{
        position: "absolute",
        top: "52%",
        left: 0,
        width: "100%",
        boxShadow: "0 0 200px 100px rgba( 4, 41, 91, 0.6)",
        pointerEvents: "none",
      }} />

      <div style={{ padding: "96px 24px" }} id="metodologia">
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>

          {/* Title */}
          <h2 className="section-title" style={{
            textAlign: "center",
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 800,
            lineHeight: 1.2,
            marginBottom: 16,
            background: "linear-gradient(165deg, #f5f5f5 40%, #258bf7 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text"
          }}>
            O sistema que transforma tráfego em crescimento sólido.
          </h2>

          {/* Subtitle */}
          <p className="section-sub" style={{
            textAlign: "center",
            color: "#a0a0b0",
            fontSize: "0.9rem",
            lineHeight: 1.7,
            maxWidth: 640,
            margin: "0 auto 56px",
          }}>
            Um método proprietário, criado em mais de 5 anos de operação real, que conecta{" "}
            <strong style={{ color: "#f5f5f5" }}>Geração</strong>,{" "}
            <strong style={{ color: "#f5f5f5" }}>Sistema de Comunicação</strong> e{" "}
            <strong style={{ color: "#f5f5f5" }}>Fechamento</strong>{" "}
            em um motor comercial único.
          </p>

          {/* Cards grid */}
          <div
            style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 48 }}
            className="solution-grid"
          >
            {steps.map((s, i) => (
              <div
                key={s.number}
                className="card"
                style={{
                  borderRadius: 16,
                  padding: "24px 24px 28px",
                  border: "1px solid rgba(0, 52, 120, 1)",
                  background: "rgba(0, 10, 20, 0.7)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 0,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
                  {/* Ghost number */}
                  <div style={{
                    fontSize: "3.5rem",
                    fontWeight: 800,
                    color: "rgba(87, 165, 255, 0.18)",
                    lineHeight: 1,
                    marginBottom: 12,
                    fontVariantNumeric: "tabular-nums",
                    letterSpacing: "-0.02em",
                  }}>
                    {s.number}
                  </div>
                  {/* Icon */}
                  <div style={{
                    width: 50,
                    height: 50,
                    borderRadius: 20,
                    border: "1px solid rgba(87,165,255,0.25)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#f5f5f5",
                    background: "rgba(0, 65, 230, 0.2)",
                    boxShadow: "0 0 70px 10px rgba(0, 65, 230, 0.5)",
                  }}>
                    {icons[i]}
                  </div>
                
                </div>
                {/* Title */}
                <h3 style={{
                  color: "#f0f4ff",
                  fontSize: "1.05rem",
                  fontWeight: 700,
                  marginBottom: 12,
                  lineHeight: 1.3,
                }}>
                  {s.title}
                </h3>

                {/* Description */}
                <p style={{
                  color: "#7a8ba0",
                  fontSize: "0.82rem",
                  lineHeight: 1.7,
                  marginBottom: 20,
                  flexGrow: 1,
                }}>
                  {s.desc}
                </p>

                {/* Divider */}
                <div style={{
                  height: 1,
                  background: "rgba(87,165,255,0.12)",
                  marginBottom: 16,
                }} />

                {/* Bullets */}
                <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                  {s.bullets.map((b) => (
                    <li key={b} style={{ display: "flex", alignItems: "center", gap: 8, color: "#8fb8e0", fontSize: "0.8rem" }}>
                      <span style={{
                        width: 7,
                        height: 7,
                        borderRadius: "50%",
                        background: "#57a5ff",
                        flexShrink: 0,
                        boxShadow: "0 0 5px rgba(87,165,255,0.6)",
                        display: "inline-block",
                      }} />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom CTA area */}
          <div style={{ textAlign: "center" }}>
            <p style={{
              fontSize: "0.7rem",
              fontWeight: 600,
              letterSpacing: "0.12em",
              color: "#555",
              textTransform: "uppercase",
              marginBottom: 20,
            }}>
              MÉTODO EXCLUSIVO • APLICADO EM +30 EMPRESAS
            </p>
            <a
              href="https://form.respondi.app/5VSKQdTH"
              className="btn-outline"
              style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
            >
              <MessageCircle size={16} />
              Quero o método G.S.F na minha operação <ChevronRight size={18} />
            </a>
          </div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            .solution-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </div>
  );
}