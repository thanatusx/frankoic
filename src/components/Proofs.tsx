"use client";
import { MessageCircle, ChevronRight } from "lucide-react";

export default function Proofs() {
  return (
    <div style={{ position: "relative", overflow: "hidden" }}>
      <div style={{ padding: "96px 24px" }} id="provas">
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>

          {/* Title */}
          <h2 className="section-title" style={{
            textAlign: "center",
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 800,
            lineHeight: 1.2,
            marginBottom: 20,
            color: "#f5f5f5",
            background: "linear-gradient(165deg, #f5f5f5 30%, #258bf7 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}>
            Fim e começo de ano costumam<br /> travar o seu negócio?
          </h2>

          {/* Subtitle */}
          <p className="section-sub" style={{
            textAlign: "center",
            color: "#8a9ab8",
            fontSize: "0.9rem",
            lineHeight: 1.7,
            maxWidth: 660,
            margin: "0 auto 56px",
          }}>
            Com os parceiros da FRANKO, esse roteiro é outro. Enquanto o mercado desacelera,
            nossas operações continuam gerando conversas qualificadas, porque mídia,
            posicionamento e comercial trabalham em conjunto, independente do calendário.
          </p>

          {/* Cards */}
          <div
            style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20, marginBottom: 48 }}
            className="proofs-grid"
          >
            {/* Card 1 — Final de ano */}
            <div
              className="card"
              style={{
                borderRadius: 16,
                padding: "28px",
                border: "1px solid rgba(87, 165, 255, 0.15)",
                background: "rgba(8, 18, 38, 0.7)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                <span style={{
                  color: "#3d5070",
                  fontSize: "0.68rem",
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                }}>
                  DEZ 2025
                </span>
                <span style={{
                  background: "rgba(87,165,255,0.1)",
                  border: "1px solid rgba(87,165,255,0.25)",
                  borderRadius: 999,
                  padding: "4px 14px",
                  color: "#7ab8f5",
                  fontSize: "0.78rem",
                  fontWeight: 700,
                }}>
                  116 conversas
                </span>
              </div>

              <h3 style={{ color: "#e8eef8", fontSize: "1.1rem", fontWeight: 700, marginBottom: 20 }}>
                Final de ano
              </h3>

              <div style={{
                borderRadius: 10,
                overflow: "hidden",
                marginBottom: 20,
                border: "1px solid rgba(87,165,255,0.12)",
                background: "#060f20",
                minHeight: 180,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}>
                <img
                  src="/images/dashboard-dez.webp"
                  alt="Dashboard final de ano"
                  style={{ width: "100%", display: "block" }}
                  onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                />
              </div>

              <p style={{ color: "#8a9ab8", fontSize: "0.85rem", lineHeight: 1.65 }}>
                <strong style={{ color: "#e8eef8" }}>+83 conversas rastreadas via Meta Ads</strong>{" "}
                em pleno período de queda do mercado.
              </p>
            </div>

            {/* Card 2 — Começo de ano */}
            <div
              className="card"
              style={{
                borderRadius: 16,
                padding: "28px",
                border: "1px solid rgba(87, 165, 255, 0.45)",
                background: "rgba(8, 18, 38, 0.7)",
                boxShadow: "0 0 40px 0 rgba(87,165,255,0.06)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                <span style={{
                  color: "#3d5070",
                  fontSize: "0.68rem",
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                }}>
                  JAN 2026
                </span>
                <span style={{
                  background: "#2563eb",
                  borderRadius: 999,
                  padding: "4px 14px",
                  color: "#f5f5f5",
                  fontSize: "0.78rem",
                  fontWeight: 700,
                }}>
                  147 conversas
                </span>
              </div>

              <h3 style={{ color: "#e8eef8", fontSize: "1.1rem", fontWeight: 700, marginBottom: 20 }}>
                Começo de ano
              </h3>

              <div style={{
                borderRadius: 10,
                overflow: "hidden",
                marginBottom: 20,
                border: "1px solid rgba(87,165,255,0.12)",
                background: "#060f20",
                minHeight: 180,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}>
                <img
                  src="/images/dashboard-jan.webp"
                  alt="Dashboard início de ano"
                  style={{ width: "100%", display: "block" }}
                  onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                />
              </div>

              <p style={{ color: "#8a9ab8", fontSize: "0.85rem", lineHeight: 1.65 }}>
                <strong style={{ color: "#57a5ff" }}>+63% de volume</strong>{" "}
                no período que normalmente é o mais fraco do ano para a maioria dos negócios locais.
              </p>
            </div>
          </div>

          {/* Bottom */}
          <div style={{ textAlign: "center" }}>
            <a
              href="https://form.respondi.app/5VSKQdTH"
              className="btn-outline"
              style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
            >
              <MessageCircle size={16} />
              Quero esse padrão na minha operação <ChevronRight size={18} />
            </a>
          </div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            .proofs-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </div>
  );
}
