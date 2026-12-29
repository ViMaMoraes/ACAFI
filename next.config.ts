import type { NextConfig } from 'next'

const config: NextConfig = {
  // Gera HTML estatico em out/: funciona na Vercel ou em qualquer hospedagem comum
  output: 'export',
  trailingSlash: true,
  images: { loader: 'custom', loaderFile: './src/fotos.ts', deviceSizes: [900, 1800], imageSizes: [] },
}

export default config
