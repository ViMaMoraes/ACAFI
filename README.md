# Site da ACAFI

Site da Associação Camerata Filarmônica de Indaiatuba, em Next.js (App Router), React e TypeScript.

```bash
npm install
npm run dev
```

`npm run build` gera o site pronto na pasta `out/`, em HTML estático. Ele pode ser publicado na Vercel ou em qualquer hospedagem comum.

## Onde mexer

- `src/conteudo.ts`: cursos, agenda, horários, contatos e textos. É o arquivo do dia a dia. A agenda separa sozinha os concertos que já passaram.
- `src/app/`: as páginas e o estilo (`globals.css`).
- `src/components/`: as partes interativas.
- `public/img/`: as fotos, cada uma em duas larguras (`nome-900.webp` e `nome-1800.webp`).

## Publicar na Cloudflare

A configuração está em `wrangler.jsonc`. Ao importar o repositório: comando de build `npm run build`, comando de deploy `npx wrangler deploy`. No Pages, a pasta de saída é `out`. Os redirecionamentos dos endereços antigos ficam em `public/_redirects`.

## Pendências antes de publicar

- Balanço 2025: o botão de download está desativado até existir o PDF. Salve o arquivo em `public/balanco-2025.pdf` e troque `arquivo: null` em `src/conteudo.ts`. Revisem os dados pessoais do documento antes.
- Apoio via IRPF: o botão abre um e-mail. Se existir uma página ou formulário próprio, troque o link em `src/components/simulador.tsx`.

Fotos: Lillian Larangeira (marca d'água nas imagens). Fontes Funnel Display e Funnel Sans, licença SIL OFL.
