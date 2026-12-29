// Todo o conteudo que muda no dia a dia fica aqui. O site se atualiza sozinho no npm run dev.

export type Curso = {
  id: string
  nucleo: 'vocal' | 'instrumental'
  nome: string
  de: number
  ate: number | null
  idade: string
  foto: string
  foco: number
  altura: number
  alt: string
  texto: string
}
export type Evento = { data: string; nome: string; local: string }

export const site = 'https://cameratafilarmonica.org'

export const contato = {
  email: 'contato@cameratafilarmonica.org',
  telefone: '(19) 98303-7213',
  tel: '+5519983037213',
  rua: 'Rua Hércules Mazzoni, 873 - Centro',
  cidade: 'Indaiatuba - SP, 13330-250',
  inscricao: 'https://linktr.ee/camerataindaiatuba',
  instagram: 'https://www.instagram.com/camerataacafi/',
  facebook: 'https://www.facebook.com/camerataacafi',
  youtube: 'https://www.youtube.com/@cameratafilarmonicadeindai2667',
  horarios: [
    ['Segunda-feira', '14h às 22h'],
    ['Terça-feira', '9h às 22h'],
    ['Quarta a sexta-feira', '14h às 22h'],
    ['Sábado', '9h às 12h'],
    ['Domingo', 'Fechado'],
  ],
  // Mesmos horarios para o aviso "aberto agora": domingo a sabado, [abre, fecha]
  semana: <([number, number] | null)[]>[null, [14, 22], [9, 22], [14, 22], [14, 22], [14, 22], [9, 12]],
}

// Datas no formato AAAA-MM-DD. Evento que ja passou muda de texto sozinho.
export const eventos: Evento[] = [
  { data: '2026-10-31', nome: 'Sound of the Rings', local: 'Teatro CIAEI, Indaiatuba - SP' },
]

// de/ate = idades; ate: null significa "em diante"
// foco e altura (em %) controlam a barra do curso na abertura do site
export const cursos: Curso[] = [
  { id: 'musicalizacao', foco: 46, altura: 58, nucleo: 'vocal', nome: 'Musicalização Infantil', de: 3, ate: 6, idade: '3 a 6 anos', foto: 'musicalizacao', alt: 'Crianças sentadas em roda com a professora em um tapete colorido',
    texto: 'Atividades lúdicas para iniciação musical, estimulando percepções motoras e rítmicas através de instrumentos Orff.' },
  { id: 'cantares-infantil', foco: 63, altura: 92, nucleo: 'vocal', nome: 'Coro Cantares Infantil', de: 7, ate: 17, idade: '7 a 11 anos na sede, 7 a 17 anos nas EMEBs', foto: 'cantares-infantil', alt: 'Coro infantil cantando com gestos em uma biblioteca',
    texto: 'Um espaço para aprimorar habilidades técnicas vocais, explorar repertórios musicais e desenvolver a performance artística através da prática de canto coral.' },
  { id: 'cantares-juvenil', foco: 52, altura: 70, nucleo: 'vocal', nome: 'Coro Cantares Juvenil', de: 12, ate: 17, idade: '12 a 17 anos', foto: 'cantares-juvenil', alt: 'Jovens cantoras no palco, à frente da orquestra',
    texto: 'Aprimoramento da técnica vocal e da musicalidade, buscando promover a socialização, o trabalho em equipe, a disciplina e a apreciação pela música.' },
  { id: 'cantares-adulto', foco: 50, altura: 48, nucleo: 'vocal', nome: 'Coro Cantares Adulto', de: 18, ate: null, idade: 'A partir de 18 anos', foto: 'cantares-adulto', alt: 'Coro adulto se apresentando para o público em uma igreja',
    texto: 'Espaço para aprimoramento técnico e exploração de repertórios diversos, com temporada própria de concertos e integração com os demais grupos de referência da ACAFI.' },
  { id: 'aprendiz-comunidade', foco: 62, altura: 84, nucleo: 'instrumental', nome: 'Camerata Aprendiz e Camerata Comunidade', de: 7, ate: 17, idade: '7 a 17 anos', foto: 'violoncelos', alt: 'Crianças e adolescentes tocando violoncelo em uma biblioteca',
    texto: 'Aulas de cordas friccionadas, sopros e percussão (sopros e percussão apenas na sede) para crianças e adolescentes, sem necessidade de conhecimento prévio ou instrumento próprio, desenvolvendo técnicas específicas dos instrumentos e preparando para possíveis carreiras no universo musical.' },
  { id: 'camerata-livre', foco: 52, altura: 64, nucleo: 'instrumental', nome: 'Camerata Livre', de: 18, ate: null, idade: 'A partir de 18 anos', foto: 'camerata-livre', alt: 'Adultos tocando violino em apresentação',
    texto: 'Um espaço pioneiro no ensino de cordas friccionadas para adultos sem conhecimento prévio ou instrumento próprio, desenvolvendo habilidades técnicas e abrindo novas portas de conhecimento e possibilidades.' },
  { id: 'orquestra-guarany', foco: 50, altura: 76, nucleo: 'instrumental', nome: 'Orquestra Guarany', de: 16, ate: null, idade: 'A partir de 16 anos', foto: 'sala-concerto', alt: 'Orquestra em pé no palco de uma grande sala de concertos, diante do público',
    texto: 'Orquestra sinfônica comunitária formada por músicos de diferentes níveis, realizando repertórios desafiadores e temporada própria de concertos.' },
]

export const historia = [
  ['2013', 'O começo', 'Um grupo de músicos se junta à maestra Natália Larangeira com o propósito de formar um novo conjunto musical na cidade de Indaiatuba.'],
  ['2014', 'Início oficial', 'No dia 4 de maio de 2014, a Associação Camerata Filarmônica de Indaiatuba tem seu início oficial.'],
  ['2019', 'Utilidade pública', 'Em parceria com a Secretaria de Cultura de Indaiatuba, a ACAFI é reconhecida como utilidade pública e lança o projeto Camerata Comunidade, pioneiro no ensino musical de cordas friccionadas e canto coral nas EMEBs do município.'],
  ['2021', 'Conselho Municipal da Criança e do Adolescente (CMDCA)', 'Com o projeto Camerata Aprendiz, a ACAFI garante a progressão pedagógica oferecendo aulas gratuitas para crianças e adolescentes na sede da Associação.'],
  ['2022', 'Ponto de Cultura', 'Em um passo importante, a ACAFI é reconhecida como Ponto de Cultura, conquistando ainda mais espaços e recursos oferecidos pelo Estado.'],
]

export const valores = [
  ['Inclusão social', 'Compromisso em garantir o acesso democrático à cultura e à música, promovendo oportunidades para todos, independentemente de origem social ou econômica.'],
  ['Excelência artística', 'Valorização da qualidade e profissionalismo nas práticas musicais e pedagógicas, buscando sempre o aprimoramento técnico e artístico.'],
  ['Educação transformadora', 'Enxergar a música como uma ferramenta poderosa para o desenvolvimento humano e social, oferecendo programas educacionais que capacitem e inspirem crianças, jovens e adultos.'],
  ['Sustentabilidade cultural', 'Atuar de forma a preservar e fomentar a cultura local e nacional, promovendo a música de concerto e outras manifestações culturais como parte de um legado sustentável para as futuras gerações.'],
  ['Colaboração e parcerias', 'Fortalecer alianças com instituições públicas, privadas e com a comunidade, acreditando que o trabalho conjunto potencializa os resultados e amplia o impacto social e cultural.'],
  ['Responsabilidade social', 'Desenvolver ações que promovam o bem-estar da comunidade, atuando com ética, transparência e respeito às pessoas e ao meio ambiente.'],
]

export const galeria = [
  ['concerto-piano', 'Orquestra, piano e solistas em uma sala de concertos'],
  ['trompete', 'Trompetista da orquestra durante um concerto'],
  ['regente', 'Artista à frente da orquestra, vista de trás dos músicos'],
  ['coro-infantil', 'Crianças do coro cantando lado a lado'],
  ['contrabaixos', 'Naipe de contrabaixos e violoncelos'],
  ['palco', 'Orquestra completa no palco, com cortina vermelha ao fundo'],
  ['trompas', 'Quarteto de trompas em apresentação'],
]

// Balanco 2025: as paginas ainda estao hospedadas no construtor antigo.
// Antes de cancelar aquele plano, troque por um PDF em public/ (veja o README).
const base = 'https://storage.googleapis.com/production-hostgator-brasil-v1-0-9/599/1984599/a80ZbG6R/'
const paginas = [
  'bd5b75e0bd3e418bb999a5b349e131c9',
  '7816b27e75a843c2823b84dab10384f6',
  '71873bf8aa7740df9bb1c4adaabe1ef5',
  'e23f3a279f9c4af2b43af826c8bb89ca',
  'dfcdeed470494757b22e8a72e75445f1',
  'e92bcc64fb90428883d4dd14ff7be702',
  '5313627e375845168a42d7067ecf9eff',
  'af7297d4dba947b0917c76540a6b316d',
  '7691039643af4bf3a7b85fdacafe8b14',
  '0008c0493bf042dbaf17f5f01fb525be',
  '61bfbd8de5674b028d358ef9484239c6',
  'd0704db913224a11b50181f61b2b69f1',
  'c9de5e0b31a74aca954d393abc423bc8',
  '6feef53f17f44938b33e49b24a977357',
  'eb0c1c5f03434f7eb409f709f30dddbd',
  '57b5add02b3349088b5a7727e7ff3c2e',
].map(p => base + p)
export const balanco = ([
  ['Carta de responsabilidade da administração', 1, 1],
  ['Balancete', 2, 4],
  ['Balanço patrimonial', 5, 6],
  ['Demonstração do resultado do exercício', 7, 8],
  ['Demonstração das mutações do patrimônio líquido', 9, 9],
  ['Notas explicativas', 10, 16],
] as [string, number, number][]).map(([nome, a, b]) => ({ nome, paginas: paginas.slice(a - 1, b).map((url, i) => ({ numero: a + i, url })) }))

export const menu = [
  { href: '/quem-somos/', nome: 'Quem somos' },
  { href: '/cursos/', nome: 'Cursos' },
  { href: '/contato/', nome: 'Contato' },
  { href: '/transparencia/', nome: 'Transparência' },
]

export const email = (assunto: string) => `mailto:${contato.email}?subject=${encodeURIComponent(assunto)}`
