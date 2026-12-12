import { linkZap, zap } from '@/lib/dados';

export function BotaoZap({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <a className={className} href={linkZap()} {...(zap ? { target: '_blank', rel: 'noopener' } : {})}>
      {children}
    </a>
  );
}

export function AvisoZap() {
  return zap ? null : <p className="aviso">Falta cadastrar o número de WhatsApp em dados.json.</p>;
}
