'use client'

import { useState } from 'react'
import { contato, email } from '@/conteudo'

const reais = (n: number) => n.toLocaleString('pt-BR')

/** Quanto do imposto devido pode ser direcionado: 6%, arredondado para baixo. */
export function Simulador() {
  const [imposto, setImposto] = useState(10_000)
  return (
    <form className="conta" onSubmit={e => e.preventDefault()}>
      <label htmlFor="imposto">Seu imposto devido no ano</label>
      <span className="campo">
        R$ <input
          id="imposto" inputMode="numeric" autoComplete="off" value={imposto ? reais(imposto) : ''}
          onChange={e => setImposto(Number(e.target.value.replace(/,.*$/, '').replace(/\D/g, '').slice(0, 9)))}
        />
      </span>
      <p>Você pode direcionar até</p>
      <output htmlFor="imposto" id="doacao">R$ {reais(Math.floor((imposto * 6) / 100))}</output>
      <a className="botao" href={email('Quero apoiar a ACAFI')}>Quero apoiar</a>
      <p className="nota">
        Ou escreva para {contato.email}. Estimativa simples, de 6% do imposto devido. Confirme com seu contador se o benefício vale para a sua declaração.
      </p>
    </form>
  )
}
