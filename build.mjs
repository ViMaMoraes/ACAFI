// Gera o site estatico em public/. Sem dependencias: node build.mjs
import { mkdirSync, writeFileSync } from 'node:fs'
import { contato as c, eventos, cursos, historia, valores, galeria, balanco } from './conteudo.mjs'

const SITE = 'https://cameratafilarmonica.org/'
const mail = assunto => `mailto:${c.email}?subject=${encodeURIComponent(assunto)}`
const foto = (r, n, alt, sizes = '100vw', extra = 'loading="lazy"') =>
  `<img src="${r}img/${n}-1800.webp" srcset="${r}img/${n}-900.webp 900w, ${r}img/${n}-1800.webp 1800w" sizes="${sizes}" alt="${alt}" ${extra}>`

const menu = [['quem-somos', 'Quem somos'], ['cursos', 'Cursos'], ['contato', 'Contato'], ['transparencia', 'Transparência']]
const redes = `<a href="${c.instagram}">Instagram</a><a href="${c.youtube}">YouTube</a><a href="${c.facebook}">Facebook</a>`

const dados = {
  '@context': 'https://schema.org', '@type': ['NGO', 'MusicGroup'],
  name: 'ACAFI - Associação Camerata Filarmônica de Indaiatuba', url: SITE, logo: SITE + 'img/logo.png',
  email: c.email, telephone: c.tel, foundingDate: '2014-05-04', sameAs: [c.instagram, c.facebook, c.youtube],
  address: { '@type': 'PostalAddress', streetAddress: 'Rua Hércules Mazzoni, 873', addressLocality: 'Indaiatuba', addressRegion: 'SP', postalCode: '13330-250', addressCountry: 'BR' },
}

function pagina(slug, titulo, descricao, corpo, arquivo = 'index.html') {
  // A pagina 404 pode aparecer em qualquer profundidade, entao usa caminhos absolutos
  const r = arquivo === '404.html' ? '/' : slug ? '../' : './'
  const links = menu.map(([s, t]) => `<a href="${r}${s}/"${s === slug ? ' aria-current="page"' : ''}>${t}</a>`).join('')
  const url = SITE + (slug ? slug + '/' : '')
  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${titulo}</title>
<meta name="description" content="${descricao}">
${arquivo === '404.html' ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">
<meta property="og:url" content="${url}">`}
<meta property="og:title" content="${titulo}">
<meta property="og:description" content="${descricao}">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:image" content="${SITE}img/compartilhar.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#8a0f2e">
<link rel="icon" href="${r}img/favicon.png">
<link rel="preload" href="${r}fonts/funnel-display-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${r}estilo.css">
<script>document.documentElement.classList.add('js')</script>
<script src="${r}site.js" defer></script>
${slug || arquivo === '404.html' ? '' : `<script type="application/ld+json">${JSON.stringify(dados)}</script>\n`}</head>
<body>
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
<header class="topo">
  <a class="marca" href="${r}" aria-label="ACAFI, página inicial"><i class="logo"></i></a>
  <button class="abre-menu" aria-expanded="false" aria-controls="menu">Menu</button>
  <nav id="menu" aria-label="Principal">${links}<a class="destaque" href="${r}#apoie">Apoie</a></nav>
</header>
<main id="conteudo">
${corpo(r)}
</main>
<footer class="rodape">
  <div class="colunas">
    <p class="chamada">Há mais de 10 anos transformando vidas com a música.</p>
    <p>${c.rua}<br>${c.cidade}<br><br><a href="mailto:${c.email}">${c.email}</a><br><a href="tel:${c.tel}">${c.telefone}</a></p>
    <nav aria-label="Rodapé">${links}</nav>
    <nav aria-label="Redes sociais">${redes}</nav>
  </div>
  <i class="logo" role="img" aria-label="ACAFI"></i>
  <p class="credito">ACAFI - Associação Camerata Filarmônica de Indaiatuba. Fotos com marca: Lillian Larangeira.</p>
</footer>
</body>
</html>
`
  mkdirSync(`public/${slug}`, { recursive: true })
  writeFileSync(`public/${slug ? slug + '/' : ''}${arquivo}`, html)
}

const MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
const evento = e => {
  const [a, m, d] = e.data.split('-').map(Number)
  return `<li data-data="${e.data}"><time datetime="${e.data}">${d} ${MES[m - 1]} ${a}</time><h3>${e.nome}</h3><p>${e.local}</p><span class="estado"></span></li>`
}
const cartao = (r, x) => `<li data-de="${x.de}" data-ate="${x.ate ?? 200}"><a href="${r}cursos/#${x.id}">${foto(r, x.foto, '', '(max-width: 800px) 90vw, 50vw')}<span><b>${x.nome}</b>${x.idade}</span></a></li>`
const ordem = ['musicalizacao', 'aprendiz-comunidade', 'cantares-juvenil', 'cantares-infantil', 'camerata-livre', 'orquestra-guarany', 'cantares-adulto']
const barra = (r, id, i) => {
  const x = cursos.find(k => k.id === id)
  return `<li style="--h:${x.altura}%;--i:${i}"><a href="${r}cursos/#${x.id}">${foto(r, x.foto, '', '720px', `style="object-position:${x.foco}% 50%"`)}<span>${x.nome}</span></a></li>`
}
const intro = (titulo, texto) => `<section class="intro"><h1>${titulo}</h1><p>${texto}</p></section>`

pagina('', 'ACAFI - Associação Camerata Filarmônica de Indaiatuba',
  'Associação sem fins lucrativos que promove educação transformadora através da música em Indaiatuba, com aulas a partir dos 3 anos de idade.',
  r => `<section class="abertura">
  <h1>Transformando vidas com a música</h1>
  <ul class="barras" aria-label="Nossos cursos">${ordem.map((id, i) => barra(r, id, i)).join('')}</ul>
</section>
<section class="manifesto">
  <p>Somos uma associação sem fins lucrativos de Indaiatuba. Ensinamos música a partir dos 3 anos de idade, da primeira aula <span class="mini">${foto(r, 'violinos', '', '300px')}</span> ao grande palco <span class="mini">${foto(r, 'sala-concerto', '', '300px')}</span></p>
  <a class="botao" href="${r}quem-somos/">Conheça nossa história</a>
</section>
<section class="idades" id="cursos">
  <form>
    <h2><label for="idade">Quantos anos tem quem vai estudar?</label></h2>
    <output for="idade" id="numero"><b>9</b> anos</output>
    <input id="idade" type="range" min="3" max="18" value="9">
    <p class="escala" aria-hidden="true"><span>3</span><span>18 ou mais</span></p>
  </form>
  <ul class="cartoes" aria-live="polite">${cursos.map(x => cartao(r, x)).join('')}</ul>
  <a class="botao" href="${c.inscricao}">Fazer inscrição</a>
</section>
<section class="palco">
  <div class="moldura">${foto(r, 'orquestra-palco', 'Orquestra e cantora solista no palco, com projeção azul ao fundo')}</div>
  <h2>Uma orquestra indicada ao Grammy Latino</h2>
  <div><p>A Camerata Filarmônica de Indaiatuba, nossa orquestra profissional, foi indicada em 2024 pela gravação do DVD “Rosa de Saron in Concert”, comemorativo de 35 anos da banda.</p>
  <a class="botao" href="${r}cursos/#orquestra-profissional">Conheça a orquestra</a></div>
</section>
<section class="galeria" aria-labelledby="t-galeria">
  <div class="linha"><h2 id="t-galeria">No palco</h2><p class="setas"><button type="button" data-passo="-1" aria-label="Fotos anteriores">←</button><button type="button" data-passo="1" aria-label="Próximas fotos">→</button></p></div>
  <ul class="trilho" tabindex="0" aria-label="Fotos de apresentações">${galeria.map(([n, alt]) => `<li>${foto(r, n, alt, '(max-width: 800px) 85vw, 60vw')}</li>`).join('')}</ul>
</section>
<section class="agenda">
  <h2>Agenda</h2>
  <div><p class="vazia" hidden>Nenhum concerto marcado por aqui no momento. Acompanhe pelo <a href="${c.instagram}">Instagram</a>.</p>
  <ul>${[...eventos].sort((a, b) => b.data.localeCompare(a.data)).map(evento).join('')}</ul></div>
</section>
<section class="apoie" id="apoie">
  <div><h2>Seu Imposto de Renda pode virar aula de música</h2>
  <p>Pessoas físicas podem direcionar até 6% do imposto aos projetos da ACAFI para crianças e adolescentes.</p></div>
  <form class="conta"><label for="imposto">Seu imposto devido no ano</label>
    <span class="campo">R$ <input id="imposto" inputmode="numeric" autocomplete="off" value="10.000"></span>
    <p>Você pode direcionar até</p>
    <output for="imposto" id="doacao">R$ 600</output>
    <a class="botao" href="${mail('Quero apoiar a ACAFI')}">Quero apoiar</a>
    <p class="nota">Ou escreva para ${c.email}. Estimativa simples, de 6% do imposto devido. Confirme com seu contador se o benefício vale para a sua declaração.</p>
  </form>
</section>
<section class="patrocinio"><h2>Quem patrocina</h2>
  <img src="${r}img/sew-eurodrive.png" alt="SEW Eurodrive Brasil" width="192" height="129"><img src="${r}img/mann-hummel.png" alt="Mann+Hummel" width="400" height="145">
</section>`)

pagina('quem-somos', 'Quem somos - ACAFI', 'História, missão, visão e valores da Associação Camerata Filarmônica de Indaiatuba, fundada em 2014.',
  r => `${intro('Quem somos', 'Uma organização da sociedade civil, sem fins lucrativos, fundada em 2014, que tem como missão democratizar o acesso à música de qualidade.')}
<div class="larga">${foto(r, 'biblioteca', 'Alunos de violino tocam para o público em uma biblioteca')}</div>
<section class="historia"><div class="linha"><h2 id="t-historia">Nossa história</h2><p class="setas"><button type="button" data-passo="-1" aria-label="Anos anteriores">←</button><button type="button" data-passo="1" aria-label="Próximos anos">→</button></p></div>
  <ol class="trilho" tabindex="0" aria-labelledby="t-historia">${historia.map(([a, t, x]) => `<li><b>${a}</b><h3>${t}</h3><p>${x}</p></li>`).join('')}</ol></section>
<section class="missao"><h2>Missão</h2><p>A ACAFI se dedica a promover o desenvolvimento social e humano por meio do acesso democrático à formação e à prática musical para todas as idades e perfis sociais, de forma ética, colaborativa e responsável.</p>
<h2>Visão</h2><p>Ser referência regional e nacional na promoção da Cultura como um direito humano fundamental, reconhecendo a música como um instrumento essencial para o desenvolvimento integral do indivíduo e da sociedade, para a geração de trabalho e renda dignos, e para a valorização das expressões artísticas como parte indispensável da cidadania.</p></section>
<section class="valores"><h2>Valores</h2><div>${valores.map(([t, x], i) => `<details${i ? '' : ' open'}><summary>${t}</summary><p>${x}</p></details>`).join('')}</div></section>`)

const curso = (r, x) => `<article id="${x.id}">${foto(r, x.foto, x.alt, '(max-width: 800px) 100vw, 50vw')}<h3>${x.nome}</h3><p class="etiqueta">${x.idade}</p><p>${x.texto}</p></article>`
const nucleo = (r, n, t, p) => `<section class="nucleo ${n}" id="nucleo-${n}"><div class="lado"><h2>${t}</h2><p>${p}</p><a class="botao" href="${c.inscricao}">Fazer inscrição</a></div><div class="lista">${cursos.filter(x => x.nucleo === n).map(x => curso(r, x)).join('')}</div></section>`

pagina('cursos', 'Cursos - ACAFI', 'Cursos de canto coral, musicalização, cordas, sopros e percussão em Indaiatuba, dos 3 anos à idade adulta.',
  r => `${intro('Cursos', 'Cante a partir dos 3 anos, toque um instrumento a partir dos 7. Na Camerata Aprendiz, Comunidade e Livre, não é preciso ter experiência nem instrumento próprio.')}
${nucleo(r, 'vocal', 'Núcleo Vocal', 'Preparação dos alunos no desenvolvimento corporal, técnico e no senso de equipe.')}
${nucleo(r, 'instrumental', 'Núcleo Instrumental', 'Desenvolvimento técnico no instrumento, enquanto se trabalham o senso de equipe e a coletividade.')}
<section class="palco" id="orquestra-profissional"><div class="moldura">${foto(r, 'orquestra-palco', 'Orquestra e cantora solista no palco, com projeção azul ao fundo')}</div>
<h2>Camerata Filarmônica de Indaiatuba</h2><div><p>A orquestra profissional que carrega o nome da Associação é formada pelos professores, monitores e músicos convidados da ACAFI, realizando repertórios específicos de alta qualidade, com convidados renomados da música erudita, clássica ou popular.</p><p>Em 2024, foi indicada ao Grammy Latino pela gravação do DVD “Rosa de Saron in Concert”, comemorativo de 35 anos da banda.</p></div></section>`)

pagina('contato', 'Contato - ACAFI', 'Endereço, telefone, e-mail e horário de funcionamento da ACAFI em Indaiatuba.',
  r => `${intro('Contato', 'Venha conhecer a sede, ligue ou mande uma mensagem.')}
<section class="contato"><div>
  <p class="aberto" data-semana='${JSON.stringify(c.semana)}' hidden></p>
  <p class="endereco">${c.rua}<br>${c.cidade}</p>
  <p><a class="botao" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(c.rua + ', Indaiatuba - SP')}">Como chegar</a></p>
  <p class="diretos"><a href="tel:${c.tel}">${c.telefone}</a><a href="mailto:${c.email}">${c.email}</a></p>
  <h2>Horário</h2>
  <table>${c.horarios.map(([d, h]) => `<tr><th scope="row">${d}</th><td>${h}</td></tr>`).join('')}</table></div>
  <form id="mensagem" data-email="${c.email}"><h2>Fale conosco</h2>
  <label for="nome">Nome</label><input id="nome" autocomplete="name" required>
  <label for="assunto">Assunto</label><input id="assunto" required>
  <label for="texto">Mensagem</label><textarea id="texto" rows="6" required></textarea>
  <button class="botao">Abrir no meu e-mail</button>
  <p class="nota" role="status">A mensagem abre pronta no seu aplicativo de e-mail, é só enviar.</p></form></section>`)

pagina('transparencia', 'Transparência - ACAFI', 'Balanço 2025 e notas explicativas da ACAFI.',
  () => `${intro('Transparência', 'Balanço 2025 e notas explicativas. Demonstrações contábeis encerradas em 31 de dezembro de 2025.')}
<section class="documentos"><ul>${balanco.map(d => `<li><h2>${d.nome}</h2><p>${d.paginas.map(([n, u]) => `<a href="${u}" aria-label="${d.nome}, página ${n}">${n}</a>`).join('')}</p></li>`).join('')}</ul><p class="nota">Os números são as páginas do documento.</p></section>`)

pagina('', 'Página não encontrada - ACAFI', 'Página não encontrada.',
  r => `<section class="intro perdida"><h1>Essa nota não está na partitura</h1><p>A página que você procura não existe ou mudou de endereço.<br><br><a class="botao" href="${r}">Voltar ao início</a></p></section>`, '404.html')

// Enderecos do site antigo continuam funcionando.
for (const [de, para] of [['nucleo-vocal', 'cursos/#nucleo-vocal'], ['nacleo-instrumental', 'cursos/#nucleo-instrumental'], ['balanco-2025', 'transparencia/']]) {
  mkdirSync(`public/${de}`, { recursive: true })
  writeFileSync(`public/${de}/index.html`, `<!DOCTYPE html><html lang="pt-BR"><meta charset="utf-8"><title>ACAFI</title><meta http-equiv="refresh" content="0;url=../${para}"><a href="../${para}">Esta página mudou de endereço</a></html>\n`)
}
writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['', ...menu.map(m => m[0] + '/')].map(s => `<url><loc>${SITE}${s}</loc></url>`).join('')}</urlset>\n`)
writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`)
console.log('Site gerado em public/')
