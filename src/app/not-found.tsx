import type { Metadata } from 'next'
import Link from 'next/link'
import { Intro } from '@/components/partes'

export const metadata: Metadata = { title: 'Página não encontrada' }

export default function NaoEncontrada() {
  return (
    <Intro titulo="Essa nota não está na partitura" className="perdida">
      <p>A página que você procura não existe ou mudou de endereço.</p><br />
      <Link className="botao" href="/">Voltar ao início</Link>
    </Intro>
  )
}
