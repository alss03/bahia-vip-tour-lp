/** Selo giratório do canhoto do formulário; a cor vem de currentColor. */
export function Selo() {
  return (
    <svg className="selo" width="170" height="170" viewBox="0 0 170 170" aria-hidden="true">
      <defs>
        <path id="selo-curva" d="M85 85m-63 0a63 63 0 11126 0a63 63 0 11-126 0" />
      </defs>
      <circle cx="85" cy="85" r="80" fill="none" stroke="currentColor" />
      <circle cx="85" cy="85" r="48" fill="none" stroke="currentColor" />
      <g className="selo-gira">
        <text fontSize="11" fontWeight="600" letterSpacing="3.4" fill="currentColor" style={{ fontFamily: 'var(--sans)' }}>
          <textPath href="#selo-curva">BAHIA VIP TOUR · SALVADOR · DESDE 2004 ·</textPath>
        </text>
      </g>
      <path d="M85 51C87.4 69.600 100.400 82.600 119 85 100.400 87.400 87.400 100.400 85 119 82.600 100.400 69.600 87.400 51 85 69.600 82.600 82.600 69.600 85 51z" fill="currentColor" />
    </svg>
  );
}
