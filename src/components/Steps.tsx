import { m as motion } from 'motion/react';
import { MessageCircle, FileText, ClipboardCheck, Key } from 'lucide-react';

const STEPS = [
  {
    icon: <MessageCircle className="w-8 h-8 text-primary" />,
    title: "1. Simulação gratuita",
    desc: "Você preenche o formulário ou chama no WhatsApp. Joel Marcos analisa sua renda, FGTS e perfil e já mostra em quanto tempo você pode sair do aluguel — sem custo e sem compromisso."
  },
  {
    icon: <FileText className="w-8 h-8 text-primary" />,
    title: "2. Escolha o apartamento",
    desc: "Com base no seu perfil, Joel apresenta os lançamentos disponíveis em São Gonçalo, Niterói, Maricá ou Itaboraí que melhor combinam com seu orçamento e localização ideal."
  },
  {
    icon: <ClipboardCheck className="w-8 h-8 text-primary" />,
    title: "3. Aprovação no banco",
    desc: "Joel cuida da documentação e acompanha a análise de crédito na Caixa Econômica Federal. A maioria dos clientes tem resposta preliminar em até 48 horas úteis após a entrega completa dos documentos."
  },
  {
    icon: <Key className="w-8 h-8 text-primary" />,
    title: "4. Assinatura e chaves",
    desc: "Contrato assinado com o banco e a construtora — é só aguardar a entrega. Joel continua do seu lado até as chaves estarem na sua mão e você entrar pela primeira vez no seu lar."
  }
];

export default function Steps() {
  return (
    <section className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          {/* H2 — AEO: pergunta de jornada do comprador */}
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
            Como comprar seu apartamento pelo Minha Casa Minha Vida — do zero às chaves
          </h2>
          <p className="text-lg text-slate-600 text-center">
            4 passos simples. Joel Marcos cuida de toda a burocracia para que você só precise dizer "sim".
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {STEPS.map((step, idx) => (
            <motion.div 
              key={idx}
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all relative overflow-hidden flex flex-col items-center text-center lg:items-start lg:text-left"
            >
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-blue-50 rounded-full z-0"></div>
              
              <div className="relative z-10 w-full">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6 mx-auto lg:mx-0">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm text-justify lg:text-left">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
