import type { MetadataRoute } from 'next';
import dados from '@/lib/dados';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  const base = dados.dominio.replace(/\/$/, '');
  return {
    rules: { userAgent: '*', allow: '/' },
    ...(base ? { sitemap: `${base}/sitemap.xml` } : {}),
  };
}
