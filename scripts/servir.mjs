// Serve a pasta out/ no computador, resolvendo os endereços como a Cloudflare.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, resolve, sep } from "node:path";

const RAIZ = resolve("out");
const opcao = process.argv.indexOf("--port");
const PORTA = Number(opcao === -1 ? 3000 : process.argv[opcao + 1]);
const TIPOS = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
};

async function ler(caminho) {
  const arquivo = resolve(join(RAIZ, caminho));
  if (arquivo !== RAIZ && !arquivo.startsWith(RAIZ + sep)) return null;
  try {
    return { arquivo, conteudo: await readFile(arquivo) };
  } catch {
    return null;
  }
}

createServer(async (pedido, resposta) => {
  const caminho = decodeURIComponent(new URL(pedido.url, "http://local").pathname);
  const tentativas = caminho.endsWith("/")
    ? [`${caminho}index.html`]
    : [caminho, `${caminho}.html`, `${caminho}/index.html`];

  let achado = null;
  for (const tentativa of tentativas) {
    achado = await ler(tentativa);
    if (achado) break;
  }

  const status = achado ? 200 : 404;
  achado ??= await ler("404.html");
  resposta.writeHead(status, { "Content-Type": TIPOS[extname(achado?.arquivo ?? "")] ?? "application/octet-stream" });
  resposta.end(achado?.conteudo ?? "404");
}).listen(PORTA, "localhost", () => console.log(`Servindo out/ em http://localhost:${PORTA}`));
