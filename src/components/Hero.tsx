import type { MouseEvent } from 'react';
import { m as motion } from 'motion/react';
import { CheckCircle2, ShieldCheck, ArrowDown } from 'lucide-react';
import LeadForm from './LeadForm';

export default function Hero() {
  const scrollToSimulation = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById('simulacao') || document.getElementById('lead-box');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative bg-slate-900 overflow-hidden text-white" id="simulacao">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0 bg-slate-900">
        <picture>
          <source media="(max-width: 600px)" srcSet="/imperio-do-ouro-mrv-mobile.webp" />
          <source media="(min-width: 601px)" srcSet="/imperio-do-ouro-mrv-desktop.webp" />
          <img 
            src="/imperio-do-ouro-mrv-desktop.webp" 
            alt="Perspectiva ilustrativa de apartamento Minha Casa Minha Vida em São Gonçalo e região — Quero Meu MCMV"
            title="Apartamento Minha Casa Minha Vida em São Gonçalo, Niterói e Maricá-RJ"
            className="w-full h-full object-cover opacity-60"
            fetchPriority="high"
            loading="eager"
            width="1363"
            height="767"
          />
        </picture>
        {/* Gradient that is dark on the left for text, but transparent on the right to show the image */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 sm:via-slate-900/60 to-transparent"></div>
        {/* Subtle bottom gradient for blending */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-900 to-transparent"></div>
        <div className="absolute bottom-4 left-4 text-[10px] text-white/50 z-20 hidden lg:block">
          Imagem ilustrativa
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column - Copywriting */}
          <div className="max-w-2xl text-center lg:text-left">
            {/* Badge de autoridade — Social SEO · E-E-A-T */}
            <div className="inline-flex items-center gap-2 bg-accent/20 border border-accent/50 text-orange-300 font-semibold px-4 py-1.5 rounded-full text-sm mb-6 mx-auto lg:mx-0">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              Corretor CRECI 39.583F · 24 anos de experiência
            </div>

            {/* H1 — Dor → Transformação → Solução (neuromarketing) */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] mb-5">
              Chega de pagar aluguel.{' '}
              <span className="text-orange-300">Seu apartamento próprio</span>{' '}
              pode custar menos do que você imagina
            </h1>

            {/* Subtítulo — AEO / VSO: frase completa e direta para voz e IA */}
            <p className="text-lg sm:text-xl text-slate-300 font-normal mb-3 leading-relaxed">
              Pelo <strong className="text-white">Minha Casa Minha Vida</strong>, famílias com renda a partir de R$ 2.500 conquistam o apartamento próprio com subsídio de até <strong className="text-white">R$ 55 mil</strong> e parcelas que cabem no bolso — sem entrada pesada e sem taxa de corretagem ao comprador.
            </p>

            {/* Linha de geo-ancoragem — SEO Local · GEO */}
            <p className="text-sm sm:text-base text-orange-200/90 font-medium mb-7 text-center lg:text-left">
              📍 Lançamentos em{' '}<a href="/minha-casa-minha-vida-sao-goncalo" className="underline decoration-orange-300/60 underline-offset-2 hover:text-white">São Gonçalo</a>,{' '}<a href="/niteroirj" className="underline decoration-orange-300/60 underline-offset-2 hover:text-white">Niterói</a>,{' '}<a href="/conquista-oceanica" className="underline decoration-orange-300/60 underline-offset-2 hover:text-white">Maricá</a> e{' '}<a href="/minha-casa-minha-vida-itaborai" className="underline decoration-orange-300/60 underline-offset-2 hover:text-white">Itaboraí</a>
            </p>

            {/* Bullets — Dores resolvidas (CRO · neuromarketing) */}
            <ul className="space-y-3 mb-6 max-w-md mx-auto lg:mx-0 text-left" aria-label="Vantagens do programa">
              <li className="flex items-start">
                <CheckCircle2 className="w-6 h-6 text-success shrink-0 mr-3 mt-0.5" aria-hidden="true" />
                <span className="text-base sm:text-lg font-medium">Subsídio de até <strong className="text-white">R$ 55 mil</strong> — dinheiro do governo que você <em>não devolve</em></span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="w-6 h-6 text-success shrink-0 mr-3 mt-0.5" aria-hidden="true" />
                <span className="text-base sm:text-lg font-medium">Use seu <strong className="text-white">FGTS</strong> para zerar ou reduzir a entrada</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="w-6 h-6 text-success shrink-0 mr-3 mt-0.5" aria-hidden="true" />
                <span className="text-base sm:text-lg font-medium">Parcelas fixas que podem ser <strong className="text-white">menores que o seu aluguel atual</strong></span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="w-6 h-6 text-success shrink-0 mr-3 mt-0.5" aria-hidden="true" />
                <span className="text-base sm:text-lg font-medium">Autônomo, informal ou CLT — <strong className="text-white">todos podem participar</strong></span>
              </li>
            </ul>

            {/* CTA mobile — LPO */}
            <div className="block lg:hidden mb-6">
              <a
                href="#simulacao"
                onClick={scrollToSimulation}
                className="w-full inline-flex items-center justify-center gap-2 bg-accent hover:bg-orange-600 text-white font-bold py-3.5 px-6 rounded-xl text-base shadow-lg shadow-orange-500/30 transition-all"
                aria-label="Simular financiamento Minha Casa Minha Vida gratuitamente"
              >
                <span>Simular agora — é gratuito</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="text-[10px] text-slate-400 italic mb-6 text-center lg:text-left">*Subsídio sujeito à análise de crédito e regras vigentes do programa. As informações podem sofrer alteração sem prévio aviso.</div>

            {/* Selo de confiança — E-E-A-T · Social SEO */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-3 sm:space-y-0 sm:space-x-4 bg-slate-800/80 p-4 rounded-xl border border-slate-700 max-w-md mx-auto lg:mx-0" itemScope itemType="https://schema.org/RealEstateAgent">
              <div className="flex items-center justify-center bg-accent/20 p-2 rounded-full" aria-hidden="true">
                <ShieldCheck className="w-8 h-8 text-orange-300" />
              </div>
              <div className="text-sm text-center sm:text-left">
                <div className="font-bold text-white mb-0.5" itemProp="name">Joel Marcos — Corretor CRECI 39.583F</div>
                <div className="text-slate-400" itemProp="description">24 anos ajudando famílias a conquistar a casa própria</div>
                <div className="text-xs text-orange-300 font-medium mt-0.5">São Gonçalo · Niterói · Maricá · Itaboraí</div>
              </div>
            </div>
          </div>

          {/* Right Column - Lead Form */}
          <motion.div 
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full max-w-xl mx-auto shadow-2xl rounded-2xl overflow-hidden"
          >
            <LeadForm />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
