/** Fio dourado com estrela, usado sob os títulos de abertura. */
export function Ornamento() {
  return (
    <svg className="ornamento" width="220" height="20" viewBox="0 0 220 20" aria-hidden="true">
      <path d="M0 10h86M134 10h86" stroke="currentColor" strokeWidth="1" />
      <path d="M110 0C111.2 6.500 113.500 8.800 120 10 113.500 11.200 111.200 13.500 110 20 108.800 13.500 106.500 11.200 100 10 106.500 8.800 108.800 6.500 110 0z" fill="currentColor" />
      <circle cx="94" cy="10" r="2" fill="currentColor" />
      <circle cx="126" cy="10" r="2" fill="currentColor" />
    </svg>
  );
}
