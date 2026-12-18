import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BedDouble,
  CheckCircle2,
  ChevronDown,
  FileText,
  Flame,
  Home,
  KeyRound,
  MapPin,
  Route,
  ShieldCheck,
  ShoppingCart,
  ShowerHead,
  TreePine,
} from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import LeadForm from '../components/LeadForm';
import SeoHead from '../components/SeoHead';
import ResponsivePicture from '../components/ResponsivePicture';
import { CASA_PACHECO_IMAGES } from '../data/casaPachecoImages';
import {
  CP_AVISO_MOVEIS,
  CP_AVISO_PRECO,
  CP_DATA_CONFERENCIA,
  CP_DESCRIPTION,
  CP_EMPREENDIMENTO,
  CP_ENDERECO,
  CP_FORM_NAME,
  CP_H1,
  CP_OG_IMAGE,
  CP_PATH,
  CP_PRECO_TEXTO,
  CP_TITLE,
  FAQ_CP,
} from '../data/casaPachecoSG';

const CANONICAL = `https://queromeumcmv.com.br${CP_PATH}`;
const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Estrada+S%C3%A3o+Pedro%2C+Pacheco%2C+S%C3%A3o+Gon%C3%A7alo%2C+RJ';

/** Imagem da casa (manifesto gerado por scripts/optimize-empreendimento-images.mjs). */
function Foto({
  name,
  alt,
  sizes,
  className,
  priority = false,
}: {
  name: keyof typeof CASA_PACHECO_IMAGES;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <ResponsivePicture
      name={name}
      alt={alt}
      sizes={sizes}
      priority={priority}
      className={className}
      manifest={CASA_PACHECO_IMAGES}
      folder="casa-pacheco-sg"
    />
  );
}

/** Interação de CTA (não é conversão: a conversão só é contada em /obrigado). Sem dados pessoais. */
function trackCta(location: string) {
  try {
    (window as any).dataLayer = (window as any).dataLayer || [];
    (window as any).dataLayer.push({
      event: 'cta_click',
      cta_location: location,
      page: CP_PATH,
      empreendimento: CP_EMPREENDIMENTO,
    });
  } catch (_) {
    /* analytics nunca deve quebrar a página */
  }
}

// Esconde o botão flutuante global de WhatsApp na primeira dobra (regra da campanha) e o
// sobe quando a barra fixa de CTA do celular aparece. Ajuste restrito a esta página.
const PAGE_CSS = `
body.qm-hero-visible a[aria-label="Falar com Joel no WhatsApp"]{display:none!important}
@media (max-width:767px){body.qm-sticky-on a[aria-label="Falar com Joel no WhatsApp"]{bottom:4.75rem!important}}
`;

const RESUMO: Array<{ rotulo: string; valor: string }> = [
  { rotulo: 'Imóvel', valor: 'Casa linear, pronta para morar' },
  { rotulo: 'Cômodos', valor: '2 quartos bem ventilados e 1 banheiro social' },
  { rotulo: 'Onde fica', valor: 'Condomínio na Estrada São Pedro, Pacheco, São Gonçalo (RJ)' },
  { rotulo: 'Área gourmet', valor: 'Corredor lateral coberto, com churrasqueira de tijolinho' },
  { rotulo: 'Fica na venda', valor: 'Itens fixos e embutidos; móveis das fotos não' },
  { rotulo: 'Valor de venda', valor: `${CP_PRECO_TEXTO}*` },
];

const DIFERENCIAIS = [
  {
    icon: BedDouble,
    titulo: '2 quartos bem ventilados',
    texto: 'Um para o casal e outro para os filhos, para visitas ou para o seu home office.',
  },
  {
    icon: ShowerHead,
    titulo: 'Banheiro modernizado',
    texto: 'Revestimento até o teto, box de vidro fumê e gabinete com espelho: nada para reformar no dia da mudança.',
  },
  {
    icon: Flame,
    titulo: 'Área gourmet com churrasqueira',
    texto: 'Um espaço coberto para o churrasco do fim de semana com a família e os amigos.',
  },
  {
    icon: ShieldCheck,
    titulo: 'Casa fechada e protegida',
    texto: 'Varanda frontal gradeada com portão, grades nas janelas e na porta principal e arandelas externas.',
  },
];

const FICHA = [
  '2 quartos bem ventilados e 1 banheiro social',
  'Janelas e porta principal protegidas com grades de ferro, arandelas externas instaladas e rua interna do condomínio asfaltada',
  'Corredor lateral coberto com telhado colonial, churrasqueira de tijolinho à vista e bancadas de apoio em granito',
  'Gabinete fechado em alumínio sob a bancada e pia e tanque de apoio na área gourmet',
  'Varanda frontal gradeada, com portão de acesso em alumínio e policarbonato',
  'Piso cerâmico antiderrapante na área externa (frente e corredores laterais) e paredes parcialmente revestidas com cerâmica',
];

const PASSOS = [
  { icon: FileText, t: 'Envie seus dados', d: 'Responda ao formulário em menos de 1 minuto.' },
  { icon: Home, t: 'Agende a visita', d: 'O corretor combina o dia e o horário para você conhecer a casa.' },
  { icon: KeyRound, t: 'Defina como pagar', d: 'Com financiamento ou recursos próprios, ele simula e orienta o caminho.' },
  { icon: CheckCircle2, t: 'Documentos e escritura', d: 'Você reúne a documentação e acompanha o ITBI, a escritura e o registro.' },
];

export default function CasaVendaPachecoSG() {
  const [stickyOn, setStickyOn] = useState(false);

  useEffect(() => {
    const hero = document.getElementById('topo-casa');
    const form = document.getElementById('formulario');
    if (!hero || !form || typeof IntersectionObserver === 'undefined') return;

    document.body.classList.add('qm-hero-visible');

    const heroObs = new IntersectionObserver(([e]) => {
      document.body.classList.toggle('qm-hero-visible', e.isIntersecting);
    });
    heroObs.observe(hero);

    // Barra fixa só aparece depois que o formulário saiu da tela por cima (rolou para baixo)
    const formObs = new IntersectionObserver(([e]) => {
      const show = !e.isIntersecting && e.boundingClientRect.top < 0;
      setStickyOn(show);
      document.body.classList.toggle('qm-sticky-on', show);
    });
    formObs.observe(form);

    return () => {
      heroObs.disconnect();
      formObs.disconnect();
      document.body.classList.remove('qm-hero-visible', 'qm-sticky-on');
    };
  }, []);

  const cta =
    'inline-flex items-center justify-center gap-2 bg-accent-dark hover:bg-orange-900 text-white font-bold rounded-xl focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-amber-400 transition-colors';

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-accent selection:text-white">
      <Helmet>
        <title>{CP_TITLE}</title>
        <meta name="description" content={CP_DESCRIPTION} />
        <link rel="canonical" href={CANONICAL} />
        <meta property="og:site_name" content="Quero Meu MCMV" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={CANONICAL} />
        <meta property="og:title" content={CP_TITLE} />
        <meta property="og:description" content={CP_DESCRIPTION} />
        <meta property="og:image:alt" content="Fachada verde da casa de 2 quartos à venda no Pacheco, em São Gonçalo, com varanda gradeada" />
        <meta name="twitter:title" content={CP_TITLE} />
        <meta name="twitter:description" content={CP_DESCRIPTION} />
        <style>{PAGE_CSS}</style>
      </Helmet>
      <SeoHead ogImage={CP_OG_IMAGE} placename="São Gonçalo" />

      <Header />

      <main id="main-content" className="flex-grow bg-slate-50">
        {/* ───────── 1ª DOBRA ───────── */}
        <section id="topo-casa" className="relative overflow-hidden bg-primary-dark text-white" aria-labelledby="titulo-principal">
          <Foto
            name="fachada-hero"
            alt="Fachada verde da casa de 2 quartos à venda no Pacheco, em São Gonçalo, com varanda frontal gradeada e telhado colonial"
            sizes="(min-width: 1024px) 100vw, 360px"
            priority
            className="max-lg:hidden absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/95 via-primary-dark/75 to-primary-dark/25 max-lg:bg-primary-dark/80" aria-hidden="true" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 md:py-12 grid lg:grid-cols-2 gap-x-12 gap-y-5 md:gap-y-6 lg:items-center">
            <div className="order-1 lg:col-start-1 lg:row-start-1">
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-wide text-orange-300 mb-2 sm:mb-3">
                <span className="sm:hidden">Pacheco · São Gonçalo-RJ</span>
                <span className="hidden sm:inline">Casa à venda no Pacheco, São Gonçalo-RJ · CRECI 39.583F</span>
              </p>
              <h1 id="titulo-principal" className="text-[1.65rem] sm:text-4xl lg:text-[2.6rem] font-extrabold leading-tight tracking-tight">
                {CP_H1}
              </h1>
              <p className="mt-3 sm:mt-4 text-base sm:text-lg text-blue-100 leading-snug sm:leading-relaxed">
                <span className="sm:hidden">Pronta para morar, em condomínio com rua interna asfaltada.</span>
                <span className="hidden sm:inline">
                  Pronta para morar, em condomínio tranquilo, com rua interna asfaltada. Agende sua visita e conheça a casa.
                </span>
              </p>
              <ul className="mt-3 sm:mt-5 space-y-2 sm:space-y-2.5 text-sm sm:text-base">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-orange-300 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span>2 quartos e <strong>banheiro modernizado</strong></span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-orange-300 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Área gourmet com churrasqueira de tijolinho</span>
                </li>
                <li className="hidden sm:flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-orange-300 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Varanda frontal e casa protegida por grades</span>
                </li>
              </ul>
              <div className="mt-3 sm:mt-5">
                <p className="text-sm text-blue-100">Valor de venda</p>
                <p className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                  {CP_PRECO_TEXTO}
                  <span className="text-orange-300">*</span>
                </p>
                <p className="mt-1 text-xs leading-snug text-blue-100 max-w-md">{CP_AVISO_PRECO}</p>
              </div>
            </div>

            <div id="formulario" className="order-2 lg:col-start-2 lg:row-start-1 scroll-mt-24 text-slate-900">
              <LeadForm
                confirmarGravacao
                empreendimento={CP_EMPREENDIMENTO}
                cidadeFixa="São Gonçalo"
                quartosInicial="2 quartos"
                unidadeInteresse="Casa de 2 quartos com área gourmet — Pacheco"
                formName={CP_FORM_NAME}
                titulo="Agende sua visita à casa"
                subtitulo="Leva menos de 1 minuto. O corretor retorna para combinar a visita e tirar suas dúvidas."
                textoBotao="Quero agendar minha visita"
              />
              <p className="mt-3 text-xs text-blue-200 text-center">
                Atendimento gratuito e sem compromisso. Aprovação de crédito e condições dependem da análise do banco.
              </p>

              <div className="hidden lg:block mt-6 rounded-2xl border border-white/20 bg-primary-dark/85 backdrop-blur-sm p-7 text-white">
                <h2 className="text-lg font-bold">O que acontece depois que você envia</h2>
                <ol className="mt-4 space-y-4 text-base text-blue-100">
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-orange-300 text-xs font-bold text-slate-900" aria-hidden="true">1</span>
                    <span>O corretor recebe seu contato e confirma que a casa continua disponível.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-orange-300 text-xs font-bold text-slate-900" aria-hidden="true">2</span>
                    <span>Vocês combinam o dia e o horário da visita.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-orange-300 text-xs font-bold text-slate-900" aria-hidden="true">3</span>
                    <span>Se fizer sentido, ele simula o financiamento e orienta os documentos.</span>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* ───────── RESUMO (resposta rápida) ───────── */}
        <section id="resumo" className="py-12 md:py-16" aria-labelledby="titulo-resumo">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-5 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-2">
              <h2 id="titulo-resumo" className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
                A casa do Pacheco em resumo
              </h2>
              <p className="mt-3 text-slate-700 leading-relaxed">
                Antes de agendar, veja o essencial: o imóvel, o que fica na venda e o valor.
              </p>
              <p className="mt-3 text-xs text-slate-600">{CP_AVISO_PRECO}</p>
              <a href="#formulario" onClick={() => trackCta('resumo')} className={`${cta} mt-6 px-6 py-3.5`}>
                Quero agendar minha visita <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
            <dl className="lg:col-span-3 grid sm:grid-cols-2 gap-3">
              {RESUMO.map((r) => (
                <div key={r.rotulo} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-slate-600">{r.rotulo}</dt>
                  <dd className="mt-1 font-bold text-slate-900 leading-snug">{r.valor}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ───────── A CASA ───────── */}
        <section id="a-casa" className="py-12 md:py-16 bg-white" aria-labelledby="titulo-casa">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="titulo-casa" className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              Uma casa pronta para a rotina da sua família
            </h2>
            <p className="mt-3 text-slate-700 leading-relaxed max-w-3xl">
              Sala, cozinha, dois quartos e um banheiro moderno, mais um corredor gourmet para receber.
            </p>

            <ul className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {DIFERENCIAIS.map(({ icon: Icon, titulo, texto }) => (
                <li key={titulo} className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <Icon className="w-7 h-7 text-accent-dark" aria-hidden="true" />
                  <h3 className="mt-3 font-bold text-slate-900">{titulo}</h3>
                  <p className="mt-1 text-sm text-slate-700 leading-relaxed">{texto}</p>
                </li>
              ))}
            </ul>

            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { name: 'sala-estar' as const, alt: 'Sala de estar da casa no Pacheco, com sofá, poltrona e janela de vidro canelado', cap: 'Sala de estar' },
                { name: 'sala-jantar' as const, alt: 'Sala de jantar integrada da casa no Pacheco, com parede laranja e acesso à cozinha', cap: 'Sala de jantar integrada' },
                { name: 'cozinha' as const, alt: 'Cozinha da casa no Pacheco, com bancada de granito, fogão e parede em revestimento de pedra', cap: 'Cozinha' },
                { name: 'cozinha-quintal' as const, alt: 'Cozinha da casa no Pacheco com saída para a área externa e janela com cortina de renda', cap: 'Cozinha com saída para a área externa' },
                { name: 'quarto-1' as const, alt: 'Quarto de casal da casa no Pacheco, com paredes verdes e ventilador de teto', cap: 'Quarto 1' },
                { name: 'quarto-2' as const, alt: 'Segundo quarto da casa no Pacheco, com parede laranja e piso cerâmico', cap: 'Quarto 2' },
              ].map((f) => (
                <figure key={f.name}>
                  <Foto
                    name={f.name}
                    alt={f.alt}
                    sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, calc(100vw - 32px)"
                    className="w-full h-auto aspect-[4/3] object-cover rounded-2xl shadow"
                  />
                  <figcaption className="mt-1.5 text-xs text-slate-600">{f.cap}</figcaption>
                </figure>
              ))}
            </div>
            <p className="mt-4 text-xs text-slate-600">{CP_AVISO_MOVEIS}</p>

            <div className="mt-10 grid md:grid-cols-2 gap-6 md:gap-10 items-center">
              <figure className="order-2 md:order-1 max-w-sm mx-auto md:mx-0 w-full">
                <Foto
                  name="banheiro"
                  alt="Banheiro da casa no Pacheco, com revestimento estilo pedra rústica, box de vidro fumê, pia com gabinete e armário com espelho"
                  sizes="(min-width: 768px) 384px, calc(100vw - 32px)"
                  className="w-full h-auto rounded-2xl shadow"
                />
                <figcaption className="mt-1.5 text-xs text-slate-600">Banheiro social</figcaption>
              </figure>
              <div className="order-1 md:order-2">
                <h3 className="text-xl font-bold text-slate-900">Banheiro modernizado</h3>
                <ul className="mt-4 space-y-2.5 text-slate-800">
                  {[
                    'Revestimento cerâmico até o teto, com detalhes estilo pedra rústica',
                    'Box de vidro temperado fumê (blindex)',
                    'Nicho embutido na área do banho',
                    'Pia com gabinete planejado e armário aéreo com espelho',
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
                <a href="#formulario" onClick={() => trackCta('banheiro')} className={`${cta} mt-5 px-6 py-3.5`}>
                  Quero agendar minha visita <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ───────── ÁREA GOURMET ───────── */}
        <section id="area-gourmet" className="py-12 md:py-16" aria-labelledby="titulo-gourmet">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="titulo-gourmet" className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              Área gourmet com churrasqueira de tijolinho
            </h2>
            <p className="mt-3 text-slate-700 leading-relaxed max-w-3xl">
              O corredor lateral é coberto com telhado colonial e vira o ponto de encontro da casa: churrasqueira de tijolinho à
              vista, bancadas de apoio em granito, gabinete fechado em alumínio sob a bancada e pia e tanque de apoio.
            </p>
            <div className="mt-8 grid md:grid-cols-3 gap-4">
              {[
                { name: 'churrasqueira' as const, alt: 'Área gourmet da casa no Pacheco, com churrasqueira de tijolinho à vista, bancada de granito, pia e tanque de apoio', cap: 'Churrasqueira e bancadas de granito' },
                { name: 'area-gourmet' as const, alt: 'Corredor lateral coberto da casa no Pacheco, com churrasqueira de tijolinho, telhado colonial e piso cerâmico', cap: 'Corredor lateral coberto' },
                { name: 'corredor-lateral' as const, alt: 'Corredor lateral da casa no Pacheco com piso cerâmico, portão de acesso e paredes revestidas', cap: 'Corredor lateral e portão de acesso' },
              ].map((f) => (
                <figure key={f.name}>
                  <Foto
                    name={f.name}
                    alt={f.alt}
                    sizes="(min-width: 768px) 360px, calc(100vw - 32px)"
                    className="w-full h-auto aspect-[4/3] object-cover rounded-2xl shadow"
                  />
                  <figcaption className="mt-1.5 text-xs text-slate-600">{f.cap}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── FICHA TÉCNICA ───────── */}
        <section id="ficha-tecnica" className="py-12 md:py-16 bg-white" aria-labelledby="titulo-ficha">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="titulo-ficha" className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              Ficha da casa
            </h2>
            <ul className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-3 text-slate-800">
              {FICHA.map((t) => (
                <li key={t} className="flex gap-2 rounded-xl border border-slate-200 bg-slate-50 p-4 leading-snug">
                  <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-xl border border-amber-300 bg-amber-50 p-5 text-sm text-slate-800 leading-relaxed">
              <p className="font-bold text-slate-900">O que fica e o que não fica na venda</p>
              <p className="mt-1">{CP_AVISO_MOVEIS}</p>
            </div>
          </div>
        </section>

        {/* ───────── LOCALIZAÇÃO ───────── */}
        <section id="localizacao" className="py-12 md:py-16" aria-labelledby="titulo-localizacao">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="titulo-localizacao" className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              Morar no Pacheco, em São Gonçalo
            </h2>
            <p className="mt-3 text-slate-700 leading-relaxed max-w-3xl">
              A casa fica em um condomínio na {CP_ENDERECO}. O ponto exato é enviado pelo corretor quando você agenda a visita.
            </p>
            <div className="mt-6 grid lg:grid-cols-5 gap-6 items-start">
              <ul className="lg:col-span-3 grid sm:grid-cols-2 gap-4">
                {[
                  { icon: Home, t: 'Condomínio organizado e tranquilo', d: 'Ambiente familiar, com rua interna asfaltada.' },
                  { icon: TreePine, t: 'Bairro predominantemente residencial', d: 'Mesmo conectado à cidade, o Pacheco mantém características residenciais.' },
                  { icon: ShoppingCart, t: 'Comércio e serviços por perto', d: 'O bairro tem comércio diversificado, vias pavimentadas e acesso ao transporte público.' },
                  { icon: Route, t: 'Acesso pela BR-101', d: 'A BR-101 e a Avenida Doutor Eugênio Borges ligam o bairro a Niterói e ao centro de São Gonçalo.' },
                ].map(({ icon: Icon, t, d }) => (
                  <li key={t} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <Icon className="w-7 h-7 text-accent-dark" aria-hidden="true" />
                    <h3 className="mt-2 font-bold text-slate-900 leading-snug">{t}</h3>
                    <p className="mt-1 text-sm text-slate-700 leading-relaxed">{d}</p>
                  </li>
                ))}
              </ul>
              <figure className="lg:col-span-2">
                <Foto
                  name="rua-condominio"
                  alt="Rua interna asfaltada do condomínio no Pacheco, com as casas de um lado e vegetação do outro"
                  sizes="(min-width: 1024px) 440px, calc(100vw - 32px)"
                  className="w-full h-auto aspect-[4/3] object-cover rounded-2xl shadow"
                />
                <figcaption className="mt-1.5 text-xs text-slate-600">Rua interna do condomínio</figcaption>
              </figure>
            </div>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackCta('mapa')}
              className="mt-5 inline-flex items-center gap-2 text-primary font-semibold underline underline-offset-2 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-amber-400 rounded"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" /> Ver a região no Google Maps
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </div>
        </section>

        {/* ───────── COMO COMPRAR ───────── */}
        <section id="como-comprar" className="py-12 md:py-16 bg-white" aria-labelledby="titulo-passos">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="titulo-passos" className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              Como comprar a casa do Pacheco
            </h2>
            <ol className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {PASSOS.map(({ icon: Icon, t, d }, i) => (
                <li key={t} className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white text-sm font-bold" aria-hidden="true">
                      {i + 1}
                    </span>
                    <Icon className="w-5 h-5 text-accent-dark" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 font-bold text-slate-900">{t}</h3>
                  <p className="mt-1 text-sm text-slate-700 leading-relaxed">{d}</p>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-sm text-slate-700">
              Quer se preparar? Veja a{' '}
              <Link to="/documentos-minha-casa-minha-vida" className="text-primary font-semibold underline underline-offset-2">
                lista de documentos do comprador
              </Link>{' '}
              e entenda como funciona o{' '}
              <Link to="/minha-casa-minha-vida" className="text-primary font-semibold underline underline-offset-2">
                Minha Casa Minha Vida
              </Link>
              .
            </p>
          </div>
        </section>

        {/* ───────── PERGUNTAS FREQUENTES ───────── */}
        <section id="duvidas" className="py-12 md:py-16" aria-labelledby="titulo-duvidas">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="titulo-duvidas" className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              Perguntas frequentes sobre a casa do Pacheco
            </h2>
            <div className="mt-6 space-y-3">
              {FAQ_CP.map((f) => (
                <details key={f.pergunta} className="group bg-white rounded-xl border border-slate-200 shadow-sm">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-bold text-slate-900 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-amber-400 rounded-xl">
                    <h3 className="text-base font-bold">{f.pergunta}</h3>
                    <ChevronDown className="w-5 h-5 text-primary flex-shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="px-5 pb-5 text-slate-700 leading-relaxed">{f.resposta}</p>
                </details>
              ))}
            </div>

            <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-700 leading-relaxed">
              <p className="font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-success" aria-hidden="true" />
                Origem das informações e data de conferência
              </p>
              <p className="mt-2">
                As características da casa, as fotos e o valor de venda vêm da descrição do anúncio repassada ao corretor, e foram
                conferidos em {CP_DATA_CONFERENCIA}. O perfil geral do bairro Pacheco segue o guia de bairros do Zap Imóveis.
                Metragens, taxa de condomínio, IPTU e documentação são informados pelo corretor no atendimento.
              </p>
            </div>
          </div>
        </section>

        {/* ───────── CORRETOR ───────── */}
        <section id="corretor" className="py-12 md:py-16 bg-white" aria-labelledby="titulo-corretor">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-10 shadow-sm flex flex-col sm:flex-row items-center sm:items-start gap-6 md:gap-10">
              <ResponsivePicture
                name="joel-marcos-corretor"
                alt="Joel Marcos, corretor de imóveis especialista em Minha Casa Minha Vida em Itaboraí-RJ, CRECI 39.583F"
                sizes="160px"
                className="w-32 h-32 sm:w-44 sm:h-44 rounded-2xl object-cover flex-shrink-0"
              />
              <div>
                <h2 id="titulo-corretor" className="text-2xl font-extrabold text-slate-900 tracking-tight">
                  Quem vai atender você
                </h2>
                <p className="mt-1 font-semibold text-slate-900">Joel Marcos · Corretor de imóveis · CRECI 39.583F</p>
                <p className="mt-3 text-slate-700 leading-relaxed">
                  Corretor desde 2002, Joel é especialista no programa Minha Casa Minha Vida em Itaboraí-RJ, com atendimento também em
                  São Gonçalo, Niterói e Maricá. O atendimento é online e as visitas são agendadas, de segunda a sexta, das 9h às 17h.
                </p>
                <p className="mt-3 text-sm">
                  <Link to="/sobre" className="text-primary font-semibold underline underline-offset-2">
                    Conheça o trabalho do corretor Joel Marcos
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ───────── CTA FINAL ───────── */}
        <section id="cta-final" className="py-12 md:py-16 bg-primary-dark text-white" aria-labelledby="titulo-cta-final">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8 items-center">
            <figure className="order-2 md:order-1">
              <Foto
                name="fachada-hero"
                alt="Fachada verde da casa de 2 quartos à venda no Pacheco, em São Gonçalo"
                sizes="(min-width: 768px) 540px, calc(100vw - 32px)"
                className="w-full h-auto rounded-2xl shadow-lg"
              />
            </figure>
            <div className="order-1 md:order-2">
              <h2 id="titulo-cta-final" className="text-2xl md:text-3xl font-extrabold tracking-tight">
                Agende sua visita à casa do Pacheco
              </h2>
              <p className="mt-3 text-blue-100 leading-relaxed">
                Conheça a casa pessoalmente e tire suas dúvidas com o corretor. O atendimento é gratuito e sem compromisso.
              </p>
              <a href="#formulario" onClick={() => trackCta('final')} className={`${cta} mt-6 px-7 py-4 text-lg focus-visible:outline-amber-300`}>
                Quero agendar minha visita <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </a>
              <p className="mt-3 text-xs text-blue-100">Valor de venda {CP_PRECO_TEXTO}*. {CP_AVISO_PRECO}</p>
            </div>
          </div>
        </section>

        {/* ───────── CONTINUE EXPLORANDO ───────── */}
        <section className="py-10" aria-labelledby="titulo-explorar">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="titulo-explorar" className="text-xl font-extrabold text-slate-900 tracking-tight">
              Continue explorando
            </h2>
            <nav aria-label="Páginas relacionadas" className="mt-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { to: '/minha-casa-minha-vida-sao-goncalo', t: 'Mais imóveis em São Gonçalo' },
                { to: '/minha-casa-minha-vida', t: 'Como funciona o Minha Casa Minha Vida' },
                { to: '/documentos-minha-casa-minha-vida', t: 'Documentos para comprar um imóvel' },
                { to: '/financiamento-minha-casa-minha-vida', t: 'Financiamento passo a passo' },
              ].map((c) => (
                <Link
                  key={c.to}
                  to={c.to}
                  onClick={() => trackCta('relacionadas')}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white hover:bg-blue-50 hover:border-primary px-4 py-4 font-semibold text-slate-900 transition-colors focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                >
                  <span>{c.t}</span>
                  <ArrowRight className="w-4 h-4 text-primary flex-shrink-0" aria-hidden="true" />
                </Link>
              ))}
            </nav>
          </div>
        </section>
      </main>

      {/* Barra fixa de CTA (só celular): 56 px de altura, longe do limite de 10% da tela */}
      <div
        className={`md:hidden fixed inset-x-0 bottom-0 z-40 h-14 bg-white border-t border-slate-200 shadow-[0_-4px_12px_rgba(0,0,0,0.08)] px-4 flex items-center transition-transform duration-200 ${
          stickyOn ? 'translate-y-0' : 'translate-y-full'
        }`}
        aria-hidden={!stickyOn}
      >
        <a
          href="#formulario"
          tabIndex={stickyOn ? 0 : -1}
          onClick={() => trackCta('barra_fixa')}
          className="flex-1 mr-20 inline-flex items-center justify-center gap-2 bg-accent-dark text-white font-bold h-10 rounded-lg text-sm focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
        >
          <Home className="w-4 h-4" aria-hidden="true" /> Quero agendar minha visita
        </a>
      </div>

      {/* Reserva de espaço para a barra fixa do celular, na cor do rodapé */}
      <div className="bg-slate-900 pb-14 md:pb-0">
        <Footer />
      </div>
    </div>
  );
}
