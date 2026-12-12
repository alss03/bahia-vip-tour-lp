import Link from 'next/link';

type Props = {
  slug: 'viajar' | 'negocios';
  nome: string;
  frase: string;
  itens: string[];
  botao: string;
  /** SVG da pintura, vindo de componentes/pinturas.ts (conteúdo estático do projeto) */
  pintura: string;
  descricao: string;
  atraso: number;
  /** destino do botão; por padrão, a página da porta */
  href?: string;
};

/** Uma das duas portas do início: pintura em azulejo dentro de um arco, com o texto embaixo. */
export function Porta({ slug, nome, frase, itens, botao, pintura, descricao, atraso, href }: Props) {
  return (
    <section className={`porta porta-${slug} surgir`} style={{ animationDelay: `${atraso}s` }} aria-labelledby={`porta-${slug}`}>
      <div className="porta-moldura">
        <div className="porta-miolo">
          <div className="pintura" role="img" aria-label={descricao} dangerouslySetInnerHTML={{ __html: pintura }} />
          <div className="friso friso-porta" aria-hidden="true" />
          <div className="porta-texto">
            <h2 id={`porta-${slug}`}>{nome}</h2>
            <p className="frase">{frase}</p>
            <ul>
              {itens.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Link className={`botao ${slug === 'viajar' ? 'botao-azul' : 'botao-noite'}`} href={href ?? `/${slug}`}>
              {botao}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
