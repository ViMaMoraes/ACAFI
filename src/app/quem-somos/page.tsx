import type { Metadata } from 'next'
import { Foto } from '@/components/foto'
import { Intro } from '@/components/partes'
import { Trilho } from '@/components/trilho'
import { historia, valores } from '@/conteudo'

export const metadata: Metadata = {
  title: 'Quem somos',
  description: 'História, missão, visão e valores da Associação Camerata Filarmônica de Indaiatuba, fundada em 2014.',
  alternates: { canonical: '/quem-somos/' },
}

export default function QuemSomos() {
  return (
    <>
      <Intro titulo="Quem somos">
        <p>Uma organização da sociedade civil, sem fins lucrativos, fundada em 2014, que tem como missão democratizar o acesso à música de qualidade.</p>
      </Intro>
      <div className="larga"><Foto nome="biblioteca" alt="Alunos de violino tocam para o público em uma biblioteca" preload /></div>
      <Trilho titulo="Nossa história" className="historia">
        {historia.map(([ano, titulo, texto]) => <li key={ano}><b>{ano}</b><h3>{titulo}</h3><p>{texto}</p></li>)}
      </Trilho>
      <section className="missao">
        <h2>Missão</h2>
        <p>A ACAFI se dedica a promover o desenvolvimento social e humano por meio do acesso democrático à formação e à prática musical para todas as idades e perfis sociais, de forma ética, colaborativa e responsável.</p>
        <h2>Visão</h2>
        <p>Ser referência regional e nacional na promoção da Cultura como um direito humano fundamental, reconhecendo a música como um instrumento essencial para o desenvolvimento integral do indivíduo e da sociedade, para a geração de trabalho e renda dignos, e para a valorização das expressões artísticas como parte indispensável da cidadania.</p>
      </section>
      <section className="valores">
        <h2>Valores</h2>
        <div>{valores.map(([titulo, texto], i) => <details key={titulo} name="valores" open={i === 0}><summary>{titulo}</summary><p>{texto}</p></details>)}</div>
      </section>
    </>
  )
}
