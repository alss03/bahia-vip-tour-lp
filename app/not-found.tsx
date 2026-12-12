import Link from 'next/link';
import { Cabecalho } from '@/componentes/Cabecalho';
import { Ornamento } from '@/componentes/Ornamento';
import { Rodape } from '@/componentes/Rodape';

export default function NaoEncontrada() {
  return (
    <>
      <Cabecalho pagina="inicio" />
      <main id="conteudo" className="inicio-topo nao-encontrada">
        <div className="abertura largura">
          <h1>
            <span>Esta página não foi encontrada.</span>
            <span className="segunda">Mas a Bahia continua aqui.</span>
          </h1>
          <Ornamento />
          <Link className="botao botao-azul" href="/">
            Voltar ao início
          </Link>
        </div>
      </main>
      <Rodape />
    </>
  );
}
