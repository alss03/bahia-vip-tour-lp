import Image from 'next/image';
import Link from 'next/link';
import dados, { linkZap } from '@/lib/dados';
import { BotaoZap } from './BotaoZap';
import { MenuCelular } from './MenuCelular';

type Pagina = 'inicio' | 'viajar' | 'negocios';

/** Mesma barra em todas as páginas; a página atual ganha um fio dourado. */
export function Cabecalho({ pagina }: { pagina: Pagina }) {
  const itens = [
    { href: '/viajar', nome: 'Viajar', atual: pagina === 'viajar' },
    { href: '/negocios', nome: 'Negócios', atual: pagina === 'negocios' },
    { href: '/#quem-somos', nome: 'Quem somos', atual: false },
  ];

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
            <BotaoZap className="botao botao-noite topo-zap">WhatsApp</BotaoZap>
            <MenuCelular itens={itens} zapHref={linkZap()} telefone={dados.telefone} />
          </div>
        </div>
      </header>
    </>
  );
}
