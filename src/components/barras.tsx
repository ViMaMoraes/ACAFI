'use client'

import Link from 'next/link'
import { useRef } from 'react'
import { cursos } from '@/conteudo'
import { Foto } from './foto'

const ordem = ['musicalizacao', 'aprendiz-comunidade', 'cantares-juvenil', 'cantares-infantil', 'camerata-livre', 'orquestra-guarany', 'cantares-adulto']
const barras = ordem.flatMap(id => cursos.filter(c => c.id === id))

/** Equalizador de fotos: as barras sobem conforme o mouse se aproxima. */
export function Barras() {
  const lista = useRef<HTMLUListElement>(null)
  const mover = (x: number | null) => {
    for (const li of lista.current?.children ?? []) {
      const { left, width } = li.getBoundingClientRect()
      const perto = x === null ? 0 : Math.max(0, 1 - Math.abs(x - left - width / 2) / (width * 2))
      ;(li as HTMLElement).style.setProperty('--p', perto.toFixed(3))
    }
  }
  return (
    <ul
      ref={lista}
      className="barras"
      aria-label="Nossos cursos"
      onPointerMove={e => e.pointerType === 'mouse' && mover(e.clientX)}
      onPointerLeave={() => mover(null)}
    >
      {barras.map((c, i) => (
        <li key={c.id} style={{ '--h': `${c.altura}%`, '--i': i } as React.CSSProperties}>
          <Link href={`/cursos/#${c.id}`} draggable={false}>
            <Foto nome={c.foto} alt="" sizes="720px" preload={i < 3} style={{ objectPosition: `${c.foco}% 50%` }} />
            <span>{c.nome}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
