'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import dados, { linkZap } from '@/lib/dados';
import { MenuCelular } from './MenuCelular';

/** Fica no layout: não é recriado ao trocar de página. A página atual ganha um fio dourado. */
export function Cabecalho() {
  const caminho = usePathname();
  const itens = [
    { href: '/viajar', nome: 'Viajar', atual: caminho.startsWith('/viajar') },
    { href: '/negocios', nome: 'Negócios', atual: caminho.startsWith('/negocios') },
    { href: '/quem-somos', nome: 'Quem somos', atual: caminho.startsWith('/quem-somos') },
  ];
  const zap = linkZap();

  return (
    <>
      <div className="friso" aria-hidden="true" />
      <header className="topo">
        <div className="largura topo-dentro">
          <Link className="marca" href="/">
            <Image src="/logo.png" alt="Bahia Vip Tour" width={348} height={148} priority />
          </Link>
          <nav className="menu" aria-label="Principal">
            {itens.map(({ href, nome, atual }) => (
              <Link key={nome} href={href} aria-current={atual ? 'page' : undefined}>
                {nome}
              </Link>
            ))}
          </nav>
          <div className="topo-direita">
            <a className="botao botao-noite topo-zap" href={zap} target="_blank" rel="noopener">
              WhatsApp
            </a>
            <MenuCelular itens={itens} zapHref={zap} telefone={dados.telefone} />
          </div>
        </div>
      </header>
    </>
  );
}
