import Image from 'next/image'

type Props = { nome: string; alt: string; sizes?: string; preload?: boolean; style?: React.CSSProperties }

export function Foto({ nome, alt, sizes = '100vw', preload, style }: Props) {
  return <Image src={nome} alt={alt} width={1800} height={1200} sizes={sizes} preload={preload} style={style} />
}
