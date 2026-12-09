// Dados compartilhados entre a página /minha-casa-minha-vida e o JSON-LD (src/seo/routes.ts).
// Assim, o texto visível e o schema nunca divergem.
//
// Fontes conferidas em 09/12/2026:
//  • Portaria MCID nº 333, de 30/03/2026 (DOU 01/04/2026, Seção 1, p. 47): limites de renda
//    urbanos — Faixa 1 até R$ 3.200; Faixa 2 de R$ 3.200,01 a R$ 5.000; Faixa 3 de R$ 5.000,01
//    a R$ 9.600; teto de R$ 13.000 citado no art. 1º (Faixa 4).
//  • Agência Gov, 01/04/2026: Faixa 4 com teto de renda de R$ 13 mil; tetos de imóvel de
//    R$ 400 mil (Faixa 3) e R$ 600 mil (Faixa 4), aprovados pelo Conselho Curador do FGTS em 24/03/2026.
//  • "Subsídio de até R$ 55 mil": mantido por consistência com as demais páginas do site; não foi
//    possível confirmar em fonte oficial acessível nesta conferência (ver pendências na entrega).
//  • Juros por faixa: NÃO publicados (não confirmados em fonte oficial). A Caixa informa a taxa na simulação.

export const MCMV_PATH = '/minha-casa-minha-vida';
export const MCMV_DATA_CONFERENCIA = '09/12/2026';
export const MCMV_DATA_ISO = '2026-12-09';

export const MCMV_TITLE = 'Minha Casa Minha Vida: Requisitos, Faixas e Como Participar';
export const MCMV_DESCRIPTION =
  'Veja quem pode participar do Minha Casa Minha Vida: faixas de renda, subsídio, FGTS e documentos. Simulação gratuita com corretor CRECI em Itaboraí.';
export const MCMV_H1 = 'Minha Casa Minha Vida: veja se sua família pode participar';
export const MCMV_OG_SRC = 'og-mcmv-programa.jpg';

export const MCMV_FONTE_PORTARIA =
  'https://www.gov.br/cidades/pt-br/acesso-a-informacao/institucional/base-juridica/portarias/PORTARIAMCIDN333DE30DEMARODE2026.pdf';
export const MCMV_FONTE_AGENCIA_GOV =
  'https://agenciagov.ebc.com.br/noticias/202604/portaria-atualiza-limites-renda-minha-casa-minha-vida';

export const MCMV_AVISO_SUBSIDIO =
  '*Valor máximo de referência. O subsídio depende da renda, do município do imóvel, da composição familiar, da disponibilidade de recursos e da análise da Caixa.';

export interface FaixaMcmv {
  faixa: string;
  renda: string;
  teto: string;
  condicao: string;
}

export const FAIXAS_MCMV: FaixaMcmv[] = [
  {
    faixa: 'Faixa 1',
    renda: 'Até R$ 3.200',
    teto: 'Varia conforme o município',
    condicao: 'Pode ter subsídio (até R$ 55 mil*)',
  },
  {
    faixa: 'Faixa 2',
    renda: 'De R$ 3.200,01 a R$ 5.000',
    teto: 'Varia conforme o município',
    condicao: 'Pode ter subsídio, com valor conforme a renda*',
  },
  {
    faixa: 'Faixa 3',
    renda: 'De R$ 5.000,01 a R$ 9.600',
    teto: 'Até R$ 400 mil',
    condicao: 'Sem subsídio direto; juros definidos pela Caixa',
  },
  {
    faixa: 'Faixa 4',
    renda: 'De R$ 9.600,01 a R$ 13.000',
    teto: 'Até R$ 600 mil',
    condicao: 'Sem subsídio direto; juros definidos pela Caixa',
  },
];

export const RESPOSTA_RAPIDA_MCMV =
  'O Minha Casa Minha Vida atende famílias com renda bruta mensal de até R$ 13.000, divididas em 4 faixas. As Faixas 1 e 2 (até R$ 5.000) podem receber subsídio; as Faixas 3 e 4 contam com financiamento da Caixa em condições do programa. O imóvel precisa ser para moradia e toda contratação passa pela análise de crédito da Caixa.';

export const FAQ_MCMV_PROGRAMA = [
  {
    question: 'Quem pode participar do Minha Casa Minha Vida?',
    answer:
      'Podem participar famílias com renda bruta mensal de até R$ 13.000 que vão comprar o imóvel para morar e atendem às regras da Caixa sobre crédito e propriedade de outro imóvel. A renda define a faixa (1 a 4) e cada caso passa por análise de crédito.',
  },
  {
    question: 'Qual é a renda máxima para o Minha Casa Minha Vida?',
    answer:
      'A renda familiar bruta mensal máxima é de R$ 13.000 (Faixa 4). Os limites são: Faixa 1 até R$ 3.200; Faixa 2 de R$ 3.200,01 a R$ 5.000; Faixa 3 de R$ 5.000,01 a R$ 9.600; Faixa 4 de R$ 9.600,01 a R$ 13.000. Fonte: Portaria MCID nº 333/2026 e Ministério das Cidades.',
  },
  {
    question: 'Qual é o valor máximo do imóvel no programa?',
    answer:
      'O teto depende da faixa: até R$ 400 mil na Faixa 3 e até R$ 600 mil na Faixa 4. Nas Faixas 1 e 2, o teto varia conforme o município do imóvel.',
  },
  {
    question: 'Quanto é o subsídio do Minha Casa Minha Vida?',
    answer:
      'O subsídio pode chegar a até R$ 55 mil nas Faixas 1 e 2, conforme a renda, o município do imóvel, a composição familiar e a disponibilidade de recursos. É um desconto que não precisa ser devolvido, desde que as regras do programa sejam cumpridas.',
  },
  {
    question: 'Posso usar o FGTS no Minha Casa Minha Vida?',
    answer:
      'Sim, quando você cumpre as regras do FGTS, como o tempo de trabalho sob o regime do fundo e a condição de não ter outro imóvel que impeça o uso. O saldo pode reduzir o valor financiado ou ajudar nas parcelas. A Caixa confirma a elegibilidade na análise.',
  },
  {
    question: 'Quais documentos preciso para financiar?',
    answer:
      'Documento de identidade com foto, CPF, comprovante de residência recente, certidão de estado civil e comprovantes de renda. Autônomos e MEIs costumam apresentar extratos bancários e declaração de Imposto de Renda. A lista completa está na página de documentos do MCMV.',
  },
  {
    question: 'Autônomo ou trabalhador informal pode comprar pelo programa?',
    answer:
      'Sim. Autônomos, MEIs e trabalhadores informais podem participar comprovando a renda conforme as exigências da Caixa, geralmente com extratos bancários e Imposto de Renda. A aprovação depende da análise de crédito.',
  },
  {
    question: 'Como consultar os imóveis disponíveis?',
    answer:
      'Preencha o formulário desta página com cidade, quartos e faixa de renda. O corretor Joel Marcos (CRECI 39.583F) retorna com as opções que cabem no seu perfil em Itaboraí, São Gonçalo ou Niterói. A simulação é gratuita e a aprovação de crédito depende da análise da Caixa.',
  },
];
