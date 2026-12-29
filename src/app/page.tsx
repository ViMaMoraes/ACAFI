import type { Metadata } from 'next'
import Link from 'next/link'
import { Agenda } from '@/components/agenda'
import { Barras } from '@/components/barras'
import { Foto } from '@/components/foto'
import { Palco } from '@/components/partes'
import { SeletorIdade } from '@/components/seletor-idade'
import { Simulador } from '@/components/simulador'
import { Trilho } from '@/components/trilho'
import { contato, galeria, site } from '@/conteudo'

export const metadata: Metadata = { alternates: { canonical: '/' } }

const dados = {
  '@context': 'https://schema.org',
  '@type': ['NGO', 'MusicGroup'],
  name: 'ACAFI - Associação Camerata Filarmônica de Indaiatuba',
  url: site,
  logo: `${site}/img/logo.png`,
  email: contato.email,
  telephone: contato.tel,
  foundingDate: '2014-05-04',
  sameAs: [contato.instagram, contato.facebook, contato.youtube],
  address: { '@type': 'PostalAddress', streetAddress: 'Rua Hércules Mazzoni, 873', addressLocality: 'Indaiatuba', addressRegion: 'SP', postalCode: '13330-250', addressCountry: 'BR' },
}

export default function Inicio() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dados) }} />
      <section className="abertura">
        <h1>Transformando vidas com a música</h1>
        <p className="dica" aria-hidden="true">Deslize para ver os 7 cursos →</p>
        <Barras />
      </section>
      <section className="manifesto">
        <div>
          <h2>Da primeira aula ao grande palco</h2>
          <p>Somos uma associação sem fins lucrativos de Indaiatuba. Ensinamos música a partir dos 3 anos de idade, com cursos de canto e de instrumento para crianças, jovens e adultos.</p>
          <Link className="botao" href="/quem-somos/">Conheça nossa história</Link>
        </div>
        <Foto nome="violinos" alt="Jovens violinistas tocando em um concerto da ACAFI" sizes="(max-width: 800px) 100vw, 60vw" />
      </section>
      <SeletorIdade />
      <Palco titulo="Uma orquestra indicada ao Grammy Latino">
        <p>A Camerata Filarmônica de Indaiatuba, nossa orquestra profissional, foi indicada em 2024 pela gravação do DVD “Rosa de Saron in Concert”, comemorativo de 35 anos da banda.</p>
        <Link className="botao" href="/cursos/#orquestra-profissional">Conheça a orquestra</Link>
      </Palco>
      <Trilho titulo="No palco" className="galeria">
        {galeria.map(([nome, alt]) => <li key={nome}><Foto nome={nome} alt={alt} sizes="(max-width: 800px) 85vw, 60vw" /></li>)}
      </Trilho>
      <Agenda />
      <section className="apoie" id="apoie">
        <div>
          <h2>Seu Imposto de Renda pode virar aula de música</h2>
          <p>Pessoas físicas podem direcionar até 6% do imposto aos projetos da ACAFI para crianças e adolescentes.</p>
        </div>
        <Simulador />
      </section>
      <section className="patrocinio">
        <h2>Quem patrocina</h2>
        <div>
          <img src="/img/sew-eurodrive.png" alt="SEW Eurodrive Brasil" width={192} height={129} loading="lazy" />
          <img src="/img/mann-hummel.png" alt="Mann+Hummel" width={400} height={145} loading="lazy" />
        </div>
      </section>
    </>
  )
}
