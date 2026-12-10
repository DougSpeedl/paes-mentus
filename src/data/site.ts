/*
  Dados da Mentu's Pães (tirados do site atual mentus.com.br).
  Tudo que aparece no site sai daqui.
*/
export const site = {
  name: "Mentu's Pães",
  slogan: 'O verdadeiro pão',
  founded: 1990,
  address: {
    street: 'R. Célio Veiga, 2070',
    district: 'Jardim das Acácias',
    city: 'São José – SC',
    zip: '88111-315',
    maps: 'https://www.google.com/maps/search/?api=1&query=R.+C%C3%A9lio+Veiga%2C+2070+-+Jardim+das+Ac%C3%A1cias%2C+S%C3%A3o+Jos%C3%A9+-+SC',
  },
  instagram: { url: 'https://www.instagram.com/mentus_paes', handle: '@mentus_paes' },
  facebook: { url: 'https://www.facebook.com/mentuspaes', handle: 'mentuspaes' },
}

/** Setores de atendimento no WhatsApp (números e mensagens do site atual). */
export const departments = [
  {
    id: 'orcamentos',
    label: 'Orçamentos',
    text: 'Preços, pedidos e informações dos produtos',
    phone: '5548992017041',
    display: '(48) 99201-7041',
    message: 'Olá! Estou interessado em mais informações dos produtos.',
  },
  {
    id: 'vagas',
    label: 'Vagas',
    text: 'Envie seu currículo para os processos seletivos',
    phone: '554832465927',
    display: '(48) 3246-5927',
    message: 'Olá! Estou enviando meu currículo para me candidatar a novos processos seletivos da empresa.',
  },
  {
    id: 'reclamacoes',
    label: 'Reclamações',
    text: 'Relate um problema e peça esclarecimentos',
    phone: '554832465927',
    display: '(48) 3246-5927',
    message: 'Olá, tive um problema relacionado à empresa e gostaria de solicitar esclarecimentos.',
  },
  {
    id: 'financeiro',
    label: 'Financeiro',
    text: 'Fale direto com o setor financeiro',
    phone: '5548991151407',
    display: '(48) 99115-1407',
    message: "Olá! Gostaria de falar com o setor financeiro da Mentu's Pães.",
  },
] as const

export function whatsappLink(phone: string, message: string) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}

export const orcamentos = departments[0]
export function orcamentoLink(message: string = orcamentos.message) {
  return whatsappLink(orcamentos.phone, message)
}

export const nav = [
  { label: 'Início', href: '/#inicio' },
  { label: 'Nossa história', href: '/#historia' },
  { label: 'Produtos', href: '/produtos/' },
  { label: 'Diferenciais', href: '/#diferenciais' },
  { label: 'Contato', href: '/#contato' },
]

export type LineId = 'gourmet' | 'fatia' | 'lanche'

export const lines: { id: LineId; name: string; short: string; text: string; pack: string; tone: 'wine' | 'mustard' | 'sand' }[] = [
  {
    id: 'gourmet',
    name: 'Linha Gourmet',
    short: 'Gourmet',
    text: 'Pães para hambúrguer tipo brioche e tipo roseta, criados para as hamburguerias especializadas.',
    pack: 'brioche',
    tone: 'wine',
  },
  {
    id: 'fatia',
    name: 'Linha Fatia',
    short: 'Fatia',
    text: 'Pão de forma fatiado para o café da manhã, o lanche e a mesa da família.',
    pack: 'tradicional',
    tone: 'mustard',
  },
  {
    id: 'lanche',
    name: 'Linha Lanche',
    short: 'Lanche',
    text: 'Pães para hot dog e hambúrguer, para lanchonetes, supermercados e o lanche em casa.',
    pack: 'hot-dog',
    tone: 'sand',
  },
]

export type Product = {
  id: string
  name: string
  kind: string
  line: LineId
  ingredients: string
  gluten?: boolean
  wide?: boolean // embalagem mais larga que alta
}

export const products: Product[] = [
  {
    id: 'brioche',
    name: 'Brioche',
    kind: 'Pão para hambúrguer tipo brioche',
    line: 'gourmet',
    wide: true,
    ingredients:
      'Farinha de trigo enriquecida com ferro e ácido fólico, amido modificado, soro de leite em pó, gema de ovo em pó, sal, açúcar, dextrose, gordura animal, fermento biológico, reforçador de massa e conservante propionato de cálcio.',
  },
  {
    id: 'roseta',
    name: 'Roseta',
    kind: 'Pão para hambúrguer tipo roseta',
    line: 'gourmet',
    wide: true,
    ingredients:
      'Farinha de trigo enriquecida com ferro e ácido fólico, flocos de soja, farinha de soja, sal, açúcar, queijo prato, orégano, gordura animal, fermento biológico, reforçador de massa e conservante propionato de cálcio.',
  },
  {
    id: 'sem-casca',
    name: 'Sem casca',
    kind: 'Pão de forma fatiado sem casca',
    line: 'fatia',
    gluten: true,
    ingredients:
      'Farinha de trigo enriquecida com ferro e ácido fólico, sal, açúcar, gordura animal, fermento biológico, reforçador de massa e conservante (propionato de cálcio).',
  },
  {
    id: 'tradicional',
    name: 'Tradicional',
    kind: 'Pão de forma fatiado tradicional',
    line: 'fatia',
    gluten: true,
    ingredients:
      'Farinha de trigo enriquecida com ferro e ácido fólico, sal, açúcar, gordura animal, fermento biológico, reforçador de massa e conservante (propionato de cálcio).',
  },
  {
    id: 'leite',
    name: 'Leite',
    kind: 'Pão de forma fatiado de leite',
    line: 'fatia',
    gluten: true,
    ingredients:
      'Farinha de trigo enriquecida com ferro e ácido fólico, sal, açúcar, gordura animal, fermento biológico, reforçador de massa, conservante propionato de cálcio e aromatizante.',
  },
  {
    id: 'hot-dog',
    name: 'Hot-dog',
    kind: 'Pão para lanche tipo hot dog',
    line: 'lanche',
    gluten: true,
    ingredients:
      'Farinha de trigo enriquecida com ferro e ácido fólico, sal, açúcar, gordura animal, fermento biológico, reforçador de massa e conservante (propionato de cálcio).',
  },
  {
    id: 'hamburguer',
    name: 'Hambúrguer',
    kind: 'Pão para lanche tipo hambúrguer',
    line: 'lanche',
    gluten: true,
    ingredients:
      'Farinha de trigo enriquecida com ferro e ácido fólico, sal, açúcar, gordura animal, fermento biológico, reforçador de massa e conservante (propionato de cálcio).',
  },
]

export const lineOf = (id: LineId) => lines.find((l) => l.id === id)!

export const history = [
  { year: '1990', text: "Fundada em uma pequena mercearia, a Mentu's começa suas atividades em São José, Santa Catarina." },
  { year: '1994', text: 'Com a procura de supermercados e lanchonetes, começa a fabricar pães industrializados, sem perder a característica artesanal.' },
  { year: '1995', text: 'Chega uma linha selecionada de pães integrais, uma opção diferenciada e mais saudável.' },
  { year: '2000', text: 'Inauguração da sede própria em São José, onde a empresa está até hoje.' },
  { year: '2008', text: 'A infraestrutura é ampliada, com equipamentos mais modernos e uma frota maior.' },
  { year: '2010', text: 'Criação dos pães para lanche, hot dog e hambúrguer, para o atacado.' },
  { year: '2015', text: 'Todo o maquinário é substituído por equipamentos mais modernos e eficazes.' },
  { year: '2018', text: 'Logística ampliada e renovada para melhorar a qualidade da entrega.' },
  { year: '2021', text: 'Embalagens de cara nova e lançamento da linha de pães gourmet para hambúrguer.' },
]

export const values = [
  { icon: 'home', title: 'Empresa familiar', text: 'Desde 1990 em São José, com a mesma dedicação do começo.' },
  { icon: 'truck', title: 'Frota própria', text: "Mais de 20 veículos levando os produtos Mentu's todos os dias para o litoral catarinense." },
  { icon: 'gear', title: 'Equipamentos modernos', text: 'Maquinário renovado para manter o sabor e a qualidade em cada fornada.' },
  { icon: 'burger', title: 'Linha para hamburguerias', text: 'Pães gourmet tipo brioche e roseta, feitos para as hamburguerias especializadas.' },
] as const

export const yearsActive = new Date().getFullYear() - site.founded
