import Header from '../components/Header';
import Hero from '../components/Hero';
import McmvRules from '../components/McmvRules';
import McmvHighlights from '../components/McmvHighlights';
import Steps from '../components/Steps';
import Properties from '../components/Properties';
import FAQ from '../components/FAQ';
import MapaItaborai from '../components/MapaItaborai';
import Footer from '../components/Footer';
import { Helmet } from 'react-helmet-async';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-accent selection:text-white">
      <Helmet>
        {/* ── SEO On-Page · AEO · GEO · LLMO ── */}
        <title>Minha Casa Minha Vida Itaboraí, São Gonçalo, Niterói e Maricá 2027 | Quero Meu MCMV</title>
        <meta name="description" content="Saia do aluguel em 2027. Subsídio de até R$ 55 mil, parcelas que cabem no seu bolso e aprovação facilitada pela Caixa. Simule agora — é grátis e rápido." />
        <meta name="author" content="Market Local Digital" />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />
        <link rel="canonical" href="https://queromeumcmv.com.br/" />

        {/* ── Open Graph / Social SEO ── */}
        <meta property="og:site_name" content="Quero Meu MCMV" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:title" content="Minha Casa Minha Vida Itaboraí, São Gonçalo, Niterói e Maricá 2027 | Quero Meu MCMV" />
        <meta property="og:description" content="Saia do aluguel em 2027. Subsídio de até R$ 55 mil, parcelas que cabem no seu bolso e aprovação facilitada pela Caixa. Simule agora — é grátis e rápido." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://queromeumcmv.com.br/" />
        <meta property="og:image" content="https://queromeumcmv.com.br/capa-site-quero-meu-mcmv-open-graph.webp" />
        <meta property="og:image:alt" content="Apartamentos Minha Casa Minha Vida em Itaboraí, São Gonçalo, Niterói e Maricá-RJ — Quero Meu MCMV" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />

        {/* ── Twitter Card ── */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Minha Casa Minha Vida Itaboraí, São Gonçalo, Niterói e Maricá 2027 | Quero Meu MCMV" />
        <meta name="twitter:description" content="Saia do aluguel em 2027. Subsídio de até R$ 55 mil, parcelas que cabem no seu bolso e aprovação facilitada pela Caixa. Simule agora." />
        <meta name="twitter:image" content="https://queromeumcmv.com.br/capa-site-quero-meu-mcmv-open-graph.webp" />

        {/* ── GEO / SEO Local ── */}
        <meta name="geo.region" content="BR-RJ" />
        <meta name="geo.placename" content="Itaboraí, São Gonçalo, Niterói, Maricá, Rio de Janeiro" />
        <meta name="geo.position" content="-22.8268;-43.0537" />
        <meta name="ICBM" content="-22.8268, -43.0537" />

        {/* ── Schema.org WebSite + RealEstateAgent — LLMO / AIO ── */}
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              "@id": "https://queromeumcmv.com.br/#website",
              "url": "https://queromeumcmv.com.br/",
              "name": "Quero Meu MCMV",
              "description": "Especialista em Minha Casa Minha Vida em Itaboraí, São Gonçalo, Niterói e Maricá-RJ",
              "publisher": { "@id": "https://queromeumcmv.com.br/#agent" },
              "inLanguage": "pt-BR",
              "potentialAction": {
                "@type": "SearchAction",
                "target": { "@type": "EntryPoint", "urlTemplate": "https://queromeumcmv.com.br/?q={search_term_string}" },
                "query-input": "required name=search_term_string"
              }
            },
            {
              "@type": "RealEstateAgent",
              "@id": "https://queromeumcmv.com.br/#agent",
              "name": "Joel Marcos — Corretor CRECI 39.583F",
              "url": "https://queromeumcmv.com.br/",
              "telephone": "+5521965928399",
              "hasCredential": "CRECI 39.583F",
              "knowsAbout": ["Minha Casa Minha Vida","Financiamento Caixa","FGTS","Subsídio habitacional","Apartamentos Itaboraí","Apartamentos São Gonçalo","Apartamentos Niterói","Apartamentos Maricá"],
              "areaServed": [
                { "@type": "City", "name": "São Gonçalo", "addressRegion": "RJ" },
                { "@type": "City", "name": "Niterói", "addressRegion": "RJ" },
                { "@type": "City", "name": "Maricá", "addressRegion": "RJ" },
                { "@type": "City", "name": "Itaboraí", "addressRegion": "RJ" }
              ],
              "sameAs": ["https://www.instagram.com/queromeumcmv/"]
            },
            {
              "@type": "BreadcrumbList",
              "itemListElement": [
                {"@type":"ListItem","position":1,"name":"Início","item":"https://queromeumcmv.com.br/"}
              ]
            },
            {
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "Quanto preciso ganhar para fazer o Minha Casa Minha Vida?",
                  "acceptedAnswer": {"@type":"Answer","text":"Para o Grupo 1 (maior subsídio), a renda familiar bruta deve ser de até R$ 2.640. Para o Grupo 2, de R$ 2.640,01 a R$ 4.400. Para o Grupo 3, de R$ 4.400,01 a R$ 8.000."}
                },
                {
                  "@type": "Question",
                  "name": "Posso usar o FGTS no Minha Casa Minha Vida?",
                  "acceptedAnswer": {"@type":"Answer","text":"Sim. O FGTS pode ser usado para amortizar o valor do imóvel, compor entrada ou reduzir as parcelas do financiamento habitacional pelo programa Minha Casa Minha Vida."}
                },
                {
                  "@type": "Question",
                  "name": "Qual o subsídio máximo do Minha Casa Minha Vida em 2027?",
                  "acceptedAnswer": {"@type":"Answer","text":"O subsídio pode chegar a até R$ 55.000 dependendo da faixa de renda, da cidade e do valor do imóvel. Famílias do Grupo 1 têm acesso ao maior benefício."}
                },
                {
                  "@type": "Question",
                  "name": "Quais documentos são necessários para o Minha Casa Minha Vida?",
                  "acceptedAnswer": {"@type":"Answer","text":"Os documentos básicos são: RG e CPF, comprovante de estado civil, comprovante de residência atualizado, comprovante de renda (holerite, extrato bancário ou declaração de IR) e extrato do FGTS."}
                }
              ]
            }
          ]
        })}</script>

        {/* ── LCP Preload ── */}
        <link rel="preload" as="image" href="/imperio-do-ouro-mrv-mobile.webp" media="(max-width: 600px)" fetchPriority="high" />
        <link rel="preload" as="image" href="/imperio-do-ouro-mrv-desktop.webp" media="(min-width: 601px)" fetchPriority="high" />
      </Helmet>
      <Header />
      <main id="main-content">
        <Hero />
        <McmvRules />
        <McmvHighlights />
        <Steps />
        <Properties />
        <FAQ />
        <MapaItaborai />
      </main>
      <Footer />
    </div>
  );
}
