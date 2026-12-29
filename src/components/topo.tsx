'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { menu } from '@/conteudo'

export function Topo() {
  const caminho = usePathname()
  const [aberto, setAberto] = useState(false)
  const [escondido, setEscondido] = useState(false)
  const botao = useRef<HTMLButtonElement>(null)

  // Some ao descer a pagina, volta ao subir
  useEffect(() => {
    let antes = scrollY
    const rolar = () => {
      if (Math.abs(scrollY - antes) < 8) return
      setEscondido(scrollY > antes && scrollY > 200)
      antes = scrollY
    }
    addEventListener('scroll', rolar, { passive: true })
    return () => removeEventListener('scroll', rolar)
  }, [])

  useEffect(() => {
    if (!aberto) return
    const tela = matchMedia('(min-width: 801px)')
    const fechar = () => setAberto(false)
    const tecla = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      fechar()
      botao.current?.focus()
    }
    addEventListener('keydown', tecla)
    tela.addEventListener('change', fechar)
    return () => {
      removeEventListener('keydown', tecla)
      tela.removeEventListener('change', fechar)
    }
  }, [aberto])

  const fechar = () => setAberto(false)
  return (
    <header className={`topo ${escondido && !aberto ? 'some' : ''}`}>
      {/* Tocar fora fecha o menu sem abrir o que esta atras */}
      {aberto && <div className="fora" onClick={fechar} />}
      <Link className="marca" href="/" aria-label="ACAFI, página inicial" onClick={fechar}><i className="logo" /></Link>
      <button ref={botao} className="abre-menu" aria-expanded={aberto} aria-controls="menu" onClick={() => setAberto(!aberto)}>
        {aberto ? 'Fechar' : 'Menu'}
      </button>
      <nav id="menu" aria-label="Principal" className={aberto ? 'aberto' : ''}>
        {menu.map(m => (
          <Link key={m.href} href={m.href} onClick={fechar} aria-current={caminho === m.href ? 'page' : undefined}>{m.nome}</Link>
        ))}
        <Link className="destaque" href="/#apoie" onClick={fechar}>Apoie</Link>
      </nav>
    </header>
  )
}
