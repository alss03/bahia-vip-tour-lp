import type { Metadata } from 'next';
import { AvisoZap, BotaoZap } from '@/componentes/BotaoZap';
import { Cabecalho } from '@/componentes/Cabecalho';
import { Ornamento } from '@/componentes/Ornamento';
import { Porta } from '@/componentes/Porta';
import { pinturaCidade, pinturaMar } from '@/componentes/pinturas';
import { Rodape } from '@/componentes/Rodape';
import dados from '@/lib/dados';
import { paginaMeta } from '@/lib/meta';

export const metadata: Metadata = paginaMeta(
  'Bahia Vip Tour · Turismo e transporte executivo em Salvador',
  'Passeios privativos em Salvador, ilhas, Litoral Norte e Recôncavo, e transporte executivo para empresas. Desde 2004.',
  '/',
);

const pilares = [
  ['Motorista', 'Apresentado, discreto e atento a quem viaja com você.'],
  ['Pontualidade', 'Horário combinado é horário cumprido, no aeroporto ou na reunião.'],
  ['Conhecimento', 'O melhor trajeto, a melhor hora e a história de cada lugar.'],
];

export default function Inicio() {
  const { depoimento } = dados;

  return (
    <>
      <Cabecalho pagina="inicio" />
      <main id="conteudo">
        <div className="inicio-topo">
          <div className="abertura largura">
            <h1>
              <span className="surgir">Para conhecer a Bahia.</span>
              <span className="surgir segunda" style={{ animationDelay: '.15s' }}>
                Ou para trabalhar nela.
              </span>
            </h1>
            <div className="surgir" style={{ animationDelay: '.3s' }}>
              <Ornamento />
            </div>
          </div>

          <div className="portas largura">
            <Porta
              slug="viajar"
              nome="Viajar"
              frase="A cidade, as ilhas e o litoral no seu ritmo"
              itens={['City tour em Salvador', 'Passeios às ilhas', 'Litoral Norte e Recôncavo']}
              botao="Ver passeios"
              pintura={pinturaMar}
              descricao="Painel de azulejo com o Farol da Barra e um saveiro"
              atraso={0.45}
            />
            <Porta
              slug="negocios"
              nome="Negócios"
              frase="Para quem não pode se atrasar"
              itens={['Transfer executivo de aeroporto', 'Carro com motorista à disposição', 'Fretamento para grupos e eventos']}
              botao="Pedir cotação"
              pintura={pinturaCidade}
              descricao="Painel de azulejo com o Elevador Lacerda e uma van executiva"
              atraso={0.6}
            />
          </div>
        </div>

        <div className="faixa-azulejo" aria-hidden="true" />

        <section id="quem-somos" className="faixa-areia pilares-secao">
          <div className="largura">
            <h2>O mesmo cuidado nas duas portas</h2>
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

        {depoimento.texto && (
          <section className="depoimento">
            <figure className="largura">
              <blockquote>{depoimento.texto}</blockquote>
              {depoimento.autor && <figcaption>{depoimento.autor}</figcaption>}
            </figure>
          </section>
        )}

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
