import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { Rodape } from '@/components/rodape'
import { Topo } from '@/components/topo'
import { site } from '@/conteudo'
import './globals.css'

const titulo = localFont({ src: '../fontes/funnel-display-latin-wght-normal.woff2', weight: '300 800', variable: '--titulo' })
const texto = localFont({ src: '../fontes/funnel-sans-latin-wght-normal.woff2', weight: '300 800', variable: '--texto' })

const descricao = 'Associação sem fins lucrativos que promove educação transformadora através da música em Indaiatuba, com aulas a partir dos 3 anos de idade.'

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: 'ACAFI - Associação Camerata Filarmônica de Indaiatuba', template: '%s - ACAFI' },
  description: descricao,
  openGraph: { type: 'website', locale: 'pt_BR', siteName: 'ACAFI', images: '/img/compartilhar.jpg' },
  twitter: { card: 'summary_large_image' },
}
export const viewport: Viewport = { themeColor: '#8a0f2e' }

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${titulo.variable} ${texto.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* O CSS so esconde o menu no celular quando ha JavaScript para abri-lo */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a className="pular" href="#conteudo">Pular para o conteúdo</a>
        <Topo />
        <main id="conteudo">{children}</main>
        <Rodape />
      </body>
    </html>
  )
}
