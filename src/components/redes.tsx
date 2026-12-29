import { contato } from '@/conteudo'

const redes = [
  { nome: 'Instagram', url: contato.instagram, icone: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.4" cy="6.6" r=".6" fill="currentColor" /></> },
  { nome: 'Facebook', url: contato.facebook, icone: <path d="M14 21v-7.5h2.8l.5-3.5H14V7.8c0-1.1.5-1.8 1.9-1.8h1.6V3.1a15 15 0 0 0-2.5-.1C12.3 3 10.5 4.5 10.5 7.3V10H7.5v3.5h3V21z" /> },
  { nome: 'YouTube', url: contato.youtube, icone: <><rect x="2" y="5" width="20" height="14" rx="4.5" /><path d="m10 9 5 3-5 3z" fill="currentColor" /></> },
]

/** Botoes das redes sociais. Os enderecos ficam em src/conteudo.ts. */
export function Redes() {
  return (
    <ul className="redes" aria-label="Redes sociais">
      {redes.map(r => (
        <li key={r.nome}>
          <a href={r.url} target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">{r.icone}</svg>
            {r.nome}
          </a>
        </li>
      ))}
    </ul>
  )
}
