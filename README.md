# Site da Bahia Vip Tour

Next.js (App Router) com React e TypeScript. Três páginas: início, Viajar e Negócios.

## Rodar

```bash
npm install
```

```bash
npm run dev
```

Abra http://localhost:3000. Antes de publicar, gere a versão de produção (pasta `out/`) e veja como ela fica:

```bash
npm run build
```

```bash
npm start
```

O `npm start` serve a pasta `out/` do mesmo jeito que a Cloudflare vai servir (porta 3000, ou `-- --port 4000`).

## Onde mexer

| O quê | Onde |
|---|---|
| WhatsApp, e-mail, Cadastur, depoimento e outros dados | `dados.json` |
| Textos de cada página | `app/page.tsx`, `app/viajar/page.tsx`, `app/negocios/page.tsx` |
| Topo (barra única + menu do celular), rodapé, abas e formulários | `componentes/` (`Cabecalho.tsx`, `MenuCelular.tsx`) |
| Cores e visual | `app/globals.css` |
| Pinturas em azulejo (Início, Viajar, Negócios) e mapa de trajetos | `componentes/pinturas.ts` (SVG gerado; animações em `app/globals.css`) |
| Logo | `public/logo.png` (PNG de 348 px com fundo creme: trocar por vetor ou PNG grande e transparente) |
| Faixas e padrões de azulejo | `public/fundo/` |
| Ícone da aba, ícone do iPhone e cartão de compartilhamento | `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png`, `app/opengraph-image.png` (o emblema é um redesenho em vetor do símbolo da logo) |
| Título e descrição de cada página (Google e redes sociais) | `metadata` no topo de cada `page.tsx`, via `lib/meta.ts` |
| Sitemap e robots | `app/sitemap.ts`, `app/robots.ts` |
| Cabeçalhos de segurança e cache (Cloudflare) | `public/_headers` |
| Publicação na Cloudflare | `wrangler.jsonc`, `next.config.ts` (`output: 'export'`) |

## Dados

Campo vazio em `dados.json` não aparece no site.

- **Provisório:** `email`. O domínio informado (`bahiavip.com`) é diferente de `bahiaviptour.com`.
- **Confirmar:** `whatsapp` e `telefone`.
- **Vazios:** `instagram`, `cadastur`, `horario`, `dominio`, `empresas` e `depoimento`.

## Confirmar antes de publicar

Textos escritos na fase de proposta, sem confirmação da empresa:

- [ ] Recepção no aeroporto, voo acompanhado e bagagem
- [ ] Vans para equipes, congressos e eventos
- [ ] Atendimento a contratos de empresas
- [ ] Travessia organizada para as ilhas
- [ ] Passeios ao Recôncavo (Cachoeira, São Félix)
- [ ] Os roteiros de "um dia" (família, estrangeiro, executivo)
- [ ] Lista de trajetos de transfer
- [ ] Qualidade do serviço: motorista, pontualidade, conhecimento
- [ ] "Fretes": só passageiros ou também carga?

## Publicar (Cloudflare)

Mesmo esquema da landing page do Adailton: o site é gerado como arquivos estáticos em `out/` e a Cloudflare só serve esses arquivos. Não há servidor Node em produção.

1. Preencha `dominio` em `dados.json`, com `https://` e sem barra no fim (por exemplo, `https://bahiaviptour.com.br`). É ele que gera o endereço canônico, o sitemap, o robots e a imagem de compartilhamento.
2. Rode a conferência. Ela falha enquanto faltar algo que impede a publicação e avisa do que é opcional:

   ```bash
   npm run verificar
   ```

3. Gere e confira localmente:

   ```bash
   npm run build
   ```

   ```bash
   npm start
   ```

4. Suba o repositório para o GitHub. Na Cloudflare, em Workers & Pages, importe o repositório com:

   - Nome do projeto: `bahiaviptour` (o mesmo de `wrangler.jsonc`)
   - Comando de build: `npm run build`
   - Comando de deploy: `npx wrangler deploy`

   O arquivo `.node-version` pede Node 22 ao build da Cloudflare (o wrangler atual exige 22.19 ou mais).
5. Em Workers & Pages > o projeto > Settings > Domains, adicione o domínio. Se o domínio já estiver na Cloudflare, o DNS é criado sozinho.
6. Depois de no ar, abra `/sitemap.xml` e `/robots.txt`, teste a prévia do link no WhatsApp e envie o sitemap no Google Search Console.

Sem `dominio`, o build mostra um aviso sobre `metadataBase`. É esperado e some quando o campo é preenchido.

O build baixa as fontes do Google (Libre Caslon e Figtree) e as embute no site, então precisa de internet na máquina que faz o build, mas os visitantes não carregam nada do Google.

Como o site é estático, o formulário abre o WhatsApp com a mensagem pronta (não envia nada a um servidor). A reserva e o pagamento online vão exigir código no servidor: na Cloudflare isso seria um Worker (ou Pages Functions) ao lado dos arquivos estáticos, e não uma troca de hospedagem.

## Próximas etapas previstas

Reserva e pagamento online. Antes de programar, definir: o que pode ser reservado e por qual preço, o que continua por cotação, o meio de pagamento (com Pix) e a regra de cancelamento.

Inglês e espanhol ainda não existem.

## Pasta `versao-estatica/`

A versão anterior, em HTML puro. Serve só de referência e pode ser apagada.
