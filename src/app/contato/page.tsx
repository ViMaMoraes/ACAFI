import type { Metadata } from 'next'
import { Formulario } from '@/components/formulario'
import { Horario } from '@/components/horario'
import { Intro } from '@/components/partes'
import { Redes } from '@/components/redes'
import { contato } from '@/conteudo'

export const metadata: Metadata = {
  title: 'Contato',
  description: 'Endereço, telefone, e-mail e horário de funcionamento da ACAFI em Indaiatuba.',
  alternates: { canonical: '/contato/' },
}

const mapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${contato.rua}, Indaiatuba - SP`)}`

export default function Contato() {
  return (
    <>
      <Intro titulo="Contato"><p>Venha conhecer a sede, ligue ou mande uma mensagem.</p></Intro>
      <section className="contato">
        <div>
          <Horario />
          <p className="endereco">{contato.rua}<br />{contato.cidade}<br />CEP {contato.cep}</p>
          <p><a className="botao" href={mapa}>Como chegar</a></p>
          <p className="diretos"><a href={`tel:${contato.tel}`}>{contato.telefone}</a><a href={`mailto:${contato.email}`}>{contato.email}</a></p>
          <Redes />
          <h2>Horário</h2>
          <table><tbody>{contato.horarios.map(([dia, horas]) => <tr key={dia}><th scope="row">{dia}</th><td>{horas}</td></tr>)}</tbody></table>
        </div>
        <Formulario />
      </section>
    </>
  )
}
