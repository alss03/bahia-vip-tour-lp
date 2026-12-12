import { zap } from '@/lib/dados';
import { AvisoZap } from './BotaoZap';
import { FormPedido, type Campo } from './FormPedido';
import { Selo } from './Selo';

type Props = {
  titulo: string;
  texto: string;
  campos: Campo[];
  botao: string;
  abertura: string;
  classe: string;
  /** cor do selo e do bilhete */
  tom: 'azul' | 'urucum';
};

/** O pedido vira um bilhete: campos de um lado, canhoto com selo do outro. */
export function Formulario({ titulo, texto, tom, ...pedido }: Props) {
  return (
    <section id="contato" className="form-noite">
      <div className="friso" aria-hidden="true" />
      <div className="secao largura">
        <div className={`bilhete bilhete-${tom}`}>
          <div className="bilhete-form">
            <h2>{titulo}</h2>
            <FormPedido {...pedido} numero={zap} />
            <AvisoZap />
            <noscript>
              <p className="aviso">Para enviar, fale com a gente pelo botão do WhatsApp no topo da página.</p>
            </noscript>
          </div>
          <div className="canhoto">
            <span className="furo furo-a" aria-hidden="true" />
            <span className="furo furo-b" aria-hidden="true" />
            <Selo />
            <p>{texto}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
