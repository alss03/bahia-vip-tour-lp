import type { Metadata } from 'next';
import { Formulario } from '@/componentes/Formulario';
import { Momentos } from '@/componentes/Momentos';
import { Ornamento } from '@/componentes/Ornamento';
import { Porta } from '@/componentes/Porta';
import { mapaTrajetos, pinturaCidade } from '@/componentes/pinturas';
import { TrocaPagina } from '@/componentes/TrocaPagina';
import { Rodape } from '@/componentes/Rodape';
import dados from '@/lib/dados';
import { paginaMeta } from '@/lib/meta';

export const metadata: Metadata = paginaMeta(
  'Transporte executivo e transfer em Salvador · Bahia Vip Tour',
  'Transfer de aeroporto, carro com motorista à disposição e fretamento para empresas e eventos em Salvador e Litoral Norte.',
  '/negocios',
);

const servicos = [
  ['Transfer executivo', 'Recepção no aeroporto, voo acompanhado e bagagem cuidada.'],
  ['Carro à disposição', 'Motorista pelo período que a sua agenda pedir.'],
  ['Fretamento e eventos', 'Vans para equipes, congressos e convidados.'],
];

const trajetos = [
  ['Aeroporto — Salvador', 'Barra, Ondina, Rio Vermelho, Centro'],
  ['Aeroporto — Guarajuba', 'Linha Verde'],
  ['Aeroporto — Praia do Forte', 'Linha Verde'],
  ['Aeroporto — Imbassaí', 'Linha Verde'],
  ['Jacuípe e Barra do Pojuca', 'Sob consulta'],
];

export default function Negocios() {
  const paraEmpresa = (
    [
      ['Contrato e faturamento', dados.empresas.contrato],
      ['Atendimento', dados.empresas.atendimento],
      ['Frota', dados.empresas.frota],
    ] as const
  ).filter(([, texto]) => texto);

  return (
    <>
      <main id="conteudo">
        <div className="inicio-topo">
          <TrocaPagina atual="negocios" />
          <div className="abertura abertura-interna largura">
            <h1>
              <span className="surgir">Para quem não pode</span>
              <span className="surgir segunda" style={{ animationDelay: '.15s' }}>
                se atrasar.
              </span>
            </h1>
            <div className="surgir" style={{ animationDelay: '.3s' }}>
              <Ornamento />
            </div>
            <p className="lead surgir" style={{ animationDelay: '.4s' }}>
              Atendimento a executivos, empresas e eventos em Salvador e região.
            </p>
          </div>

          <div className="porta-unica largura">
            <Porta
              slug="negocios"
              nome="Transporte executivo"
              frase="Do aeroporto à reunião e ao evento"
              itens={servicos.map(([titulo]) => titulo)}
              botao="Pedir cotação"
              href="#contato"
              pintura={pinturaCidade}
              descricao="Painel de azulejo com o Elevador Lacerda e uma van executiva"
              atraso={0.45}
            />
          </div>
        </div>

        <div className="faixa-azulejo" aria-hidden="true" />

        <section className="faixa-areia pilares-secao">
          <div className="largura">
            <h2>Como atendemos</h2>
            <div className="pilares">
              {servicos.map(([titulo, texto]) => (
                <div key={titulo} className="pilar">
                  <h3>{titulo}</h3>
                  <p>{texto}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="secao largura">
          <h2 className="titulo-centro">Trajetos frequentes</h2>
          <div className="mapa-quadro" aria-hidden="true" dangerouslySetInnerHTML={{ __html: mapaTrajetos }} />
          <ul className="trajetos trajetos-lista">
            {trajetos.map(([trajeto, onde]) => (
              <li key={trajeto}>
                <span>{trajeto}</span>
                <span>{onde}</span>
              </li>
            ))}
          </ul>
          <p className="trajetos-nota">Outros destinos sob consulta.</p>
        </section>

        <section className="agenda">
          <div className="secao largura">
            <h2 className="titulo-centro">Um dia de agenda cheia</h2>
            <Momentos
              horas={[
                [7, 0],
                [10, 10],
                [3, 20],
                [9, 0],
              ]}
              lista={[
                ['Chegada', 'Motorista à sua espera no desembarque.'],
                ['Manhã', 'Carro à disposição para as reuniões.'],
                ['Tarde', 'Trajetos planejados em volta da sua agenda.'],
                ['Noite', 'Jantar e retorno ao hotel, sem preocupação.'],
              ]}
            />
          </div>
        </section>

        {paraEmpresa.length > 0 && (
          <section className="para-empresa">
            <div className="secao largura">
              <h2 className="titulo-centro">Para a sua empresa</h2>
              <div className="colunas">
                {paraEmpresa.map(([titulo, texto]) => (
                  <div key={titulo}>
                    <h3>{titulo}</h3>
                    <p>{texto}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <Formulario
          titulo="Peça uma cotação"
          texto="Um só contato para resolver o transporte."
          tom="urucum"
          campos={[
            { nome: 'empresa', rotulo: 'Empresa', autoComplete: 'organization' },
            { nome: 'servico', rotulo: 'Serviço e trajeto' },
            { nome: 'datas', rotulo: 'Datas' },
            { nome: 'passageiros', rotulo: 'Passageiros', tipo: 'number' },
          ]}
          botao="Pedir cotação"
          abertura="Olá! Quero uma cotação de transporte para empresa."
          classe="botao-urucum"
        />
      </main>
      <Rodape outra={{ href: '/viajar', texto: 'Vem de férias? Veja os passeios' }} />
    </>
  );
}
