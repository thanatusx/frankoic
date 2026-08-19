export default function Privacidade() {
  return (
    <div style={{ background: "var(--bg-gradient)", minHeight: "100vh", padding: "120px 24px 80px" }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>

        <h1 style={{
          fontSize: "clamp(1.8rem, 3vw, 2.4rem)",
          fontWeight: 800,
          marginBottom: 8,
          background: "linear-gradient(145deg, #ffffff 0%, #8fbbea 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          display: "block",
        }}>
          Política de Privacidade
        </h1>

        <p style={{ color: "#555", fontSize: "0.85rem", marginBottom: 48 }}>
          Última atualização: {new Date().toLocaleDateString("pt-BR")}
        </p>

        {[
          {
            title: "1. Quem somos",
            text: "A Franko Inteligência Comercial é responsável pelo tratamento dos dados pessoais coletados através deste site. Para dúvidas, entre em contato pelo formulário disponível na página principal.",
          },
          {
            title: "2. Quais dados coletamos",
            text: "Ao preencher nosso formulário de contato, coletamos informações como nome, e-mail, telefone e informações sobre seu negócio. Esses dados são fornecidos voluntariamente por você.",
          },
          {
            title: "3. Para que usamos seus dados",
            text: "Os dados coletados são utilizados exclusivamente para entrar em contato com você, apresentar nossas soluções e realizar o atendimento comercial. Não utilizamos seus dados para fins publicitários de terceiros.",
          },
          {
            title: "4. Compartilhamento de dados",
            text: "Seus dados não são vendidos ou compartilhados com terceiros. Podemos utilizar ferramentas de gestão interna (como CRM) para organizar o atendimento, sempre com finalidade exclusivamente operacional.",
          },
          {
            title: "5. Armazenamento e segurança",
            text: "Os dados são armazenados em plataformas seguras com padrões de proteção adequados. Mantemos seus dados pelo tempo necessário para a finalidade do contato, ou até que você solicite a exclusão.",
          },
          {
            title: "6. Seus direitos (LGPD)",
            text: "De acordo com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você tem direito a: acessar seus dados, corrigir informações incorretas, solicitar a exclusão dos seus dados e revogar o consentimento a qualquer momento. Para exercer esses direitos, entre em contato conosco.",
          },
          {
            title: "7. Cookies",
            text: "Este site pode utilizar cookies para melhorar a experiência de navegação e analisar o tráfego. Você pode desativar os cookies nas configurações do seu navegador, porém isso pode afetar algumas funcionalidades do site.",
          },
          {
            title: "8. Alterações nesta política",
            text: "Podemos atualizar esta política periodicamente. Recomendamos que você a revise regularmente. A data de última atualização estará sempre indicada no topo desta página.",
          },
        ].map((section) => (
          <div key={section.title} style={{ marginBottom: 40 }}>
            <h2 style={{ color: "#f5f5f5", fontSize: "1rem", fontWeight: 700, marginBottom: 12 }}>
              {section.title}
            </h2>
            <p style={{ color: "#888", fontSize: "0.9rem", lineHeight: 1.8 }}>
              {section.text}
            </p>
          </div>
        ))}

        <div style={{ borderTop: "1px solid #242424", paddingTop: 32, marginTop: 48 }}>
          <a href="/" style={{ color: "#57A5FF", fontSize: "0.875rem", textDecoration: "none" }}>
            ← Voltar para o site
          </a>
        </div>

      </div>
    </div>
  );
}