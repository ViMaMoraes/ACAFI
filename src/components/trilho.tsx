'use client'

import { useId, useRef } from 'react'

/** Lista que desliza para o lado, com setas. Os filhos sao <li>. */
export function Trilho({ titulo, className, children }: { titulo: string; className: string; children: React.ReactNode }) {
  const lista = useRef<HTMLUListElement>(null)
  const id = useId()
  const andar = (passo: number) => {
    const largura = (lista.current?.firstElementChild as HTMLElement | null)?.offsetWidth ?? 0
    const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches
    lista.current?.scrollBy({ left: passo * largura, behavior: calmo ? 'auto' : 'smooth' })
  }
  return (
    <section className={className}>
      <div className="linha">
        <h2 id={id}>{titulo}</h2>
        <p className="setas">
          <button type="button" aria-label="Voltar" onClick={() => andar(-1)}>←</button>
          <button type="button" aria-label="Avançar" onClick={() => andar(1)}>→</button>
        </p>
      </div>
      <ul ref={lista} className="trilho" tabIndex={0} aria-labelledby={id}>{children}</ul>
    </section>
  )
}
