// Confere o que falta antes de publicar. Uso: npm run verificar
import { readFileSync } from 'node:fs';

const dados = JSON.parse(readFileSync(new URL('../dados.json', import.meta.url), 'utf8'));
const faltas = [];
const avisos = [];

if (!dados.whatsapp.replace(/\D/g, '')) faltas.push('whatsapp vazio: o botão do WhatsApp não funcionaria.');
if (!dados.dominio) faltas.push('dominio vazio: sem ele não há sitemap, endereço canônico nem imagem de compartilhamento com link completo.');
else if (!/^https:\/\//.test(dados.dominio)) faltas.push('dominio precisa começar com https://');
if (/bahiavip\.com/.test(dados.email) && !/bahiavip\.com/.test(dados.dominio)) avisos.push('email usa bahiavip.com, domínio diferente do site: confirme com o cliente.');
for (const campo of ['instagram', 'cadastur', 'horario']) if (!dados[campo]) avisos.push(`${campo} vazio (não aparece no site).`);
if (!dados.depoimento.texto) avisos.push('sem depoimento (a seção não aparece).');

for (const f of faltas) console.log(`✗ ${f}`);
for (const a of avisos) console.log(`! ${a}`);
if (!faltas.length) console.log('✓ Nada impede a publicação.');
console.log('\nLembrete: confira também a lista "Confirmar antes de publicar" no README.');
process.exit(faltas.length ? 1 : 0);
