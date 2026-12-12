import dados from '@/dados.json';

/** Números sem o 55 do Brasil ganham o código do país. */
export function comPais(numero: string) {
  const digitos = numero.replace(/\D/g, '');
  return digitos.length === 10 || digitos.length === 11 ? `55${digitos}` : digitos;
}

export const zap = comPais(dados.whatsapp);

export function linkZap(mensagem = 'Olá! Vim pelo site da Bahia Vip Tour.') {
  return zap ? `https://wa.me/${zap}?text=${encodeURIComponent(mensagem)}` : '#contato';
}

export default dados;
