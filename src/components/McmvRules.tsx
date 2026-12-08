import { m as motion } from 'motion/react';
import { CheckCircle2, Landmark } from 'lucide-react';

const FAIXAS = [
  { faixa: "FAIXA 1", renda: "até R$ 3.200" },
  { faixa: "FAIXA 2", renda: "até R$ 5.000" },
  { faixa: "FAIXA 3", renda: "até R$ 9.600" },
  { faixa: "FAIXA 4", renda: "até R$ 13.000" },
];

export default function McmvRules() {
  return (
    <section className="py-20 bg-slate-900 text-white relative overflow-hidden" id="sobre-o-programa">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-primary/20 blur-3xl"></div>
        <div className="absolute -bottom-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-accent/20 blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <motion.div
            initial={false}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            {/* H2 — AEO: pergunta que o comprador digita (ou fala) */}
            <h2 className="text-3xl md:text-4xl font-extrabold mb-6 tracking-tight leading-tight">
              Quem pode comprar pelo Minha Casa Minha Vida em 2026?{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-400">Sua família pode se qualificar</span>
            </h2>

            {/* Dor → Solução — neuromarketing */}
            <p className="text-lg text-slate-300 mb-6 leading-relaxed">
              Milhares de famílias da Grande Niterói e Leste Fluminense ainda pagam aluguel sem saber que <strong className="text-white">já se qualificam</strong> para o Minha Casa Minha Vida. O programa federal libera subsídios de até <strong className="text-white">R$ 55 mil*</strong>, juros menores que o mercado e até 35 anos para pagar — com parcelas que costumam ser inferiores ao aluguel que você paga hoje.
            </p>

            {/* Prova social + urgência */}
            <div className="bg-slate-800/80 border border-slate-700/50 rounded-2xl p-6 mb-8 shadow-inner shadow-slate-900/50">
              <p className="text-slate-200 leading-relaxed">
                Com as <strong className="text-white">regras ampliadas de 2026</strong>, famílias com renda de até R$ 13.000 mensais podem participar. Quanto antes você simular, mais tempo tem para aproveitar os lotes disponíveis nos lançamentos de São Gonçalo, Niterói e Maricá — <strong className="text-orange-300">as unidades se esgotam antes da entrega das chaves.</strong>
              </p>
            </div>

            <a
              href="/#simulacao"
              className="inline-flex items-center justify-center bg-transparent border-2 border-accent text-accent hover:bg-accent hover:text-white font-bold py-3 px-8 rounded-xl transition-colors mx-auto lg:mx-0 w-full lg:w-auto"
              aria-label="Descobrir minha vantagem no Minha Casa Minha Vida"
            >
              Descobrir minha vantagem →
            </a>
          </motion.div>

          <motion.div
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid sm:grid-cols-2 gap-4"
          >
            {FAIXAS.map((item, idx) => (
              <div key={idx} className="bg-slate-800/80 border border-slate-700 rounded-2xl p-6 shadow-xl relative overflow-hidden group hover:border-slate-500 transition-colors">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Landmark className="w-16 h-16 text-white" />
                </div>
                <div className="flex items-center space-x-2 text-success items-start mb-3">
                  <CheckCircle2 className="w-6 h-6 flex-shrink-0" />
                  <span className="font-extrabold text-base tracking-widest uppercase text-white">{item.faixa}</span>
                </div>
                <div className="text-sm text-slate-400 mb-1 font-medium">
                  Renda familiar mensal:
                </div>
                <div className="text-2xl font-black text-white">
                  {item.renda}
                </div>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
