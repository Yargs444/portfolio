// =============================================================
// DADOS DO PORTFÓLIO
// Tudo que é texto/informação fica aqui. Pra mudar um link,
// um texto ou adicionar um projeto, é só mexer neste arquivo.
// =============================================================

export const links = {
  github: 'https://github.com/Yargs444',
  curriculo: '/curriculo.pdf', // PDF fica na pasta "public"
  rbTennis: 'https://rb-tennis-site.vercel.app/',
  email: 'yagooliver444@gmail.com',
  linkedin: 'https://www.linkedin.com/in/yago-oliveira-dev/',
  whatsapp: 'https://wa.me/5516991206350',
}

export const menu = [
  { nome: 'Início', href: '#inicio' },
  { nome: 'Sobre', href: '#sobre' },
  { nome: 'Projetos', href: '#projetos' },
  { nome: 'Experiência', href: '#experiencia' },
  { nome: 'Contato', href: '#contato' },
]

export const numeros = [
  { valor: '2+', texto: ['anos criando', 'interfaces'] },
  { valor: '4', texto: ['projetos web', 'e mobile'] },
  { valor: 'React', texto: ['+ React Native', '+ Next.js'], azul: true },
]

export const stack = [
  'React',
  'React Native',
  'Next.js',
  'JavaScript',
  'Firebase',
  'Styled Components',
  'Figma',
  'Git',
]

// -------------------------------------------------------------
// PROJETOS
// "tela" diz qual componente aparece dentro do celular
// (veja src/components/telas). "aparelho" pode ser
// "celular" ou "navegador".
// -------------------------------------------------------------
export const projetos = [
  {
    id: 'financas',
    nome: 'App Finanças',
    tipo: 'REACT NATIVE',
    descricao: 'Receitas e despesas com login, saldo do dia e histórico filtrado por data.',
    aparelho: 'celular',
    tela: 'financas',
    cor: '#3B3DBF',
    link: links.github,
    card: { titulo: 'Receita registrada', valor: '+ R$ 780,30', rodape: 'Hoje · 13/12', tag: 'receita', cor: '#00B94A' },
  },
  {
    id: 'conversor',
    nome: 'Conversor de Moeda',
    tipo: 'REACT NATIVE',
    descricao: 'Escolhe a moeda, digita o valor e a cotação do dia vem de uma API.',
    aparelho: 'celular',
    tela: 'conversor',
    cor: '#FB4B57',
    link: links.github,
    card: { titulo: 'Cotação da API', valor: 'US$ 150', rodape: 'convertido em R$', tag: 'USD', cor: '#FB4B57' },
  },
  {
    id: 'alcool',
    nome: 'Álcool ou Gasolina?',
    tipo: 'REACT NATIVE',
    descricao: 'Digita os dois preços e o app diz qual compensa mais abastecer.',
    aparelho: 'celular',
    tela: 'alcool',
    cor: '#FF5733',
    link: links.github,
    card: { titulo: 'Resultado', valor: 'Compensa álcool', rodape: 'R$ 4.60 x R$ 7.30', tag: '63%', cor: '#34C759' },
  },
  {
    id: 'rbtennis',
    nome: 'RB Tennis',
    tipo: 'SITE · REACT',
    descricao: 'Landing page de professor de tênis, com agendamento pelo WhatsApp.',
    aparelho: 'navegador',
    tela: 'rbtennis',
    cor: '#D9F24B',
    link: links.rbTennis,
    card: { titulo: 'No ar na Vercel', valor: 'Agendar aula', rodape: 'vai direto pro WhatsApp', tag: 'site', cor: '#7E9A1C' },
  },
]

// -------------------------------------------------------------
// EXPERIÊNCIAS
// "linhas" = quais linhas do arquivo experiencia.js ficam
// destacadas no editor quando essa experiência está ativa.
// -------------------------------------------------------------
export const experiencias = [
  {
    id: 'agora',
    empresa: 'Estudos & projetos',
    cargo: 'DEV REACT · REACT NATIVE',
    tempo: 'agora',
    descricao: 'Estudo React, React Native e Next.js todo dia e transformo o que aprendo em projetos reais, como o App Finanças e o site RB Tennis.',
    tags: ['React', 'React Native', 'Next.js'],
    linhas: [3, 3],
    card: { titulo: 'Agora', valor: 'Dev React & RN', rodape: 'faculdade + cursos + projetos', tag: 'estudando' },
  },
  {
    id: 'rgb',
    empresa: 'RGB',
    cargo: 'DIAGRAMADOR DE SITES',
    tempo: '2a 4m',
    descricao: 'Montava sites de clientes de uma agência de marketing pixel a pixel no Figma e entregava tudo pronto pro time de desenvolvimento.',
    tags: ['Figma', 'Layout de sites', 'UI'],
    linhas: [4, 8],
    card: { titulo: 'RGB · agência de marketing', valor: '2 anos e 4 meses', rodape: 'ferramenta: Figma', tag: 'design' },
  },
  {
    id: 'bess',
    empresa: 'Bess Tecidos',
    cargo: 'ALMOXARIFE',
    tempo: '1a 6m',
    descricao: 'Cuidava da entrada, saída e conferência do estoque. Foi onde aprendi a seguir processo e prestar atenção em cada detalhe.',
    tags: ['Organização', 'Processos'],
    linhas: [9, 9],
    card: { titulo: 'Bess Tecidos · desde 2022', valor: '1 ano e meio', rodape: 'almoxarife', tag: 'estoque' },
  },
  {
    id: 'yep',
    empresa: 'YEP Imports',
    cargo: 'IMPORTAÇÃO',
    tempo: '5 meses',
    descricao: 'Rotina de empresa, prazos e trabalho em equipe numa importadora.',
    tags: ['Equipe', 'Prazos'],
    linhas: [10, 10],
    card: { titulo: 'YEP Imports', valor: '5 meses', rodape: 'importação', tag: 'equipe' },
  },
]

export const formacao = [
  { rotulo: 'FACULDADE', titulo: 'Engenharia de Software', texto: 'UNIP · formatura em 2027' },
  { rotulo: 'CURSO', titulo: 'React Native & Firebase', texto: 'Sujeito Programador · apps do zero ao login com API' },
  { rotulo: 'CURSO', titulo: 'React.js & Next.js', texto: 'Em andamento · sites e aplicações web' },
]

// -------------------------------------------------------------
// CONTATO
// -------------------------------------------------------------
export const canais = [
  { nome: 'LinkedIn', detalhe: 'ver perfil', href: links.linkedin, icone: 'linkedin' },
  { nome: 'GitHub', detalhe: 'github.com/Yargs444', href: links.github, icone: 'github' },
  { nome: 'WhatsApp', detalhe: 'chamar agora', href: links.whatsapp, icone: 'whatsapp' },
  { nome: 'Currículo', detalhe: 'baixar PDF', href: links.curriculo, icone: 'curriculo' },
]

// conversa de exemplo que aparece no celular da seção Contato
export const conversa = [
  { texto: 'Oi, Yago! Vi seu portfólio e curti muito o App Finanças.', minha: false, hora: '10:02' },
  { texto: 'Você tem disponibilidade pra uma conversa essa semana?', minha: false, hora: '10:02' },
  { texto: 'Oi! Tenho sim. Pode ser amanhã às 10h?', minha: true, hora: '10:04' },
]
