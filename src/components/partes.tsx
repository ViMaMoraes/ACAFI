import { Foto } from './foto'

export function Intro({ titulo, children, className = '' }: { titulo: string; children: React.ReactNode; className?: string }) {
  return <section className={`intro ${className}`}><h1>{titulo}</h1><div>{children}</div></section>
}

export function Palco({ id, titulo, children }: { id?: string; titulo: string; children: React.ReactNode }) {
  return (
    <section className="palco" id={id}>
      <div className="moldura"><Foto nome="orquestra-palco" alt="Orquestra e cantora solista no palco, com projeção azul ao fundo" /></div>
      <h2>{titulo}</h2>
      <div>{children}</div>
    </section>
  )
}
