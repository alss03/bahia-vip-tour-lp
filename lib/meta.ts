import type { Metadata } from 'next';
import dados from '@/lib/dados';

const imagem = { url: '/opengraph-image.png', width: 1200, height: 630, alt: 'Bahia Vip Tour: turismo e transporte executivo em Salvador' };

/** Título, descrição e cartão de compartilhamento de uma página. O endereço completo vem do domínio em dados.json. */
export function paginaMeta(title: string, description: string, caminho: string): Metadata {
  // com o domínio vazio o Next não consegue montar o endereço completo da imagem
  const comImagem = Boolean(dados.dominio);
  return {
    title,
    description,
    openGraph: { type: 'website', locale: 'pt_BR', siteName: 'Bahia Vip Tour', title, description, url: caminho, ...(comImagem ? { images: [imagem] } : {}) },
    twitter: { card: 'summary_large_image', title, description, ...(comImagem ? { images: [imagem.url] } : {}) },
  };
}
