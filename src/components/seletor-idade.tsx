'use client'

import { AnimatePresence, motion, MotionConfig } from 'motion/react'
import Link from 'next/link'
import { useState } from 'react'
import { contato, cursos } from '@/conteudo'
import { Foto } from './foto'

const ULTIMA = 18 // 18 vale para "18 ou mais"

export function SeletorIdade() {
  const [idade, setIdade] = useState(9)
  const visiveis = cursos.filter(c => idade >= c.de && idade <= (c.ate ?? Infinity))
  const adulto = idade === ULTIMA
  return (
    <section className="idades" id="cursos">
      <form>
        <h2><label htmlFor="idade">Quantos anos tem quem vai estudar?</label></h2>
        <output htmlFor="idade" id="numero"><b>{adulto ? '18+' : idade}</b> anos</output>
        <input
          id="idade" type="range" min={3} max={ULTIMA} value={idade}
          aria-valuetext={adulto ? '18 anos ou mais' : `${idade} anos`}
          onChange={e => setIdade(Number(e.target.value))}
        />
        <p className="escala" aria-hidden="true"><span>3</span><span>18 ou mais</span></p>
      </form>
      <MotionConfig reducedMotion="user" transition={{ type: 'spring', duration: 0.5, bounce: 0.15 }}>
        <ul className="cartoes">
          <AnimatePresence initial={false} mode="popLayout">
            {visiveis.map(c => (
              <motion.li key={c.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
                <Link href={`/cursos/#${c.id}`}>
                  <Foto nome={c.foto} alt="" sizes="(max-width: 800px) 90vw, 50vw" />
                  <span><b>{c.nome}</b>{c.idade}</span>
                </Link>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </MotionConfig>
      <p className="so-leitor" role="status">{visiveis.length} {visiveis.length === 1 ? 'curso' : 'cursos'} para essa idade</p>
      <a className="botao" href={contato.inscricao}>Fazer inscrição</a>
    </section>
  )
}
