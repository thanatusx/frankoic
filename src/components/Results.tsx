"use client";
import { useEffect, useRef, useState } from "react";
import { Award, BadgeCheck, ChevronLeft, ChevronRight } from "lucide-react";

const statsData = [
  { value: 30, prefix: "+", suffix: "", label: "EMPRESAS ATENDIDAS" },
  { value: 2, prefix: "R$ ", suffix: "M", label: "GERENCIADOS EM ANÚNCIOS" },
  { value: 50, prefix: "R$ ", suffix: "M", label: "FATURADOS PARA CLIENTES" },
  { value: 5, prefix: "+", suffix: " anos", label: "DE MERCADO" },
];

const cases = [
  {
    logo: "/images/estacio.webp",
    category: "Educação",
    name: "Estácio",
    desc: "Aumentamos a captação de leads qualificados para vestibular e melhoramos a retenção dos alunos, saindo de 20º lugar para 4º lugar no ranking.",
    stats: [
      { value: "+182%", label: "alcance qualificado" },
      { value: "+64%", label: "matrículas no ciclo" },
      { value: "-38%", label: "custo por lead" },
    ],
  },
  {
    logo: "/images/planeta.webp",
    category: "Cosméticos & Varejo",
    name: "Planeta das Essências",
    desc: "Estruturamos o posicionamento da marca no digital, melhorando o reconhecimento local e aumentando a procura além das indicações.",
    stats: [
      { value: "+2.4x", label: "alcance mensal" },
      { value: "+3x", label: "seguidores" },
      { value: "+40%", label: "novos clientes" },
    ],
  },
  {
    logo: "/images/efisense.webp",
    category: "Saúde & Bem-Estar",
    name: "EfiSensi Pilates",
    desc: "Estruturamos todo o funil de vendas, com metas matidas, melhoramos o reconhecimento da marca na região e trouxemos mais previsibilidade para período de baixa.",
    stats: [
      { value: "+40%", label: "matrículas" },
      { value: "+65%", label: "oportunidades geradas" },
      { value: "100%", label: "metas batidas" },
    ],
  },
  {
    logo: "/images/rbr.webp",
    category: "Aparelhos Apple",
    name: "RBR Store",
    desc: "Estruturamos o setor de captação de clientes via anúncios online, fortalecendo a geração de oportunidades com leads qualificados e metas de vendas batidas.",
    stats: [
      { value: "-50%", label: "custo por lead" },
      { value: "+100%", label: "metas batidas" },
      { value: "+40%", label: "oportunidades geradas" },
    ],
  },
  {
    logo: "/images/amplasaude.webp",
    category: "Planos de saúde",
    name: "Ampla Saúde",
    desc: "Estruturamos a operação de tráfego com foco total em branding e reconhecimento de marca, atuando lado a lado com o time criativo.",
    stats: [
      { value: "-25%", label: "custo por reconhecimento" },
      { value: "+65%", label: "oportunidades geradas" },
      { value: "100%", label: "alunos ativos" },
    ],
  },
  {
    logo: "/images/ozeinoxy.webp",
    category: "Óleos ozonizados",
    name: "OzeinOxy",
    desc: "Desenvolvemos toda a jornada do consumidor para o e-commerce B2C, atuando nos ajustes estratégicos do site, criação de ofertas e geração de demanda qualificada para o time comercial.",
    stats: [
      { value: "-60%", label: "custo por lead" },
      { value: "12.5", label: "ROI" },
      { value: "+40%", label: "oportunidades geradas" },
    ],
  },
  {
    logo: "/images/drguilherme.webp",
    category: "Lentes em Resina/Facetas",
    name: "Dr. Guilherme Marcato",
    desc: "Desenvolvemos um estudo de ICP junto ao alinhamento comercial para ajustar toda a comunicação com o público e trazer diferenciais competitivos para os anúncios online e fechamentos.",
    stats: [
      { value: "+63%", label: "oportunidades" },
      { value: "+3.4x", label: "pessoas alcançadas" },
      { value: "100%", label: "metas batidas" },
    ],
  },
  {
    logo: "/images/colegiorembrandt.webp",
    category: "Educação",
    name: "Colégio Rembrandt",
    desc: "Ação de captura de novos alunos no final de ano, com estruturação do funil nos anúncios.",
    stats: [
      { value: "+30%", label: "matrículas" },
      { value: "+2.3x", label: "alcance" },
      { value: "200 mil", label: "pessoas alcançadas" },
    ],
  },
  {
    logo: "/images/blinder.webp",
    category: "Aplicativo",
    name: "Blinder",
    desc: "Lançamos a Blinder no digital do zero, atuando como Head de Tráfego imerso na cultura e operação da empresa. Desenvolvemos a estratégia de mídia paga para o app de mobilidade premium no Rio de Janeiro e já conseguimos corridas em 30 dias.",
    stats: [
      { value: "+619 mil", label: "impressões" },
      { value: "+394", label: "downloads" },
      { value: "1.126", label: "seguidores" },
    ],
  },
];

function useCountUp(target: number, active: boolean, duration = 1600) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let current = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(current));
    }, 16);
    return () => clearInterval(timer);
  }, [active, target, duration]);
  return count;
}

function StatCard({ stat, active }: { stat: typeof statsData[0]; active: boolean }) {
  const count = useCountUp(stat.value, active);
  return (
    <div className="card" style={{ borderRadius: 12, padding: "28px 20px", textAlign: "center" }}>
      <div style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 700, color: "#f5f5f5", marginBottom: 10 }}>
        {stat.prefix}{count}{stat.suffix}
      </div>
      <div style={{ fontSize: "0.7rem", fontWeight: 600, color: "#888", letterSpacing: "0.1em" }}>
        {stat.label}
      </div>
    </div>
  );
}

const ARROW_STYLE: React.CSSProperties = {
  position: "absolute",
  top: "50%",
  transform: "translateY(-50%)",
  zIndex: 10,
  width: 36,
  height: 36,
  borderRadius: "50%",
  background: "rgba(10, 20, 40, 0.95)",
  border: "1px solid #2a2a2a",
  color: "#f5f5f5",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  transition: "opacity 0.2s",
  padding: 0,
};

export default function Results() {
  const statsRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setActive(true); },
      { threshold: 0.2 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const container = carouselRef.current;
    if (!container) return;

    const updateVisible = () => setVisibleCount(window.innerWidth <= 768 ? 1 : 3);

    const updateScroll = () => {
      const firstCard = container.children[0] as HTMLElement;
      if (!firstCard) return;
      const cardWidth = firstCard.offsetWidth;
      const idx = Math.round(container.scrollLeft / (cardWidth + 20));
      setCurrentIndex(Math.max(0, Math.min(idx, cases.length - 1)));
      setAtStart(container.scrollLeft <= 1);
      setAtEnd(container.scrollLeft + container.clientWidth >= container.scrollWidth - 5);
    };

    const onResize = () => { updateVisible(); updateScroll(); };

    updateVisible();
    setTimeout(updateScroll, 60);
    container.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      container.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const goTo = (index: number) => {
    const container = carouselRef.current;
    if (!container) return;
    const firstCard = container.children[0] as HTMLElement;
    if (!firstCard) return;
    container.scrollTo({ left: index * (firstCard.offsetWidth + 20), behavior: "smooth" });
  };

  const scrollBy = (direction: 1 | -1) => {
    const container = carouselRef.current;
    if (!container) return;
    const firstCard = container.children[0] as HTMLElement;
    if (!firstCard) return;
    container.scrollBy({ left: direction * visibleCount * (firstCard.offsetWidth + 20), behavior: "smooth" });
  };

  const pageCount = Math.ceil(cases.length / visibleCount);
  const currentPage = Math.floor(currentIndex / visibleCount);

  const goToPage = (page: number) => {
    const lastStart = Math.max(0, cases.length - visibleCount);
    goTo(Math.min(page * visibleCount, lastStart));
  };

  return (
    <div style={{ position: "relative" }}>
      <div className="results-glow" style={{
        position: "absolute",
        top: "40%",
        left: 0,
        width: "100%",
        zIndex: -1,
        boxShadow: "0 0 200px 50px rgba(4, 41, 91, 0.6)",
        pointerEvents: "none",
      }} />

      <div id="resultados" className="section-pad" style={{ padding: "96px 0" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>

          {/* ── 1. ESTRATÉGIA ── */}
          <div style={{ display: "grid", gap: 64, alignItems: "center", marginBottom: 48 }} className="specialist-grid">

            <div style={{ position: "relative" }}>
              <div className="card" style={{ borderRadius: 16, overflow: "hidden" }}>
                <img src="/images/specialist-photo.webp" alt="Fundador Franko" style={{ width: "100%", objectFit: "cover", display: "block" }} />
              </div>
              <div className="card" style={{ position: "absolute", bottom: 20, right: -16, borderRadius: 10, padding: "10px 18px", display: "flex", alignItems: "center", gap: 8 }}>
                <BadgeCheck size={16} color="#57A5FF" />
                <div>
                  <div style={{ color: "#888", fontSize: "0.6rem", letterSpacing: "0.08em", textTransform: "uppercase" }}>Fundador</div>
                  <div style={{ color: "#f5f5f5", fontSize: "0.85rem", fontWeight: 700 }}>FRANKO</div>
                </div>
              </div>
            </div>

            <div>
              <h2 style={{ fontSize: "clamp(1.8rem, 3vw, 2.4rem)", fontWeight: 800, lineHeight: 1.2, marginBottom: 20, display: "block", background: "linear-gradient(165deg, #f5f5f5 40%, #258bf7 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Estratégia de quem vive inteligência comercial todos os dias.
              </h2>
              <p style={{ color: "#888", fontSize: "0.9rem", lineHeight: 1.8, marginBottom: 32 }}>
                Mais de 5 anos no mercado, R$ 2M gerenciados em anúncios e R$ 50M faturados para mais de 30 empresas atendidas. Atuação direta com mídia, posicionamento e estrutura de vendas, não terceirizamos estratégia.
              </p>
              <div style={{ display: "grid", gap: 16 }} className="certs-grid">
                {[
                  { img: "/images/cert-meta-ads.webp", title: "Meta Ads", sub: "CERTIFICAÇÃO SUBIDO PRO" },
                  { img: "/images/cert-google-ads.webp", title: "Google Ads", sub: "CERTIFICAÇÃO SUBIDO PRO" },
                ].map((cert) => (
                  <div key={cert.title} className="card" style={{ borderRadius: 12, overflow: "hidden", padding: "8px" }}>
                    <img src={cert.img} alt={cert.title} style={{ width: "100%", objectFit: "cover", display: "block" }} />
                    <div style={{ padding: "12px 8px 4px", display: "flex", alignItems: "center", gap: 8 }}>
                      <Award size={14} color="#57A5FF" />
                      <div>
                        <div style={{ color: "#f5f5f5", fontSize: "0.85rem", fontWeight: 600 }}>{cert.title}</div>
                        <div style={{ color: "#888", fontSize: "0.65rem", letterSpacing: "0.08em" }}>{cert.sub}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── 2. NÚMEROS ── */}
          <div ref={statsRef} style={{ display: "grid", gap: 12, marginBottom: 48 }} className="stats-cards-grid">
            {statsData.map((s) => <StatCard key={s.label} stat={s} active={active} />)}
          </div>

          {/* ── 3. TITLE ── */}
          <h2 className="section-title" style={{ textAlign: "center", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 800, lineHeight: 1.2, marginBottom: 16, display: "block", background: "linear-gradient(165deg, #f5f5f5 40%, #258bf7 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            Resultados reais para empresas que cresceram com estratégia.
          </h2>
          <p className="section-sub" style={{ textAlign: "center", color: "#888", fontSize: "0.9rem", marginBottom: 40 }}>
            Casos que combinam posicionamento, mídia paga e inteligência comercial.
          </p>
        </div>

        {/* ── Cases Carousel ── */}
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ position: "relative" }}>

            {/* Prev arrow */}
            <button
              onClick={() => scrollBy(-1)}
              style={{ ...ARROW_STYLE, left: -16, opacity: atStart ? 0.25 : 1 }}
            >
              <ChevronLeft size={16} />
            </button>

            {/* Carousel track */}
            <div ref={carouselRef} className="cases-carousel">
              {cases.map((c) => (
                <div key={c.name} className="card case-card" style={{ borderRadius: 16, padding: 24, userSelect: "none", display: "flex", flexDirection: "column" }}>
                  <div style={{ background: "#f5f5f5", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
                    <img src={c.logo} alt={c.name} loading="lazy" style={{ width: "100%", objectFit: "contain", borderRadius:"15px" }} />
                  </div>
                  <p style={{ color: "#57A5FF", fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6 }}>{c.category}</p>
                  <h3 style={{ color: "#f5f5f5", fontSize: "1.1rem", fontWeight: 700, marginBottom: 10 }}>{c.name}</h3>
                  <p style={{ color: "#888", fontSize: "0.85rem", lineHeight: 1.6, marginBottom: 20, flexGrow: 1 }}>{c.desc}</p>
                  <div style={{ height: 1, background: "linear-gradient(135deg, #454545, #242424)", marginBottom: 20 }} />
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
                    {c.stats.map((s) => (
                      <div key={s.label}>
                        <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 4 }}>
                          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                            <path d="M5 0L10 8H0L5 0Z" fill="#4ade80" />
                          </svg>
                          <div style={{ color: "#f5f5f5", fontSize: "1rem", fontWeight: 700 }}>{s.value}</div>
                        </div>
                        <div style={{ color: "#888", fontSize: "0.7rem", lineHeight: 1.4 }}>{s.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Next arrow */}
            <button
              onClick={() => scrollBy(1)}
              style={{ ...ARROW_STYLE, right: -16, opacity: atEnd ? 0.25 : 1 }}
            >
              <ChevronRight size={16} />
            </button>
          </div>

          {/* Dots */}
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 6, marginTop: 24 }}>
            {Array.from({ length: pageCount }).map((_, i) => (
              <button
                key={i}
                onClick={() => goToPage(i)}
                style={{
                  width: currentPage === i ? 20 : 8,
                  height: 8,
                  borderRadius: 4,
                  background: currentPage === i ? "#57A5FF" : "#2a2a2a",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  padding: 0,
                  flexShrink: 0,
                }}
              />
            ))}
          </div>
        </div>

        <style>{`
          .specialist-grid {
            grid-template-columns: 1fr 1fr;
          }
          .certs-grid {
            grid-template-columns: 1fr 1fr;
          }
          .stats-cards-grid {
            grid-template-columns: repeat(4, 1fr);
          }
          .cases-carousel {
            display: flex;
            gap: 20px;
            overflow-x: scroll;
            scroll-snap-type: x mandatory;
            scrollbar-width: none;
            -ms-overflow-style: none;
          }
          .cases-carousel::-webkit-scrollbar {
            display: none;
          }
          .cases-carousel .case-card {
            width: calc((100% - 40px) / 3);
            flex-shrink: 0;
            scroll-snap-align: start;
          }
          @media (max-width: 768px) {
            .specialist-grid {
              grid-template-columns: 1fr !important;
              gap: 32px !important;
            }
            .certs-grid {
              grid-template-columns: 1fr !important;
            }
            .stats-cards-grid {
              grid-template-columns: repeat(2, 1fr) !important;
            }
            .cases-carousel .case-card {
              width: 82% !important;
            }
          }
        `}</style>
      </div>
    </div>
  );
}
