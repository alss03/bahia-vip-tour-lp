import type { Metadata } from 'next';
import Link from 'next/link';
import { AvisoZap, BotaoZap } from '@/componentes/BotaoZap';
import { Ornamento } from '@/componentes/Ornamento';
import { heroViajar } from '@/componentes/pinturas';
import { Rodape } from '@/componentes/Rodape';
import { pilares } from '@/lib/pilares';
import { paginaMeta } from '@/lib/meta';

export const metadata: Metadata = paginaMeta(
  'Quem somos · Bahia Vip Tour',
  'Desde 2004, a Bahia Vip Tour leva visitantes e profissionais por Salvador e região, com veículo exclusivo e motorista.',
  '/quem-somos',
);

export default function QuemSomos() {
  return (
    <>
      <main id="conteudo">
        <div className="inicio-topo">
          <div className="abertura abertura-interna largura">
            <h1>
              <span className="surgir">Desde 2004,</span>
              <span className="surgir segunda" style={{ animationDelay: '.15s' }}>
                a Bahia com quem conhece.
              </span>
            </h1>
            <div className="surgir" style={{ animationDelay: '.3s' }}>
              <Ornamento />
            </div>
            <p className="lead surgir" style={{ animationDelay: '.4s' }}>
              Levamos visitantes e profissionais por Salvador e região, com veículo exclusivo e motorista.
            </p>
          </div>

          <section className="sobre largura" aria-labelledby="duas-portas">
            <div className="porta-moldura surgir" style={{ animationDelay: '.5s' }}>
              <div className="porta-miolo">
                <div className="pintura" role="img" aria-label="Painel de azulejo com o Farol da Barra e um saveiro" dangerouslySetInnerHTML={{ __html: heroViajar }} />
              </div>
            </div>
            <div className="sobre-texto surgir" style={{ animationDelay: '.65s' }}>
              <h2 id="duas-portas">Duas portas, um mesmo jeito de atender</h2>
              <p>
                Quem vem passear e quem vem trabalhar pedem coisas diferentes: uns querem conhecer, outros querem chegar. Por isso a casa tem duas portas,
                e as duas pedem o mesmo cuidado.
              </p>
              <div className="sobre-links">
                <Link className="botao botao-azul" href="/viajar">
                  Viajar
                </Link>
                <Link className="botao botao-noite" href="/negocios">
                  Negócios
                </Link>
              </div>
            </div>
          </section>
        </div>

        <div className="faixa-azulejo" aria-hidden="true" />

        <section className="faixa-areia pilares-secao">
          <div className="largura">
            <h2>O que não muda</h2>
            <div className="pilares">
              {pilares.map(([titulo, texto]) => (
                <div key={titulo} className="pilar">
                  <h3>{titulo}</h3>
                  <p>{texto}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contato" className="chamada">
          <div className="friso" aria-hidden="true" />
          <div className="largura chamada-dentro">
            <div>
              <h2>Conte para onde você vai.</h2>
              <p>A resposta vem pelo WhatsApp.</p>
              <AvisoZap />
            </div>
            <BotaoZap className="botao botao-urucum">Falar no WhatsApp</BotaoZap>
          </div>
        </section>
      </main>
      <Rodape />
    </>
  );
}
