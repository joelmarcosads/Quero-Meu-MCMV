import { Helmet } from 'react-helmet-async';
import Header from '../components/Header';
import Footer from '../components/Footer';
import LeadForm from '../components/LeadForm';
import Properties from '../components/Properties';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import AuthorProfile from '../components/AuthorProfile';

const WHATSAPP_URL =
  'https://wa.me/5521965928399?text=Ol%C3%A1%2C%20Joel!%20Vim%20pelo%20site%20e%20quero%20simular%20meu%20Minha%20Casa%20Minha%20Vida.';

const faqPageSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Existem apartamentos Minha Casa Minha Vida em São Gonçalo?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Sim! Trabalhamos com diversas opções como o Solar da Trindade e o Residencial Florescer, que oferecem apartamentos de 2 e 3 quartos, suíte e varanda."
      }
    },
    {
      "@type": "Question",
      "name": "Posso usar meu FGTS na compra?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Sim, o FGTS pode ser utilizado como parte do pagamento da entrada ou para reduzir o valor das parcelas do financiamento, desde que você tenha pelo menos 3 anos de trabalho sob regime do FGTS."
      }
    },
    {
      "@type": "Question",
      "name": "Como solicitar uma simulação?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Basta clicar em qualquer botão de simulação no nosso site ou entrar em contato direto pelo WhatsApp. Faremos a sua análise de forma ágil e transparente."
      }
    }
  ]
};

export default function McmvSaoGoncalo() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-accent selection:text-white">
      <Helmet>
        <title>Minha Casa Minha Vida em São Gonçalo: Lançamentos 2027</title>
        <meta name="description" content="Apartamentos MCMV em Alcântara, Trindade, Vila Iara e perto do Shopping São Gonçalo. Compare os lançamentos e descubra a parcela que cabe no seu bolso." />
        <link rel="canonical" href="https://queromeumcmv.com.br/minha-casa-minha-vida-sao-goncalo" />
        <meta property="og:site_name" content="Quero Meu MCMV" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:title" content="Minha Casa Minha Vida em São Gonçalo: Lançamentos 2027" />
        <meta property="og:description" content="Apartamentos MCMV em Alcântara, Trindade, Vila Iara e perto do Shopping São Gonçalo. Compare os lançamentos e descubra a parcela que cabe no seu bolso." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://queromeumcmv.com.br/minha-casa-minha-vida-sao-goncalo" />
        <meta property="og:image" content="https://queromeumcmv.com.br/capa-site-quero-meu-mcmv-open-graph.webp" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Minha Casa Minha Vida em São Gonçalo — Minha Casa Minha Vida | Quero Meu MCMV" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Minha Casa Minha Vida em São Gonçalo: Lançamentos 2027" />
        <meta name="twitter:description" content="Apartamentos MCMV em Alcântara, Trindade, Vila Iara e perto do Shopping São Gonçalo. Compare os lançamentos e descubra a parcela que cabe no seu bolso." />
        <meta name="twitter:image" content="https://queromeumcmv.com.br/capa-site-quero-meu-mcmv-open-graph.webp" />
        <meta name="geo.region" content="BR-RJ" />
        <meta name="geo.placename" content="São Gonçalo" />
        <meta name="author" content="Market Local Digital" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
        <meta name="geo.position" content="-22.8269;-43.0547" />
        <meta name="ICBM" content="-22.8269, -43.0547" />
                <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Apartment",
              "name": "Minha Casa Minha Vida em São Gonçalo",
              "description": "Apartamentos Minha Casa Minha Vida em São Gonçalo-RJ. Entrada facilitada, subsídio e financiamento CEF.",
              "url": "https://queromeumcmv.com.br/minha-casa-minha-vida-sao-goncalo",
              "image": "https://queromeumcmv.com.br/capa-site-quero-meu-mcmv-open-graph.webp",
              "numberOfRooms": "2 quartos",
              "floorSize": {
                "@type": "QuantitativeValue",
                "value": 48,
                "unitCode": "MTK"
              },
              "offers": {
                "@type": "Offer",
                "price": "220000",
                "priceCurrency": "BRL",
                "availability": "https://schema.org/InStock"
              },
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "São Gonçalo",
                "addressRegion": "RJ",
                "addressCountry": "BR"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": -22.8269,
                "longitude": -43.0547
              }
            },
            {
              "@type": "RealEstateAgent",
              "name": "Joel Marcos — Corretor CRECI 39.583F",
              "url": "https://queromeumcmv.com.br",
              "areaServed": [
                {"@type": "City", "name": "São Gonçalo", "addressRegion": "RJ"},
                {"@type": "City", "name": "Niterói", "addressRegion": "RJ"},
                {"@type": "City", "name": "Maricá", "addressRegion": "RJ"},
                {"@type": "City", "name": "Itaboraí", "addressRegion": "RJ"}
              ],
              "knowsAbout": ["Minha Casa Minha Vida", "Financiamento CEF", "FGTS", "Subsídio habitacional"]
            },
            {
              "@type": "BreadcrumbList",
              "itemListElement": [
                {"@type": "ListItem", "position": 1, "name": "Início", "item": "https://queromeumcmv.com.br/"},
                {"@type": "ListItem", "position": 2, "name": "São Gonçalo", "item": "https://queromeumcmv.com.br/"},
                {"@type": "ListItem", "position": 3, "name": "Minha Casa Minha Vida em São Gonçalo", "item": "https://queromeumcmv.com.br/minha-casa-minha-vida-sao-goncalo"}
              ]
            }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify(faqPageSchema)}</script>
      </Helmet>
      <Header />
      
      <main>
        <section className="py-20 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="text-sm font-medium text-slate-400 mb-6" aria-label="Breadcrumb">
              <ol className="flex items-center space-x-2">
                <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
                <li><span className="mx-2">&gt;</span></li>
                <li className="text-orange-300" aria-current="page">MCMV São Gonçalo</li>
              </ol>
            </nav>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Minha Casa Minha Vida em São Gonçalo - RJ</h1>
            <p className="text-lg text-slate-300 max-w-3xl leading-relaxed mb-4">
              Descubra as melhores opções de apartamentos financiados pela Caixa em São Gonçalo. Entenda o processo de compra, análise de crédito e conquiste a sua casa própria com as vantagens do programa.
            </p>
            <p className="text-sm text-orange-200/90 font-medium">
              Atendimento com Joel Marcos, corretor especialista em MCMV em Itaboraí, que também atende São Gonçalo.
            </p>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Apartamentos e Lançamentos em São Gonçalo</h2>
              <p className="text-slate-700 mb-4 leading-relaxed">
                São Gonçalo é uma das cidades com o maior crescimento imobiliário do estado, atraindo excelentes lançamentos. Aqui você encontra condomínios fechados com lazer completo, segurança 24h e infraestrutura moderna.
              </p>
              <h2 className="text-2xl font-bold text-slate-900 mb-4 mt-8">Vantagens de comprar em São Gonçalo:</h2>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-success mr-2 shrink-0 mt-0.5" />
                  <span className="text-slate-700">Empreendimentos em localizações estratégicas (como Trindade, Vila Iara, etc).</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-success mr-2 shrink-0 mt-0.5" />
                  <span className="text-slate-700">Fácil acesso a Niterói e ao Centro do Rio de Janeiro.</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-success mr-2 shrink-0 mt-0.5" />
                  <span className="text-slate-700">Excelente custo-benefício e alto potencial de valorização do imóvel.</span>
                </li>
              </ul>
            </div>
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">O processo de compra e aprovação</h2>
              <p className="text-slate-700 mb-4 leading-relaxed">
                Comprar o seu primeiro imóvel pode parecer complexo, mas o atendimento com Joel Marcos, corretor especialista em MCMV em Itaboraí, que também atende São Gonçalo, simplifica toda a burocracia para você. A primeira etapa é solicitar uma simulação gratuita e fornecer a documentação para a Caixa Econômica Federal.
              </p>
              <p className="text-slate-700 mb-4 leading-relaxed">
                A Caixa realizará a análise de crédito considerando sua renda, idade e valor do imóvel desejado em São Gonçalo, determinando o valor liberado, a taxa de juros e o subsídio.
              </p>
              <Link to="/financiamento-minha-casa-minha-vida" className="text-primary font-bold hover:underline">
                Tudo sobre o processo de Financiamento Caixa &rarr;
              </Link>
            </div>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              to="/imperio-do-ouro-sg"
              className="grid md:grid-cols-2 gap-6 items-center bg-[#1F4E3D] text-white rounded-2xl overflow-hidden hover:shadow-xl transition-shadow"
            >
              <img
                src="/imperio-do-ouro-sg-portaria-800.webp"
                alt="Portaria do Império do Ouro, condomínio pronto para morar no Rio do Ouro, em São Gonçalo"
                width={800}
                height={554}
                loading="lazy"
                className="w-full h-56 md:h-full object-cover"
              />
              <div className="p-6 md:p-8">
                <p className="text-xs font-bold tracking-widest text-amber-300">PRONTO PARA MORAR · MRV</p>
                <h2 className="text-2xl font-bold mt-2">Império do Ouro — 2 quartos pronto para morar no Rio do Ouro</h2>
                <p className="text-amber-50/90 mt-3">Opção de suíte e varanda, piscina, salão de festas e espaço gourmet, ao lado do Rede Economia. A partir de R$ 259 mil*.</p>
                <p className="text-xs text-amber-50/70 mt-2">*Os valores podem sofrer alterações sem prévio aviso. Consulte a disponibilidade com o corretor.</p>
                <span className="inline-block mt-4 font-bold text-amber-300">Ver o Império do Ouro →</span>
              </div>
            </Link>
          </div>
        </section>

        <section className="pb-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              to="/casa-venda-pacheco-sg"
              className="grid md:grid-cols-2 gap-6 items-center bg-[#2F4B3A] text-white rounded-2xl overflow-hidden hover:shadow-xl transition-shadow"
            >
              <img
                src="/img/casa-pacheco-sg/fachada-hero-768.webp"
                alt="Fachada verde da casa de 2 quartos à venda no Pacheco, em São Gonçalo, com varanda gradeada"
                width={768}
                height={480}
                loading="lazy"
                className="w-full h-56 md:h-full object-cover"
              />
              <div className="p-6 md:p-8">
                <p className="text-xs font-bold tracking-widest text-amber-300">CASA PRONTA PARA MORAR · PACHECO</p>
                <h2 className="text-2xl font-bold mt-2">Casa de 2 quartos com área gourmet e churrasqueira no Pacheco</h2>
                <p className="text-white/90 mt-3">Casa linear em condomínio na Estrada São Pedro, com banheiro modernizado e rua interna asfaltada. Valor de venda R$ 175 mil*.</p>
                <p className="text-xs text-white/70 mt-2">*Os valores podem sofrer alterações sem prévio aviso. Consulte a disponibilidade com o corretor.</p>
                <span className="inline-block mt-4 font-bold text-amber-300">Ver a casa →</span>
              </div>
            </Link>
          </div>
        </section>

        <section className="py-12 bg-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Link to="/renda-minha-casa-minha-vida" className="bg-white p-6 rounded-xl border border-slate-200 hover:border-primary hover:shadow-md transition-all">
                <h3 className="font-bold text-slate-900 mb-2">Faixas de Renda</h3>
                <p className="text-sm text-slate-600">Descubra sua faixa de renda e os limites de aprovação para São Gonçalo.</p>
              </Link>
              <Link to="/subsidio-minha-casa-minha-vida" className="bg-white p-6 rounded-xl border border-slate-200 hover:border-primary hover:shadow-md transition-all">
                <h3 className="font-bold text-slate-900 mb-2">Subsídio MCMV</h3>
                <p className="text-sm text-slate-600">Entenda como conseguir desconto na compra do seu apartamento.</p>
              </Link>
              <Link to="/fgts-minha-casa-minha-vida" className="bg-white p-6 rounded-xl border border-slate-200 hover:border-primary hover:shadow-md transition-all">
                <h3 className="font-bold text-slate-900 mb-2">Uso do FGTS</h3>
                <p className="text-sm text-slate-600">Saiba como abater a entrada usando o seu saldo do Fundo de Garantia.</p>
              </Link>
              <Link to="/documentos-minha-casa-minha-vida" className="bg-white p-6 rounded-xl border border-slate-200 hover:border-primary hover:shadow-md transition-all">
                <h3 className="font-bold text-slate-900 mb-2">Documentos</h3>
                <p className="text-sm text-slate-600">Veja o que separar para aprovar seu crédito imobiliário na Caixa.</p>
              </Link>
            </div>
          </div>
        </section>

        <Properties filterCity="São Gonçalo" />

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Principais Dúvidas (FAQ)</h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-lg text-slate-900">Existem apartamentos Minha Casa Minha Vida em São Gonçalo?</h3>
                <p className="text-slate-600 mt-2">Sim! Trabalhamos com diversas opções como o Solar da Trindade e o Residencial Florescer, que oferecem apartamentos de 2 e 3 quartos, suíte e varanda.</p>
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-900">Posso usar meu FGTS na compra?</h3>
                <p className="text-slate-600 mt-2">Sim, o FGTS pode ser utilizado como parte do pagamento da entrada ou para reduzir o valor das parcelas do financiamento, desde que você tenha pelo menos 3 anos de trabalho sob regime do FGTS (somando todos os períodos trabalhados).</p>
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-900">Como solicitar uma simulação?</h3>
                <p className="text-slate-600 mt-2">Basta clicar em qualquer botão de simulação no nosso site ou entrar em contato direto pelo WhatsApp. Faremos a sua análise de forma ágil e transparente.</p>
              </div>
            </div>
            
            <div className="mt-10 text-center">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center justify-center bg-success hover:bg-green-700 text-white font-bold py-3.5 px-8 rounded-xl shadow-lg transition-colors"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                <span>Fale com Joel Marcos pelo WhatsApp</span>
              </a>
            </div>
          </div>
        </section>
        
        {/* Formulário de Captação Estratégico */}
        <section className="py-16 bg-slate-100 border-t border-slate-200" id="simulacao">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-3">
                Receba Opções de Imóveis em São Gonçalo
              </h2>
              <p className="text-slate-600 max-w-2xl mx-auto">
                Faça sua simulação gratuita e receba no seu WhatsApp as melhores oportunidades pelo Minha Casa Minha Vida com o corretor Joel Marcos.
              </p>
            </div>
            <div className="max-w-xl mx-auto shadow-xl rounded-2xl overflow-hidden">
              <LeadForm />
            </div>
          </div>
        </section>

        <section className="py-12 bg-slate-50 border-t border-slate-200">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <AuthorProfile />
          </div>
        </section>
    
      </main>
      
      <Footer />
    </div>
  );
}
