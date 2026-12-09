import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  FileText,
  Home,
  KeyRound,
  MapPin,
  Search,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import LeadForm from '../components/LeadForm';
import SeoHead from '../components/SeoHead';
import ResponsivePicture from '../components/ResponsivePicture';
import {
  FAIXAS_MCMV,
  FAQ_MCMV_PROGRAMA,
  MCMV_AVISO_SUBSIDIO,
  MCMV_DATA_CONFERENCIA,
  MCMV_DESCRIPTION,
  MCMV_FONTE_AGENCIA_GOV,
  MCMV_FONTE_PORTARIA,
  MCMV_H1,
  MCMV_PATH,
  MCMV_TITLE,
  RESPOSTA_RAPIDA_MCMV,
} from '../data/mcmvPrograma';

const CANONICAL = `https://queromeumcmv.com.br${MCMV_PATH}`;
const OG_IMAGE = 'https://queromeumcmv.com.br/og/og-mcmv-programa.jpg';

/** Interação de CTA (não é conversão: a conversão só é contada em /obrigado). Sem dados pessoais. */
function trackCta(location: string) {
  try {
    (window as any).dataLayer = (window as any).dataLayer || [];
    (window as any).dataLayer.push({ event: 'cta_click', cta_location: location, page: MCMV_PATH });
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

export default function MinhaCasaMinhaVida() {
  const [stickyOn, setStickyOn] = useState(false);

  useEffect(() => {
    const hero = document.getElementById('topo-mcmv');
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

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-accent selection:text-white">
      <Helmet>
        <title>{MCMV_TITLE}</title>
        <meta name="description" content={MCMV_DESCRIPTION} />
        <link rel="canonical" href={CANONICAL} />
        <meta property="og:site_name" content="Quero Meu MCMV" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={CANONICAL} />
        <meta property="og:title" content={MCMV_TITLE} />
        <meta property="og:description" content={MCMV_DESCRIPTION} />
        <meta property="og:image:alt" content="Família sorrindo em frente a um condomínio residencial (imagem ilustrativa)" />
        <meta name="twitter:title" content={MCMV_TITLE} />
        <meta name="twitter:description" content={MCMV_DESCRIPTION} />
        <style>{PAGE_CSS}</style>
      </Helmet>
      <SeoHead ogImage={OG_IMAGE} lat={-22.7667} lng={-42.8619} placename="Itaboraí" />

      <Header />

      <main id="main-content" className="flex-grow bg-slate-50">
        {/* ───────── 1ª DOBRA ───────── */}
        <section id="topo-mcmv" className="bg-primary-dark text-white" aria-labelledby="titulo-principal">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 md:py-12 grid lg:grid-cols-2 gap-x-12 gap-y-5 md:gap-y-6">
            <div className="order-1 lg:col-start-1 lg:row-start-1">
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-wide text-orange-300 mb-2 sm:mb-3">
                <span className="sm:hidden">Minha Casa Minha Vida · CRECI 39.583F</span>
                <span className="hidden sm:inline">Programa Minha Casa Minha Vida · Atendimento em Itaboraí, São Gonçalo e Niterói</span>
              </p>
              <h1 id="titulo-principal" className="text-[1.65rem] sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight">
                {MCMV_H1}
              </h1>
              <p className="mt-3 sm:mt-4 text-base sm:text-lg text-blue-100 leading-snug sm:leading-relaxed">
                <span className="sm:hidden">Requisitos, faixas de renda e subsídio, com simulação gratuita.</span>
                <span className="hidden sm:inline">Entenda os requisitos, as faixas de renda e o subsídio e receba uma simulação gratuita com os imóveis que cabem no seu bolso.</span>
              </p>
              <ul className="mt-3 sm:mt-5 space-y-2 sm:space-y-2.5 text-sm sm:text-base">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-orange-300 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Renda familiar de até <strong>R$ 13.000</strong>, em 4 faixas</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-orange-300 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Subsídio de até <strong>R$ 55 mil*</strong> nas Faixas 1 e 2</span>
                </li>
                <li className="hidden sm:flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-orange-300 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Atendimento por corretor credenciado · CRECI 39.583F</span>
                </li>
              </ul>
              <p className="mt-2 sm:mt-3 text-xs text-blue-200">
                *Valor máximo de referência. Depende de renda, município e análise da Caixa.
              </p>
            </div>

            <div id="formulario" className="order-2 lg:col-start-2 lg:row-start-1 lg:row-span-2 scroll-mt-24 text-slate-900">
              <LeadForm
                formName="lead_mcmv_programa"
                titulo="Receba sua simulação gratuita"
                subtitulo="Leva menos de 1 minuto. O corretor retorna com as opções do seu perfil."
                textoBotao="Quero minha simulação gratuita"
              />
              <p className="mt-3 text-xs text-blue-200 text-center">
                Simulação preliminar. Aprovação de crédito e condições dependem da análise da Caixa Econômica Federal.
              </p>

              <div className="hidden lg:block mt-6 rounded-2xl border border-white/15 bg-white/5 p-5">
                <h2 className="text-base font-bold text-white">O que acontece depois que você envia</h2>
                <ol className="mt-3 space-y-3 text-sm text-blue-100">
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-orange-300 text-xs font-bold text-slate-900" aria-hidden="true">1</span>
                    <span>O corretor analisa seu perfil: renda familiar, FGTS e cidade de interesse.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-orange-300 text-xs font-bold text-slate-900" aria-hidden="true">2</span>
                    <span>Você recebe a simulação com os imóveis que cabem no seu orçamento.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-orange-300 text-xs font-bold text-slate-900" aria-hidden="true">3</span>
                    <span>Se fizer sentido, ele orienta os documentos e os próximos passos com a Caixa.</span>
                  </li>
                </ol>
                <p className="mt-4 flex items-center gap-2 border-t border-white/15 pt-3 text-xs text-blue-200">
                  <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-orange-300" aria-hidden="true" />
                  Sem compromisso e sem custo. Seus dados seguem a LGPD.
                </p>
              </div>
            </div>

            <div className="order-3 lg:col-start-1 lg:row-start-2 self-end">
              <ResponsivePicture
                name="hero-chaves-novo-lar"
                alt="Casal sorrindo com as chaves de um apartamento em frente a um condomínio residencial (imagem ilustrativa)"
                sizes="(min-width: 1024px) 560px, calc(100vw - 32px)"
                priority
                className="w-full h-auto rounded-2xl shadow-lg"
              />
              <p className="mt-1.5 text-[11px] text-blue-200">Imagem ilustrativa.</p>
            </div>
          </div>
        </section>

        {/* ───────── RESPOSTA RÁPIDA + FAIXAS ───────── */}
        <section id="faixas" className="py-12 md:py-16" aria-labelledby="titulo-faixas">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <aside className="rounded-xl border-l-4 border-primary bg-blue-50 p-5 mb-10" aria-label="Resposta rápida">
              <p className="text-sm font-bold uppercase tracking-wide text-primary mb-1">Resposta rápida</p>
              <p className="text-slate-800 leading-relaxed">{RESPOSTA_RAPIDA_MCMV}</p>
            </aside>

            <h2 id="titulo-faixas" className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              Faixas de renda do Minha Casa Minha Vida
            </h2>
            <p className="mt-3 text-slate-700 leading-relaxed">
              A faixa é definida pela renda bruta mensal da família. Ela mostra o teto do imóvel e se existe subsídio. Veja o quadro e descubra a sua.
            </p>

            <div className="mt-6 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <table className="w-full text-left text-sm md:text-base">
                <caption className="sr-only">Faixas de renda, teto do imóvel e subsídio do Minha Casa Minha Vida</caption>
                <thead className="hidden md:table-header-group bg-slate-100 text-slate-700">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-bold">Faixa</th>
                    <th scope="col" className="px-4 py-3 font-bold">Renda familiar bruta mensal</th>
                    <th scope="col" className="px-4 py-3 font-bold">Teto do imóvel</th>
                    <th scope="col" className="px-4 py-3 font-bold">Subsídio</th>
                  </tr>
                </thead>
                <tbody className="block md:table-row-group">
                  {FAIXAS_MCMV.map((f) => (
                    <tr key={f.faixa} className="block md:table-row border-b border-slate-200 last:border-b-0 p-4 md:p-0">
                      <th scope="row" className="block md:table-cell md:px-4 md:py-3 font-bold text-primary text-lg md:text-base mb-1 md:mb-0">
                        {f.faixa}
                      </th>
                      <td className="block md:table-cell md:px-4 md:py-3 before:content-['Renda:_'] before:font-semibold md:before:content-none">{f.renda}</td>
                      <td className="block md:table-cell md:px-4 md:py-3 before:content-['Teto_do_imóvel:_'] before:font-semibold md:before:content-none">{f.teto}</td>
                      <td className="block md:table-cell md:px-4 md:py-3 before:content-['Subsídio:_'] before:font-semibold md:before:content-none">{f.condicao}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-slate-600">{MCMV_AVISO_SUBSIDIO}</p>
            <p className="mt-3 text-sm text-slate-700 leading-relaxed">
              Os imóveis que atendo costumam pedir renda familiar a partir de <strong>R$ 2.500</strong> para a parcela caber na análise da Caixa.
              Veja detalhes em{' '}
              <Link to="/renda-minha-casa-minha-vida" className="text-primary font-semibold underline underline-offset-2">
                faixas de renda do MCMV
              </Link>
              .
            </p>
            <div className="mt-6">
              <a
                href="#formulario"
                onClick={() => trackCta('faixas')}
                className="inline-flex items-center gap-2 bg-accent-dark hover:bg-orange-900 text-white font-bold px-6 py-3.5 rounded-xl focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-amber-400 transition-colors"
              >
                Descobrir minha faixa <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* ───────── QUEM PODE PARTICIPAR ───────── */}
        <section id="requisitos" className="py-12 md:py-16 bg-white" aria-labelledby="titulo-requisitos">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <h2 id="titulo-requisitos" className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
                Quem pode participar do programa
              </h2>
              <p className="mt-3 text-slate-700 leading-relaxed">
                Em geral, a Caixa confere estes pontos. Cada caso é analisado individualmente.
              </p>
              <ul className="mt-5 space-y-3 text-slate-800">
                {[
                  'Ter 18 anos ou mais, ou ser emancipado',
                  'Ter renda familiar bruta dentro de uma das 4 faixas',
                  'Comprar o imóvel para moradia da família',
                  'Cumprir as regras da Caixa sobre outro imóvel e financiamento ativo',
                  'Passar pela análise de crédito e comprovar a renda',
                  'Somar a renda de quem vai morar junto, quando precisar, conforme as regras da Caixa',
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2.5">
                    <BadgeCheck className="w-5 h-5 text-success flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <figure>
              <ResponsivePicture
                name="casal-apartamento-vazio"
                alt="Casal conhecendo um apartamento vazio e iluminado (imagem ilustrativa)"
                sizes="(min-width: 768px) 480px, calc(100vw - 32px)"
                className="w-full h-auto rounded-2xl shadow-md"
              />
              <figcaption className="mt-1.5 text-[11px] text-slate-500">Imagem ilustrativa.</figcaption>
            </figure>
          </div>
        </section>

        {/* ───────── SUBSÍDIO E FGTS ───────── */}
        <section id="subsidio-fgts" className="py-12 md:py-16" aria-labelledby="titulo-subsidio">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <figure className="order-2 md:order-1">
              <ResponsivePicture
                name="casal-planejando-financiamento"
                alt="Casal planejando o financiamento com calculadora e notebook (imagem ilustrativa)"
                sizes="(min-width: 768px) 480px, calc(100vw - 32px)"
                className="w-full h-auto rounded-2xl shadow-md"
              />
              <figcaption className="mt-1.5 text-[11px] text-slate-500">Imagem ilustrativa.</figcaption>
            </figure>
            <div className="order-1 md:order-2">
              <h2 id="titulo-subsidio" className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
                Subsídio e FGTS: como reduzem o valor financiado
              </h2>
              <div className="mt-4 space-y-4 text-slate-700 leading-relaxed">
                <p>
                  <strong className="text-slate-900">Subsídio</strong> é um desconto do governo que reduz o valor a financiar e não precisa ser devolvido, desde que as regras do programa sejam cumpridas. Pode chegar a até R$ 55 mil* nas Faixas 1 e 2.{' '}
                  <Link to="/subsidio-minha-casa-minha-vida" className="text-primary font-semibold underline underline-offset-2">
                    Entenda o subsídio do MCMV
                  </Link>
                  .
                </p>
                <p>
                  <strong className="text-slate-900">FGTS</strong> pode ser usado na compra do imóvel quando você cumpre as regras do fundo, como o tempo de trabalho sob o regime do FGTS. A Caixa confirma sua elegibilidade.{' '}
                  <Link to="/fgts-minha-casa-minha-vida" className="text-primary font-semibold underline underline-offset-2">
                    Veja como usar o FGTS no MCMV
                  </Link>
                  .
                </p>
              </div>
              <p className="mt-3 text-xs text-slate-600">{MCMV_AVISO_SUBSIDIO}</p>
            </div>
          </div>
        </section>

        {/* ───────── DOCUMENTOS ───────── */}
        <section id="documentos" className="py-12 md:py-16 bg-white" aria-labelledby="titulo-documentos">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <h2 id="titulo-documentos" className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
                Documentos para separar desde já
              </h2>
              <ul className="mt-5 space-y-3 text-slate-800">
                {[
                  'Documento de identidade com foto (RG ou CNH) e CPF',
                  'Comprovante de residência recente',
                  'Certidão de estado civil (nascimento, casamento ou divórcio)',
                  'Comprovantes de renda: contracheques e carteira de trabalho, ou, para autônomos e MEIs, extratos bancários e Imposto de Renda',
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2.5">
                    <FileText className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-slate-700">
                A Caixa pode pedir outros documentos conforme o seu caso.{' '}
                <Link to="/documentos-minha-casa-minha-vida" className="text-primary font-semibold underline underline-offset-2">
                  Veja a lista completa de documentos do MCMV
                </Link>
                .
              </p>
            </div>
            <figure>
              <ResponsivePicture
                name="mesa-documentos"
                alt="Mesa de madeira com pasta, envelopes, calculadora e celular organizados para o financiamento (imagem ilustrativa)"
                sizes="(min-width: 768px) 480px, calc(100vw - 32px)"
                className="w-full h-auto rounded-2xl shadow-md"
              />
              <figcaption className="mt-1.5 text-[11px] text-slate-500">Imagem ilustrativa.</figcaption>
            </figure>
          </div>
        </section>

        {/* ───────── PASSO A PASSO ───────── */}
        <section id="passo-a-passo" className="py-12 md:py-16" aria-labelledby="titulo-passos">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="titulo-passos" className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              Como funciona, do primeiro contato às chaves
            </h2>
            <ol className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { Icon: ClipboardCheck, t: 'Simulação gratuita', d: 'Você responde ao formulário e conta o que procura.' },
                { Icon: Search, t: 'Análise do seu perfil', d: 'O corretor identifica sua faixa e as opções do seu perfil.' },
                { Icon: Home, t: 'Escolha do imóvel', d: 'Você compara os imóveis disponíveis e visita o que gostar.' },
                { Icon: KeyRound, t: 'Crédito e contrato', d: 'A Caixa analisa o crédito e, aprovado, segue a assinatura do contrato.' },
              ].map(({ Icon, t, d }, i) => (
                <li key={t} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white text-sm font-bold" aria-hidden="true">
                      {i + 1}
                    </span>
                    <Icon className="w-6 h-6 text-accent" aria-hidden="true" />
                  </div>
                  <h3 className="font-bold text-slate-900">{t}</h3>
                  <p className="mt-1 text-sm text-slate-700 leading-relaxed">{d}</p>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm text-slate-600">
              Prazos e aprovação dependem da análise da Caixa e da disponibilidade das unidades.{' '}
              <Link to="/financiamento-minha-casa-minha-vida" className="text-primary font-semibold underline underline-offset-2">
                Entenda o financiamento do MCMV pela Caixa
              </Link>
              .
            </p>
          </div>
        </section>

        {/* ───────── ONDE MORAR ───────── */}
        <section id="onde-morar" className="py-12 md:py-16 bg-white" aria-labelledby="titulo-onde">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="titulo-onde" className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              Imóveis do programa em Itaboraí, São Gonçalo e Niterói
            </h2>
            <p className="mt-3 text-slate-700 leading-relaxed max-w-3xl">
              Compare os imóveis disponíveis em cada cidade e veja os empreendimentos que atendo. A disponibilidade muda; confirme com o corretor.
            </p>
            <figure className="mt-6">
              <ResponsivePicture
                name="familia-condominio-playground"
                alt="Família em área de lazer com playground em um condomínio residencial (imagem ilustrativa)"
                sizes="(min-width: 1024px) 960px, calc(100vw - 32px)"
                className="w-full h-auto rounded-2xl shadow-md"
              />
              <figcaption className="mt-1.5 text-[11px] text-slate-500">Imagem ilustrativa.</figcaption>
            </figure>
            <nav aria-label="Imóveis por cidade" className="mt-6 grid sm:grid-cols-3 gap-4">
              {[
                { to: '/minha-casa-minha-vida-itaborai', t: 'Minha Casa Minha Vida em Itaboraí' },
                { to: '/minha-casa-minha-vida-sao-goncalo', t: 'Minha Casa Minha Vida em São Gonçalo' },
                { to: '/niteroirj', t: 'Imóveis em Niterói' },
              ].map((c) => (
                <Link
                  key={c.to}
                  to={c.to}
                  onClick={() => trackCta('cidade')}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-blue-50 hover:border-primary px-4 py-4 font-semibold text-slate-900 transition-colors focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                >
                  <span className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-accent flex-shrink-0" aria-hidden="true" />
                    {c.t}
                  </span>
                  <ArrowRight className="w-4 h-4 text-primary flex-shrink-0" aria-hidden="true" />
                </Link>
              ))}
            </nav>
            <p className="mt-4 text-sm text-slate-700">
              Em Itaboraí, conheça também o{' '}
              <Link to="/prime-club-itaborai" className="text-primary font-semibold underline underline-offset-2">Prime Club Itaboraí</Link>, o{' '}
              <Link to="/reserva-dos-passaros-2" className="text-primary font-semibold underline underline-offset-2">Reserva dos Pássaros 2</Link> e o{' '}
              <Link to="/flores-de-maio" className="text-primary font-semibold underline underline-offset-2">Flores de Maio</Link>.
            </p>
          </div>
        </section>

        {/* ───────── PERGUNTAS FREQUENTES ───────── */}
        <section id="duvidas" className="py-12 md:py-16" aria-labelledby="titulo-duvidas">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="titulo-duvidas" className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              Perguntas frequentes sobre o Minha Casa Minha Vida
            </h2>
            <div className="mt-6 space-y-3">
              {FAQ_MCMV_PROGRAMA.map((f) => (
                <details key={f.question} className="group bg-white rounded-xl border border-slate-200 shadow-sm">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-bold text-slate-900 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-amber-400 rounded-xl">
                    <h3 className="text-base font-bold">{f.question}</h3>
                    <ChevronDown className="w-5 h-5 text-primary flex-shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="px-5 pb-5 text-slate-700 leading-relaxed">{f.answer}</p>
                </details>
              ))}
            </div>

            <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-700 leading-relaxed">
              <p className="font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-success" aria-hidden="true" />
                Fontes e data de conferência
              </p>
              <p className="mt-2">
                Faixas de renda conferidas em {MCMV_DATA_CONFERENCIA} na{' '}
                <a href={MCMV_FONTE_PORTARIA} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold underline underline-offset-2">
                  Portaria MCID nº 333/2026 (Ministério das Cidades)
                </a>{' '}
                e na{' '}
                <a href={MCMV_FONTE_AGENCIA_GOV} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold underline underline-offset-2">
                  Agência Gov
                </a>
                , que informa os tetos de imóvel das Faixas 3 e 4 aprovados pelo Conselho Curador do FGTS. As regras do programa podem mudar; confirme sua situação na simulação.
              </p>
            </div>
          </div>
        </section>

        {/* ───────── CORRETOR ───────── */}
        <section id="corretor" className="py-12 md:py-16 bg-white" aria-labelledby="titulo-corretor">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <ResponsivePicture
              name="joel-marcos-corretor"
              alt="Joel Marcos, corretor de imóveis especialista em Minha Casa Minha Vida em Itaboraí-RJ, CRECI 39.583F"
              sizes="160px"
              className="w-40 h-40 rounded-2xl object-cover object-top shadow-md flex-shrink-0"
            />
            <div>
              <h2 id="titulo-corretor" className="text-2xl font-extrabold text-slate-900 tracking-tight">
                Quem vai atender você
              </h2>
              <p className="mt-1 font-semibold text-slate-900">Joel Marcos · Corretor de imóveis · CRECI 39.583F</p>
              <p className="mt-3 text-slate-700 leading-relaxed">
                Corretor desde 2002, Joel é especialista no programa Minha Casa Minha Vida em Itaboraí-RJ, com atendimento também em São Gonçalo, Niterói e Maricá. O atendimento é online e as visitas são agendadas, de segunda a sexta, das 9h às 17h.
              </p>
              <p className="mt-3 text-sm">
                <Link to="/sobre" className="text-primary font-semibold underline underline-offset-2">
                  Conheça o trabalho do corretor Joel Marcos
                </Link>
              </p>
            </div>
          </div>
        </section>

        {/* ───────── CTA FINAL ───────── */}
        <section id="cta-final" className="py-12 md:py-16 bg-primary-dark text-white" aria-labelledby="titulo-cta-final">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8 items-center">
            <figure className="order-2 md:order-1">
              <ResponsivePicture
                name="entrega-chaves"
                alt="Mãos entregando as chaves de um imóvel (imagem ilustrativa)"
                sizes="(min-width: 768px) 480px, calc(100vw - 32px)"
                className="w-full h-auto rounded-2xl"
              />
            </figure>
            <div className="order-1 md:order-2">
              <h2 id="titulo-cta-final" className="text-2xl md:text-3xl font-extrabold tracking-tight">
                Descubra sua faixa e os imóveis que cabem no seu bolso
              </h2>
              <p className="mt-3 text-blue-100 leading-relaxed">
                A simulação é gratuita e sem compromisso. Responda ao formulário e receba as opções do seu perfil.
              </p>
              <a
                href="#formulario"
                onClick={() => trackCta('final')}
                className="mt-6 inline-flex items-center gap-2 bg-accent-dark hover:bg-orange-900 text-white font-bold px-7 py-4 rounded-xl text-lg focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-amber-300 transition-colors"
              >
                Quero minha simulação gratuita <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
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
          <Wallet className="w-4 h-4" aria-hidden="true" /> Quero minha simulação gratuita
        </a>
      </div>

      {/* Reserva de espaço para a barra fixa do celular, na cor do rodapé */}
      <div className="bg-slate-900 pb-14 md:pb-0">
        <Footer />
      </div>
    </div>
  );
}
