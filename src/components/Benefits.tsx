"use client";
import { useEffect, useRef } from "react";
import { Compass, ShieldCheck, TrendingUp, Sparkles, Layers, ChartNoAxesCombined } from "lucide-react";

const benefits = [
  {
    icon: <Compass size={20} />,
    title: "Clareza empresarial",
    desc: "Saber exatamente o que faz, por quê e para quem.",
  },
  {
    icon: <ShieldCheck size={20} />,
    title: "Segurança ao investir",
    desc: "Cada real entra com propósito, métrica e previsibilidade.",
  },
  {
    icon: <ChartNoAxesCombined size={20} />,
    title: "Previsibilidade real",
    desc: "Pipeline de oportunidades acompanhado de perto, mês a mês.",
  },
  {
    icon: <TrendingUp size={20} />,
    title: "Comercial otimizado",
    desc: "Mais conversão sem aumentar o investimento em mídia.",
  },
  {
    icon: <Sparkles size={20} />,
    title: "Marca mais forte",
    desc: "Posicionamento que constrói autoridade no seu mercado.",
  },
  {
    icon: <Layers size={20} />,
    title: "Crescimento organizado",
    desc: "Estrutura, processo e ritmo, não improviso.",
  },
];

export default function Benefits() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0, rootMargin: "0px 0px -80px 0px" }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
<div style={{ position: "relative" }}>
      {/* Linha horizontal com glow centralizada */}
      <div className="results-glow" style={{
        position: "absolute",
        top: "35%",
        left: 0,
        width: "100%",
        zIndex: -1,
        boxShadow: "0 0 200px 50px rgba(4, 41, 91, 0.6)",
        pointerEvents: "none",
      }} />
      <div id="beneficios" style={{ padding: "96px 24px 48px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>

        <h1 className="benefits-title" style={{ fontWeight: 600, lineHeight: 1.1, marginBottom: 32 }}>
          <span style={{ display: "block", background: "linear-gradient(165deg, #f5f5f5 40%, #258bf7 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            O que muda quando você opera com direcionamento.
          </span>
        </h1>

        <div ref={ref} className="card reveal" style={{ borderRadius: 16, padding: 2 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", borderRadius: 14, overflow: "hidden" }} className="benefits-grid">
            {benefits.map((b, i) => (
              <div
                key={b.title}
                className="benefit-item"
                style={{
                  padding: "36px 32px",
                  background: "var(--card-gradient)",
                  borderRight: (i + 1) % 3 !== 0 ? "1px solid #242424" : "none",
                  borderBottom: i < 3 ? "1px solid #242424" : "none",
                }}
              >
                <div style={{ width: 44, height: 44, borderRadius: "50%", background: "rgba(87, 165, 255, 0.12)", display: "flex", alignItems: "center", justifyContent: "center", color: "#57A5FF", marginBottom: 24 }}>
                  {b.icon}
                </div>
                <h3 style={{ color: "#f5f5f5", fontSize: "1.25rem", fontWeight: 700, marginBottom: 10 }}>
                  {b.title}
                </h3>
                <p style={{ color: "#888", fontSize: "0.875rem", lineHeight: 1.6 }}>
                  {b.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>

      <style>{`
        .benefits-title {
          font-size: 3rem;
          max-width: 500px;
        }
        .benefits-grid {
          grid-template-columns: repeat(3, 1fr);
        }
        @media (max-width: 768px) {
          .benefits-title {
            font-size: 2rem !important;
            max-width: 100% !important;
          }
          .benefits-grid {
            grid-template-columns: 1fr !important;
          }
          .benefit-item {
            border-right: none !important;
            border-bottom: 1px solid #242424 !important;
          }
          .benefit-item:last-child {
            border-bottom: none !important;
          }
        }
      `}</style>
    </div>
</div>
  );
}