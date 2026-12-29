// Gera o site estatico em public/. Sem dependencias: node build.mjs
import { mkdirSync, writeFileSync } from 'node:fs'
import { contato as c, eventos, cursos, historia, valores, balanco } from './conteudo.mjs'

const mail = assunto => `mailto:${c.email}?subject=${encodeURIComponent(assunto)}`
const foto = (r, n, alt, sizes = '100vw', extra = 'loading="lazy"') =>
  `<img src="${r}img/${n}-1800.webp" srcset="${r}img/${n}-900.webp 900w, ${r}img/${n}-1800.webp 1800w" sizes="${sizes}" alt="${alt}" ${extra}>`

const menu = [['quem-somos', 'Quem somos'], ['cursos', 'Cursos'], ['contato', 'Contato'], ['transparencia', 'Transparência']]

function pagina(slug, titulo, descricao, corpo) {
  const r = slug ? '../' : './'
  const links = menu.map(([s, t]) => `<a href="${r}${s}/"${s === slug ? ' aria-current="page"' : ''}>${t}</a>`).join('')
  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${titulo}</title>
<meta name="description" content="${descricao}">
<meta property="og:title" content="${titulo}">
<meta property="og:description" content="${descricao}">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:image" content="https://cameratafilarmonica.org/img/violinos-1800.webp">
<meta name="theme-color" content="#961233">
<link rel="icon" href="${r}img/favicon.png">
<link rel="preload" href="${r}fonts/marcellus-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${r}estilo.css">
<script src="${r}site.js" defer></script>
</head>
<body>
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
<header class="topo">
  <a class="marca" href="${r}"><img src="${r}img/logo.png" width="640" height="253" alt="ACAFI, página inicial"></a>
  <button class="abre-menu" aria-expanded="false" aria-controls="menu">Menu</button>
  <nav id="menu" aria-label="Principal">${links}<a class="botao" href="${r}#apoie">Apoie</a></nav>
</header>
<main id="conteudo">
${corpo(r)}
</main>
<footer class="rodape">
  <div>
    <p class="grande">Há mais de 10 anos transformando vidas com a música.</p>
    <p>ACAFI - Associação Camerata Filarmônica</p>
  </div>
  <div>
    <p>${c.rua}<br>${c.cidade}</p>
    <p><a href="mailto:${c.email}">${c.email}</a><br><a href="tel:${c.tel}">${c.telefone}</a></p>
  </div>
  <nav aria-label="Rodapé">${links}</nav>
  <nav aria-label="Redes sociais"><a href="${c.instagram}">Instagram</a><a href="${c.facebook}">Facebook</a><a href="${c.youtube}">YouTube</a></nav>
</footer>
</body>
</html>
`
  mkdirSync(`public/${slug}`, { recursive: true })
  writeFileSync(`public/${slug ? slug + '/' : ''}index.html`, html)
}

/* A pauta: cada curso e uma barra na linha das idades (3 a 18+). */
const INI = 3, FIM = 21
const pos = i => ((i - INI) / (FIM - INI)) * 100
const linha = (r, x) => {
  const fim = x.ate === null ? FIM : x.ate + 1
  return `<li data-de="${x.de}" data-ate="${x.ate ?? 200}"><a href="${r}cursos/#${x.id}">
    <span class="nome">${x.nome}</span>
    <span class="trilho" aria-hidden="true"><i class="${x.nucleo}${x.ate === null ? ' segue' : ''}" style="left:${pos(x.de)}%;width:${pos(fim) - pos(x.de)}%"></i></span>
    <span class="idade">${x.idade}</span></a></li>`
}
const pauta = r => `<div class="pauta">
  <form class="busca-idade"><label for="idade">Idade de quem vai estudar</label>
    <input id="idade" type="number" inputmode="numeric" min="0" max="110" placeholder="Ex.: 9">
    <output for="idade" id="resultado"></output></form>
  <div class="regua" aria-hidden="true"><span></span><div>${[3, 7, 12, 16, 18].map(i => `<b style="left:${pos(i)}%">${i}${i === 18 ? '+' : ''}</b>`).join('')}</div><span></span></div>
  <ol>${[...cursos].sort((a, b) => a.de - b.de || (a.ate ?? 99) - (b.ate ?? 99)).map(x => linha(r, x)).join('\n')}</ol>
  <p class="chave"><span class="vocal">Núcleo Vocal</span><span class="instrumental">Núcleo Instrumental</span></p>
</div>`

const MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro']
const evento = e => {
  const [a, m, d] = e.data.split('-').map(Number)
  return `<li data-data="${e.data}"><time datetime="${e.data}"><b>${d}</b>${MES[m - 1]} de ${a}</time><div><h3>${e.nome}</h3><p>${e.local}</p><p class="estado"></p></div></li>`
}

const intro = (titulo, texto) => `<section class="intro"><h1>${titulo}</h1><p>${texto}</p></section>`

pagina('', 'ACAFI - Associação Camerata Filarmônica de Indaiatuba',
  'Associação sem fins lucrativos que promove educação transformadora através da música em Indaiatuba, com aulas a partir dos 3 anos de idade.',
  r => `<section class="abertura">
  <div class="texto">
    <h1>Transformando vidas com a música</h1>
    <p>A ACAFI é uma associação sem fins lucrativos de Indaiatuba que promove a educação transformadora através da música, com aulas a partir dos 3 anos de idade.</p>
    <p class="acoes"><a class="botao claro" href="#cursos">Encontrar um curso</a><a class="botao vazado" href="#apoie">Apoiar a ACAFI</a></p>
  </div>
  ${foto(r, 'violinos', 'Jovens violinistas tocando em um concerto da ACAFI', '(max-width: 800px) 100vw, 60vw', 'fetchpriority="high"')}
</section>
<section class="faixa" id="cursos">
  <div class="cabeca"><h2>Tem um lugar para cada idade</h2><p>Coro, cordas, sopros e percussão. Na Camerata Aprendiz, Comunidade e Livre, não é preciso ter conhecimento prévio nem instrumento próprio.</p></div>
  ${pauta(r)}
</section>
<section class="cena">
  ${foto(r, 'sala-concerto', 'Orquestra em pé no palco de uma grande sala de concertos, diante do público')}
  <div><h2>Da primeira aula ao grande palco</h2>
  <p>Na Orquestra Guarany, músicos de diferentes níveis tocam juntos a partir dos 16 anos. Já a Camerata Filarmônica de Indaiatuba, nossa orquestra profissional, foi indicada ao Grammy Latino em 2024 pela gravação do DVD “Rosa de Saron in Concert”.</p>
  <a class="seta" href="${r}cursos/#orquestra-profissional">Conheça a orquestra profissional</a></div>
</section>
<section class="faixa agenda">
  <div class="cabeca"><h2>Agenda</h2><p>Acompanhe a programação artística também no <a href="${c.instagram}">Instagram</a>.</p></div>
  <ol>${eventos.map(evento).join('')}</ol>
</section>
<section class="apoie" id="apoie">
  <div><h2>Seu Imposto de Renda pode manter a ACAFI viva</h2>
  <p>Pessoas físicas podem direcionar até 6% do IRPF aos projetos da Associação, voltados ao ensino musical de crianças e adolescentes.</p>
  <p class="acoes"><a class="botao claro" href="${mail('Quero apoiar a ACAFI')}">Quero apoiar</a></p>
  <p class="nota">Escreva para ${c.email} e explicamos como fazer.</p></div>
  ${foto(r, 'coro-infantil', 'Crianças do coro cantando lado a lado no palco', '(max-width: 800px) 100vw, 50vw')}
</section>
<section class="faixa patrocinio"><h2>Nossos patrocinadores</h2>
  <p><img src="${r}img/sew-eurodrive.png" alt="SEW Eurodrive Brasil" width="192" height="129"><img src="${r}img/mann-hummel.png" alt="Mann+Hummel" width="400" height="145"></p>
</section>`)

pagina('quem-somos', 'Quem somos - ACAFI', 'História, missão, visão e valores da Associação Camerata Filarmônica de Indaiatuba, fundada em 2014.',
  r => `${intro('Quem somos', 'Somos uma organização da sociedade civil, sem fins lucrativos, fundada em 2014, que tem como missão democratizar o acesso à música de qualidade.')}
<div class="larga">${foto(r, 'biblioteca', 'Alunos de violino tocam para o público em uma biblioteca')}</div>
<section class="faixa"><h2>Nossa história</h2>
  <ol class="historia">${historia.map(([a, t, x]) => `<li><b>${a}</b><h3>${t}</h3><p>${x}</p></li>`).join('')}</ol></section>
<section class="missao"><div><h2>Missão</h2><p>A ACAFI se dedica a promover o desenvolvimento social e humano por meio do acesso democrático à formação e à prática musical para todas as idades e perfis sociais, de forma ética, colaborativa e responsável.</p></div>
<div><h2>Visão</h2><p>Ser referência regional e nacional na promoção da Cultura como um direito humano fundamental, reconhecendo a música como um instrumento essencial para o desenvolvimento integral do indivíduo e da sociedade, para a geração de trabalho e renda dignos, e para a valorização das expressões artísticas como parte indispensável da cidadania.</p></div></section>
<section class="faixa"><h2>Valores</h2><dl class="valores">${valores.map(([t, x]) => `<div><dt>${t}</dt><dd>${x}</dd></div>`).join('')}</dl></section>`)

const curso = (r, x) => `<article class="curso" id="${x.id}">${foto(r, x.foto, x.alt, '(max-width: 800px) 100vw, 50vw')}<div><h3>${x.nome}</h3><p class="faixa-etaria">${x.idade}</p><p>${x.texto}</p></div></article>`
const lista = (r, n) => cursos.filter(x => x.nucleo === n).map(x => curso(r, x)).join('\n')
const inscreva = `<section class="convite"><h2>Se interessou por algum curso?</h2><a class="botao claro" href="${c.inscricao}">Inscreva-se</a></section>`

pagina('cursos', 'Cursos - ACAFI', 'Cursos de canto coral, musicalização, cordas, sopros e percussão em Indaiatuba, dos 3 anos à idade adulta.',
  r => `${intro('Cursos', 'O programa educacional da ACAFI tem dois núcleos. O Vocal recebe alunos a partir dos 3 anos; o Instrumental, a partir dos 7.')}
<section class="faixa">${pauta(r)}</section>
<section class="faixa nucleo" id="nucleo-vocal"><div class="cabeca"><h2>Núcleo Vocal</h2><p>Preparação dos alunos no desenvolvimento corporal, técnico e no senso de equipe.</p></div>${lista(r, 'vocal')}</section>
<section class="faixa nucleo" id="nucleo-instrumental"><div class="cabeca"><h2>Núcleo Instrumental</h2><p>Desenvolvimento técnico no instrumento, enquanto se trabalham o senso de equipe e a coletividade.</p></div>${lista(r, 'instrumental')}</section>
<section class="cena" id="orquestra-profissional">${foto(r, 'orquestra-palco', 'Orquestra e cantora solista no palco, com projeção azul ao fundo')}
<div><h2>Camerata Filarmônica de Indaiatuba</h2><p>A orquestra profissional que carrega o nome da Associação é formada pelos professores, monitores e músicos convidados da ACAFI, realizando repertórios específicos de alta qualidade, com convidados renomados da música erudita, clássica ou popular.</p><p>Em 2024, foi indicada ao Grammy Latino pela gravação do DVD “Rosa de Saron in Concert”, comemorativo de 35 anos da banda.</p></div></section>
${inscreva}`)

pagina('contato', 'Contato - ACAFI', 'Endereço, telefone, e-mail e horário de funcionamento da ACAFI em Indaiatuba.',
  r => `${intro('Contato', 'Venha conhecer a sede, ligue ou mande uma mensagem.')}
<section class="faixa contato"><div>
  <h2>Onde estamos</h2><p>${c.rua}<br>${c.cidade}</p>
  <p><a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(c.rua + ', Indaiatuba - SP')}">Ver no mapa</a></p>
  <p><a href="tel:${c.tel}">${c.telefone}</a><br><a href="mailto:${c.email}">${c.email}</a></p>
  <h2>Horário de funcionamento</h2>
  <table>${c.horarios.map(([d, h]) => `<tr><th scope="row">${d}</th><td>${h}</td></tr>`).join('')}</table></div>
  <form id="mensagem" data-email="${c.email}"><h2>Fale conosco</h2>
  <label for="nome">Nome</label><input id="nome" autocomplete="name" required>
  <label for="assunto">Assunto</label><input id="assunto" required>
  <label for="texto">Mensagem</label><textarea id="texto" rows="6" required></textarea>
  <button class="botao">Abrir no meu e-mail</button>
  <p class="nota" role="status">A mensagem abre pronta no seu aplicativo de e-mail, é só enviar.</p></form></section>
<div class="larga">${foto(r, 'trompete', 'Trompetista da orquestra durante um concerto')}</div>`)

pagina('transparencia', 'Transparência - ACAFI', 'Balanço 2025 e notas explicativas da ACAFI.',
  () => `${intro('Transparência', 'Demonstrações contábeis da Associação, encerradas em 31 de dezembro de 2025.')}
<section class="faixa"><h2>Balanço 2025 e notas explicativas</h2>
<ul class="documentos">${balanco.map(d => `<li><h3>${d.nome}</h3><p>${d.paginas.map(([n, u]) => `<a href="${u}">Página ${n}</a>`).join('')}</p></li>`).join('')}</ul></section>`)

// Enderecos do site antigo continuam funcionando.
for (const [de, para] of [['nucleo-vocal', 'cursos/#nucleo-vocal'], ['nacleo-instrumental', 'cursos/#nucleo-instrumental'], ['balanco-2025', 'transparencia/']]) {
  mkdirSync(`public/${de}`, { recursive: true })
  writeFileSync(`public/${de}/index.html`, `<!DOCTYPE html><html lang="pt-BR"><meta charset="utf-8"><title>ACAFI</title><meta http-equiv="refresh" content="0;url=../${para}"><a href="../${para}">Esta página mudou de endereço</a></html>\n`)
}
console.log('Site gerado em public/')
