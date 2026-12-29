import type { Metadata } from 'next'
import { Intro } from '@/components/partes'
import { balanco } from '@/conteudo'

export const metadata: Metadata = {
  title: 'Transparência',
  description: 'Balanço 2025 e notas explicativas da ACAFI.',
  alternates: { canonical: '/transparencia/' },
}

export default function Transparencia() {
  return (
    <>
      <Intro titulo="Transparência"><p>Demonstrações contábeis da Associação, encerradas em 31 de dezembro de 2025.</p></Intro>
      <section className="documento">
        <div>
          <h2>{balanco.titulo}</h2>
          <p>{balanco.conteudo}</p>
        </div>
        {balanco.arquivo ? (
          <a className="botao" href={balanco.arquivo} download>Baixar PDF completo</a>
        ) : (
          <div>
            <button className="botao" type="button" disabled aria-describedby="aviso-pdf">Baixar PDF completo</button>
            <p className="nota" id="aviso-pdf">Arquivo disponível em breve.</p>
          </div>
        )}
      </section>
    </>
  )
}
