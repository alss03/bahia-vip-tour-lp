export type Momento = [quando: string, texto: string];

function Relogio({ hora, minuto }: { hora: number; minuto: number }) {
  return (
    <svg className="relogio" width="90" height="90" viewBox="0 0 90 90" aria-hidden="true">
      <circle cx="45" cy="45" r="43" fill="#fff" stroke="var(--ouro)" />
      {Array.from({ length: 12 }, (_, k) => (
        <path key={k} d={`M45 8v${k % 3 === 0 ? 9 : 4}`} stroke="var(--ouro)" transform={`rotate(${k * 30} 45 45)`} />
      ))}
      <path d="M45 45V24" stroke="var(--noite)" strokeWidth="3.5" strokeLinecap="round" transform={`rotate(${hora * 30 + minuto / 2} 45 45)`} />
      <path d="M45 45V14" stroke="var(--urucum)" strokeWidth="1.8" strokeLinecap="round" transform={`rotate(${minuto * 6} 45 45)`} />
      <circle cx="45" cy="45" r="3" fill="var(--noite)" />
    </svg>
  );
}

/** Lista de momentos do dia. Com `horas`, cada momento ganha um relógio no lugar da estrela. */
export function Momentos({ lista, horas }: { lista: Momento[]; horas?: [number, number][] }) {
  return (
    <ol className="colunas momentos">
      {lista.map(([quando, texto], i) => (
        <li key={quando}>
          {horas && <Relogio hora={horas[i][0]} minuto={horas[i][1]} />}
          <h3>{quando}</h3>
          <p>{texto}</p>
        </li>
      ))}
    </ol>
  );
}
