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
      <Intro titulo="Transparência"><p>Balanço 2025 e notas explicativas. Demonstrações contábeis encerradas em 31 de dezembro de 2025.</p></Intro>
      <section className="documentos">
        <ul>
          {balanco.map(d => (
            <li key={d.nome}>
              <h2>{d.nome}</h2>
              <p>{d.paginas.map(p => <a key={p.numero} href={p.url} aria-label={`${d.nome}, página ${p.numero}`}>{p.numero}</a>)}</p>
            </li>
          ))}
        </ul>
        <p className="nota">Os números são as páginas do documento.</p>
      </section>
    </>
  )
}
