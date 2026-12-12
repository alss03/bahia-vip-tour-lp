import type { Metadata } from 'next';
import Link from 'next/link';
import { AbasDia } from '@/componentes/AbasDia';
import { Formulario } from '@/componentes/Formulario';
import { LinkReservar } from '@/componentes/LinkReservar';
import type { Momento } from '@/componentes/Momentos';
import { Ornamento } from '@/componentes/Ornamento';
import { destinoCentro, destinoIlhas, destinoLitoral, destinoReconcavo } from '@/componentes/pinturas';
import { TrocaPagina } from '@/componentes/TrocaPagina';
import { Rodape } from '@/componentes/Rodape';
import { paginaMeta } from '@/lib/meta';

export const metadata: Metadata = paginaMeta(
  'Passeios privativos em Salvador e região · Bahia Vip Tour',
  'City tour, ilhas da Baía de Todos-os-Santos, Litoral Norte e Recôncavo com veículo exclusivo e motorista.',
  '/viajar',
);

const destinos = [
  {
    slug: 'centro',
    nome: 'Centro Histórico',
    texto: 'Pelourinho, Terreiro de Jesus, São Francisco e o Elevador Lacerda.',
    desenho: 'Painel de azulejo com o casario do Pelourinho',
    pintura: destinoCentro,
  },
  {
    slug: 'ilhas',
    nome: 'Ilhas da baía',
    texto: 'Dia de mar na Baía de Todos-os-Santos, com a travessia organizada.',
    desenho: 'Painel de azulejo com uma ilha e um saveiro na Baía de Todos-os-Santos',
    pintura: destinoIlhas,
  },
  {
    slug: 'litoral',
    nome: 'Litoral Norte',
    texto: 'Guarajuba, Praia do Forte e Imbassaí, sem horário de excursão.',
    desenho: 'Painel de azulejo com coqueiros na praia do Litoral Norte',
    pintura: destinoLitoral,
  },
  {
    slug: 'reconcavo',
    nome: 'Recôncavo',
    texto: 'Cachoeira, São Félix e a Bahia que o turista apressado não vê.',
    desenho: 'Painel de azulejo com uma igreja e a ponte entre Cachoeira e São Félix',
    pintura: destinoReconcavo,
  },
];

const dias: { id: string; nome: string; momentos: Momento[] }[] = [
  {
    id: 'familia',
    nome: 'Família',
    momentos: [
      ['Manhã', 'Saída depois do café, sem correria.'],
      ['Almoço', 'Mesa à beira-mar, escolhida com vocês.'],
      ['Tarde', 'Praia e vila, com paradas quando precisar.'],
      ['Noite', 'Volta ao hotel com as crianças descansando.'],
    ],
  },
  {
    id: 'estrangeiro',
    nome: 'Visitante estrangeiro',
    momentos: [
      ['Manhã', 'Pelourinho ainda tranquilo, com quem conta a história.'],
      ['Almoço', 'Moqueca com vista para a baía.'],
      ['Tarde', 'Bonfim, Ribeira e um sorvete.'],
      ['Pôr do sol', 'Ponta de Humaitá, e volta ao hotel.'],
    ],
  },
];

export default function Viajar() {
  return (
    <>
      <main id="conteudo">
        <div className="inicio-topo">
          <TrocaPagina atual="viajar" />
          <div className="abertura abertura-interna largura">
            <h1>
              <span className="surgir">Salvador, as ilhas e o litoral</span>
              <span className="surgir segunda" style={{ animationDelay: '.15s' }}>
                no seu ritmo.
              </span>
            </h1>
            <div className="surgir" style={{ animationDelay: '.3s' }}>
              <Ornamento />
            </div>
            <p className="lead surgir" style={{ animationDelay: '.4s' }}>
              Veículo exclusivo, horário seu e um roteiro que respeita quem viaja.
            </p>
          </div>

          <div className="destinos largura">
            {destinos.map((destino, i) => (
              <article key={destino.slug} className="porta porta-viajar surgir" style={{ animationDelay: `${0.45 + i * 0.12}s` }}>
                <div className="porta-moldura">
                  <div className="porta-miolo">
                    <div className="pintura" role="img" aria-label={destino.desenho} dangerouslySetInnerHTML={{ __html: destino.pintura }} />
                    <div className="friso friso-porta" aria-hidden="true" />
                    <div className="porta-texto">
                      <h2>{destino.nome}</h2>
                      <p className="frase">{destino.texto}</p>
                      <LinkReservar destino={destino.nome} />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="faixa-azulejo" aria-hidden="true" />

        <section className="faixa-areia pilares-secao">
          <div className="largura">
            <h2>Um dia com a gente</h2>
            <AbasDia dias={dias} />
          </div>
        </section>

        <Formulario
          titulo="Conte sua viagem"
          texto="A proposta chega pelo WhatsApp."
          tom="azul"
          campos={[
            { nome: 'destino', rotulo: 'Para onde', naMensagem: 'Destino', opcoes: destinos.map((d) => d.nome) },
            { nome: 'data', rotulo: 'Quando', tipo: 'date' },
            { nome: 'pessoas', rotulo: 'Quantas pessoas', tipo: 'number' },
            { nome: 'idioma', rotulo: 'Idioma de preferência' },
          ]}
          botao="Receber proposta"
          abertura="Olá! Quero planejar um passeio com a Bahia Vip Tour."
          classe="botao-azul"
        />
      </main>
      <Rodape outra={{ href: '/negocios', texto: 'Vem a trabalho? Veja o transporte para empresas' }} />
    </>
  );
}
