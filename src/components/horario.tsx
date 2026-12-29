'use client'

import { contato } from '@/conteudo'
import { useHora } from './hora'

export function Horario() {
  const agora = useHora()
  if (!agora) return null
  const turno = contato.semana[agora.diaDaSemana]
  const dentro = !!turno && agora.hora >= turno[0] && agora.hora < turno[1]
  return <p className={`aberto ${dentro ? 'sim' : ''}`}>{dentro ? `Dentro do horário, até as ${turno[1]}h` : 'Fora do horário de funcionamento'}</p>
}
