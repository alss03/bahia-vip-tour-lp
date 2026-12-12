'use client';

import { useEffect, useRef, useState } from 'react';
import { ESCOLHER_DESTINO } from './LinkReservar';

export type Campo = {
  nome: string;
  rotulo: string;
  /** como o campo aparece na mensagem, quando difere do rótulo */
  naMensagem?: string;
  tipo?: 'text' | 'date' | 'number';
  /** quando existe, o campo vira uma lista de escolha */
  opcoes?: string[];
  autoComplete?: string;
};

type Props = { campos: Campo[]; abertura: string; botao: string; classe: string; numero: string };

export function FormPedido({ campos, abertura, botao, classe, numero }: Props) {
  const form = useRef<HTMLFormElement>(null);
  const [retorno, setRetorno] = useState<{ url?: string } | null>(null);

  useEffect(() => {
    function escolher(evento: Event) {
      const lista = form.current?.elements.namedItem('destino');
      if (lista instanceof HTMLSelectElement) lista.value = (evento as CustomEvent<string>).detail;
    }
    window.addEventListener(ESCOLHER_DESTINO, escolher);
    return () => window.removeEventListener(ESCOLHER_DESTINO, escolher);
  }, []);

  function enviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (!numero) return setRetorno({});

    const valores = new FormData(evento.currentTarget);
    const linhas = [abertura];
    for (const campo of campos) {
      let valor = String(valores.get(campo.nome) ?? '').trim();
      if (!valor) continue;
      if (campo.tipo === 'date') valor = valor.split('-').reverse().join('/');
      linhas.push(`${campo.naMensagem ?? campo.rotulo}: ${valor}`);
    }
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(linhas.join('\n'))}`;
    setRetorno({ url });
    window.open(url, '_blank', 'noopener');
  }

  return (
    <form className="pedido" ref={form} onSubmit={enviar}>
      <div className="campos">
        {campos.map((campo) => (
          <label key={campo.nome}>
            <span>{campo.rotulo}</span>
            {campo.opcoes ? (
              <select name={campo.nome} defaultValue="">
                <option value="">Ainda vou decidir</option>
                {campo.opcoes.map((opcao) => (
                  <option key={opcao}>{opcao}</option>
                ))}
              </select>
            ) : (
              <input
                type={campo.tipo ?? 'text'}
                name={campo.nome}
                autoComplete={campo.autoComplete}
                {...(campo.tipo === 'number' ? { min: 1, inputMode: 'numeric' as const } : {})}
              />
            )}
          </label>
        ))}
      </div>
      <button className={`botao ${classe}`} type="submit">
        {botao}
      </button>
      {retorno && (
        <p className="retorno" role="status">
          {retorno.url ? (
            <>
              Abrindo o WhatsApp.{' '}
              <a href={retorno.url} target="_blank" rel="noopener" style={{ textDecoration: 'underline' }}>
                Se não abrir, toque aqui.
              </a>
            </>
          ) : (
            'O envio ainda não está disponível.'
          )}
        </p>
      )}
    </form>
  );
}
