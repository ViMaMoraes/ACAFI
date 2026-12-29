'use client'

import { contato, eventos, type Evento } from '@/conteudo'
import { useHora } from './hora'

const MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
const dataCurta = (data: string) => {
  const [ano, mes, dia] = data.split('-').map(Number)
  return `${dia} ${MES[mes - 1]} ${ano}`
}

export function Agenda() {
  const hoje = useHora()?.data
  const ordem = [...eventos].sort((a, b) => a.data.localeCompare(b.data))
  const futuros = hoje ? ordem.filter(e => e.data >= hoje) : []
  const passados = ordem.filter(e => !futuros.includes(e)).reverse()
  const item = (e: Evento, futuro: boolean) => (
    <li key={e.data + e.nome} className={futuro ? 'futuro' : ''}>
      <time dateTime={e.data}>{dataCurta(e.data)}</time>
      <h3>{e.nome}</h3>
      <p>{e.local}</p>
      {hoje && <span className="estado">{futuro ? 'Em breve' : 'Já aconteceu'}</span>}
    </li>
  )
  return (
    <section className="agenda">
      <h2>Agenda</h2>
      <div>
        {hoje && !futuros.length && (
          <p className="vazia">Nenhum concerto marcado por aqui no momento. Acompanhe pelo <a href={contato.instagram}>Instagram</a>.</p>
        )}
        <ul>{futuros.map(e => item(e, true))}{passados.map(e => item(e, false))}</ul>
      </div>
    </section>
  )
}
