import Link from 'next/link'
import { contato, menu } from '@/conteudo'

export function Rodape() {
  return (
    <footer className="rodape">
      <div className="colunas">
        <p className="chamada">Há mais de 10 anos transformando vidas com a música.</p>
        <p>
          {contato.rua}<br />{contato.cidade}<br /><br />
          <a href={`mailto:${contato.email}`}>{contato.email}</a><br />
          <a href={`tel:${contato.tel}`}>{contato.telefone}</a>
        </p>
        <nav aria-label="Rodapé">{menu.map(m => <Link key={m.href} href={m.href}>{m.nome}</Link>)}</nav>
        <nav aria-label="Redes sociais">
          <a href={contato.instagram}>Instagram</a>
          <a href={contato.youtube}>YouTube</a>
          <a href={contato.facebook}>Facebook</a>
        </nav>
      </div>
      <i className="logo" role="img" aria-label="ACAFI" />
      <p className="credito">ACAFI - Associação Camerata Filarmônica de Indaiatuba. Fotos com marca: Lillian Larangeira.</p>
    </footer>
  )
}
