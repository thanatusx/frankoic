"use client";
import { useEffect, useRef } from "react";
import { ChevronRight, MessageCircle } from "lucide-react";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => ref.current?.classList.add("visible"), 80);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const img = document.getElementById("hero-cover");
      if (!img) return;
      const scroll = window.scrollY;
      img.style.transform = `translateY(${scroll * 0.3}px)`;
      img.style.opacity = String(Math.max(0, 0.4 - scroll * 0.001));
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="container-hero" style={{ display: "flex", alignItems: "center", padding: "0 24px", position: "relative", overflow: "hidden" }}>

      {/* Background cover image */}
      <img id="hero-cover" src="/images/cover.webp" alt="" className="hero-cover" style={{ position: "absolute", top: 0, right: 0, height: "100%", width: "100%", objectFit: "cover", objectPosition: "center", opacity: 0.4, pointerEvents: "none" }} />

      {/* Fade overlay */}
      <div style={{ position: "absolute", top: 0, right: 0, height: "100%", width: "100%", pointerEvents: "none", background: "linear-gradient(to top, #02091b 0%, transparent 70%)" }} />

      <div ref={ref} className="reveal hero-inner">

        {/* Logo */}
        <div className="hero-logo" style={{ marginBottom: 32 }}>
          <img src="/images/logotip.webp" alt="Franko" style={{ height: 40 }} />
        </div>

        {/* Heading */}
        <h1 className="hero-title" style={{ fontWeight: 600, lineHeight: 1, marginBottom: 20, maxWidth: "560px" }}>
          <span style={{ display: "block", background: "linear-gradient(165deg, #f5f5f5 25%, #258bf7 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            Sua empresa não precisa de mais anúncios.
          </span>
          <span style={{ display: "block", color: "#f5f5f5" }}>
            Precisa de direção.
          </span>
        </h1>

        {/* Description */}
        <p className="hero-desc" style={{ color: "#888", lineHeight: 1.7, marginBottom: 32 }}>
          Unimos estratégia, posicionamento e inteligência comercial para transformar tráfego em{" "}
          <span style={{ color: "#f5f5f5" }}>crescimento estruturado e previsível.</span>
        </p>

        {/* CTA */}
        <div className="hero-cta">
          <a href="https://form.respondi.app/5VSKQdTH" className="btn-outline" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
            <MessageCircle size={18} /> Solicitar acompanhamento <ChevronRight size={18} />
          </a>
        </div>

      </div>

      <style>{`
        .container-hero {
          min-height: 800px;
          height: auto;
        }
        .hero-inner {
          max-width: 1100px;
          margin: 0 auto;
          width: 100%;
          padding: 140px 70px 100px;
          position: relative;
        }
        .hero-title {
          font-size: 3.5rem;
        }
        .hero-desc {
          font-size: 1.125rem;
          max-width: 612px;
        }
        .hero-cta {
          display: inline-block;
        }
        @media (max-width: 768px) {
          .hero-cover {
            display: none;
          }
          .container-hero {
            min-height: unset;
          }
          .hero-inner {
            padding: 120px 0 60px;
          }
          .hero-title {
            font-size: 2.2rem !important;
          }
          .hero-desc {
            font-size: 1rem !important;
            max-width: 100% !important;
          }
          .hero-cta {
            display: flex !important;
            justify-content: center;
          }
          .hero-logo {
            justify-content: center;
            display: flex;
          }
        }
      `}</style>
    </div>
  );
}