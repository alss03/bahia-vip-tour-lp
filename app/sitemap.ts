import type { MetadataRoute } from 'next';
import dados from '@/lib/dados';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = dados.dominio.replace(/\/$/, '');
  if (!base) return [];
  return [
    { url: base, changeFrequency: 'monthly', priority: 1 },
    { url: `${base}/viajar`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/negocios`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/quem-somos`, changeFrequency: 'yearly', priority: 0.6 },
  ];
}
