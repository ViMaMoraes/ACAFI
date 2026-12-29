'use client'

import { useState } from 'react'
import { contato, email } from '@/conteudo'

export function Formulario() {
  const [tentou, setTentou] = useState(false)
  const enviar = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const v = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    location.href = `${email(v.assunto.trim())}&body=${encodeURIComponent(`${v.texto.trim()}\n\n${v.nome.trim()}`)}`
    setTentou(true)
  }
  return (
    <form id="mensagem" onSubmit={enviar}>
      <h2>Fale conosco</h2>
      <label htmlFor="nome">Nome</label><input id="nome" name="nome" autoComplete="name" required />
      <label htmlFor="assunto">Assunto</label><input id="assunto" name="assunto" required />
      <label htmlFor="texto">Mensagem</label><textarea id="texto" name="texto" rows={6} required />
      <button className="botao">Abrir no meu e-mail</button>
      <p className="nota" role="status">
        {tentou ? `Se o aplicativo não abriu, escreva para ${contato.email}.` : 'A mensagem abre pronta no seu aplicativo de e-mail, é só enviar.'}
      </p>
    </form>
  )
}
