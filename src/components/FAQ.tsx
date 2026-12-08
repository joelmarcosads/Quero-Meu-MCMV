import { ChevronDown, MessageCircle } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const WHATSAPP_URL =
  'https://wa.me/5521965928399?text=Ol%C3%A1%2C%20Joel!%20Vim%20pelo%20site%20e%20quero%20simular%20meu%20Minha%20Casa%20Minha%20Vida.';

const FAQS = [
  {
    id: 1,
    q: "Qual a renda mínima para comprar pelo Minha Casa Minha Vida em 2026?",
    a: "O programa atende famílias com renda bruta mensal a partir de R$ 2.500 (Faixa 1) até R$ 13.000 (Faixa 4). Quanto menor a renda, maior o subsídio — que pode chegar a R$ 55 mil, valor que você recebe e não precisa devolver. Se você tem dúvida sobre em qual faixa se encaixa, faça a simulação gratuita: Joel Marcos calcula na hora."
  },
  {
    id: 2,
    q: "Sou autônomo ou trabalho informalmente. Consigo financiar?",
    a: "Sim! Autônomos, MEIs e trabalhadores informais podem comprar pelo Minha Casa Minha Vida. A comprovação de renda pode ser feita com extratos bancários de pessoa física dos últimos 6 meses, declaração de Imposto de Renda ou declaração comprobatória de autônomo (DECORE). Joel orienta você a montar o dossiê correto para maximizar a chance de aprovação."
  },
  {
    id: 3,
    q: "Posso usar o FGTS para reduzir a entrada?",
    a: "Sim. O saldo do FGTS pode ser usado para pagar parte ou toda a entrada, reduzindo o valor que você precisa tirar do bolso. Também é possível usar o FGTS para abater parcelas ao longo do financiamento. Regra principal: você precisa ter pelo menos 3 anos de trabalho sob regime do FGTS (pode ser em empregos diferentes, somados)."
  },
  {
    id: 4,
    q: "O que é o subsídio e por que é melhor do que parece?",
    a: "O subsídio é um desconto concedido pelo Governo Federal que é subtraído diretamente do preço do imóvel — e você não precisa devolver jamais. Dependendo da sua renda e do município, ele pode chegar a R$ 55.000. Na prática, significa que um apartamento de R$ 250 mil pode custar, para você, apenas R$ 195 mil. Isso reduz o valor financiado e, consequentemente, o valor da parcela mensal."
  },
  {
    id: 5,
    q: "Posso compor renda com outra pessoa para aumentar o valor aprovado?",
    a: "Com certeza. Você pode somar renda com cônjuge, companheiro(a), pais, irmãos, filhos maiores ou até outra pessoa de confiança. A renda conjunta amplia o valor de imóvel que você consegue financiar. O importante é que o nome do principal comprador não tenha outro imóvel registrado em seu nome em nenhum lugar do Brasil."
  },
  {
    id: 6,
    q: "Quanto tempo demora para sair do aluguel com o Minha Casa Minha Vida?",
    a: "O processo completo — da simulação à assinatura do contrato — costuma durar entre 30 e 90 dias, dependendo da disponibilidade das unidades e da velocidade de análise do banco. Com a documentação completa em mãos, a Caixa Econômica Federal costuma dar resposta preliminar de crédito em até 48 horas úteis. Joel acompanha cada etapa para que nada trave o seu processo."
  }
];

export default function FAQ() {
  return (
    <section className="py-24 bg-white" id="duvidas-frequentes" itemScope itemType="https://schema.org/FAQPage">
      {/* Schema.org FAQPage — AEO · featured snippets · IA */}
      <Helmet>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": FAQS.map(f => ({
            "@type": "Question",
            "name": f.q,
            "acceptedAnswer": { "@type": "Answer", "text": f.a }
          }))
        })}</script>
      </Helmet>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          {/* H2 — AEO: formato de perguntas favorecido por featured snippets e IA */}
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
            Perguntas frequentes sobre o Minha Casa Minha Vida
          </h2>
          <p className="text-lg text-slate-600 text-center">
            Respostas diretas para as dúvidas mais comuns de quem quer sair do aluguel em São Gonçalo, Niterói e região.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq) => (
            <details
              key={faq.id}
              className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50 transition-colors hover:border-slate-300 group"
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
            >
              <summary className="w-full px-6 py-5 flex items-center justify-between text-left cursor-pointer list-none focus:outline-none select-none">
                <span className="font-bold text-slate-900 text-lg pr-4" itemProp="name">{faq.q}</span>
                <ChevronDown
                  className="w-6 h-6 text-primary flex-shrink-0 transition-transform duration-300 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div
                className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-100 pt-4"
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <span itemProp="text">{faq.a}</span>
              </div>
            </details>
          ))}
        </div>

        {/* CTA final — CRO · LPO */}
        <div className="mt-12 text-center bg-slate-50 rounded-2xl p-8 border border-slate-200">
          <p className="text-xl font-bold text-slate-900 mb-2">Sua dúvida não está aqui?</p>
          <p className="text-slate-600 mb-6">Joel Marcos responde pelo WhatsApp em até 2 horas no horário comercial. Sem robôs, sem scripts — atendimento real de corretor especialista.</p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center text-center bg-success hover:bg-green-700 text-white font-bold py-3.5 px-6 sm:px-8 text-sm sm:text-base rounded-xl transition-all shadow-lg shadow-green-600/20 w-full sm:w-auto"
            aria-label="Falar com Joel Marcos pelo WhatsApp sobre Minha Casa Minha Vida"
          >
            <MessageCircle className="w-5 h-5 mr-2" aria-hidden="true" />
            <span>Tirar dúvidas com Joel no WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
}
