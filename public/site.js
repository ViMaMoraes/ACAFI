const $ = s => document.querySelector(s)
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches

// Menu e navegacao flutuante: some ao descer, volta ao subir
const topo = $('.topo'), botao = $('.abre-menu'), menu = $('#menu')
const alternar = abrir => {
  menu.classList.toggle('aberto', abrir)
  botao.setAttribute('aria-expanded', abrir)
  botao.textContent = abrir ? 'Fechar' : 'Menu'
  document.body.style.overflow = abrir ? 'hidden' : ''
}
const aberto = () => menu.classList.contains('aberto')
botao.addEventListener('click', () => alternar(!aberto()))
menu.addEventListener('click', e => { if (aberto() && e.target.closest('a')) alternar(false) })
addEventListener('keydown', e => { if (e.key === 'Escape' && aberto()) { alternar(false); botao.focus() } })
matchMedia('(min-width: 801px)').addEventListener('change', () => aberto() && alternar(false))
let antes = scrollY
addEventListener('scroll', () => {
  if (Math.abs(scrollY - antes) < 8) return
  topo.classList.toggle('some', scrollY > antes && scrollY > 200 && !aberto())
  antes = scrollY
}, { passive: true })

// Seletor de idade
const idade = $('#idade')
if (idade) {
  const itens = [...document.querySelectorAll('.cartoes li')]
  const mostrar = () => {
    const n = Number(idade.value), texto = n === 18 ? '18 anos ou mais' : `${n} anos`
    const b = document.createElement('b')
    b.textContent = n === 18 ? '18+' : n
    $('#numero').replaceChildren(b, ' anos')
    idade.setAttribute('aria-valuetext', texto)
    for (const li of itens) li.hidden = n < li.dataset.de || n > li.dataset.ate
  }
  idade.addEventListener('input', mostrar)
  mostrar()
}

// Galeria e linha do tempo
for (const setas of document.querySelectorAll('.setas')) {
  const trilho = setas.closest('section').querySelector('.trilho')
  setas.addEventListener('click', e => {
    const passo = e.target.closest('button')?.dataset.passo
    if (passo) trilho.scrollBy({ left: passo * trilho.firstElementChild.offsetWidth, behavior: calmo ? 'auto' : 'smooth' })
  })
}

// Agenda: separa sozinha o que ja aconteceu
const agenda = $('.agenda')
if (agenda) {
  const d = new Date(), dois = n => String(n).padStart(2, '0')
  const hoje = `${d.getFullYear()}-${dois(d.getMonth() + 1)}-${dois(d.getDate())}`
  const itens = [...agenda.querySelectorAll('li')]
  const futuros = itens.filter(li => li.dataset.data >= hoje).reverse()
  for (const li of itens) li.querySelector('.estado').textContent = futuros.includes(li) ? 'Em breve' : 'Já aconteceu'
  for (const li of futuros) li.classList.add('futuro')
  agenda.querySelector('ul').prepend(...futuros)
  agenda.querySelector('.vazia').hidden = futuros.length > 0
}

// Quanto do imposto pode ser direcionado (6%)
const imposto = $('#imposto')
if (imposto) {
  imposto.form.addEventListener('submit', e => e.preventDefault())
  imposto.addEventListener('input', () => {
    const n = Number(imposto.value.replace(/,.*$/, '').replace(/\D/g, '').slice(0, 9))
    imposto.value = n ? n.toLocaleString('pt-BR') : ''
    $('#doacao').textContent = 'R$ ' + Math.floor(n * 6 / 100).toLocaleString('pt-BR')
  })
}

// Aberto agora, sempre no horario de Indaiatuba
const placa = $('.aberto[data-semana]')
if (placa) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short', hour: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]))
  const turno = JSON.parse(placa.dataset.semana)[['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday)]
  const sim = !!turno && +p.hour >= turno[0] && +p.hour < turno[1]
  placa.textContent = sim ? `Dentro do horário, até as ${turno[1]}h` : 'Fora do horário de funcionamento'
  placa.classList.toggle('sim', sim)
  placa.hidden = false
}

const form = $('#mensagem')
form?.addEventListener('submit', e => {
  e.preventDefault()
  const v = id => document.getElementById(id).value.trim()
  location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(v('assunto'))}&body=${encodeURIComponent(`${v('texto')}\n\n${v('nome')}`)}`
  form.querySelector('[role=status]').textContent = `Se o aplicativo não abriu, escreva para ${form.dataset.email}.`
})
