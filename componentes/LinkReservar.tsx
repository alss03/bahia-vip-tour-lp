'use client';

export const ESCOLHER_DESTINO = 'escolher-destino';

/** Leva ao formulário já com o destino escolhido. */
export function LinkReservar({ destino }: { destino: string }) {
  return (
    <a href="#contato" onClick={() => window.dispatchEvent(new CustomEvent(ESCOLHER_DESTINO, { detail: destino }))}>
      Reservar este passeio<span className="so-leitor">: {destino}</span>
    </a>
  );
}
