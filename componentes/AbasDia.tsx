'use client';

import { useRef, useState, useSyncExternalStore } from 'react';
import { Momentos, type Momento } from './Momentos';

type Dia = { id: string; nome: string; momentos: Momento[] };

const semAssinatura = () => () => {};

export function AbasDia({ dias }: { dias: Dia[] }) {
  const [ativo, setAtivo] = useState(0);
  // sem JavaScript, todos os dias aparecem com título; com ele, viram abas
  const montado = useSyncExternalStore(semAssinatura, () => true, () => false);
  const botoes = useRef<(HTMLButtonElement | null)[]>([]);

  function teclado(evento: React.KeyboardEvent, indice: number) {
    const passo = evento.key === 'ArrowRight' ? 1 : evento.key === 'ArrowLeft' ? -1 : 0;
    if (!passo) return;
    const proximo = (indice + passo + dias.length) % dias.length;
    setAtivo(proximo);
    botoes.current[proximo]?.focus();
  }

  return (
    <>
      {montado && (
        <div className="abas" role="tablist" aria-label="Para quem é o dia">
          {dias.map((dia, i) => (
            <button
              key={dia.id}
              ref={(el) => {
                botoes.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`aba-${dia.id}`}
              aria-controls={`dia-${dia.id}`}
              aria-selected={i === ativo}
              tabIndex={i === ativo ? 0 : -1}
              onClick={() => setAtivo(i)}
              onKeyDown={(e) => teclado(e, i)}
            >
              {dia.nome}
            </button>
          ))}
        </div>
      )}
      {dias.map((dia, i) => (
        <div
          key={dia.id}
          className="painel"
          id={`dia-${dia.id}`}
          role={montado ? 'tabpanel' : undefined}
          aria-labelledby={montado ? `aba-${dia.id}` : undefined}
          hidden={montado && i !== ativo}
        >
          {!montado && <h3 className="painel-titulo">{dia.nome}</h3>}
          <Momentos lista={dia.momentos} />
        </div>
      ))}
    </>
  );
}
