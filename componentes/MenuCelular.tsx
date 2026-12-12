'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

type Item = { href: string; nome: string; atual: boolean };

/** Botão de menu e painel em tela cheia, só no celular. */
export function MenuCelular({ itens, zapHref, telefone }: { itens: Item[]; zapHref: string; telefone: string }) {
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    if (!aberto) return;
    const fechar = (e: KeyboardEvent) => e.key === 'Escape' && setAberto(false);
    const larga = window.matchMedia('(min-width: 761px)');
    const aoMudar = () => larga.matches && setAberto(false);
    document.addEventListener('keydown', fechar);
    larga.addEventListener('change', aoMudar);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', fechar);
      larga.removeEventListener('change', aoMudar);
      document.body.style.overflow = '';
    };
  }, [aberto]);

  return (
    <>
      <button type="button" className="menu-botao" aria-expanded={aberto} aria-controls="menu-celular" aria-label={aberto ? 'Fechar menu' : 'Abrir menu'} onClick={() => setAberto(!aberto)}>
        <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
          {aberto ? <path d="M6 6L24 24M24 6L6 24" /> : <path d="M4 9h22M4 15h22M4 21h22" />}
        </svg>
      </button>
      <div id="menu-celular" className={`menu-painel${aberto ? ' aberto' : ''}`} inert={!aberto}>
        <div className="friso" aria-hidden="true" />
        <div className="menu-painel-topo">
          <Link className="marca" href="/" onClick={() => setAberto(false)}>
            <Image src="/logo.png" alt="Bahia Vip Tour" width={348} height={148} />
          </Link>
          <a className="botao botao-noite topo-zap" href={zapHref}>
            WhatsApp
          </a>
          <button type="button" className="menu-botao" aria-label="Fechar menu" onClick={() => setAberto(false)}>
            <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
              <path d="M6 6L24 24M24 6L6 24" />
            </svg>
          </button>
        </div>
        <nav className="menu-painel-links" aria-label="Principal">
          {itens.map(({ href, nome, atual }, i) => (
            <Link key={nome} href={href} style={{ '--i': i } as React.CSSProperties} aria-current={atual ? 'page' : undefined} onClick={() => setAberto(false)}>
              {nome}
            </Link>
          ))}
        </nav>
        <div className="menu-painel-rodape">
          <a className="botao botao-urucum menu-painel-zap" href={zapHref}>
            Falar no WhatsApp
          </a>
          {telefone && <p className="menu-painel-fone">{telefone}</p>}
        </div>
      </div>
    </>
  );
}
