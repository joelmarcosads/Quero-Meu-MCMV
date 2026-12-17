// Dados compartilhados entre a landing /golden-ville-maria-paula-niteroi e o JSON-LD (src/seo/routes.ts).
// O FAQ visível e o FAQPage do schema usam o MESMO texto (exigência do Google).
//
// Origem das informações comerciais: ficha da campanha enviada pelo corretor Joel Marcos em 17/12/2026
// (nome, tipologia, lazer, localização, número de unidades, portaria e preço inicial autorizado).
// Não consta na ficha: incorporadora, metragens, plantas, vagas e prazo de entrega. Não inventar.

export const GV_PATH = '/golden-ville-maria-paula-niteroi';
export const GV_NOME = 'Golden Ville Residence';
export const GV_EMPREENDIMENTO = 'Golden Ville Residence — Maria Paula, Niterói';
export const GV_FORM_NAME = 'lead_golden_ville';
export const GV_DATA_CONFERENCIA = '17/12/2026';
export const GV_DATA_ISO = '2026-12-17';

export const GV_PRECO_A_PARTIR = 297000;
export const GV_PRECO_TEXTO = 'R$ 297.000';
export const GV_AVISO_PRECO = '*Os valores podem sofrer alterações sem prévio aviso. Consulte a disponibilidade com o corretor.';

export const GV_ENDERECO = 'Rua Frederico Malesherbes Figueredo, Maria Paula, Niterói (RJ)';

export const GV_TITLE = 'Golden Ville Residence Niterói | A partir de R$ 297 mil';
export const GV_DESCRIPTION =
  'Golden Ville Residence, em Maria Paula (Niterói): apartamentos de 2 quartos com suíte e varanda, piscina, academia e espaço gourmet. A partir de R$ 297 mil.';
export const GV_H1 = 'Golden Ville Residence: apartamentos de 2 quartos com suíte e varanda em Maria Paula, Niterói';

export const GV_OG_IMAGE = 'https://queromeumcmv.com.br/og/og-golden-ville.jpg';

export const GV_AMENIDADES = [
  { name: 'Piscina', value: 'Sim' },
  { name: 'Academia', value: 'Sim' },
  { name: 'Espaço gourmet', value: 'Sim' },
  { name: 'Salão de festas', value: 'Sim' },
  { name: 'Condomínio fechado', value: 'Sim' },
  { name: 'Portaria 24h', value: 'Sim' },
];

export const FAQ_GV = [
  {
    pergunta: 'Quanto custa um apartamento no Golden Ville Residence?',
    resposta:
      'Os apartamentos do Golden Ville Residence partem de R$ 297.000. O valor de cada unidade pode variar conforme o andar e a posição. Os valores podem sofrer alterações sem prévio aviso; consulte a disponibilidade e a tabela atualizada com o corretor.',
  },
  {
    pergunta: 'Onde fica o Golden Ville Residence?',
    resposta:
      'O Golden Ville Residence fica na Rua Frederico Malesherbes Figueredo, no bairro Maria Paula, em Niterói (RJ). A localização é a cerca de 10 minutos dos centros de Niterói e de São Gonçalo e a 14 km das praias da Região Oceânica. Os tempos de deslocamento variam conforme o trânsito.',
  },
  {
    pergunta: 'Quais são os apartamentos do Golden Ville Residence?',
    resposta:
      'São apartamentos de 2 quartos com suíte e varanda. O condomínio tem 104 unidades. Metragens, plantas e unidades disponíveis são enviadas pelo corretor depois que você preenche o formulário.',
  },
  {
    pergunta: 'Quais itens de lazer o Golden Ville Residence oferece?',
    resposta:
      'O condomínio tem piscina, academia, espaço gourmet e salão de festas, em um condomínio fechado com portaria 24h.',
  },
  {
    pergunta: 'O Golden Ville Residence tem portaria 24h e é condomínio fechado?',
    resposta:
      'Sim. O empreendimento é um condomínio fechado com 104 unidades e portaria 24h.',
  },
  {
    pergunta: 'Posso financiar um apartamento do Golden Ville com o Minha Casa Minha Vida?',
    resposta:
      'O valor inicial de R$ 297.000 está abaixo do teto de imóvel de R$ 400 mil da Faixa 3 do programa, conforme as regras divulgadas em 2026. Se você pode usar o Minha Casa Minha Vida depende da renda familiar, do cadastro e da análise de crédito da Caixa. O corretor faz a simulação para o seu caso, sem compromisso.',
  },
  {
    pergunta: 'Posso usar o FGTS na compra do apartamento?',
    resposta:
      'Pode, desde que você cumpra as regras do FGTS, como ter ao menos 3 anos de trabalho sob o regime, somando períodos diferentes, e que o imóvel e o financiamento se enquadrem. A análise final é da Caixa; o corretor orienta o passo a passo.',
  },
  {
    pergunta: 'Como recebo as plantas e a tabela de valores do Golden Ville Residence?',
    resposta:
      'Preencha o formulário desta página. O corretor Joel Marcos (CRECI 39.583F) retorna com valores, plantas e unidades disponíveis e faz a simulação de financiamento para a sua renda.',
  },
];
