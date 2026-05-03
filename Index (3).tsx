
import { useState } from "react";

const Index = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const faqs = [
    {
      question: "Como funciona o teste grátis de 15 dias?",
      answer: "Basta clicar no botão \"Teste Grátis\" ou nos chamar no WhatsApp. Você terá 15 dias de acesso completo a todas as funcionalidades. Sem necessidade de cartão de crédito. Após o teste, se quiser continuar, pode assinar com desconto."
    },
    {
      question: "Preciso saber programar?",
      answer: "Não! Nossa interface é no-code, arrastar e soltar. Perfeito para empreendedores e vendedores."
    },
    {
      question: "Qual a garantia da assinatura?",
      answer: "Garantia de 7 dias. Se não ficar satisfeito, devolvemos 100% do valor."
    },
    {
      question: "Como recebo o suporte durante o teste?",
      answer: "Suporte via WhatsApp e e-mail. Nossa equipe responde em até 2h úteis."
    }
  ];

  return (
    <div className="bg-[#0A0C10] text-[#EFF3F8] font-['Inter'] scroll-smooth overflow-x-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <header className="flex flex-col sm:flex-row justify-between items-center py-5 gap-4 md:gap-5">
          <div className="logo">⚡ BUILDERZAP<span style={{ color: '#25D366' }}>bot</span></div>
          <div className="w-full sm:w-auto flex justify-center sm:justify-end">
            <a href="#checkout" className="btn-checkout !py-2 !px-5 !text-sm !gap-2" style={{ background: 'rgba(37,211,102,0.15)', color: '#25D366', boxShadow: 'none' }}>
              <i className="fas fa-credit-card"></i> ASSINAR AGORA
            </a>
          </div>
        </header>
      </div>

      {/* Hero Section */}
      <section className="py-10 md:py-16">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="card-glass text-center py-8 px-4 sm:py-12 sm:px-6">
            <span className="bg-[#25D36620] text-[#25D366] px-[18px] py-1.5 rounded-[40px] font-semibold">🚀 TESTE GRÁTIS 15 DIAS</span>
            <h1 className="text-3xl md:text-[3rem] font-extrabold my-6 md:my-4 leading-tight break-words">
              Transforme seu WhatsApp em uma <span style={{ color: '#25D366' }}>Máquina de Vendas 24/7</span> com IA
            </h1>
            <p className="text-lg md:text-xl text-[#CBD5E1] max-w-[750px] mx-auto mb-8">
              Atendimento automático, qualificação de leads, respostas instantâneas. Assista aos vídeos, teste grátis por 15 dias e só depois decida se quer assinar.
            </p>
            <div className="flex flex-wrap gap-5 justify-center mb-7">
              <a href="https://wa.me/5521998570409?text=Olá! Gostaria de solicitar meu TESTE GRÁTIS de 15 dias do BUILDERZAPbot." target="_blank" rel="noopener noreferrer" className="btn-trial">
                <i className="fab fa-whatsapp"></i> TESTE GRÁTIS 15 DIAS
              </a>
              <a href="#checkout" className="btn-checkout">
                <i className="fas fa-bolt"></i> QUERO COMPRAR AGORA
              </a>
            </div>
            <div className="security-badge bg-transparent gap-4 mt-4">
              <i className="fas fa-lock text-[#25D366]"></i> <span>Sem compromisso</span>
              <i className="fas fa-shield-alt text-[#25D366]"></i> <span>Cancele quando quiser</span>
              <i className="fas fa-clock"></i> <span>15 dias de teste completo</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <div className="container mx-auto px-6">
        <h2 className="section-title">🔥 Tudo o que você precisa para <span style={{ color: '#25D366' }}>vender no automático</span></h2>
        <div className="features-grid">
          <div className="feature-card"><i className="fas fa-robot"></i><h3>IA Avançada</h3><p>Chatbot treinado com GPT para entender e responder clientes como um humano.</p></div>
          <div className="feature-card"><i className="fas fa-chart-line"></i><h3>Qualificação de Leads</h3><p>Capture informações, segmente contatos e alimente seu CRM automaticamente.</p></div>
          <div className="feature-card"><i className="fas fa-bolt"></i><h3>Respostas Instantâneas</h3><p>Tempo de resposta reduzido para milissegundos.</p></div>
          <div className="feature-card"><i className="fas fa-chart-simple"></i><h3>Dashboard Analítico</h3><p>Acompanhe métricas e desempenho do bot.</p></div>
          <div className="feature-card"><i className="fas fa-palette"></i><h3>Editor Visual</h3><p>Monte fluxos de conversa arrastando blocos, sem programação.</p></div>
          <div className="feature-card"><i className="fas fa-infinity"></i><h3>Integrações</h3><p>Conecte com Webhooks, Google Sheets, APIs externas.</p></div>
        </div>
      </div>

      {/* Strategy Banner */}
      <div className="container mx-auto px-6">
        <div className="strategy-banner">
          <i className="fas fa-play-circle text-5xl text-[#25D366] mb-4 inline-block"></i>
          <h2 className="text-2xl md:text-[1.8rem] font-bold">🎯 Assista todos os vídeos abaixo</h2>
          <p className="text-lg max-w-[700px] mx-auto my-4 text-[#CBD5E1]">
            Entenda na prática como o BUILDERZAPbot funciona. Depois de assistir, você terá duas opções: 
            <strong>solicitar 15 dias de teste grátis</strong> (sem pagar nada agora) ou 
            <strong>garantir seu acesso vitalício com desconto</strong>. Sem pressão, sem risco.
          </p>
          <div className="flex gap-5 justify-center flex-wrap mt-6">
            <a href="https://wa.me/5521998570409?text=Olá! Quero meu TESTE GRÁTIS de 15 dias do BUILDERZAPbot." target="_blank" rel="noopener noreferrer" className="btn-trial">
              <i className="fab fa-whatsapp"></i> TESTAR GRÁTIS POR 15 DIAS
            </a>
            <a href="#checkout" className="btn-checkout">
              <i className="fas fa-shopping-cart"></i> COMPRAR AGORA (R$147/ano)
            </a>
          </div>
        </div>
      </div>

      {/* Videos Section */}
      <div className="container mx-auto px-6 mt-5">
        <h2 className="section-title">📺 Assista aos vídeos e veja o poder da automação</h2>
        <p className="section-sub">Recomendamos assistir do início ao fim para entender todo o potencial da ferramenta</p>
        <div className="video-grid">
          <div><div className="video-wrapper"><iframe src="https://www.youtube.com/embed/iP88yYywQtQ?rel=0" title="Tutorial Builderzapbot" allowFullScreen></iframe></div><p className="text-center mt-3">✅ Passo a passo: configurando seu primeiro fluxo</p></div>
          <div><div className="video-wrapper"><iframe src="https://www.youtube.com/embed/Ntf-Lgd8in0?rel=0" title="Estratégias de vendas" allowFullScreen></iframe></div><p className="text-center mt-3">💰 Estratégias avançadas para conversão</p></div>
          <div><div className="video-wrapper"><iframe src="https://www.youtube.com/embed/TK2sTWCN-sM?rel=0" title="Cases de sucesso" allowFullScreen></iframe></div><p className="text-center mt-3">📈 Resultados reais de alunos</p></div>
        </div>
        <p className="text-sm text-center text-[#9CA3AF] mt-2">🎬 Ao final dos vídeos, você terá clareza para decidir. Teste grátis disponível via WhatsApp.</p>
      </div>

      {/* Testimonials */}
      <div className="container mx-auto px-6 mt-16">
        <h2 className="section-title">💬 O que nossos alunos estão dizendo</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-10">
          <div className="testimonial"><i className="fas fa-quote-left text-[#25D366] text-3xl"></i><p className="my-3">"Testei grátis por 15 dias e vi meus resultados dispararem. Assinei e não me arrependo!"</p><div className="mt-4 font-bold">— Carla Mendes, E-commerce</div><div className="flex gap-1"><i className="fas fa-star text-[#F5B042]"></i><i className="fas fa-star text-[#F5B042]"></i><i className="fas fa-star text-[#F5B042]"></i><i className="fas fa-star text-[#F5B042]"></i><i className="fas fa-star text-[#F5B042]"></i></div></div>
          <div className="testimonial"><i className="fas fa-quote-left text-[#25D366] text-3xl"></i><p className="my-3">"A ferramenta é incrível. O suporte responde rápido e o teste grátis me convenceu."</p><div className="mt-4 font-bold">— Ricardo Almeida, Imobiliária</div><div className="flex gap-1"><i className="fas fa-star text-[#F5B042]"></i><i className="fas fa-star text-[#F5B042]"></i><i className="fas fa-star text-[#F5B042]"></i><i className="fas fa-star text-[#F5B042]"></i><i className="fas fa-star text-[#F5B042]"></i></div></div>
          <div className="testimonial"><i className="fas fa-quote-left text-[#25D366] text-3xl"></i><p className="my-3">"15 dias foram suficientes para ver o aumento de vendas. Recomendo a todos!"</p><div className="mt-4 font-bold">— Juliana Torres, Marketing Digital</div><div className="flex gap-1"><i className="fas fa-star text-[#F5B042]"></i><i className="fas fa-star text-[#F5B042]"></i><i className="fas fa-star text-[#F5B042]"></i><i className="fas fa-star text-[#F5B042]"></i><i className="fas fa-star text-[#F5B042]"></i></div></div>
        </div>
      </div>

      {/* Checkout Section */}
      <section id="checkout" className="my-16 scroll-mt-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="card-glass text-center bg-gradient-to-br from-[#0F1419] to-[#0A0C10] border-[#25D36640]">
            <h2 className="text-3xl font-extrabold">🚀 Escolha a melhor opção para você</h2>
            <div className="flex flex-wrap justify-center gap-10 my-10">
              {/* Opção Teste Grátis */}
              <div className="flex-1 min-w-[260px] bg-[#13181F] rounded-[32px] p-7 border border-[#25D36660]">
                <i className="fas fa-flask text-4xl text-[#25D366]"></i>
                <h3 className="text-3xl my-4">Teste Grátis</h3>
                <p className="text-base">15 dias de acesso completo<br />Sem compromisso, sem cobrança</p>
                <div className="my-6"><span className="text-[2rem] font-extrabold">R$ 0</span><span> / 15 dias</span></div>
                <a href="https://wa.me/5521998570409?text=Olá! Quero meu TESTE GRÁTIS de 15 dias do BUILDERZAPbot." target="_blank" rel="noopener noreferrer" className="btn-trial w-full justify-center">
                  <i className="fab fa-whatsapp"></i> SOLICITAR TESTE
                </a>
                <p className="text-xs mt-4">Após o teste, você decide se assina ou não.</p>
              </div>
              {/* Opção Compra Direta */}
              <div className="flex-1 min-w-[260px] bg-[#0A0C10] rounded-[32px] p-7 border border-[#25D366] shadow-[0_0_15px_rgba(37,211,102,0.2)]">
                <i className="fas fa-crown text-4xl text-[#F5B042]"></i>
                <h3 className="text-3xl my-4">Assinatura Anual</h3>
                <p className="text-base">Acesso vitalício + atualizações</p>
                <div className="my-6">
                  <span className="price-old">R$597</span>
                  <span className="price-big !text-[2.5rem]">R$147</span>
                  <span className="block">ou 12x de R$15,20</span>
                </div>
                <a href="https://pay.herospark.com/builderzapbot-a-sua-ferramenta-de-atendimentos-516557" target="_blank" rel="noopener noreferrer" className="btn-checkout w-full justify-center">
                  <i className="fas fa-lock"></i> GARANTIR ACESSO
                </a>
                <p className="text-xs mt-4">Garantia de 7 dias. Cancele se não gostar.</p>
              </div>
            </div>
            <div className="security-badge bg-[#13181F] gap-5">
              <i className="fas fa-credit-card"></i> Pagamento Seguro SSL
              <i className="fas fa-headset"></i> Suporte 24/7
              <i className="fas fa-exchange-alt"></i> 7 dias de garantia
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <div className="container mx-auto px-4 sm:px-6 mb-[70px]">
        <h2 className="section-title">❓ Dúvidas frequentes</h2>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`faq-item ${activeFaq === index ? 'active' : ''}`}
              onClick={() => toggleFaq(index)}
            >
              <div className="faq-question">
                {faq.question} 
                <i className={`fas fa-chevron-down ${activeFaq === index ? 'rotate-180' : ''} transition-transform`}></i>
              </div>
              <div className="faq-answer">
                {faq.answer}
              </div>
            </div>
          ))}
        </div>
      </div>

      <footer className="bg-[#030507] py-10 px-6 border-t border-[#1F2A36]">
        <div className="container mx-auto">
          <div className="flex flex-wrap justify-between items-center gap-6">
            <div>
              <div className="logo text-2xl">⚡ BUILDERZAP<span style={{ color: '#25D366' }}>bot</span></div>
              <p className="text-[#8E9AAB] text-sm">Automação inteligente para WhatsApp</p>
            </div>
            <div className="flex gap-6">
              <a href="#" className="text-[#B0C4DE]"><i className="fab fa-instagram fa-lg"></i></a>
              <a href="#" className="text-[#B0C4DE]"><i className="fab fa-youtube fa-lg"></i></a>
              <a href="#" className="text-[#B0C4DE]"><i className="fab fa-whatsapp fa-lg"></i></a>
            </div>
          </div>
          <hr className="border-[#1F2A36] my-8" />
          <div className="flex flex-wrap justify-between gap-5 text-xs text-[#6C7A8E]">
            <span>© 2025 BUILDERZAPbot - Todos os direitos reservados.</span>
            <span>Feito por <strong>Samuel Souza</strong> com tecnologia Herospark 🚀</span>
            <span><i className="fas fa-lock"></i> Ambiente 100% seguro</span>
          </div>
          <div className="text-center mt-8">
            <img src="https://static-cdn.myedools.com/org-edools/default/4067/assets/assets/herospark_icon_circle.1772543927.png" alt="Herospark" height="24" className="inline-block opacity-60" />
            <span className="text-[0.7rem] ml-2">Plataforma de checkout segura</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
