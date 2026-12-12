'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/** Pinturas e mapa que ficam abaixo da primeira tela só começam a se desenhar quando aparecem. */
export function RevelarAoRolar() {
  const caminho = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const alvos = [...document.querySelectorAll<HTMLElement>('.pintura, .mapa-quadro')].filter((el) => el.getBoundingClientRect().top > window.innerHeight);
    alvos.forEach((el) => el.setAttribute('data-espera', ''));
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (!entrada.isIntersecting) continue;
          entrada.target.removeAttribute('data-espera');
          observador.unobserve(entrada.target);
        }
      },
      { threshold: 0.2 },
    );
    alvos.forEach((el) => observador.observe(el));
    return () => observador.disconnect();
  }, [caminho]);

  return null;
}
