// Cada foto existe em duas larguras em public/img: nome-900.webp e nome-1800.webp
export default function fotos({ src, width }: { src: string; width: number }) {
  return `/img/${src}-${width <= 900 ? 900 : 1800}.webp`
}
