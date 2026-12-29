import type { MetadataRoute } from 'next'
import { menu, site } from '@/conteudo'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', ...menu.map(m => m.href)].map(p => ({ url: site + p }))
}
