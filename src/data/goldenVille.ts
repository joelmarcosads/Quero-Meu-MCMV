// Dados compartilhados entre a landing /golden-ville-maria-paula-niteroi e o JSON-LD (src/seo/routes.ts).
// O FAQ visível e o FAQPage do schema usam o MESMO texto (exigência do Google).
//
// Origem das informações comerciais:
//  - ficha da campanha enviada pelo corretor Joel Marcos em 17/12/2026 (preço inicial autorizado, "10 min dos centros",
//    condomínio fechado e portaria 24h);
//  - Book Digital do empreendimento (Grupo Natus), enviado pelo corretor em 17/12/2026: ficha técnica, vagas, elevadores,
//    lazer, plantas ilustrativas, incorporadora e distâncias.
// Não consta em nenhuma fonte: metragens, prazo de entrega e coordenadas. Não inventar.
// Em divergência, vale o book (material da incorporadora).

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
  'Golden Ville Residence, em Maria Paula (Niterói): apartamentos de 2 quartos com suíte, varanda e 1 vaga, piscina, academia e espaço gourmet. A partir de R$ 297 mil.';
export const GV_H1 = 'Golden Ville Residence: apartamentos de 2 quartos com suíte e varanda em Maria Paula, Niterói';

export const GV_INCORPORADORA = 'Grupo Natus';
export const GV_REGISTRO = 'Registro da incorporação sob o R-09 da matrícula 9707';
export const GV_AVISO_IMAGENS = 'Imagens meramente ilustrativas. Mobiliário e decoração das plantas são sugestões e não fazem parte do contrato de compra e venda do imóvel.';

export const GV_OG_IMAGE = 'https://queromeumcmv.com.br/og/og-golden-ville.jpg';

export const GV_AMENIDADES = [
  { name: 'Piscina', value: 'Sim' },
  { name: 'Academia', value: 'Sim' },
  { name: 'Espaço gourmet', value: 'Sim' },
  { name: 'Salão de festas', value: 'Sim' },
  { name: 'Sala de reunião', value: 'Sim' },
  { name: '1 vaga por apartamento', value: 'Sim' },
  { name: '2 elevadores', value: 'Sim' },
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
      'O Golden Ville Residence fica na Rua Frederico Malesherbes Figueredo, no bairro Maria Paula, em Niterói (RJ). O bairro tem o Trevo de Maria Paula, com posto BR 24 horas, Lojas Americanas e Supermercado Real, e fica a cerca de 10 minutos dos centros de Niterói e de São Gonçalo. O acesso à Ponte Rio-Niterói é de 10 km e as praias de Itaipu e Piratinga ficam a 16 km (Itacoatiara, a 18 km). Distâncias aproximadas; os tempos variam conforme o trânsito.',
  },
  {
    pergunta: 'Quais são os apartamentos do Golden Ville Residence?',
    resposta:
      'São apartamentos de 2 quartos, sendo 1 suíte, com varanda e 1 vaga de garagem por apartamento. A torre é única, com 104 unidades, 8 apartamentos por andar e 2 elevadores. O piso é de laminado de madeira nos quartos, na sala e na circulação, e de cerâmica na cozinha, no banheiro e na varanda. Metragens e unidades disponíveis são enviadas pelo corretor depois que você preenche o formulário.',
  },
  {
    pergunta: 'Quais itens de lazer o Golden Ville Residence oferece?',
    resposta:
      'O condomínio tem piscina, academia (espaço fitness), espaço gourmet, salão de festas e sala de reunião, em um condomínio fechado com portaria 24h.',
  },
  {
    pergunta: 'O Golden Ville Residence tem portaria 24h e é condomínio fechado?',
    resposta:
      'Sim. O empreendimento é um condomínio fechado, em torre única com 104 unidades, e conta com portaria 24h.',
  },
  {
    pergunta: 'Quem constrói o Golden Ville Residence?',
    resposta:
      'A incorporação e a construção são do Grupo Natus. O registro da incorporação é o R-09 da matrícula 9707.',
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
      'Preencha o formulário desta página. O corretor Joel Marcos (CRECI 39.583F) retorna com valores, metragens e unidades disponíveis e faz a simulação de financiamento para a sua renda.',
  },
];
