import { Helmet } from 'react-helmet-async';
import Header from '../components/Header';
import Footer from '../components/Footer';
import LeadForm from '../components/LeadForm';
import MapaItaborai from '../components/MapaItaborai';
import { UserCheck, Award, Target, Home, ShieldCheck, Instagram, Facebook, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const WHATSAPP_URL =
  'https://wa.me/5521965928399?text=Ol%C3%A1%2C%20Joel!%20Vim%20pelo%20site%20e%20quero%20simular%20meu%20Minha%20Casa%20Minha%20Vida.';

export default function Sobre() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-accent selection:text-white">
      <Helmet>
        <title>Joel Marcos, Corretor de Imóveis em Itaboraí | CRECI 39.583F</title>
        <meta name="author" content="Market Local Digital" />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta name="description" content="Corretor de imóveis desde 2002, especialista em Minha Casa Minha Vida em Itaboraí, São Gonçalo e Niterói. Conheça quem vai cuidar da sua compra." />
        <link rel="canonical" href="https://queromeumcmv.com.br/sobre" />
        <meta property="og:site_name" content="Quero Meu MCMV" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:title" content="Joel Marcos, Corretor de Imóveis em Itaboraí | CRECI 39.583F" />
        <meta property="og:description" content="Corretor de imóveis desde 2002, especialista em Minha Casa Minha Vida em Itaboraí, São Gonçalo e Niterói. Conheça quem vai cuidar da sua compra." />
        <meta property="og:url" content="https://queromeumcmv.com.br/sobre" />
        <meta property="og:type" content="profile" />
        <meta property="og:image" content="https://queromeumcmv.com.br/capa-site-quero-meu-mcmv-open-graph.webp" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Joel Marcos, Corretor de Imóveis em Itaboraí | CRECI 39.583F" />
        <meta name="twitter:description" content="Corretor de imóveis desde 2002, especialista em Minha Casa Minha Vida em Itaboraí, São Gonçalo e Niterói. Conheça quem vai cuidar da sua compra." />
        <meta name="twitter:image" content="https://queromeumcmv.com.br/capa-site-quero-meu-mcmv-open-graph.webp" />
        <meta name="geo.region" content="BR-RJ" />
        <meta name="geo.placename" content="Itaboraí" />
        <meta name="geo.position" content="-22.7667;-42.8619" />
        <meta name="ICBM" content="-22.7667, -42.8619" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "RealEstateAgent",
              "@id": "https://queromeumcmv.com.br/#realestateagent",
              "name": "Quero Meu MCMV — Joel Costa",
              "url": "https://queromeumcmv.com.br",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Itaboraí",
                "addressRegion": "RJ",
                "addressCountry": "BR"
              },
              "areaServed": ["Itaboraí", "São Gonçalo", "Niterói", "Maricá"],
              "knowsAbout": "Minha Casa Minha Vida",
              "employee": {
                "@type": "Person",
                "name": "Joel Marcos",
                "jobTitle": "Corretor de Imóveis CRECI 39.583F",
                "url": "https://queromeumcmv.com.br/sobre"
              }
            },
            {
              "@type": "BreadcrumbList",
              "itemListElement": [
                {"@type":"ListItem","position":1,"name":"Início","item":"https://queromeumcmv.com.br/"},
                {"@type":"ListItem","position":2,"name":"Sobre","item":"https://queromeumcmv.com.br/sobre"}
              ]
            }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {"@type":"Question","name":"Joel Marcos é corretor registrado no CRECI?","acceptedAnswer":{"@type":"Answer","text":"Sim. Joel Marcos é corretor de imóveis credenciado pelo CRECI-RJ sob o número 39.583F, atuando legalmente no mercado imobiliário do Rio de Janeiro desde 2002."}},
            {"@type":"Question","name":"Quais cidades Joel Marcos atende?","acceptedAnswer":{"@type":"Answer","text":"Joel Marcos atende principalmente Itaboraí, São Gonçalo, Niterói e Maricá, com foco em imóveis do programa Minha Casa Minha Vida."}},
            {"@type":"Question","name":"Joel Marcos cobra para fazer a simulação do MCMV?","acceptedAnswer":{"@type":"Answer","text":"Não. A simulação do Minha Casa Minha Vida é totalmente gratuita. O corretor só recebe comissão no momento da venda, paga pela construtora."}}
          ]
        })}</script>
      </Helmet>
      <Header />
      
      <main>
        <section className="py-20 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block py-1 px-3 rounded-full bg-primary/20 text-primary-light font-medium text-sm mb-4 border border-primary/30">
              Conheça Nossa História
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Joel Marcos, Corretor de Imóveis em Itaboraí Especialista em Minha Casa Minha Vida</h1>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Desde 2002 ajudando famílias de Itaboraí, São Gonçalo e Niterói a trocar o aluguel pela chave de casa — com transparência, segurança jurídica e cada etapa explicada.
            </p>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-2">Joel Marcos</h2>
                <div className="inline-flex items-center text-primary font-bold mb-3 bg-primary/5 px-3 py-1.5 rounded-lg border border-primary/10">
                  <ShieldCheck className="w-5 h-5 mr-2" />
                  Corretor de Imóveis • CRECI 39.583F
                </div>
                <p className="text-sm text-slate-500 mb-6">
                  Administrador · Pós-graduado em Marketing e Negócios Imobiliários · No mercado imobiliário desde 2002
                </p>
                {/* Primeiro parágrafo começa obrigatoriamente com a frase-entidade oficial */}
                <p className="text-slate-700 mb-4 leading-relaxed text-justify">
                  Joel Marcos é corretor de imóveis (CRECI 39.583F) especialista no programa Minha Casa Minha Vida em Itaboraí-RJ, com atendimento também em São Gonçalo, Niterói e Maricá. Com atuação consultiva e foco total na aprovação de crédito junto à Caixa Econômica Federal, dedico minha carreira a transformar o sonho da casa própria em uma realidade sólida e acessível.
                </p>
                <p className="text-slate-700 mb-4 leading-relaxed text-justify">
                  Acredito que a compra de um imóvel vai muito além de tijolo e cimento; trata-se de segurança, dignidade e futuro. Por isso, meu compromisso é oferecer um atendimento humano e 100% transparente, sem falsas promessas, baseando-me estritamente nas regras normativas da Caixa Econômica Federal e das maiores construtoras parceiras do mercado (como MRV, Realiza Construtora, Direcional, Tenda e outras).
                </p>
                <p className="text-slate-700 leading-relaxed text-justify">
                  O portal <strong>Quero Meu MCMV</strong> nasceu da necessidade de simplificar a informação. Aqui você encontra um guia claro e honesto sobre <Link to="/renda-minha-casa-minha-vida" className="text-primary hover:underline">faixas de renda</Link>, <Link to="/subsidio-minha-casa-minha-vida" className="text-primary hover:underline">subsídios</Link> e regras do programa.
                </p>
              </div>
              <div className="bg-slate-50 rounded-3xl border border-slate-200 overflow-hidden">
                {/* Foto profissional do Joel */}
                <img
                  src="/joel-marcos-corretor-de-imoveis-itaborai.webp"
                  alt="Joel Marcos, corretor de imóveis especialista em Minha Casa Minha Vida em Itaboraí-RJ — CRECI 39.583F"
                  width={600}
                  height={600}
                  className="w-full object-cover"
                  loading="lazy"
                />
                <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-6 text-center border-b pb-4">Nossos Pilares E-E-A-T</h3>
                <ul className="space-y-6">
                  <li className="flex items-start">
                    <Award className="w-8 h-8 text-accent shrink-0 mr-4 mt-1" />
                    <div>
                      <strong className="block text-slate-900">Expertise (Especialização em Itaboraí)</strong>
                      <span className="text-sm text-slate-600 text-justify block mt-1">Foco total no Minha Casa Minha Vida e nas regras de aprovação da Caixa Econômica, dominando os processos de ponta a ponta.</span>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <UserCheck className="w-8 h-8 text-accent shrink-0 mr-4 mt-1" />
                    <div>
                      <strong className="block text-slate-900">Experiência Humana</strong>
                      <span className="text-sm text-slate-600 text-justify block mt-1">Cada cliente tem uma realidade. Analiso sua renda e capacidade com empatia, mantendo total sigilo bancário e pessoal.</span>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Target className="w-8 h-8 text-accent shrink-0 mr-4 mt-1" />
                    <div>
                      <strong className="block text-slate-900">Autoridade e Confiança</strong>
                      <span className="text-sm text-slate-600 text-justify block mt-1">Registro profissional regular (CRECI-RJ 39.583F) e transparência comercial. Você sabe exatamente quanto vai pagar, sem taxas ocultas.</span>
                    </div>
                  </li>
                </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Seção Avaliações Google */}
        <section className="py-14 bg-amber-50 border-y border-amber-200">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <div className="flex justify-center mb-3">
              {/* 5 estrelas */}
              {[1,2,3,4,5].map(i => (
                <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#f59e0b" width="28" height="28" aria-hidden="true">
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                </svg>
              ))}
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              Sua opinião vale muito para a gente
            </h2>
            <p className="text-slate-600 mb-6 max-w-xl mx-auto">
              Se eu já te ajudei a conquistar seu imóvel ou esclareceu suas dúvidas, deixe uma avaliação no Google — isso ajuda outras famílias a me encontrarem!
            </p>
            <a
              href="https://g.page/r/CdJ6uC2_aKKAEBM/review"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold px-6 py-3 rounded-xl shadow transition-colors text-base"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20" aria-hidden="true">
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
              </svg>
              Avaliar Joel Marcos no Google
            </a>
          </div>
        </section>

        {/* Seção Área de Atendimento com as 4 cidades na ordem oficial */}
        <section className="py-16 bg-slate-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Área de Atendimento</h2>
            <p className="text-slate-600 max-w-2xl mx-auto mb-8">
              Itaboraí é a base e especialidade da minha atuação profissional, com atendimento dedicado também nas cidades vizinhas.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
              <Link to="/minha-casa-minha-vida-itaborai" className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center group border-2 border-primary">
                <Home className="w-10 h-10 text-primary mb-3 group-hover:scale-110 transition-transform" />
                <span className="font-bold text-slate-900 text-lg">1. Itaboraí</span>
                <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-primary/10 text-primary">
                  Base e Especialidade
                </span>
                <span className="text-xs text-slate-500 mt-2">Ver lançamentos MCMV</span>
              </Link>
              
              <Link to="/minha-casa-minha-vida-sao-goncalo" className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center group border border-slate-200 hover:border-primary">
                <Home className="w-10 h-10 text-slate-700 mb-3 group-hover:scale-110 transition-transform" />
                <span className="font-bold text-slate-900 text-lg">2. São Gonçalo</span>
                <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
                  Área de Atendimento
                </span>
                <span className="text-xs text-slate-500 mt-2">Ver lançamentos MCMV</span>
              </Link>

              <Link to="/niteroirj" className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center group border border-slate-200 hover:border-primary">
                <Home className="w-10 h-10 text-slate-700 mb-3 group-hover:scale-110 transition-transform" />
                <span className="font-bold text-slate-900 text-lg">3. Niterói</span>
                <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
                  Área de Atendimento
                </span>
                <span className="text-xs text-slate-500 mt-2">Ver MCMV em Niterói</span>
              </Link>

              <Link to="/conquista-oceanica" className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center group border border-slate-200 hover:border-primary">
                <Home className="w-10 h-10 text-slate-700 mb-3 group-hover:scale-110 transition-transform" />
                <span className="font-bold text-slate-900 text-lg">4. Maricá</span>
                <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
                  Área de Atendimento
                </span>
                <span className="text-xs text-slate-500 mt-2">Lançamento Conquista Oceânica</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Seção de Contatos e Redes Sociais */}
        <section className="py-16 bg-white border-t border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">Canais de Contato e Redes Sociais</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto mb-12">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener"
                className="flex items-center p-4 bg-emerald-50 border border-emerald-200 rounded-xl hover:bg-emerald-100 transition-colors"
              >
                <Phone className="w-6 h-6 text-emerald-600 mr-3 shrink-0" />
                <div>
                  <div className="text-xs uppercase font-bold text-emerald-700">WhatsApp Oficial</div>
                  <div className="text-sm font-semibold text-slate-900">(21) 96592-8399</div>
                </div>
              </a>

              <a
                href="mailto:contato@queromeumcmv.com.br"
                className="flex items-center p-4 bg-blue-50 border border-blue-200 rounded-xl hover:bg-blue-100 transition-colors"
              >
                <Mail className="w-6 h-6 text-blue-600 mr-3 shrink-0" />
                <div>
                  <div className="text-xs uppercase font-bold text-blue-700">E-mail Comercial</div>
                  <div className="text-sm font-semibold text-slate-900">contato@queromeumcmv.com.br</div>
                </div>
              </a>

              <a
                href="https://www.instagram.com/queromeumcmv/"
                target="_blank"
                rel="noopener"
                aria-label="Instagram de Joel Marcos, corretor especialista em Minha Casa Minha Vida em Itaboraí"
                className="flex items-center p-4 bg-pink-50 border border-pink-200 rounded-xl hover:bg-pink-100 transition-colors"
              >
                <Instagram className="w-6 h-6 text-pink-600 mr-3 shrink-0" />
                <div>
                  <div className="text-xs uppercase font-bold text-pink-700">Instagram</div>
                  <div className="text-sm font-semibold text-slate-900">@queromeumcmv</div>
                </div>
              </a>

              <a
                href="https://www.facebook.com/queromeumcmv"
                target="_blank"
                rel="noopener"
                aria-label="Facebook de Joel Marcos, corretor especialista em Minha Casa Minha Vida em Itaboraí"
                className="flex items-center p-4 bg-indigo-50 border border-indigo-200 rounded-xl hover:bg-indigo-100 transition-colors"
              >
                <Facebook className="w-6 h-6 text-indigo-600 mr-3 shrink-0" />
                <div>
                  <div className="text-xs uppercase font-bold text-indigo-700">Facebook</div>
                  <div className="text-sm font-semibold text-slate-900">Quero Meu MCMV</div>
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* Mapa de localização */}
        <MapaItaborai />

        {/* Formulário de Captação Estratégico */}
        <section className="py-16 bg-slate-50 border-t border-slate-200" id="simulacao">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-3">
                Fale com o Corretor Joel Marcos
              </h2>
              <p className="text-slate-600 max-w-2xl mx-auto">
                Preencha as informações abaixo para receber atendimento personalizado e simular suas condições no Minha Casa Minha Vida.
              </p>
            </div>
            <div className="max-w-xl mx-auto shadow-xl rounded-2xl overflow-hidden">
              <LeadForm />
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
