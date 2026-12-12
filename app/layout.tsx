import type { Metadata, Viewport } from 'next';
import { Figtree, Libre_Caslon_Display, Libre_Caslon_Text } from 'next/font/google';
import dados, { zap } from '@/lib/dados';
import { Cabecalho } from '@/componentes/Cabecalho';
import { RevelarAoRolar } from '@/componentes/RevelarAoRolar';
import './globals.css';

const serifa = Libre_Caslon_Display({ weight: '400', subsets: ['latin'], variable: '--fonte-serifa' });
const italica = Libre_Caslon_Text({ weight: '400', style: 'italic', subsets: ['latin'], variable: '--fonte-italica' });
const sans = Figtree({ subsets: ['latin'], variable: '--fonte-sans' });

const dominio = dados.dominio.replace(/\/$/, '');

export const metadata: Metadata = {
  ...(dominio ? { metadataBase: new URL(dominio), alternates: { canonical: './' } } : {}),
  openGraph: { type: 'website', locale: 'pt_BR', siteName: 'Bahia Vip Tour' },
};

export const viewport: Viewport = { themeColor: '#0E1F45' };

const empresa = {
  '@context': 'https://schema.org',
  '@type': 'TravelAgency',
  name: 'Bahia Vip Tour',
  description: 'Turismo e transporte executivo em Salvador.',
  foundingDate: '2004',
  areaServed: ['Salvador', 'Litoral Norte da Bahia', 'Recôncavo Baiano'],
  ...(zap ? { telephone: `+${zap}` } : {}),
  ...(dominio ? { url: dominio } : {}),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${serifa.variable} ${italica.variable} ${sans.variable}`} data-scroll-behavior="smooth">
      <body>
        <a className="pular" href="#conteudo">
          Pular para o conteúdo
        </a>
        <Cabecalho />
        {children}
        <RevelarAoRolar />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(empresa).replace(/</g, '\\u003c') }} />
      </body>
    </html>
  );
}
