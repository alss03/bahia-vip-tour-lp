import Link from 'next/link';
import dados, { comPais } from '@/lib/dados';

export function Rodape({ outra }: { outra?: { href: string; texto: string } }) {
  const { telefone, email, cadastur } = dados;
  const usuario = dados.instagram.replace(/^@/, '');

  return (
    <footer className="rodape">
      <div className="largura">
        {outra && (
          <Link className="cruzado" href={outra.href}>
            {outra.texto}
          </Link>
        )}
        <div className="rodape-linha">
          <span>Bahia Vip Tour · Salvador, desde 2004</span>
          {cadastur && <span>Cadastur nº {cadastur}</span>}
          {(telefone || email || usuario) && (
            <span className="contatos">
              {telefone && <a href={`tel:+${comPais(telefone)}`}>{telefone}</a>}
              {email && <a href={`mailto:${email}`}>{email}</a>}
              {usuario && (
                <a href={`https://instagram.com/${usuario}`} target="_blank" rel="noopener">
                  @{usuario}
                </a>
              )}
            </span>
          )}
        </div>
      </div>
    </footer>
  );
}
