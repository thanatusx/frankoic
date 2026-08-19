"use client";
import { useState } from "react";

const faqs = [
  {
    q: "Estou montando um time interno de marketing e procuro um parceiro para gestão de tráfego. Vocês atendem?",
    a: "Sim. Esse é exatamente o perfil que mais buscamos. Atuamos como Head de Tráfego integrado ao seu time interno, alinhados com criação, comercial e direção, sem o modelo engessado de agência. Você ganha um parceiro estratégico, não um fornecedor.",
  },
  {
    q: "Estamos saindo de uma agência. Como é a transição para a FK?",
    a: "Conduzimos a passagem de bastão sem ruído: migração de contas Meta/Google, BMs, pixels, conversões, criativos e histórico. Mapeamos o que funcionava, o que não funcionava, e entramos em operação com um plano claro já nas primeiras semanas.",
  },
  {
    q: "Como nossas estratégias se adaptam às mudanças do mercado?",
    a: "Estamos sempre um passo à frente! Monitoramos tendências e ajustamos estratégias para assegurar que suas campanhas estajam sempre alinhadas com o mercado atual!",
  },
  {
    q: "Vocês entram de cabeça na nossa cultura e operação?",
    a: "Acreditamos que tráfego pago só traz retorno real quando o gestor entende a cultura, os valores e o modo de operar da empresa. Estudamos seu produto, conversamos com vendas, ouvimos clientes e operamos como parte do time.",
  },
  {
    q: "Já investi em marketing e não tive retorno. Por que seria diferente?",
    a: "Porque tratamos a causa, não o sintoma. Antes de qualquer anúncio, alinhamos posicionamento, oferta e estrutura comercial. Isso muda a régua do que entra e do que se converte.",
  },
  {
    q: "Como funciona o acompanhamento?",
    a: "Rotina semanal de análise, ajustes contínuos e reuniões estratégicas mensais. Você tem acesso direto à equipe e a um painel com os indicadores que importam.",
  },
  {
    q: "Quanto tempo leva para começar a ver resultado?",
    a: "Cada negócio tem seu processo de adaptação e maturação. Os primeiros sinais aparecem nas primeiras semanas como, mais visibilidade, aumento de procura e você já consegue fazer vendas no tráfego pago. Resultados consistentes e previsivéis não se constrem do dia pra noite, nossos projetos são para o longo prazo.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div id="faq" style={{ padding: "96px 24px" }}>

      <div style={{ maxWidth: 720, margin: "0 auto" }}>

        {/* Title */}
        <h2 className="section-title" style={{
          textAlign: "center",
          fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
          fontWeight: 800,
          lineHeight: 1.2,
          marginBottom: 48,
          background: "linear-gradient(165deg, #f5f5f5 40%, #258bf7 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}>
          Perguntas inteligentes,<br />respostas diretas.
        </h2>

        {/* Items */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="card"
              style={{
                borderRadius: 12,
                overflow: "hidden",
                transition: "all 0.2s ease",
                border: open === i ?"1px solid #071953" : "1px solid transparent",
                boxShadow: open === i ? "0 0 24px 4px rgba(87, 165, 255, 0.15)" : "none",
              }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{
                  width: "100%",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "20px 24px",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  textAlign: "left",
                  gap: 16,
                }}
              >
                <span style={{
                  color: "#f5f5f5",
                  fontSize: "0.9rem",
                  fontWeight: 500,
                  fontFamily: "var(--font)",
                }}>
                  {faq.q}
                </span>

                {/* Icon circle */}
                <div style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  background: open === i ? "#57A5FF" : "transparent",
                  border: open === i ? "none" : "1px solid #444",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  transition: "all 0.3s ease",
                }}>
                  <span style={{
                    color: open === i ? "#fff" : "#888",
                    fontSize: "1.1rem",
                    lineHeight: 1,
                    display: "inline-block",
                    transform: open === i ? "rotate(45deg)" : "rotate(0deg)",
                    transition: "transform 0.3s ease",
                  }}>
                    +
                  </span>
                </div>
              </button>

              {/* Answer */}
              <div className={`faq-answer ${open === i ? "open" : ""}`}>
                <div style={{ overflow: "hidden" }}>
                  <p style={{
                    color: "#888",
                    fontSize: "0.875rem",
                    lineHeight: 1.7,
                    padding: "0 24px 20px",
                  }}>
                    {faq.a}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}