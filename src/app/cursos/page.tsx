import type { Metadata } from 'next'
import { Foto } from '@/components/foto'
import { Intro, Palco } from '@/components/partes'
import { contato, cursos, type Curso } from '@/conteudo'

export const metadata: Metadata = {
  title: 'Cursos',
  description: 'Cursos de canto coral, musicalização, cordas, sopros e percussão em Indaiatuba, dos 3 anos à idade adulta.',
  alternates: { canonical: '/cursos/' },
}

function Nucleo({ tipo, titulo, texto }: { tipo: Curso['nucleo']; titulo: string; texto: string }) {
  return (
    <section className={`nucleo ${tipo}`} id={`nucleo-${tipo}`}>
      <div className="lado"><h2>{titulo}</h2><p>{texto}</p><a className="botao" href={contato.inscricao}>Fazer inscrição</a></div>
      <div className="lista">
        {cursos.filter(c => c.nucleo === tipo).map(c => (
          <article key={c.id} id={c.id}>
            <Foto nome={c.foto} alt={c.alt} sizes="(max-width: 800px) 100vw, 60vw" />
            <h3>{c.nome}</h3>
            <p className="etiqueta">{c.idade}</p>
            <p>{c.texto}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default function Cursos() {
  return (
    <>
      <Intro titulo="Cursos">
        <p>Cante a partir dos 3 anos, toque um instrumento a partir dos 7. Na Camerata Aprendiz, Comunidade e Livre, não é preciso ter experiência nem instrumento próprio.</p>
      </Intro>
      <Nucleo tipo="vocal" titulo="Núcleo Vocal" texto="Preparação dos alunos no desenvolvimento corporal, técnico e no senso de equipe." />
      <Nucleo tipo="instrumental" titulo="Núcleo Instrumental" texto="Desenvolvimento técnico no instrumento, enquanto se trabalham o senso de equipe e a coletividade." />
      <Palco id="orquestra-profissional" titulo="Camerata Filarmônica de Indaiatuba">
        <p>A orquestra profissional que carrega o nome da Associação é formada pelos professores, monitores e músicos convidados da ACAFI, realizando repertórios específicos de alta qualidade, com convidados renomados da música erudita, clássica ou popular.</p>
        <p>Em 2024, foi indicada ao Grammy Latino pela gravação do DVD “Rosa de Saron in Concert”, comemorativo de 35 anos da banda.</p>
      </Palco>
    </>
  )
}
