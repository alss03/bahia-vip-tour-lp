import Link from 'next/link';

/** Só no celular: mostra em que parte do site a pessoa está e leva à outra. */
export function TrocaPagina({ atual }: { atual: 'viajar' | 'negocios' }) {
  return (
    <nav className="troca" aria-label="Trocar de página">
      <Link href="/viajar" aria-current={atual === 'viajar' ? 'page' : undefined}>
        Viajar
      </Link>
      <Link href="/negocios" aria-current={atual === 'negocios' ? 'page' : undefined}>
        Negócios
      </Link>
    </nav>
  );
}
