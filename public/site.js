document.documentElement.classList.add('js')

const botao = document.querySelector('.abre-menu'), menu = document.getElementById('menu')
botao.addEventListener('click', () => {
  const aberto = menu.classList.toggle('aberto')
  botao.setAttribute('aria-expanded', aberto)
  botao.textContent = aberto ? 'Fechar' : 'Menu'
})
menu.addEventListener('click', e => { if (e.target.closest('a') && menu.classList.contains('aberto')) botao.click() })

// Filtro por idade: destaca os cursos que recebem a idade digitada
const idade = document.getElementById('idade')
if (idade) {
  idade.form.addEventListener('submit', e => e.preventDefault())
  const itens = [...document.querySelectorAll('.pauta li')], saida = document.getElementById('resultado')
  const filtrar = () => {
    const n = idade.value === '' ? null : Math.floor(Number(idade.value))
    let total = 0
    for (const li of itens) {
      const cabe = n === null || (n >= li.dataset.de && n <= li.dataset.ate)
      li.classList.toggle('fora', !cabe)
      if (cabe) total++
    }
    saida.textContent = n === null ? '' : total === 0 ? 'As aulas começam aos 3 anos de idade.'
      : total === 1 ? '1 opção para essa idade' : `${total} opções para essa idade`
  }
  idade.addEventListener('input', filtrar)
  filtrar()
}

// Agenda: marca sozinha o que ja aconteceu (data local de quem visita)
const d = new Date()
const hoje = [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-')
for (const li of document.querySelectorAll('.agenda li'))
  if (li.dataset.data < hoje) li.querySelector('.estado').textContent = 'Concerto já realizado'

const form = document.getElementById('mensagem')
form?.addEventListener('submit', e => {
  e.preventDefault()
  const v = id => document.getElementById(id).value.trim()
  location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(v('assunto'))}&body=${encodeURIComponent(`${v('texto')}\n\n${v('nome')}`)}`
  form.querySelector('[role=status]').textContent = `Se o aplicativo não abriu, escreva para ${form.dataset.email}.`
})
