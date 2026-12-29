'use client'

import { useSyncExternalStore } from 'react'

const assinar = (avisar: () => void) => {
  const t = setInterval(avisar, 30_000)
  return () => clearInterval(t)
}

/** Dia e hora em Indaiatuba. E null no HTML gerado, porque depende do momento da visita. */
export function useHora() {
  const minuto = useSyncExternalStore(assinar, () => Math.floor(Date.now() / 60_000), () => null)
  if (minuto === null) return null
  const agora = new Date(minuto * 60_000)
  const f = (o: Intl.DateTimeFormatOptions, l = 'en-US') => new Intl.DateTimeFormat(l, { timeZone: 'America/Sao_Paulo', ...o }).format(agora)
  return {
    data: f({ year: 'numeric', month: '2-digit', day: '2-digit' }, 'en-CA'),
    diaDaSemana: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(f({ weekday: 'short' })),
    hora: Number(f({ hour: '2-digit', hourCycle: 'h23' })),
  }
}
