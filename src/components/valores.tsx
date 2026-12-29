'use client'

import { useState } from 'react'
import { valores } from '@/conteudo'

/** Lista em que so um item fica aberto por vez, com abertura e fechamento suaves. */
export function Valores() {
  const [aberto, setAberto] = useState<number | null>(0)
  return (
    <ul className="sanfona">
      {valores.map(([titulo, texto], i) => {
        const sim = aberto === i
        return (
          <li key={titulo} className={sim ? 'aberta' : ''}>
            <h3>
              <button type="button" id={`valor-${i}`} aria-expanded={sim} aria-controls={`texto-${i}`} onClick={() => setAberto(sim ? null : i)}>
                {titulo}<i aria-hidden="true" />
              </button>
            </h3>
            <div id={`texto-${i}`} role="region" aria-labelledby={`valor-${i}`} className="dobra"><div><p>{texto}</p></div></div>
          </li>
        )
      })}
    </ul>
  )
}
