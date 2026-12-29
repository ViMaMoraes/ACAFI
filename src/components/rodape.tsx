import Link from 'next/link'
import { contato, menu } from '@/conteudo'
import { Redes } from './redes'

export function Rodape() {
  return (
    <footer className="rodape">
      <i className="logo" aria-hidden="true" />
      <div className="colunas">
        <div>
          <p className="chamada">Há mais de 10 anos transformando vidas com a música.</p>
          <Redes />
        </div>
        <p>
          {contato.rua}<br />{contato.cidade}, {contato.cep}<br />
          <a href={`mailto:${contato.email}`}>{contato.email}</a><br />
          <a href={`tel:${contato.tel}`}>{contato.telefone}</a>
        </p>
        <nav aria-label="Rodapé">{menu.map(m => <Link key={m.href} href={m.href}>{m.nome}</Link>)}</nav>
      </div>
      <p className="credito">ACAFI - Associação Camerata Filarmônica de Indaiatuba. Fotos com marca: Lillian Larangeira.</p>
    </footer>
  )
}
