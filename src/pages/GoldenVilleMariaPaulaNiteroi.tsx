import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BedDouble,
  CheckCircle2,
  ChevronDown,
  Car,
  Dumbbell,
  Presentation,
  FileText,
  Home,
  KeyRound,
  MapPin,
  PartyPopper,
  ShieldCheck,
  Sun,
  Utensils,
  Waves,
} from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import LeadForm from '../components/LeadForm';
import SeoHead from '../components/SeoHead';
import ResponsivePicture from '../components/ResponsivePicture';
import { GOLDEN_VILLE_IMAGES } from '../data/goldenVilleImages';
import {
  FAQ_GV,
  GV_AVISO_PRECO,
  GV_DATA_CONFERENCIA,
  GV_DESCRIPTION,
  GV_EMPREENDIMENTO,
  GV_ENDERECO,
  GV_AVISO_IMAGENS,
  GV_INCORPORADORA,
  GV_REGISTRO,
  GV_FORM_NAME,
  GV_H1,
  GV_OG_IMAGE,
  GV_PATH,
  GV_PRECO_TEXTO,
  GV_TITLE,
} from '../data/goldenVille';

const CANONICAL = `https://queromeumcmv.com.br${GV_PATH}`;
const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Rua+Frederico+Malesherbes+Figueredo%2C+Maria+Paula%2C+Niter%C3%B3i';

/** Imagem do Golden Ville (manifesto gerado por scripts/optimize-empreendimento-images.mjs). */
function Foto({
  name,
  alt,
  sizes,
  className,
  priority = false,
}: {
  name: keyof typeof GOLDEN_VILLE_IMAGES;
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
      manifest={GOLDEN_VILLE_IMAGES}
      folder="golden-ville"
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
      page: GV_PATH,
      empreendimento: GV_EMPREENDIMENTO,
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
  { rotulo: 'Empreendimento', valor: 'Golden Ville Residence' },
  { rotulo: 'Onde fica', valor: 'Rua Frederico Malesherbes Figueredo, Maria Paula, Niterói (RJ)' },
  { rotulo: 'Apartamentos', valor: '2 quartos, sendo 1 suíte, com varanda e 1 vaga' },
  { rotulo: 'Incorporação e construção', valor: GV_INCORPORADORA },
  { rotulo: 'Torre', valor: 'Única, com 104 apartamentos (8 por andar) e 2 elevadores' },
  { rotulo: 'Lazer', valor: 'Piscina, academia, espaço gourmet, salão de festas e sala de reunião' },
  { rotulo: 'Segurança', valor: 'Condomínio fechado com portaria 24h' },
  { rotulo: 'Preço inicial', valor: `A partir de ${GV_PRECO_TEXTO}*` },
];

const DIFERENCIAIS = [
  {
    icon: BedDouble,
    titulo: 'Suíte para o casal',
    texto: 'Mais privacidade e conforto na rotina, com um quarto que é só do casal.',
  },
  {
    icon: Home,
    titulo: '2 quartos para a família',
    texto: 'O segundo quarto pode ser o quarto dos filhos, de hóspedes ou o seu home office.',
  },
  {
    icon: Sun,
    titulo: 'Varanda no apartamento',
    texto: 'Um espaço para o café da manhã ou para relaxar no fim do dia.',
  },
  {
    icon: Car,
    titulo: '1 vaga por apartamento',
    texto: 'Garagem para o seu carro, sem disputar vaga na rua.',
  },
  {
    icon: ShieldCheck,
    titulo: 'Condomínio fechado, portaria 24h',
    texto: 'Mais tranquilidade para quem tem criança em casa ou chega tarde do trabalho.',
  },
];

const PASSOS = [
  { icon: FileText, t: 'Envie seus dados', d: 'Responda ao formulário em menos de 1 minuto.' },
  { icon: Home, t: 'Receba valores e plantas', d: 'O corretor envia a tabela, as plantas e as unidades disponíveis.' },
  { icon: KeyRound, t: 'Simule o financiamento', d: 'Ele calcula a parcela para a sua renda, com FGTS e subsídio quando você tiver direito.' },
  { icon: CheckCircle2, t: 'Documentos e análise da Caixa', d: 'Você reúne a documentação e a Caixa faz a análise de crédito.' },
];

export default function GoldenVilleMariaPaulaNiteroi() {
  const [stickyOn, setStickyOn] = useState(false);

  useEffect(() => {
    const hero = document.getElementById('topo-golden');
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
        <title>{GV_TITLE}</title>
        <meta name="description" content={GV_DESCRIPTION} />
        <link rel="canonical" href={CANONICAL} />
        <meta property="og:site_name" content="Quero Meu MCMV" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={CANONICAL} />
        <meta property="og:title" content={GV_TITLE} />
        <meta property="og:description" content={GV_DESCRIPTION} />
        <meta property="og:image:alt" content="Fachada do Golden Ville Residence, em Maria Paula, Niterói (perspectiva ilustrativa)" />
        <meta name="twitter:title" content={GV_TITLE} />
        <meta name="twitter:description" content={GV_DESCRIPTION} />
        <style>{PAGE_CSS}</style>
      </Helmet>
      <SeoHead ogImage={GV_OG_IMAGE} placename="Niterói" />

      <Header />

      <main id="main-content" className="flex-grow bg-slate-50">
        {/* ───────── 1ª DOBRA ───────── */}
        <section id="topo-golden" className="bg-primary-dark text-white" aria-labelledby="titulo-principal">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 md:py-12 grid lg:grid-cols-2 gap-x-12 gap-y-5 md:gap-y-6">
            <div className="order-1 lg:col-start-1 lg:row-start-1">
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-wide text-orange-300 mb-2 sm:mb-3">
                <span className="sm:hidden">Maria Paula · Niterói-RJ</span>
                <span className="hidden sm:inline">Apartamentos em Maria Paula, Niterói-RJ · CRECI 39.583F</span>
              </p>
              <h1 id="titulo-principal" className="text-[1.65rem] sm:text-4xl lg:text-[2.6rem] font-extrabold leading-tight tracking-tight">
                {GV_H1}
              </h1>
              <p className="mt-3 sm:mt-4 text-base sm:text-lg text-blue-100 leading-snug sm:leading-relaxed">
                <span className="sm:hidden">Suíte, varanda e lazer completo em condomínio fechado.</span>
                <span className="hidden sm:inline">
                  Suíte, varanda e lazer completo em um condomínio fechado com portaria 24h. Receba valores, plantas e as unidades disponíveis.
                </span>
              </p>
              <ul className="mt-3 sm:mt-5 space-y-2 sm:space-y-2.5 text-sm sm:text-base">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-orange-300 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span>2 quartos com <strong>suíte e varanda</strong></span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-orange-300 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Piscina, academia, espaço gourmet e salão de festas</span>
                </li>
                <li className="hidden sm:flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-orange-300 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span>A 10 minutos dos centros de Niterói e São Gonçalo</span>
                </li>
              </ul>
              <div className="mt-3 sm:mt-5">
                <p className="text-sm text-blue-100">A partir de</p>
                <p className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                  {GV_PRECO_TEXTO}
                  <span className="text-orange-300">*</span>
                </p>
                <p className="mt-1 text-xs leading-snug text-blue-100 max-w-md">{GV_AVISO_PRECO}</p>
              </div>
            </div>

            <div id="formulario" className="order-2 lg:col-start-2 lg:row-start-1 lg:row-span-2 scroll-mt-24 text-slate-900">
              <LeadForm
                confirmarGravacao
                empreendimento={GV_EMPREENDIMENTO}
                cidadeFixa="Niterói"
                quartosInicial="2 quartos"
                unidadeInteresse="2 quartos com suíte e varanda"
                formName={GV_FORM_NAME}
                titulo="Receba as plantas e consulte as unidades"
                subtitulo="Leva menos de 1 minuto. O corretor retorna com valores, plantas e unidades disponíveis."
                textoBotao="Quero consultar as unidades"
              />
              <p className="mt-3 text-xs text-blue-200 text-center">
                Atendimento gratuito e sem compromisso. Aprovação de crédito e condições dependem da análise da Caixa Econômica Federal.
              </p>

              <div className="hidden lg:block mt-6 rounded-2xl border border-white/15 bg-white/5 p-5 text-white">
                <h2 className="text-base font-bold">O que acontece depois que você envia</h2>
                <ol className="mt-3 space-y-3 text-sm text-blue-100">
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-orange-300 text-xs font-bold text-slate-900" aria-hidden="true">1</span>
                    <span>O corretor recebe seu perfil e separa as unidades que combinam com ele.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-orange-300 text-xs font-bold text-slate-900" aria-hidden="true">2</span>
                    <span>Você recebe valores, plantas e a disponibilidade atualizada.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-orange-300 text-xs font-bold text-slate-900" aria-hidden="true">3</span>
                    <span>Se fizer sentido, ele simula o financiamento e orienta os documentos.</span>
                  </li>
                </ol>
              </div>
              <ul className="hidden lg:grid mt-4 grid-cols-2 gap-3 text-sm">
                {[
                  ['Torre única', '104 apartamentos'],
                  ['Garagem', '1 vaga por apartamento'],
                  ['Lazer', 'Piscina, academia e gourmet'],
                  ['Incorporação', GV_INCORPORADORA],
                ].map(([t, v]) => (
                  <li key={t} className="rounded-xl border border-white/15 bg-white/5 px-4 py-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-orange-300">{t}</p>
                    <p className="font-semibold text-white leading-snug">{v}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="order-3 lg:col-start-1 lg:row-start-2 self-end">
              <Foto
                name="fachada-hero"
                alt="Fachada do Golden Ville Residence, com varandas e a entrada do condomínio em Maria Paula, Niterói (perspectiva ilustrativa)"
                sizes="(min-width: 1024px) 560px, calc(100vw - 32px)"
                priority
                className="w-full h-auto rounded-2xl shadow-lg"
              />
              <p className="mt-1.5 text-[11px] text-blue-200">Perspectiva ilustrativa.</p>
            </div>
          </div>
        </section>

        {/* ───────── RESUMO (resposta rápida) ───────── */}
        <section id="resumo" className="py-12 md:py-16" aria-labelledby="titulo-resumo">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-5 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-2">
            <h2 id="titulo-resumo" className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              Golden Ville Residence em resumo
            </h2>
            <p className="mt-3 text-slate-700 leading-relaxed">
              O Golden Ville Residence é um condomínio fechado, em torre única, de 104 apartamentos de 2 quartos, sendo 1 suíte, com varanda e 1 vaga por apartamento, na Rua
              Frederico Malesherbes Figueredo, no bairro Maria Paula, em Niterói. A incorporação e a construção são do {GV_INCORPORADORA}. Os apartamentos partem de {GV_PRECO_TEXTO}*.
            </p>
            <p className="mt-3 text-xs text-slate-600">{GV_AVISO_PRECO}</p>
            <a href="#formulario" onClick={() => trackCta('resumo')} className={`${cta} mt-6 px-6 py-3.5`}>
              Quero consultar as unidades <ArrowRight className="w-5 h-5" aria-hidden="true" />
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

        {/* ───────── O APARTAMENTO ───────── */}
        <section id="apartamentos" className="py-12 md:py-16 bg-white" aria-labelledby="titulo-apartamentos">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="titulo-apartamentos" className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              2 quartos com suíte e varanda para a rotina da sua família
            </h2>
            <p className="mt-3 text-slate-700 leading-relaxed max-w-3xl">
              Espaço para cada um ter o seu canto e um lugar para a família se reunir. Veja como os apartamentos foram imaginados.
            </p>

            <ul className="mt-8 grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {DIFERENCIAIS.map(({ icon: Icon, titulo, texto }) => (
                <li key={titulo} className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <Icon className="w-7 h-7 text-accent-dark" aria-hidden="true" />
                  <h3 className="mt-3 font-bold text-slate-900">{titulo}</h3>
                  <p className="mt-1 text-sm text-slate-700 leading-relaxed">{texto}</p>
                </li>
              ))}
            </ul>

            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-6 gap-4">
              <figure className="sm:col-span-2 lg:col-span-4">
                <Foto
                  name="sala-estar"
                  alt="Sala de estar e jantar do apartamento do Golden Ville Residence, com cortinas, TV e mesa redonda (perspectiva ilustrativa)"
                  sizes="(min-width: 1024px) 660px, (min-width: 640px) 90vw, calc(100vw - 32px)"
                  className="w-full h-auto rounded-2xl shadow"
                />
                <figcaption className="mt-1.5 text-xs text-slate-600">Sala de estar e jantar</figcaption>
              </figure>
              <figure className="lg:col-span-2">
                <Foto
                  name="sala-jantar"
                  alt="Sala com sofá, mesa de jantar redonda e painel de madeira, em perspectiva do apartamento do Golden Ville (perspectiva ilustrativa)"
                  sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, calc(100vw - 32px)"
                  className="w-full h-auto rounded-2xl shadow"
                />
                <figcaption className="mt-1.5 text-xs text-slate-600">Sala em outro ângulo</figcaption>
              </figure>
              <figure className="lg:col-span-2">
                <Foto
                  name="quarto-casal"
                  alt="Quarto de casal do apartamento do Golden Ville Residence, com cama de casal, criado-mudo e armário (perspectiva ilustrativa)"
                  sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, calc(100vw - 32px)"
                  className="w-full h-auto rounded-2xl shadow"
                />
                <figcaption className="mt-1.5 text-xs text-slate-600">Quarto do casal</figcaption>
              </figure>
              <figure className="lg:col-span-2">
                <Foto
                  name="quarto-infantil"
                  alt="Segundo quarto do apartamento do Golden Ville Residence, decorado como quarto infantil (perspectiva ilustrativa)"
                  sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, calc(100vw - 32px)"
                  className="w-full h-auto rounded-2xl shadow"
                />
                <figcaption className="mt-1.5 text-xs text-slate-600">Segundo quarto</figcaption>
              </figure>
              <figure className="lg:col-span-2">
                <Foto
                  name="cozinha"
                  alt="Cozinha com bancada, armários e geladeira, em perspectiva do apartamento do Golden Ville Residence (perspectiva ilustrativa)"
                  sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, calc(100vw - 32px)"
                  className="w-full h-auto rounded-2xl shadow"
                />
                <figcaption className="mt-1.5 text-xs text-slate-600">Cozinha</figcaption>
              </figure>
            </div>
            <p className="mt-4 text-xs text-slate-600">
              Imagens ilustrativas (perspectivas artísticas). Mobiliário e decoração são sugestões e podem não acompanhar a unidade.
            </p>

            <h3 className="mt-10 text-xl font-bold text-slate-900">Plantas dos apartamentos</h3>
            <p className="mt-1 text-sm text-slate-700">
              Duas opções de planta de 2 quartos, sendo 1 suíte, com varanda. As metragens são enviadas pelo corretor.
            </p>
            <div className="mt-4 grid sm:grid-cols-2 gap-5">
              <figure>
                <Foto
                  name="planta-2q-a"
                  alt="Planta humanizada do apartamento de 2 quartos com suíte e varanda do Golden Ville Residence, opção A (ilustrativa)"
                  sizes="(min-width: 1024px) 540px, (min-width: 640px) 45vw, calc(100vw - 32px)"
                  className="w-full h-auto rounded-2xl shadow"
                />
                <figcaption className="mt-1.5 text-xs text-slate-600">Planta opção A</figcaption>
              </figure>
              <figure>
                <Foto
                  name="planta-2q-b"
                  alt="Planta humanizada do apartamento de 2 quartos com suíte e varanda do Golden Ville Residence, opção B (ilustrativa)"
                  sizes="(min-width: 1024px) 540px, (min-width: 640px) 45vw, calc(100vw - 32px)"
                  className="w-full h-auto rounded-2xl shadow"
                />
                <figcaption className="mt-1.5 text-xs text-slate-600">Planta opção B</figcaption>
              </figure>
            </div>
            <p className="mt-3 text-xs text-slate-600">{GV_AVISO_IMAGENS}</p>

            <div className="mt-8 rounded-2xl border border-slate-200 bg-blue-50 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
              <div>
                <h3 className="font-bold text-slate-900 text-lg">Quer saber as metragens e as unidades disponíveis?</h3>
                <p className="mt-1 text-sm text-slate-700">
                  O corretor envia as metragens e a disponibilidade atualizada das unidades.
                </p>
              </div>
              <a href="#formulario" onClick={() => trackCta('plantas')} className={`${cta} px-6 py-3.5 flex-shrink-0`}>
                Consultar metragens <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* ───────── FICHA TÉCNICA ───────── */}
        <section id="ficha-tecnica" className="py-12 md:py-16" aria-labelledby="titulo-ficha">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="titulo-ficha" className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              Ficha técnica do Golden Ville Residence
            </h2>
            <ul className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-3 text-slate-800">
              {[
                'Torre única, com 104 apartamentos',
                '8 apartamentos por andar e 2 elevadores',
                '2 quartos, sendo 1 suíte, e varanda',
                '1 vaga por apartamento',
                'Piso em laminado de madeira nos quartos, na sala e na circulação',
                'Cerâmica na cozinha, no banheiro e na varanda',
                'Previsão para ar-condicionado nos quartos',
                'Previsão para medição individualizada de água (medidor não entregue; aquisição e instalação por conta do adquirente)',
                'Piscina, espaço gourmet, espaço fitness, salão de festas e sala de reunião',
              ].map((t) => (
                <li key={t} className="flex gap-2 rounded-xl border border-slate-200 bg-white p-4 shadow-sm leading-snug">
                  <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-slate-700">
              Incorporação e construção: <strong>{GV_INCORPORADORA}</strong>. {GV_REGISTRO}.
            </p>
          </div>
        </section>

        {/* ───────── LAZER ───────── */}
        <section id="lazer" className="py-12 md:py-16" aria-labelledby="titulo-lazer">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="titulo-lazer" className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              Lazer completo, sem sair do condomínio
            </h2>
            <p className="mt-3 text-slate-700 leading-relaxed max-w-3xl">
              Piscina, academia, espaço gourmet, salão de festas e sala de reunião para o fim de semana, a rotina de treino, as comemorações e o trabalho em casa.
            </p>

            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-6 gap-5">
              {[
                {
                  icon: Waves,
                  titulo: 'Piscina',
                  texto: 'Para o fim de semana em casa, sem pegar estrada.',
                  foto: 'piscina' as const,
                  alt: 'Piscina do Golden Ville Residence cercada por palmeiras e muro com iluminação (perspectiva ilustrativa)',
                },
                {
                  icon: Dumbbell,
                  titulo: 'Academia',
                  texto: 'Treine no próprio condomínio, no horário que couber na sua rotina.',
                  foto: 'academia' as const,
                  alt: 'Academia do Golden Ville Residence com esteiras, bicicleta e pesos (perspectiva ilustrativa)',
                },
                {
                  icon: Utensils,
                  titulo: 'Espaço gourmet',
                  texto: 'Cozinha e área de mesas para receber amigos e família.',
                  foto: 'espaco-gourmet' as const,
                  alt: 'Espaço gourmet do Golden Ville Residence, com bancada, cozinha e mesas ao ar livre (perspectiva ilustrativa)',
                },
                {
                  icon: Presentation,
                  titulo: 'Sala de reunião',
                  texto: 'Um espaço reservado para reuniões e trabalho, sem sair do prédio.',
                  foto: 'sala-de-reuniao' as const,
                  alt: 'Sala de reunião do Golden Ville Residence com mesa de mármore, cadeiras e painel ripado (perspectiva ilustrativa)',
                },
                {
                  icon: PartyPopper,
                  titulo: 'Salão de festas',
                  texto: 'Espaço coberto para aniversários e encontros sem apertar a sua sala.',
                  foto: 'salao-de-festas' as const,
                  alt: 'Salão de festas do Golden Ville Residence, com sofás, poltronas e mesas de madeira (perspectiva ilustrativa)',
                },
              ].map(({ icon: Icon, titulo, texto, foto, alt }, idx) => (
                <article key={titulo} className={`rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-sm ${idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}`}>
                  <Foto
                    name={foto}
                    alt={alt}
                    sizes="(min-width: 1024px) 560px, (min-width: 640px) 45vw, calc(100vw - 32px)"
                    className="w-full h-auto aspect-[3/2] object-cover"
                  />
                  <div className="p-5">
                    <h3 className="flex items-center gap-2 font-bold text-slate-900 text-lg">
                      <Icon className="w-5 h-5 text-accent-dark" aria-hidden="true" /> {titulo}
                    </h3>
                    <p className="mt-1 text-sm text-slate-700 leading-relaxed">{texto}</p>
                  </div>
                </article>
              ))}
            </div>

            <p className="mt-3 text-xs text-slate-600">Imagens ilustrativas (perspectivas artísticas).</p>
          </div>
        </section>

        {/* ───────── LOCALIZAÇÃO ───────── */}
        <section id="localizacao" className="py-12 md:py-16 bg-white" aria-labelledby="titulo-localizacao">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="titulo-localizacao" className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              Maria Paula: comércio no trevo, a 10 km da Ponte Rio-Niterói
            </h2>
            <p className="mt-3 text-slate-700 leading-relaxed max-w-3xl">
              O Golden Ville Residence fica na {GV_ENDERECO}. O bairro reúne comércio e escolas no Trevo de Maria Paula e dá acesso à Ponte Rio-Niterói e às praias da Região Oceânica.
            </p>
            <ul className="mt-6 grid sm:grid-cols-3 gap-4">
              <li className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-3xl font-extrabold text-primary">10 min</p>
                <p className="mt-1 text-sm text-slate-700">dos centros de Niterói e de São Gonçalo</p>
              </li>
              <li className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-3xl font-extrabold text-primary">16 a 18 km</p>
                <p className="mt-1 text-sm text-slate-700">das praias de Itaipu, Piratinga e Itacoatiara</p>
              </li>
              <li className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <MapPin className="w-7 h-7 text-accent-dark" aria-hidden="true" />
                <p className="mt-2 text-sm font-semibold text-slate-900">Rua Frederico Malesherbes Figueredo</p>
                <p className="text-sm text-slate-700">Maria Paula, Niterói (RJ)</p>
              </li>
            </ul>
            <div className="mt-6 grid md:grid-cols-2 gap-5">
              <div className="rounded-xl border border-slate-200 p-5">
                <h3 className="font-bold text-slate-900">No dia a dia</h3>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                  <li>Posto BR 24 horas, Lojas Americanas e Supermercado Real: Trevo de Maria Paula</li>
                  <li>Colégio Pendotiba: Trevo de Maria Paula</li>
                  <li>Colégio Lázares: junto e ao lado do trevo</li>
                  <li>Colégio Barão de São Gonçalo: rua paralela ao prédio</li>
                  <li>Área de preservação ambiental (APA) na região</li>
                </ul>
              </div>
              <div className="rounded-xl border border-slate-200 p-5">
                <h3 className="font-bold text-slate-900">Distâncias</h3>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                  <li>Acesso à Ponte Rio-Niterói: 10 km</li>
                  <li>Shopping Multicenter: 11 km</li>
                  <li>Estação Catamarã Charitas: 12 km</li>
                  <li>Rua Ator Paulo Gustavo (antiga Moreira César): 13 km</li>
                  <li>Plaza Shopping: 15 km</li>
                  <li>Praias de Itaipu e Piratinga: 16 km · Itacoatiara: 18 km</li>
                </ul>
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-600">Tempos e distâncias aproximados, conforme o book do empreendimento; variam conforme o trânsito.</p>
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
        <section id="como-comprar" className="py-12 md:py-16" aria-labelledby="titulo-passos">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="titulo-passos" className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              Como comprar um apartamento no Golden Ville
            </h2>
            <ol className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {PASSOS.map(({ icon: Icon, t, d }, i) => (
                <li key={t} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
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
              Quer entender o programa antes?{' '}
              <Link to="/minha-casa-minha-vida" className="text-primary font-semibold underline underline-offset-2">
                Veja as faixas de renda e os requisitos do Minha Casa Minha Vida
              </Link>{' '}
              e a{' '}
              <Link to="/documentos-minha-casa-minha-vida" className="text-primary font-semibold underline underline-offset-2">
                lista de documentos
              </Link>
              .
            </p>
          </div>
        </section>

        {/* ───────── PERGUNTAS FREQUENTES ───────── */}
        <section id="duvidas" className="py-12 md:py-16 bg-white" aria-labelledby="titulo-duvidas">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="titulo-duvidas" className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              Perguntas frequentes sobre o Golden Ville Residence
            </h2>
            <div className="mt-6 space-y-3">
              {FAQ_GV.map((f) => (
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
                As informações comerciais (apartamentos, lazer, localização, número de unidades e preço inicial) vêm do material
                de divulgação do empreendimento, repassado ao corretor, e foram conferidas em {GV_DATA_CONFERENCIA}. Metragens,
                plantas e disponibilidade são confirmadas pelo corretor no atendimento. Para as regras do Minha Casa Minha Vida,
                veja a{' '}
                <Link to="/minha-casa-minha-vida" className="text-primary font-semibold underline underline-offset-2">
                  página do programa
                </Link>
                , com as fontes oficiais.
              </p>
            </div>
          </div>
        </section>

        {/* ───────── CORRETOR ───────── */}
        <section id="corretor" className="py-12 md:py-16" aria-labelledby="titulo-corretor">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"><div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-10 shadow-sm flex flex-col sm:flex-row items-center sm:items-start gap-6 md:gap-10">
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
          </div></div>
        </section>

        {/* ───────── CTA FINAL ───────── */}
        <section id="cta-final" className="py-12 md:py-16 bg-primary-dark text-white" aria-labelledby="titulo-cta-final">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8 items-center">
            <figure className="order-2 md:order-1">
              <Foto
                name="fachada-hero"
                alt="Fachada do Golden Ville Residence, edifício com varandas em Maria Paula, Niterói (perspectiva ilustrativa)"
                sizes="(min-width: 768px) 540px, calc(100vw - 32px)"
                className="w-full h-auto rounded-2xl shadow-lg"
              />
            </figure>
            <div className="order-1 md:order-2">
              <h2 id="titulo-cta-final" className="text-2xl md:text-3xl font-extrabold tracking-tight">
                Consulte as unidades do Golden Ville Residence
              </h2>
              <p className="mt-3 text-blue-100 leading-relaxed">
                Receba os valores, as plantas e a disponibilidade atualizada. O atendimento é gratuito e sem compromisso.
              </p>
              <a href="#formulario" onClick={() => trackCta('final')} className={`${cta} mt-6 px-7 py-4 text-lg focus-visible:outline-amber-300`}>
                Quero consultar as unidades <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </a>
              <p className="mt-3 text-xs text-blue-100">A partir de {GV_PRECO_TEXTO}*. {GV_AVISO_PRECO}</p>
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
                { to: '/minha-casa-minha-vida', t: 'Como funciona o Minha Casa Minha Vida' },
                { to: '/niteroirj', t: 'Mais imóveis em Niterói' },
                { to: '/renda-minha-casa-minha-vida', t: 'Renda para o Minha Casa Minha Vida' },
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
          <Home className="w-4 h-4" aria-hidden="true" /> Quero consultar as unidades
        </a>
      </div>

      {/* Reserva de espaço para a barra fixa do celular, na cor do rodapé */}
      <div className="bg-slate-900 pb-14 md:pb-0">
        <Footer />
      </div>
    </div>
  );
}
