"use client";
import { MessageCircle, ChevronRight } from "lucide-react";

export default function Footer() {
  return (
    <div id="contato" style={{ borderTop: "1px solid #242424", padding: "64px 24px 32px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>

        {/* Top: CTA */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", gap: 40, marginBottom: 32 }} className="footer-cta-grid">
          <div>
            <h2 style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 800, lineHeight: 1.2, marginBottom: 12, background: "linear-gradient(145deg, #f5f5f5 0%, #8fbbea 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", display: "block" }}>
              Pronto para crescer com direção?
            </h2>
            <p style={{ color: "#888", fontSize: "0.9rem", lineHeight: 1.7 }}>
              Converse com um especialista e descubra o que está travando o crescimento do seu negócio.
            </p>
          </div>
          <a href="https://form.respondi.app/5VSKQdTH" target="_blank" rel="noopener noreferrer" className="btn-outline btn" style={{ display: "inline-flex", alignItems: "center", gap: 8, whiteSpace: "nowrap" }}>
            <MessageCircle size={16} /> Seja nosso parceiro <ChevronRight size={16} />
          </a>
        </div>

        {/* Middle: logo esquerda + links direita */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 20, marginBottom: 32 }}>
          {/* Logo */}
          <img src="/images/logo.webp" alt="Franko" style={{ height: 50 }} />

          {/* Links direita */}
          <div style={{ display: "flex", gap: 32, alignItems: "center", flexWrap: "wrap" }}>
            {[
              { label: "Benefícios", href: "#beneficios" },
              { label: "Metodologia", href: "#metodologia" },
              { label: "Resultados", href: "#resultados" },
              { label: "FAQ", href: "#faq" },
            ].map((l) => (
              <a key={l.href} href={l.href} style={{ color: "#888", textDecoration: "none", fontSize: "0.85rem", transition: "color 0.2s" }} onMouseEnter={(e) => (e.currentTarget.style.color = "#f5f5f5")} onMouseLeave={(e) => (e.currentTarget.style.color = "#888")}>
                {l.label}
              </a>
            ))}
            <a href="https://wa.me/5514997774657?text=Ol%C3%A1,%20vim%20pelo%20seu%20site%20e%20gostaria%20de%20receber%20um%20diagn%C3%B3stico%20do%20meu%20neg%C3%B3cio!%20" target="_blank" rel="noopener noreferrer" style={{ color: "#888", textDecoration: "none", fontSize: "0.85rem", transition: "color 0.2s" }} onMouseEnter={(e) => (e.currentTarget.style.color = "#f5f5f5")} onMouseLeave={(e) => (e.currentTarget.style.color = "#888")}>
              WhatsApp
            </a>
            <a href="https://www.instagram.com/oguilherme.franco/" target="_blank" rel="noopener noreferrer" style={{ color: "#888", textDecoration: "none", fontSize: "0.85rem", transition: "color 0.2s" }} onMouseEnter={(e) => (e.currentTarget.style.color = "#f5f5f5")} onMouseLeave={(e) => (e.currentTarget.style.color = "#888")}>
              Instagram
            </a>
            <a href="/privacidade" style={{ color: "#888", textDecoration: "none", fontSize: "0.85rem", transition: "color 0.2s" }} onMouseEnter={(e) => (e.currentTarget.style.color = "#f5f5f5")} onMouseLeave={(e) => (e.currentTarget.style.color = "#888")}>
              Política de Privacidade
            </a>
          </div>
        </div>

        {/* Bottom: copyright centralizado */}
        <div style={{ borderTop: "1px solid #242424", paddingTop: 24, textAlign: "center" }}>
          <p style={{ color: "#555", fontSize: "0.8rem" }}>
            © {new Date().getFullYear()} Franko Inteligência Comercial. Todos os direitos reservados.
          </p>
        </div>

      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-cta-grid { grid-template-columns: 1fr !important; }
          .footer-cta-grid a{
            display: flex !important;
            justify-content: center;
            margin-bottom: 24px;
          }
        }
      `}</style>
    </div>
  );
}