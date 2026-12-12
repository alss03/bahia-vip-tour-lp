import type { NextConfig } from 'next';

const config: NextConfig = {
  // Gera o site como arquivos estáticos em out/, que a Cloudflare publica.
  output: 'export',
  // Sem servidor não há otimização de imagem: o logo.png é servido como está.
  images: { unoptimized: true },
};

export default config;
