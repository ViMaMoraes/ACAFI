'use client'

import { useEffect, useId, useRef, useState } from 'react'

/** Lista que desliza para o lado, com setas e barra de posicao. Os filhos sao <li>. */
export function Trilho({ titulo, className, children }: { titulo: string; className: string; children: React.ReactNode }) {
  const lista = useRef<HTMLUListElement>(null)
  const id = useId()
  const [pos, setPos] = useState({ inicio: 0, tamanho: 0.5 }) // fracoes de 0 a 1

  useEffect(() => {
    const ul = lista.current
    if (!ul) return
    const medir = () => setPos({ inicio: ul.scrollLeft / ul.scrollWidth, tamanho: ul.clientWidth / ul.scrollWidth })
    const tamanho = new ResizeObserver(medir)
    tamanho.observe(ul)
    ul.addEventListener('scroll', medir, { passive: true })
    return () => {
      tamanho.disconnect()
      ul.removeEventListener('scroll', medir)
    }
  }, [])

  const andar = (passo: number) => {
    const largura = (lista.current?.firstElementChild as HTMLElement | null)?.offsetWidth ?? 0
    const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches
    lista.current?.scrollBy({ left: passo * largura, behavior: calmo ? 'auto' : 'smooth' })
  }
  const noInicio = pos.inicio < 0.01
  const noFim = pos.inicio + pos.tamanho > 0.99
  return (
    <section className={className}>
      <div className="linha">
        <h2 id={id}>{titulo}</h2>
        <p className="setas">
          <button type="button" aria-label="Voltar" disabled={noInicio} onClick={() => andar(-1)}>←</button>
          <button type="button" aria-label="Avançar" disabled={noFim} onClick={() => andar(1)}>→</button>
        </p>
      </div>
      <ul ref={lista} className="trilho" tabIndex={0} aria-labelledby={id}>{children}</ul>
      <div className="posicao" aria-hidden="true">
        <span><i style={{ left: `${pos.inicio * 100}%`, width: `${pos.tamanho * 100}%` }} /></span>
        <b className={noInicio ? '' : 'visto'}>Deslize →</b>
      </div>
    </section>
  )
}
