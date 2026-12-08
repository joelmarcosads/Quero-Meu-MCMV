/**
 * ResidencialFlorescer.tsx
 * Técnicas: SEO On-Page · AEO · GEO · DEO · SXO · CRO
 *           SEO Local · SEO Técnico · Social SEO · VSO · LLMO · AIO · LPO
 */
import Header from '../components/Header';
import Footer from '../components/Footer';
import LeadForm from '../components/LeadForm';
import { m as motion } from 'motion/react';
import { Helmet } from 'react-helmet-async';
import {
  CheckCircle2, MapPin, Home, Shield, MessageCircle,
  Waves, Dumbbell, Accessibility, Flame, Car, Utensils,
  Smile, UserCheck, PartyPopper, Gamepad2, Sun, ChevronDown,
  Star, Building2, Award, TreePine, Cctv,
} from 'lucide-react';

/* ─── Constantes ──────────────────────────────────────────────────────── */
const CANONICAL   = 'https://queromeumcmv.com.br/residencial-florescer';
const OG_IMAGE    = 'https://queromeumcmv.com.br/fachada-residencial-florescer.webp';
const PUBLISHED   = '2025-06-01T00:00:00-03:00';   // datePublished (AIO/LLMO)
const MODIFIED    = '2027-12-07T20:00:00-03:00';   // dateModified
const WA_MSG      = encodeURIComponent(
  'Olá, Joel! Vim pelo site e quero saber mais sobre o Residencial Florescer em São Gonçalo. Podemos conversar?'
);

/* ─── JSON-LD completo (AIO · LLMO · AEO · DEO · SEO Local) ─────────── */
const schemaLD = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    /* 1. WebPage — para AIO / LLMO / DEO */
    {
      '@type': 'WebPage',
      '@id': `${CANONICAL}#webpage`,
      url: CANONICAL,
      name: 'Residencial Florescer São Gonçalo 2025: Apartamentos 2 e 3 Quartos MCMV | Vila Iara',
      description: 'Residencial Florescer: aptos 2 e 3 quartos com suíte e varanda gourmet em Vila Iara, São Gonçalo. Coberturas até 165 m². Subsídio até R$ 55 mil. Construtora RJ Engenharia.',
      inLanguage: 'pt-BR',
      isPartOf: { '@id': 'https://queromeumcmv.com.br/#website' },
      about: { '@id': `${CANONICAL}#empreendimento` },
      primaryImageOfPage: { '@id': `${CANONICAL}#hero-image` },
      datePublished: PUBLISHED,
      dateModified: MODIFIED,
      author: { '@id': 'https://queromeumcmv.com.br/#corretor' },
      breadcrumb: { '@id': `${CANONICAL}#breadcrumb` },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', '#resposta-rapida', '#faq'],  /* VSO */
      },
    },
    /* 2. ImageObject — para DEO / Social SEO */
    {
      '@type': 'ImageObject',
      '@id': `${CANONICAL}#hero-image`,
      url: OG_IMAGE,
      contentUrl: OG_IMAGE,
      width: 1440,
      height: 900,
      caption: 'Fachada do Residencial Florescer em Vila Iara, São Gonçalo-RJ',
      creditText: 'RJ Engenharia',
      acquireLicensePage: CANONICAL,
    },
    /* 3. ApartmentComplex — para GEO / SEO Local / AEO */
    {
      '@type': 'ApartmentComplex',
      '@id': `${CANONICAL}#empreendimento`,
      name: 'Residencial Florescer',
      alternateName: ['Florescer São Gonçalo', 'Residencial Florescer Vila Iara'],
      description:
        'Empreendimento Minha Casa Minha Vida em Vila Iara, São Gonçalo-RJ. ' +
        'Apartamentos de 2 e 3 quartos (≈62–75 m²) com suíte e varanda gourmet. ' +
        'Coberturas de 109–165 m² com 2 vagas. Lazer completo. Construtora RJ Engenharia. ' +
        'Matrícula de incorporação nº 1.892 — 4º CRI São Gonçalo.',
      url: CANONICAL,
      image: [OG_IMAGE],
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Rua Carlos Gianelli, 879',
        addressLocality: 'São Gonçalo',
        addressRegion: 'RJ',
        postalCode: '24400-000',
        addressCountry: 'BR',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: -22.8268,
        longitude: -43.0547,
      },
      hasMap: 'https://maps.google.com/?q=-22.8268,-43.0547',
      numberOfRooms: { '@type': 'QuantitativeValue', minValue: 2, maxValue: 3, unitText: 'quartos' },
      floorSize: { '@type': 'QuantitativeValue', minValue: 62, maxValue: 165, unitText: 'm²' },
      petsAllowed: false,
      yearBuilt: 2025,
      amenityFeature: [
        { '@type': 'LocationFeatureSpecification', name: 'Suíte em todos os apartamentos', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Varanda Gourmet', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Cobertura com terraço privativo', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Piscina adulto', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Piscina infantil', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Solarium', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Academia / Espaço Fitness', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Salão de Festas', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Salão de Jogos', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Playground Playkids', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Portaria 24h', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Circuito de TV / CFTV', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Estacionamento', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Acessibilidade', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Centro Comercial — 7 lojas', value: true },
      ],
      containedInPlace: {
        '@type': 'City',
        name: 'São Gonçalo',
        containedInPlace: { '@type': 'State', name: 'Rio de Janeiro' },
      },
      /* Entidade de crédito Caixa (GEO/LLMO) */
      lender: {
        '@type': 'BankOrCreditUnion',
        name: 'Caixa Econômica Federal',
        url: 'https://www.caixa.gov.br',
      },
      /* Developer / incorporadora */
      developer: {
        '@type': 'Organization',
        name: 'RJ Engenharia',
        foundingDate: '2018',
        address: { '@type': 'PostalAddress', addressLocality: 'São Gonçalo', addressRegion: 'RJ' },
      },
    },
    /* 4. RealEstateAgent — E-E-A-T / SEO Local / LLMO */
    {
      '@type': 'RealEstateAgent',
      '@id': 'https://queromeumcmv.com.br/#corretor',
      name: 'Joel Marcos',
      jobTitle: 'Corretor de Imóveis',
      description:
        'Corretor credenciado CRECI 39.583F com 24 anos de experiência em São Gonçalo e Itaboraí-RJ. ' +
        'Especialista em Minha Casa Minha Vida pela Caixa Econômica Federal.',
      knowsAbout: ['Minha Casa Minha Vida', 'Financiamento Caixa', 'São Gonçalo RJ', 'Itaboraí RJ'],
      hasCredential: { '@type': 'EducationalOccupationalCredential', credentialCategory: 'CRECI 39.583F' },
      telephone: '+5521965928399',
      url: 'https://queromeumcmv.com.br',
      areaServed: [
        { '@type': 'City', name: 'São Gonçalo' },
        { '@type': 'City', name: 'Itaboraí' },
        { '@type': 'City', name: 'Niterói' },
      ],
      sameAs: [
        'https://www.facebook.com/queromeumcmv',
        'https://www.instagram.com/queromeumcmv',
      ],
    },
    /* 5. FAQPage — AEO / VSO / Featured Snippets */
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL}#faq`,
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Onde fica o Residencial Florescer em São Gonçalo?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'O Residencial Florescer fica na Rua Carlos Gianelli, 879, Vila Iara, São Gonçalo-RJ — próximo ao Partage Shopping, Assaí, SmartFit e à Av. Presidente Kennedy, com fácil acesso a Niterói e ao Rio.',
          },
        },
        {
          '@type': 'Question',
          name: 'Qual o tamanho dos apartamentos do Residencial Florescer?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Os apartamentos têm: 2 quartos ≈ 62 m² e 3 quartos ≈ 75 m², ambos com suíte e varanda gourmet. As coberturas exclusivas vão de 109 m² a 165 m² com terraço privativo e 2 vagas.',
          },
        },
        {
          '@type': 'Question',
          name: 'O Residencial Florescer é Minha Casa Minha Vida?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Sim. Enquadrado no MCMV pela Caixa Econômica Federal com subsídio de até R$ 55 mil para famílias com renda a partir de R$ 2.500/mês. FGTS aceito na entrada.',
          },
        },
        {
          '@type': 'Question',
          name: 'Qual a construtora do Residencial Florescer?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'RJ Engenharia. O empreendimento está registrado no 4º Cartório de RI de São Gonçalo sob matrícula de incorporação nº 1.892, livro 2.',
          },
        },
        {
          '@type': 'Question',
          name: 'Quais itens de lazer o Residencial Florescer tem?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'São 14 itens: piscina adulto e infantil, solarium, espaço gourmet, churrasqueira, academia, salão de festas, salão de jogos, playground Playkids, portaria 24h, CFTV, estacionamento, acessibilidade e centro comercial com 7 lojas.',
          },
        },
        {
          '@type': 'Question',
          name: 'O Residencial Florescer tem cobertura à venda?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Sim — 4 unidades de cobertura exclusiva com 3 quartos, 2 vagas e terraço privativo. Área de 109 m² a 165 m². São as unidades mais valorizadas do condomínio.',
          },
        },
        {
          '@type': 'Question',
          name: 'Como financiar o Residencial Florescer pela Caixa?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'O financiamento é feito pelo programa Minha Casa Minha Vida (MCMV) da Caixa Econômica Federal. Renda mínima: R$ 2.500/mês. Subsídio: até R$ 55 mil. FGTS na entrada: aceito. Simulação gratuita: ligue ou acesse o formulário no site.',
          },
        },
        {
          '@type': 'Question',
          name: 'O que é o Centro Comercial Florescer?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'São 7 lojas com pé direito duplo localizadas no térreo do condomínio, disponíveis para aluguel ou compra — uma oportunidade de investimento para geração de renda dentro do próprio empreendimento.',
          },
        },
      ],
    },
    /* 6. BreadcrumbList — SEO On-Page */
    {
      '@type': 'BreadcrumbList',
      '@id': `${CANONICAL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://queromeumcmv.com.br' },
        { '@type': 'ListItem', position: 2, name: 'MCMV São Gonçalo', item: 'https://queromeumcmv.com.br/minha-casa-minha-vida-sao-goncalo' },
        { '@type': 'ListItem', position: 3, name: 'Residencial Florescer', item: CANONICAL },
      ],
    },
    /* 7. HowTo — AEO / VSO (passo a passo para financiar) */
    {
      '@type': 'HowTo',
      '@id': `${CANONICAL}#como-financiar`,
      name: 'Como financiar um apartamento no Residencial Florescer pelo MCMV',
      description: 'Passo a passo para adquirir seu apartamento no Residencial Florescer usando o Minha Casa Minha Vida da Caixa Econômica Federal.',
      step: [
        { '@type': 'HowToStep', position: 1, name: 'Simule gratuitamente', text: 'Preencha o formulário no site ou envie mensagem pelo WhatsApp para Joel Marcos (CRECI 39.583F).' },
        { '@type': 'HowToStep', position: 2, name: 'Separe os documentos', text: 'RG, CPF, comprovante de renda, extrato FGTS dos últimos 24 meses e comprovante de residência.' },
        { '@type': 'HowToStep', position: 3, name: 'Análise de crédito Caixa', text: 'O corretor encaminha a proposta à Caixa para aprovação do subsídio e do crédito imobiliário.' },
        { '@type': 'HowToStep', position: 4, name: 'Assinatura do contrato', text: 'Com o crédito aprovado, assine o contrato de compra e venda e o contrato de financiamento.' },
        { '@type': 'HowToStep', position: 5, name: 'Recebimento das chaves', text: 'Após a obra e o habite-se, receba as chaves do seu apartamento no Residencial Florescer.' },
      ],
    },
    /* 8. Website — base para sameAs / LLMO */
    {
      '@type': 'WebSite',
      '@id': 'https://queromeumcmv.com.br/#website',
      url: 'https://queromeumcmv.com.br',
      name: 'Quero Meu MCMV',
      description: 'Especialista em Minha Casa Minha Vida em São Gonçalo, Itaboraí e Niterói-RJ.',
      publisher: { '@id': 'https://queromeumcmv.com.br/#corretor' },
      inLanguage: 'pt-BR',
      potentialAction: {
        '@type': 'SearchAction',
        target: 'https://queromeumcmv.com.br/?s={search_term_string}',
        'query-input': 'required name=search_term_string',
      },
    },
  ],
});

/* ─── Dados de UI ─────────────────────────────────────────────────────── */
const diferenciais = [
  "Apartamentos de 2 e 3 quartos com suíte e varanda gourmet",
  "Coberturas exclusivas de 109–165 m² com terraço e 2 vagas",
  "14 itens de lazer: piscina resort, gourmet e Playkids",
  "Condomínio fechado com portaria e circuito de TV 24h",
  "Financiamento Caixa com FGTS aceito na entrada",
  "Sem taxa de corretagem ao comprador",
];

const plantasData = [
  { tipo: "2 Quartos", area: "≈ 62 m²", suite: "✓", varanda: "✓", vagas: "1", destaque: false },
  { tipo: "3 Quartos", area: "≈ 75 m²", suite: "✓", varanda: "✓", vagas: "1", destaque: false },
  { tipo: "Cobertura 2Q", area: "≈ 109 m²", suite: "✓", varanda: "Terraço", vagas: "2", destaque: true },
  { tipo: "Cobertura 3Q", area: "até 165 m²", suite: "✓", varanda: "Terraço", vagas: "2", destaque: true },
];

const lazerItems = [
  { icon: <Waves className="w-6 h-6" />,       title: "Piscina Adulto",    desc: "Relaxe e renove as energias em águas cristalinas" },
  { icon: <Smile className="w-6 h-6" />,        title: "Piscina Infantil",  desc: "Diversão segura e refrescante para os pequenos" },
  { icon: <Sun className="w-6 h-6" />,          title: "Solarium",          desc: "Refúgio de luz ao redor da piscina" },
  { icon: <Utensils className="w-6 h-6" />,     title: "Espaço Gourmet",    desc: "Bancada, equipamentos e churrasqueira inclusa" },
  { icon: <Flame className="w-6 h-6" />,        title: "Churrasqueira",     desc: "Momentos deliciosos ao lado de quem você ama" },
  { icon: <Dumbbell className="w-6 h-6" />,     title: "Academia",          desc: "Espaço fitness com equipamentos modernos" },
  { icon: <PartyPopper className="w-6 h-6" />,  title: "Salão de Festas",   desc: "Crie memórias inesquecíveis nos seus eventos" },
  { icon: <Gamepad2 className="w-6 h-6" />,     title: "Salão de Jogos",    desc: "Entretenimento para todas as idades" },
  { icon: <TreePine className="w-6 h-6" />,     title: "Playground Playkids", desc: "Espaço seguro onde a alegria das crianças ganha vida" },
  { icon: <UserCheck className="w-6 h-6" />,    title: "Portaria 24h",      desc: "Recepção em tempo integral — tranquilidade total" },
  { icon: <Cctv className="w-6 h-6" />,         title: "Circuito CFTV",     desc: "Monitoramento constante de todo o condomínio" },
  { icon: <Car className="w-6 h-6" />,          title: "Estacionamento",    desc: "Vagas cobertas para moradores e visitantes" },
  { icon: <Accessibility className="w-6 h-6" />, title: "Acessibilidade",   desc: "Estrutura inclusiva para conforto de todos" },
  { icon: <Building2 className="w-6 h-6" />,    title: "Centro Comercial",  desc: "7 lojas pé-direito duplo — renda no próprio cond." },
];

/* FAQs com answer-first (AEO + VSO + Featured Snippet) */
const faqs = [
  {
    q: "Onde fica o Residencial Florescer em São Gonçalo?",
    a: "Na Rua Carlos Gianelli, 879, Vila Iara — próximo ao Partage Shopping, Assaí, SmartFit e Colégio Castelo Branco, com acesso direto à Av. Presidente Kennedy.",
  },
  {
    q: "Qual o tamanho dos apartamentos do Residencial Florescer?",
    a: "2 quartos ≈ 62 m² e 3 quartos ≈ 75 m², ambos com suíte e varanda gourmet. Coberturas de 109 a 165 m² com terraço privativo e 2 vagas de garagem.",
  },
  {
    q: "O Residencial Florescer é Minha Casa Minha Vida?",
    a: "Sim — financiado pela Caixa Econômica Federal dentro do MCMV. Renda mínima: R$ 2.500/mês. Subsídio: até R$ 55 mil. FGTS aceito na entrada.",
  },
  {
    q: "Qual a construtora do Residencial Florescer?",
    a: "RJ Engenharia, com histórico em São Gonçalo. Registro oficial: matrícula de incorporação nº 1.892, 4º Cartório de RI de São Gonçalo.",
  },
  {
    q: "Quais itens de lazer o Residencial Florescer tem?",
    a: "14 itens: piscina adulto, piscina infantil, solarium, espaço gourmet, churrasqueira, academia, salão de festas, salão de jogos, playground Playkids, portaria 24h, CFTV, estacionamento, acessibilidade e centro comercial com 7 lojas.",
  },
  {
    q: "O Residencial Florescer tem cobertura à venda?",
    a: "Sim — 4 unidades exclusivas com 3 quartos, 2 vagas e terraço privativo (109–165 m²). As unidades mais valorizadas do empreendimento.",
  },
  {
    q: "Como financiar o Residencial Florescer pela Caixa?",
    a: "1. Simule grátis no site ou pelo WhatsApp. 2. Reúna RG, CPF, comprovante de renda e extrato de FGTS. 3. Análise de crédito pela Caixa. 4. Assinatura do contrato. 5. Receba as chaves após o habite-se.",
  },
  {
    q: "O que é o Centro Comercial Florescer?",
    a: "São 7 lojas com pé direito duplo no térreo do condomínio — disponíveis para compra ou aluguel — ótima oportunidade de investimento para quem quer gerar renda dentro do próprio empreendimento.",
  },
];

/* ─── Componente ──────────────────────────────────────────────────────── */
export default function ResidencialFlorescer() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-accent selection:text-white">

      {/* ══ <head> completo ════════════════════════════════════════════════ */}
      <Helmet>
        {/* ── SEO On-Page: title e description com keyword + localidade + ano + CTA ── */}
        <title>Residencial Florescer São Gonçalo 2025: Apartamentos 2 e 3 Quartos MCMV | Vila Iara</title>
        <meta
          name="description"
          content="Residencial Florescer: aptos 2 e 3 quartos com suíte e varanda gourmet em Vila Iara, São Gonçalo. Coberturas até 165 m². Subsídio até R$ 55 mil. Construtora RJ Engenharia. Simule grátis."
        />
        <link rel="canonical" href={CANONICAL} />

        {/* ── SEO Técnico: robots, revisit-after, rating ── */}
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta name="revisit-after" content="7 days" />
        <meta name="rating" content="general" />
        <meta name="author" content="Market Local Digital" />
        <meta name="copyright" content="Quero Meu MCMV — Joel Marcos CRECI 39.583F" />

        {/* ── SEO Local / GEO: geo.* + ICBM ── */}
        <meta name="geo.region" content="BR-RJ" />
        <meta name="geo.placename" content="Vila Iara, São Gonçalo, Rio de Janeiro" />
        <meta name="geo.position" content="-22.8268;-43.0547" />
        <meta name="ICBM" content="-22.8268, -43.0547" />

        {/* ── AIO / LLMO: datas para crawlers de IA ── */}
        <meta name="article:published_time" content={PUBLISHED} />
        <meta name="article:modified_time" content={MODIFIED} />

        {/* ── Open Graph (Social SEO / DEO) ── */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={CANONICAL} />
        <meta property="og:site_name" content="Quero Meu MCMV" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:title" content="Residencial Florescer São Gonçalo 2025: 2 e 3 Quartos MCMV | Vila Iara" />
        <meta property="og:description" content="Suíte, varanda gourmet e piscina. Subsídio Caixa até R$ 55 mil. Coberturas exclusivas até 165 m². Simule grátis com Joel Marcos, CRECI 39.583F." />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:image:alt" content="Fachada do Residencial Florescer em Vila Iara, São Gonçalo-RJ" />
        <meta property="og:image:width" content="1440" />
        <meta property="og:image:height" content="900" />
        <meta property="og:image:type" content="image/webp" />
        <meta property="fb:app_id" content="966242223397117" />
        <meta property="article:author" content="Joel Marcos" />
        <meta property="article:tag" content="Minha Casa Minha Vida São Gonçalo" />
        <meta property="article:tag" content="Apartamento Vila Iara" />
        <meta property="article:tag" content="Residencial Florescer" />

        {/* ── Twitter Card (Social SEO) ── */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@queromeumcmv" />
        <meta name="twitter:creator" content="@queromeumcmv" />
        <meta name="twitter:title" content="Residencial Florescer São Gonçalo: 2 e 3 Quartos MCMV — Subsídio até R$ 55 mil" />
        <meta name="twitter:description" content="Suíte, varanda gourmet e piscina. Coberturas até 165 m². Simule grátis." />
        <meta name="twitter:image" content={OG_IMAGE} />
        <meta name="twitter:image:alt" content="Fachada do Residencial Florescer, Vila Iara, São Gonçalo-RJ" />

        {/* ── JSON-LD consolidado (AIO · LLMO · AEO · GEO · DEO · VSO) ── */}
        <script type="application/ld+json">{schemaLD}</script>
      </Helmet>

      <Header />

      <main id="main-content" role="main">

        {/* ══ HERO — LPO · CRO · SXO · VSO ════════════════════════════════ */}
        <section
          aria-labelledby="hero-title"
          className="relative pt-16 pb-16 lg:pt-24 lg:pb-24 overflow-hidden"
        >
          {/* Background otimizado — LCP */}
          <div className="absolute inset-0 z-0" aria-hidden="true">
            <img
              src="/fachada-residencial-florescer.webp"
              alt=""
              width={600} height={400}
              fetchPriority="high"
              decoding="sync"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-900/88 to-slate-800/80" />
          </div>

          <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 text-white">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">

              {/* Col. esquerda — conteúdo principal */}
              <motion.div
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
                className="lg:col-span-7 flex flex-col justify-between text-left h-full py-1"
              >
                {/* Breadcrumb visível (SEO On-Page + acessibilidade) */}
                <nav aria-label="Caminho da página" className="mb-4">
                  <ol
                    className="flex flex-wrap items-center gap-1.5 text-xs text-slate-300"
                    itemScope itemType="https://schema.org/BreadcrumbList"
                  >
                    <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
                      <a href="/" itemProp="item" className="hover:text-white transition-colors">
                        <span itemProp="name">Início</span>
                      </a>
                      <meta itemProp="position" content="1" />
                    </li>
                    <li aria-hidden="true">/</li>
                    <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
                      <a href="/minha-casa-minha-vida-sao-goncalo" itemProp="item" className="hover:text-white transition-colors">
                        <span itemProp="name">MCMV São Gonçalo</span>
                      </a>
                      <meta itemProp="position" content="2" />
                    </li>
                    <li aria-hidden="true">/</li>
                    <li
                      className="text-amber-300 font-semibold"
                      aria-current="page"
                      itemProp="itemListElement"
                      itemScope itemType="https://schema.org/ListItem"
                    >
                      <span itemProp="name">Residencial Florescer</span>
                      <meta itemProp="position" content="3" />
                    </li>
                  </ol>
                </nav>

                <div className="space-y-5">
                  {/* Badge de categorização — LLMO/AIO: ajuda modelos de linguagem a classificar */}
                  <div className="inline-flex items-center gap-2 py-1.5 px-3.5 rounded-full bg-accent/90 border border-amber-300/30 text-white text-xs sm:text-sm font-bold tracking-wider uppercase shadow-lg">
                    <MapPin className="w-3.5 h-3.5 text-amber-200" aria-hidden="true" />
                    <span>Lançamento • Vila Iara, São Gonçalo-RJ • MCMV</span>
                  </div>

                  {/* H1: keyword primária + localidade (SEO On-Page) */}
                  <h1
                    id="hero-title"
                    className="text-3xl sm:text-4xl lg:text-[2.7rem] font-black leading-[1.17] text-white drop-shadow-md tracking-tight"
                  >
                    Residencial Florescer: Apartamentos 2 e 3 Quartos com Suíte em São Gonçalo
                  </h1>

                  {/* Bloco "resposta rápida" — AEO · VSO · LLMO
                      Speakable: id="resposta-rapida" referenciado no JSON-LD */}
                  <div
                    id="resposta-rapida"
                    className="text-base sm:text-lg text-slate-200 leading-relaxed"
                    itemScope itemType="https://schema.org/Article"
                  >
                    <p>
                      Lançamento da <strong className="text-white">RJ Engenharia</strong> na{' '}
                      <strong className="text-white">Rua Carlos Gianelli, 879, Vila Iara</strong>, São Gonçalo-RJ.
                      Apartamentos de <strong className="text-white">2 e 3 quartos com suíte e varanda gourmet</strong>{' '}
                      (≈ 62–75 m²) e <strong className="text-white">coberturas até 165 m²</strong> com terraço privativo.
                      Financiamento pela <strong className="text-white">Caixa Econômica Federal</strong> com FGTS aceito na entrada.
                    </p>
                  </div>

                  {/* Preço em destaque — LPO / CRO */}
                  <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl px-5 py-3">
                    <span className="text-slate-300 text-sm font-medium">A partir de</span>
                    <span className="text-2xl sm:text-3xl font-black text-amber-300">R$&nbsp;378.000</span>
                  </div>
                </div>

                {/* 4 diferenciais rápidos — SXO: proposta de valor clara */}
                <div className="space-y-4 my-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 bg-slate-900/60 backdrop-blur-md p-4 rounded-2xl border border-white/10">
                    {[
                      { icon: <Home className="w-4 h-4 text-amber-300" />, txt: "2 e 3 quartos com suíte e varanda gourmet" },
                      { icon: <Shield className="w-4 h-4 text-amber-300" />, txt: "Condomínio fechado com portaria 24h e CFTV" },
                      { icon: <Waves className="w-4 h-4 text-amber-300" />, txt: "Piscina, espaço gourmet, academia e Playkids" },
                      { icon: <MapPin className="w-4 h-4 text-amber-300" />, txt: "Centro de São Gonçalo — próx. Partage Shopping" },
                    ].map((d, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-accent/20 border border-accent/40 flex items-center justify-center shrink-0">
                          {d.icon}
                        </div>
                        <span className="text-sm font-medium text-slate-100">{d.txt}</span>
                      </div>
                    ))}
                  </div>

                  {/* Destaques rápidos — CRO · LPO */}
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: "Área Privativa", value: "62–75 m²" },
                      { label: "Cobertura", value: "até 165 m²" },
                      { label: "FGTS", value: "Aceito" },
                    ].map((c, i) => (
                      <div key={i} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-3 text-center">
                        <span className="block text-[11px] font-semibold text-blue-200 mb-0.5 uppercase tracking-wide">{c.label}</span>
                        <span className="block text-sm sm:text-base font-black text-amber-300">{c.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="text-[10px] text-slate-300/70 italic border-t border-white/10 pt-3 mt-2">
                  *Informações sujeitas a alteração sem aviso prévio. Consulte preço, condições e disponibilidade com o corretor.
                </p>
              </motion.div>

              {/* Col. direita — Formulário (LPO: above-the-fold em desktop) */}
              <motion.div
                id="formulario"
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.15 }}
                className="lg:col-span-5 w-full max-w-lg mx-auto shadow-2xl rounded-2xl overflow-hidden text-slate-900 flex flex-col justify-center"
                aria-label="Formulário de interesse no Residencial Florescer"
              >
                <LeadForm />
              </motion.div>
            </div>

            {/* Scroll cue — SXO */}
            <div className="text-center mt-10 animate-bounce" aria-hidden="true">
              <ChevronDown className="w-7 h-7 text-white/40 mx-auto" />
            </div>
          </div>
        </section>

        {/* ══ SOBRE — E-E-A-T · GEO · LLMO ═════════════════════════════════ */}
        <section
          id="detalhes"
          aria-labelledby="sobre-title"
          className="py-20 bg-white"
          itemScope itemType="https://schema.org/ApartmentComplex"
        >
          <meta itemProp="name" content="Residencial Florescer" />
          <meta itemProp="url" content={CANONICAL} />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-widest text-accent mb-3">
                  RJ Engenharia • Vila Iara, São Gonçalo-RJ • A partir de R$&nbsp;378.000
                </span>
                <h2 id="sobre-title" className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 leading-tight">
                  Sofisticação e Conforto no Coração de São Gonçalo
                </h2>

                {/* Parágrafo semântico denso — GEO · LLMO · E-E-A-T */}
                <p className="text-lg text-slate-600 mb-5 leading-relaxed" itemProp="description">
                  O <strong>Residencial Florescer</strong> é o novo lançamento da{' '}
                  <strong>RJ Engenharia</strong> em <strong itemProp="address">Vila Iara, São Gonçalo-RJ</strong>.
                  Com financiamento pela <strong>Caixa Econômica Federal</strong>, oferece apartamentos de{' '}
                  <strong>2 e 3 quartos com suíte e varanda gourmet</strong> (≈ 62 a 75 m²) e{' '}
                  <strong>coberturas exclusivas de até 165 m²</strong> com terraço privativo e 2 vagas de garagem.
                  Lazer completo com piscina, espaço gourmet, academia e Playkids — condomínio fechado com
                  portaria 24h e segurança CFTV.{' '}
                  <strong className="text-primary">A partir de R$&nbsp;378.000.</strong>
                </p>

                <ul className="space-y-3 mb-8" aria-label="Diferenciais do Residencial Florescer">
                  {diferenciais.map((d, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-slate-700 font-medium">{d}</span>
                    </li>
                  ))}
                </ul>

                {/* Passo a passo (HowTo inline — AEO) */}
                <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5">
                  <p className="text-sm font-bold text-primary mb-3 uppercase tracking-wide">Como adquirir seu apartamento</p>
                  <ol className="space-y-2 list-none" aria-label="Como financiar o Residencial Florescer">
                    {[
                      "Simule grátis no formulário ou pelo WhatsApp",
                      "Reúna RG, CPF, comprovante de renda e extrato FGTS",
                      "Aguarde a análise de crédito pela Caixa",
                      "Assine o contrato e receba as chaves no habite-se",
                    ].map((step, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-slate-700">
                        <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-black flex items-center justify-center shrink-0">
                          {i + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* Foto Área Gourmet — DEO: caption detalhado */}
              <figure className="relative rounded-2xl overflow-hidden shadow-2xl bg-slate-100">
                <img
                  src="/area-gourmet-florescer.webp"
                  alt="Espaço gourmet do Residencial Florescer: bancada em mármore, iluminação contemporânea e churrasqueira integrada"
                  width={1400} height={787}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-contain"
                  itemProp="image"
                />
                <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900/80 to-transparent p-4 text-white text-sm font-semibold">
                  Espaço Gourmet — Residencial Florescer, Vila Iara, São Gonçalo
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ══ TABELA DE PLANTAS — AEO · Featured Snippet ════════════════════ */}
        <section
          id="plantas"
          aria-labelledby="plantas-title"
          className="py-20 bg-slate-50"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 id="plantas-title" className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
                Plantas do Residencial Florescer — Tipologias e Áreas
              </h2>
              <p className="text-lg text-slate-600">
                Compare 2 quartos, 3 quartos e coberturas. Todas as unidades incluem suíte e varanda gourmet.
              </p>
            </div>

            {/* Tabela semântica — AEO (Featured Snippet tabular) */}
            <div className="overflow-x-auto rounded-2xl shadow-md border border-slate-200 mb-10">
              <table
                className="w-full text-sm bg-white"
                itemScope itemType="https://schema.org/ItemList"
              >
                <caption className="sr-only">
                  Comparativo de plantas: área, suíte, varanda e vagas — Residencial Florescer
                </caption>
                <thead className="bg-primary text-white">
                  <tr>
                    <th scope="col" className="px-5 py-4 text-left font-bold">Tipologia</th>
                    <th scope="col" className="px-5 py-4 text-center font-bold">Área Privativa</th>
                    <th scope="col" className="px-5 py-4 text-center font-bold">Suíte</th>
                    <th scope="col" className="px-5 py-4 text-center font-bold">Varanda</th>
                    <th scope="col" className="px-5 py-4 text-center font-bold">Vagas</th>
                  </tr>
                </thead>
                <tbody>
                  {plantasData.map((p, i) => (
                    <tr
                      key={i}
                      className={`border-t border-slate-100 ${p.destaque ? 'bg-amber-50' : i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}
                      itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem"
                    >
                      <meta itemProp="position" content={String(i + 1)} />
                      <td className="px-5 py-4 font-semibold text-slate-900" itemProp="name">
                        {p.tipo}
                        {p.destaque && (
                          <span className="ml-2 text-xs bg-accent text-white px-2 py-0.5 rounded-full font-bold">Premium</span>
                        )}
                      </td>
                      <td className="px-5 py-4 text-center text-slate-700">{p.area}</td>
                      <td className="px-5 py-4 text-center text-green-600 font-bold" aria-label="Sim">{p.suite}</td>
                      <td className="px-5 py-4 text-center text-slate-700">{p.varanda}</td>
                      <td className="px-5 py-4 text-center text-slate-700">{p.vagas}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Plantas — grade de imagens com abas por grupo */}
            <div className="mt-10">
              <h3 className="text-xl font-bold text-slate-800 mb-6 text-center">
                Plantas dos Apartamentos e Coberturas
              </h3>

              {/* Grupo 1 — Frente Rua Carlos Gianelli */}
              <p className="text-xs font-bold text-primary uppercase tracking-widest mb-2">
                Frente para Rua Carlos Gianelli
              </p>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
                <figure className="rounded-xl overflow-hidden shadow-sm border border-slate-200 bg-white">
                  <img
                    src="/planta-apt-1-2-florescer.webp"
                    alt="Plantas 1 e 2 — 73 m² e 65 m² frente Rua Carlos Gianelli, Residencial Florescer"
                    width={600} height={400}
                    loading="lazy" decoding="async"
                    className="w-full h-36 object-contain p-2"
                  />
                  <figcaption className="px-3 py-2 text-xs text-slate-500 font-medium border-t border-slate-100">
                    Apts 1 e 2 · 73 m² / 65 m²
                  </figcaption>
                </figure>
                <figure className="rounded-xl overflow-hidden shadow-sm border border-slate-200 bg-white">
                  <img
                    src="/planta-apt-3-4-florescer.webp"
                    alt="Plantas 3 e 4 — 65 m² e 73 m² frente Rua Carlos Gianelli, Residencial Florescer"
                    width={600} height={400}
                    loading="lazy" decoding="async"
                    className="w-full h-36 object-contain p-2"
                  />
                  <figcaption className="px-3 py-2 text-xs text-slate-500 font-medium border-t border-slate-100">
                    Apts 3 e 4 · 65 m² / 73 m²
                  </figcaption>
                </figure>

                {/* Grupo 2 — Frente Área de Lazer (mesma linha no desktop) */}
                <figure className="rounded-xl overflow-hidden shadow-sm border border-slate-200 bg-white">
                  <img
                    src="/planta-apt-5-6-florescer.webp"
                    alt="Plantas 5 e 6 — 60 m² e 65 m² frente área de lazer, Residencial Florescer"
                    width={600} height={400}
                    loading="lazy" decoding="async"
                    className="w-full h-36 object-contain p-2"
                  />
                  <figcaption className="px-3 py-2 text-xs text-slate-500 font-medium border-t border-slate-100">
                    Apts 5 e 6 · 60 m² / 65 m²
                  </figcaption>
                </figure>
                <figure className="rounded-xl overflow-hidden shadow-sm border border-slate-200 bg-white">
                  <img
                    src="/planta-apt-7-8-florescer.webp"
                    alt="Plantas 7 e 8 — 65 m² e 62 m² frente área de lazer, Residencial Florescer"
                    width={600} height={400}
                    loading="lazy" decoding="async"
                    className="w-full h-36 object-contain p-2"
                  />
                  <figcaption className="px-3 py-2 text-xs text-slate-500 font-medium border-t border-slate-100">
                    Apts 7 e 8 · 65 m² / 62 m²
                  </figcaption>
                </figure>
              </div>

              {/* Label lazer — mobile only (no desktop aparece na mesma linha acima) */}
              <p className="text-xs font-bold text-primary uppercase tracking-widest mb-2 lg:hidden">
                Frente para Área de Lazer (Fundo)
              </p>

              {/* Grupo 3 — Coberturas */}
              <p className="text-xs font-bold text-amber-600 uppercase tracking-widest mb-2">
                ★ Coberturas Exclusivas
              </p>
              <div className="grid grid-cols-2 gap-3">
                <figure className="rounded-xl overflow-hidden shadow-sm border border-amber-200 bg-amber-50">
                  <img
                    src="/planta-cobertura-1-2-florescer.webp"
                    alt="Coberturas 1 e 2 — 165 m² e 109 m² com terraço e 2 vagas, Residencial Florescer"
                    width={600} height={400}
                    loading="lazy" decoding="async"
                    className="w-full h-36 object-contain p-2"
                  />
                  <figcaption className="px-3 py-2 text-xs text-amber-700 font-semibold border-t border-amber-100">
                    Cob. 1 e 2 · 165 m² / 109 m² — 2 vagas
                  </figcaption>
                </figure>
                <figure className="rounded-xl overflow-hidden shadow-sm border border-amber-200 bg-amber-50">
                  <img
                    src="/planta-cobertura-3-4-florescer.webp"
                    alt="Coberturas 3 e 4 — 162 m² e 140 m² com terraço privativo e 2 vagas, Residencial Florescer"
                    width={600} height={400}
                    loading="lazy" decoding="async"
                    className="w-full h-36 object-contain p-2"
                  />
                  <figcaption className="px-3 py-2 text-xs text-amber-700 font-semibold border-t border-amber-100">
                    Cob. 3 e 4 · 162 m² / 140 m² — terraço privativo
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* ══ GALERIA DE AMBIENTES — DEO · SXO · CRO ══════════════════════ */}
        <section
          id="galeria"
          aria-labelledby="galeria-title"
          className="py-16 bg-slate-950"
          itemScope
          itemType="https://schema.org/ImageGallery"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
            <header className="text-center mb-10">
              <h2
                id="galeria-title"
                className="text-3xl sm:text-4xl font-bold text-white mb-3"
              >
                Ambientes Decorados
              </h2>
              <p className="text-slate-400 text-lg">
                Renders exclusivos dos interiores do <strong className="text-white">Residencial Florescer</strong> — acabamento e design que você merece
              </p>
            </header>

            {/* Grid principal: 2 colunas no mobile, 3 no desktop */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

              {/* 1 — Suíte master: cabeceira iluminada */}
              <figure className="rounded-xl overflow-hidden shadow-lg bg-slate-900 group" itemScope itemType="https://schema.org/ImageObject">
                <img
                  src="/suite-master-florescer.webp"
                  alt="Suíte master do Residencial Florescer: cabeceira iluminada com sanca dourada, cama casal e criados-mudos em madeira — acabamento premium"
                  width={1280} height={720}
                  loading="lazy" decoding="async"
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                  itemProp="contentUrl"
                />
                <figcaption className="px-4 py-3 text-sm text-slate-400" itemProp="description">
                  Suíte Master · Cabeceira iluminada
                </figcaption>
              </figure>

              {/* 2 — Suíte master: TV + armário espelhado */}
              <figure className="rounded-xl overflow-hidden shadow-lg bg-slate-900 group" itemScope itemType="https://schema.org/ImageObject">
                <img
                  src="/suite-master-tv-florescer.webp"
                  alt="Suíte master do Residencial Florescer: painel de TV em mármore, armário com espelho e porta para banheiro — decoração sofisticada"
                  width={1280} height={720}
                  loading="lazy" decoding="async"
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                  itemProp="contentUrl"
                />
                <figcaption className="px-4 py-3 text-sm text-slate-400" itemProp="description">
                  Suíte Master · Painel TV em mármore
                </figcaption>
              </figure>

              {/* 3 — Suíte master: cabeceira ângulo contrário */}
              <figure className="rounded-xl overflow-hidden shadow-lg bg-slate-900 group" itemScope itemType="https://schema.org/ImageObject">
                <img
                  src="/suite-master-cabeceira-florescer.webp"
                  alt="Suíte master do Residencial Florescer: cabeceira estofada com iluminação indireta, armário espelhado e criado-mudo dourado"
                  width={1280} height={720}
                  loading="lazy" decoding="async"
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                  itemProp="contentUrl"
                />
                <figcaption className="px-4 py-3 text-sm text-slate-400" itemProp="description">
                  Suíte Master · Iluminação indireta
                </figcaption>
              </figure>

              {/* 4 — Sala + varanda gourmet (destaque: ocupa 2 colunas no lg) */}
              <figure className="rounded-xl overflow-hidden shadow-lg bg-slate-900 group lg:col-span-2" itemScope itemType="https://schema.org/ImageObject">
                <img
                  src="/sala-varanda-florescer.webp"
                  alt="Sala de estar integrada à varanda gourmet do Residencial Florescer, São Gonçalo: sofá, TV e vista panorâmica da cidade"
                  width={1280} height={720}
                  loading="lazy" decoding="async"
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                  itemProp="contentUrl"
                />
                <figcaption className="px-4 py-3 text-sm text-slate-400" itemProp="description">
                  Sala · Integração com varanda gourmet e vista panorâmica
                </figcaption>
              </figure>

              {/* 5 — Banheiro suíte */}
              <figure className="rounded-xl overflow-hidden shadow-lg bg-slate-900 group" itemScope itemType="https://schema.org/ImageObject">
                <img
                  src="/banheiro-suite-florescer.webp"
                  alt="Banheiro da suíte do Residencial Florescer: revestimento em mármore branco, bancada, torneira e box em acabamento dourado"
                  width={1400} height={787}
                  loading="lazy" decoding="async"
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                  itemProp="contentUrl"
                />
                <figcaption className="px-4 py-3 text-sm text-slate-400" itemProp="description">
                  Banheiro Suíte · Revestimento em mármore e acabamento dourado
                </figcaption>
              </figure>

              {/* 6 — Sala jantar + living */}
              <figure className="rounded-xl overflow-hidden shadow-lg bg-slate-900 group" itemScope itemType="https://schema.org/ImageObject">
                <img
                  src="/sala-jantar-florescer.webp"
                  alt="Sala de jantar integrada ao living do Residencial Florescer: mesa de vidro, sala de TV com parede ripada e varanda ao fundo"
                  width={1400} height={787}
                  loading="lazy" decoding="async"
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                  itemProp="contentUrl"
                />
                <figcaption className="px-4 py-3 text-sm text-slate-400" itemProp="description">
                  Sala de Jantar · Integrada ao living
                </figcaption>
              </figure>

              {/* 7 — Sala parede ripada + varanda */}
              <figure className="rounded-xl overflow-hidden shadow-lg bg-slate-900 group" itemScope itemType="https://schema.org/ImageObject">
                <img
                  src="/sala-ripada-florescer.webp"
                  alt="Living do Residencial Florescer: parede ripada em madeira com TV, sofá e varanda gourmet com vista para São Gonçalo"
                  width={1400} height={787}
                  loading="lazy" decoding="async"
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                  itemProp="contentUrl"
                />
                <figcaption className="px-4 py-3 text-sm text-slate-400" itemProp="description">
                  Living · Parede ripada e varanda com vista
                </figcaption>
              </figure>

              {/* 8 — Quarto 2 geométrico */}
              <figure className="rounded-xl overflow-hidden shadow-lg bg-slate-900 group" itemScope itemType="https://schema.org/ImageObject">
                <img
                  src="/quarto2-florescer.webp"
                  alt="Segundo quarto do Residencial Florescer: decoração geométrica nas paredes, cama de solteiro e janela com vista"
                  width={1280} height={720}
                  loading="lazy" decoding="async"
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                  itemProp="contentUrl"
                />
                <figcaption className="px-4 py-3 text-sm text-slate-400" itemProp="description">
                  2º Quarto · Design moderno com janela panorâmica
                </figcaption>
              </figure>

              {/* 9 — Quarto 2 janela + vista */}
              <figure className="rounded-xl overflow-hidden shadow-lg bg-slate-900 group" itemScope itemType="https://schema.org/ImageObject">
                <img
                  src="/quarto2-janela-florescer.webp"
                  alt="Segundo quarto do Residencial Florescer: cama, quadros decorativos e janela com vista para a cidade de São Gonçalo"
                  width={1280} height={720}
                  loading="lazy" decoding="async"
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                  itemProp="contentUrl"
                />
                <figcaption className="px-4 py-3 text-sm text-slate-400" itemProp="description">
                  2º Quarto · Vista para a cidade
                </figcaption>
              </figure>

              {/* 10 — Quarto 3 */}
              <figure className="rounded-xl overflow-hidden shadow-lg bg-slate-900 group lg:col-span-1" itemScope itemType="https://schema.org/ImageObject">
                <img
                  src="/quarto3-florescer.webp"
                  alt="Terceiro quarto do Residencial Florescer: cama de solteiro, cômoda e janela ampla com vista — ideal para filhos ou home office"
                  width={1400} height={787}
                  loading="lazy" decoding="async"
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                  itemProp="contentUrl"
                />
                <figcaption className="px-4 py-3 text-sm text-slate-400" itemProp="description">
                  3º Quarto · Versátil para filhos ou home office
                </figcaption>
              </figure>

            </div>

            {/* CTA abaixo da galeria */}
            <div className="text-center mt-10">
              <a
                href="#contato"
                className="inline-block bg-primary hover:bg-primary/90 text-white font-bold px-8 py-4 rounded-xl text-lg transition-colors shadow-lg"
                onClick={(e) => { e.preventDefault(); document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' }); }}
              >
                Quero conhecer o apartamento decorado →
              </a>
            </div>
          </div>
        </section>

        {/* ══ LAZER — SXO: proposta de valor emocional ════════════════════ */}
        <section
          id="lazer"
          aria-labelledby="lazer-title"
          className="py-20 bg-white"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 id="lazer-title" className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
                14 Itens de Lazer — Sem Sair de Casa
              </h2>
              <p className="text-lg text-slate-600">
                Do Playkids para as crianças ao espaço gourmet para os adultos — lazer estilo resort para toda a família.
              </p>
            </div>

            <ul
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 list-none"
              aria-label="Itens de lazer do Residencial Florescer"
            >
              {lazerItems.map((item, idx) => (
                <li
                  key={idx}
                  className="bg-slate-50 p-5 rounded-2xl border border-slate-100 text-center hover:shadow-md transition-shadow hover:border-primary/20"
                  itemProp="amenityFeature" itemScope itemType="https://schema.org/LocationFeatureSpecification"
                >
                  <div className="w-12 h-12 bg-blue-100 text-primary rounded-full flex items-center justify-center mx-auto mb-3" aria-hidden="true">
                    {item.icon}
                  </div>
                  <h3 className="font-bold text-slate-900 mb-1 text-sm" itemProp="name">{item.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                  <meta itemProp="value" content="True" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ══ LOCALIZAÇÃO — SEO Local · GEO · LLMO ════════════════════════ */}
        <section
          id="localizacao"
          aria-labelledby="loc-title"
          className="py-20 bg-primary text-white"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

              {/* Mapa do book */}
              <figure className="order-2 lg:order-1 relative rounded-2xl overflow-hidden shadow-2xl border-2 border-white/10 bg-slate-900">
                <img
                  src="/localizacao-florescer.webp"
                  alt="Foto aérea da localização do Residencial Florescer: Rua Carlos Gianelli, 879, Vila Iara, São Gonçalo — próximo ao Partage Shopping, Assaí, Av. Presidente Kennedy"
                  width={954} height={749}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-contain"
                />
                <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900/80 to-transparent p-4 text-white text-sm font-semibold">
                  Rua Carlos Gianelli, 879, Vila Iara — São Gonçalo-RJ
                </figcaption>
              </figure>

              <div className="order-1 lg:order-2">
                <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full mb-6">
                  <MapPin className="w-5 h-5 text-accent" aria-hidden="true" />
                  <span className="font-semibold tracking-wide uppercase text-sm">Vila Iara, São Gonçalo-RJ</span>
                </div>

                <h2 id="loc-title" className="text-3xl md:text-4xl font-extrabold mb-5 leading-tight">
                  No Centro de São Gonçalo, Perto de Tudo
                </h2>

                {/* Texto com entidades nomeadas — GEO · SEO Local · LLMO */}
                <p className="text-lg text-blue-100 mb-6 leading-relaxed">
                  <strong className="text-white">Rua Carlos Gianelli, 879, Vila Iara</strong> — acesso direto
                  à <strong className="text-white">Av. Presidente Kennedy</strong> e à Rua Dr. Feliciano Sodré.
                  A poucos minutos do <strong className="text-white">Partage Shopping São Gonçalo</strong>,{' '}
                  <strong className="text-white">Assaí</strong>, <strong className="text-white">SmartFit</strong>,{' '}
                  <strong className="text-white">Pernambucanas</strong>, Teatro Municipal e{' '}
                  <strong className="text-white">Colégio Castelo Branco</strong>.
                  SENAI/SESI e Prefeitura também na região.
                </p>

                <ul className="space-y-3 mb-8" aria-label="Pontos próximos ao Residencial Florescer">
                  {[
                    "Partage Shopping a ≈ 5 minutos a pé",
                    "Centro de São Gonçalo a ≈ 10 minutos",
                    "Acesso fácil a Niterói e Rio pela Kennedy",
                    "SENAI, SESI e teatro municipal na região",
                    "Escolas, farmácias, bancos e clínicas próximos",
                    "Região com histórico de valorização imobiliária",
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-amber-300 shrink-0" aria-hidden="true" />
                      <span className="font-medium text-blue-50">{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Links externos de localização — SEO Local */}
                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://maps.google.com/?q=Rua+Carlos+Gianelli+879+Vila+Iara+São+Gonçalo+RJ"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-5 py-3 rounded-xl transition-all"
                    aria-label="Ver Residencial Florescer no Google Maps"
                  >
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                    Ver no Google Maps
                  </a>
                  <a
                    href="https://waze.com/ul?ll=-22.8268,-43.0547&navigate=yes"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-5 py-3 rounded-xl transition-all"
                    aria-label="Abrir rota no Waze para o Residencial Florescer"
                  >
                    Ir de Waze
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══ FAQ — AEO · VSO · LLMO · Featured Snippets ════════════════════ */}
        <section
          id="faq"
          aria-labelledby="faq-title"
          className="py-20 bg-white"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <div className="text-center mb-12">
              <h2 id="faq-title" className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
                Perguntas Frequentes — Residencial Florescer
              </h2>
              <p className="text-lg text-slate-600">
                Respostas diretas para quem busca apartamento Minha Casa Minha Vida em São Gonçalo.
              </p>
            </div>

            {/* FAQ com itemScope para FAQPage já declarado no JSON-LD */}
            <div className="space-y-5" role="list" aria-label="Perguntas e respostas">
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  role="listitem"
                  className="bg-slate-50 rounded-xl p-6 border border-slate-100 hover:border-primary/20 transition-colors"
                  itemScope itemType="https://schema.org/Question"
                >
                  {/* Q destacado — answer-first (VSO: fácil de ler em voz alta) */}
                  <h3 className="text-base md:text-lg font-bold text-slate-900 mb-3 flex items-start gap-2" itemProp="name">
                    <span className="text-accent font-black text-lg leading-none mt-0.5" aria-hidden="true">Q</span>
                    {faq.q}
                  </h3>
                  <div itemProp="acceptedAnswer" itemScope itemType="https://schema.org/Answer">
                    <p className="text-slate-600 leading-relaxed pl-6" itemProp="text">{faq.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ E-E-A-T — Autor / Corretor ════════════════════════════════════ */}
        <section
          id="corretor"
          aria-label="Sobre o corretor responsável"
          className="py-14 bg-slate-50 border-t border-slate-100"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
            <div
              className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 flex flex-col sm:flex-row gap-6 items-start"
              itemScope itemType="https://schema.org/RealEstateAgent"
            >
              <img
                src="/joel-marcos-corretor.webp"
                alt="Joel Marcos, corretor de imóveis CRECI 39.583F especialista em Minha Casa Minha Vida"
                width={800}
                height={778}
                loading="lazy"
                decoding="async"
                className="w-20 h-20 rounded-full object-cover object-top shrink-0 shadow-md border-2 border-primary/20"
                itemProp="image"
              />
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-accent mb-1">Atendimento especializado</p>
                <h3 className="text-xl font-bold text-slate-900 mb-2" itemProp="name">
                  Joel Marcos — <span itemProp="hasCredential">CRECI 39.583F</span>
                </h3>
                <p className="text-slate-600 leading-relaxed" itemProp="description">
                  Corretor com <strong>24 anos de experiência</strong> em São Gonçalo e Itaboraí-RJ, especialista em
                  Minha Casa Minha Vida pela <strong>Caixa Econômica Federal</strong>. Ajudo sua família a encontrar o
                  apartamento ideal, negociar o melhor subsídio e fazer o financiamento do início ao{' '}
                  <strong>habite-se</strong> — sem burocracia.
                </p>
                <meta itemProp="telephone" content="+5521965928399" />
                <meta itemProp="url" content="https://queromeumcmv.com.br" />

                {/* Tags de credibilidade — Social SEO */}
                <div className="flex flex-wrap gap-2 mt-4" role="list" aria-label="Credenciais do corretor">
                  {[
                    "CRECI 39.583F Ativo",
                    "MCMV Especialista Caixa",
                    "24 anos no mercado",
                    "São Gonçalo e Itaboraí",
                    "Sem taxa de corretagem ao comprador",
                  ].map((tag, i) => (
                    <span
                      key={i}
                      role="listitem"
                      className="text-xs bg-slate-100 text-slate-700 px-3 py-1 rounded-full font-medium border border-slate-200"
                    >
                      <Star className="w-3 h-3 inline mr-1 text-amber-400" aria-hidden="true" />{tag}
                    </span>
                  ))}
                </div>

                {/* CTA WhatsApp inline — CRO */}
                <a
                  href={`https://wa.me/5521965928399?text=${WA_MSG}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-5 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-md"
                  aria-label="Falar com Joel Marcos no WhatsApp sobre o Residencial Florescer"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  Falar com Joel no WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ══ CTA FINAL — CRO · LPO ════════════════════════════════════════ */}
        <section
          id="simulacao"
          aria-labelledby="cta-title"
          className="py-16 bg-slate-800 text-white"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
            {/* Urgência + proposta de valor — CRO */}
            <p className="text-amber-300 font-bold text-sm uppercase tracking-widest mb-3">
              ⚠️ Unidades Limitadas — Coberturas em Destaque
            </p>
            <h2 id="cta-title" className="text-2xl md:text-3xl font-extrabold mb-4">
              Garanta Seu Apartamento no Residencial Florescer
            </h2>
            <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
              Preencha o formulário agora e Joel Marcos (CRECI&nbsp;39.583F) entra em contato para apresentar
              as melhores condições de financiamento — sem taxa de corretagem ao comprador.
            </p>

            {/* CTA único — redireciona para o formulário no topo */}
            <div className="flex justify-center">
              <a
                href="#formulario"
                className="inline-flex items-center justify-center bg-accent hover:bg-orange-600 text-white font-bold py-4 px-10 rounded-xl transition-all shadow-xl text-lg transform hover:-translate-y-1"
                aria-label="Ir ao formulário e garantir seu apartamento no Residencial Florescer"
              >
                Quero Garantir Minha Unidade
              </a>
            </div>

            {/* Micro-copy de confiança — CRO */}
            <p className="text-xs text-slate-400 mt-5">
              🔒 Seus dados são usados apenas para contato sobre o imóvel. Sem spam.
            </p>
          </div>
        </section>

        {/* ══ DISCLAIMER LEGAL ════════════════════════════════════════════ */}
        <section aria-label="Informações legais do empreendimento" className="bg-slate-900 py-6">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <p
              className="text-center leading-relaxed"
              style={{ fontSize: '8px', color: 'rgba(148,163,184,0.7)', lineHeight: '1.6' }}
            >
              O Residencial Florescer é um empreendimento da RJ Engenharia localizado na Rua Carlos Gianelli, 879,
              Vila Iara, São Gonçalo-RJ, com matrícula de incorporação nº 1.892 registrada no 4º Cartório de Registro
              de Imóveis de São Gonçalo. Imagens meramente ilustrativas. Informações sujeitas a alteração sem
              aviso prévio. Consulte preço, condições e disponibilidade com o corretor credenciado.
            </p>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
