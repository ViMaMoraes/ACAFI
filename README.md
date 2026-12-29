# Site da ACAFI

Site estático da Associação Camerata Filarmônica de Indaiatuba.

- `conteudo.mjs`: textos, cursos, agenda, horários e contatos. É o arquivo que se edita no dia a dia.
- `build.mjs`: monta as páginas. Rode `node build.mjs` depois de editar (Node 18+, sem dependências).
- `public/`: o site pronto, para publicar em qualquer hospedagem.

Para ver no computador: `npx serve public`.

## Pendências antes de publicar

- Balanço 2025: os links ainda apontam para os arquivos do construtor antigo e param de funcionar se aquele plano for cancelado. Revisem os dados pessoais do documento antes de gerar o PDF.
- Apoio via IRPF: o botão abre um e-mail. Se existir uma página ou formulário próprio, troque o link em `build.mjs`.

Fotos: Lillian Larangeira (marca d'água nas imagens). Fontes Marcellus e Figtree, licença SIL OFL.
