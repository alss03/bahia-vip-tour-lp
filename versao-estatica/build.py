#!/usr/bin/env python3
"""Gera o site em site/ a partir de dados.json e src/.

    python3 build.py              # para ver no computador
    python3 build.py --publicar   # recusa se faltar o número de WhatsApp

Um campo vazio em dados.json faz o trecho correspondente sumir da página.
"""
import json
import pathlib
import re
import shutil
import sys
from html import escape

ROOT = pathlib.Path(__file__).parent
SRC = ROOT / 'src'
OUT = ROOT / 'site'

DADOS = json.loads((ROOT / 'dados.json').read_text(encoding='utf-8'))
def com_pais(numero):
    digitos = re.sub(r'\D', '', numero)
    return '55' + digitos if len(digitos) in (10, 11) else digitos


ZAP = com_pais(DADOS.get('whatsapp', ''))


def dado(*caminho):
    valor = DADOS
    for chave in caminho:
        valor = valor.get(chave, {}) if isinstance(valor, dict) else {}
    return escape(valor.strip()) if isinstance(valor, str) else ''


def arte(nome):
    return (SRC / 'arte' / f'{nome}.svg').read_text(encoding='utf-8').strip()


def zap_link(mensagem='Olá! Vim pelo site da Bahia Vip Tour.'):
    if not ZAP:
        return '#contato'
    from urllib.parse import quote
    return f'https://wa.me/{ZAP}?text={quote(mensagem)}'


def externo():
    return ' target="_blank" rel="noopener"' if ZAP else ''


# ---------- partes comuns ----------
def cabecalho(pagina):
    if pagina == 'inicio':
        meio = ('<nav class="menu" aria-label="Principal"><a href="viajar.html">Passeios</a>'
                '<a href="negocios.html">Empresas</a><a href="#quem-somos">Quem somos</a></nav>')
    else:
        itens = ''
        for pg, nome in [('viajar', 'Viajar'), ('negocios', 'Negócios')]:
            atual = ' aria-current="page"' if pg == pagina else ''
            itens += f'<a href="{pg}.html" class="seletor-{pg}"{atual}>{nome}</a>'
        meio = f'<nav class="seletor" aria-label="Escolha a porta">{itens}</nav>'
    return f'''<header class="topo largura">
  <a class="marca" href="index.html"><span class="marca-nome">Bahia Vip <em>Tour</em></span><span class="marca-linha">Turismo e transporte executivo</span></a>
  {meio}
  <a class="botao botao-noite topo-zap" href="{zap_link()}"{externo()}>WhatsApp</a>
</header>'''


def rodape(outra=None):
    cruzado = ''
    if outra:
        destino, texto = outra
        cruzado = f'<a class="cruzado" href="{destino}">{texto}</a>'
    contatos = []
    if dado('telefone'):
        contatos.append(f'<a href="tel:+{com_pais(DADOS["telefone"])}">{dado("telefone")}</a>')
    if dado('email'):
        contatos.append(f'<a href="mailto:{dado("email")}">{dado("email")}</a>')
    if dado('instagram'):
        usuario = dado('instagram').lstrip('@')
        contatos.append(f'<a href="https://instagram.com/{usuario}" target="_blank" rel="noopener">@{usuario}</a>')
    linha = ['<span>Bahia Vip Tour · Salvador, desde 2004</span>']
    if dado('cadastur'):
        linha.append(f'<span>Cadastur nº {dado("cadastur")}</span>')
    if contatos:
        linha.append(f'<span class="contatos">{" ".join(contatos)}</span>')
    return f'''<footer class="rodape"><div class="largura">
  {cruzado}
  <div class="rodape-linha">{"".join(linha)}</div>
</div></footer>'''


def pagina(arquivo, titulo, descricao, corpo):
    dominio = DADOS.get('dominio', '').rstrip('/')
    canonico = ''
    if dominio:
        url = f'{dominio}/' + ('' if arquivo == 'index.html' else arquivo)
        canonico = f'<link rel="canonical" href="{escape(url)}">\n<meta property="og:url" content="{escape(url)}">'
    empresa = {'@context': 'https://schema.org', '@type': 'TravelAgency', 'name': 'Bahia Vip Tour',
               'description': 'Turismo e transporte executivo em Salvador.', 'foundingDate': '2004',
               'areaServed': ['Salvador', 'Litoral Norte da Bahia', 'Recôncavo Baiano']}
    if ZAP:
        empresa['telephone'] = '+' + ZAP
    if dominio:
        empresa['url'] = dominio
    dados_ld = json.dumps(empresa, ensure_ascii=False).replace('<', '\\u003c')
    html = f'''<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{titulo}</title>
<meta name="description" content="{descricao}">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:title" content="{titulo}">
<meta property="og:description" content="{descricao}">
{canonico}
<meta name="theme-color" content="#0E1F45">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Libre+Caslon+Display&family=Figtree:wght@400;500;600&display=swap">
<link rel="stylesheet" href="estilo.css">
<script type="application/ld+json">{dados_ld}</script>
<script src="script.js" defer></script>
</head>
<body data-zap="{ZAP}">
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
{corpo}
</body>
</html>
'''
    (OUT / arquivo).write_text(html, encoding='utf-8')


# ---------- início ----------
def porta(classe, nome, texto, itens, botao, desenho):
    lista = ''.join(f'<li>{i}</li>' for i in itens)
    return f'''<section class="porta porta-{classe}" aria-labelledby="porta-{classe}">
  <div class="porta-arte">{arte(desenho)}</div>
  <div class="porta-texto">
    <h2 id="porta-{classe}">{nome}</h2>
    <p>{texto}</p>
    <ul>{lista}</ul>
    <a class="botao" href="{classe}.html">{botao}</a>
  </div>
</section>'''


def inicio():
    selos = ['Desde 2004', 'Veículos executivos']
    if dado('cadastur'):
        selos.append(f'Cadastur nº {dado("cadastur")}')
    if dado('horario'):
        selos.append(dado('horario'))
    pilares = ''.join(f'<div><h3>{t}</h3><p>{d}</p></div>' for t, d in [
        ('Motorista', 'Apresentado, discreto e atento a quem viaja com você.'),
        ('Pontualidade', 'Horário combinado é horário cumprido, no aeroporto ou na reunião.'),
        ('Conhecimento', 'O melhor trajeto, a melhor hora e a história de cada lugar.')])
    depoimento = ''
    if dado('depoimento', 'texto'):
        autor = f'<figcaption>{dado("depoimento", "autor")}</figcaption>' if dado('depoimento', 'autor') else ''
        depoimento = f'<section class="faixa-areia depoimento"><figure class="largura"><blockquote>{dado("depoimento", "texto")}</blockquote>{autor}</figure></section>'
    corpo = f'''{cabecalho('inicio')}
<main id="conteudo">
  <div class="abertura largura">
    <p class="sobretitulo">Salvador · Bahia · desde 2004</p>
    <h1>Para conhecer a Bahia.<br>Ou para trabalhar nela.</h1>
  </div>
  <div class="portas largura">
    {porta('viajar', 'Viajar', 'Para quem chega de férias e quer a Bahia no seu ritmo.',
           ['City tour em Salvador', 'Passeios às ilhas', 'Litoral Norte', 'Recôncavo'], 'Ver passeios', 'porta-viajar')}
    {porta('negocios', 'Negócios', 'Para empresas, eventos e quem não pode se atrasar.',
           ['Transfer executivo de aeroporto', 'Carro com motorista à disposição', 'Fretamento para grupos e eventos', 'Atendimento a contratos de empresas'], 'Pedir cotação', 'porta-negocios')}
  </div>
  <ul class="selos largura">{"".join(f"<li>{s}</li>" for s in selos)}</ul>
  <section id="quem-somos" class="secao largura">
    <h2>O mesmo cuidado nas duas portas</h2>
    <div class="colunas pilares">{pilares}</div>
  </section>
  {depoimento}
  <section id="contato" class="chamada">
    <div class="largura">
      <h2>Quando você chega?</h2>
      <p>Conte a data e quem vem. O resto é conosco.</p>
      <a class="botao botao-cal" href="{zap_link()}"{externo()}>Falar pelo WhatsApp</a>
      {aviso_zap()}
    </div>
  </section>
</main>
{rodape()}'''
    pagina('index.html', 'Bahia Vip Tour · Turismo e transporte executivo em Salvador',
           'Passeios privativos em Salvador, ilhas, Litoral Norte e Recôncavo, e transporte executivo para empresas. Desde 2004.', corpo)


# ---------- formulários ----------
def aviso_zap():
    if ZAP:
        return ''
    return '<p class="aviso">Falta cadastrar o número de WhatsApp em dados.json.</p>'


def formulario(titulo, texto, campos, botao, abertura, classe, fundo='faixa-areia'):
    return f'''<section id="contato" class="{fundo}">
  <div class="secao largura">
    <h2>{titulo}</h2>
    <p class="apoio">{texto}</p>
    <form class="pedido" data-abertura="{abertura}">
      <div class="campos">{campos}</div>
      <button class="botao {classe}" type="submit">{botao}</button>
      <p class="retorno" role="status" hidden></p>
      {aviso_zap()}
      <noscript><p class="aviso">Para enviar, fale com a gente pelo botão do WhatsApp no topo da página.</p></noscript>
    </form>
  </div>
</section>'''


def campo(rotulo, nome, tipo='text', extra=''):
    return f'<label><span>{rotulo}</span><input type="{tipo}" name="{nome}" data-rotulo="{rotulo}" {extra}></label>'


# ---------- viajar ----------
DESTINOS = [
    ('centro', 'Centro Histórico', 'Pelourinho, Terreiro de Jesus, São Francisco e o Elevador Lacerda.'),
    ('ilhas', 'Ilhas da baía', 'Dia de mar na Baía de Todos-os-Santos, com a travessia organizada.'),
    ('litoral', 'Litoral Norte', 'Guarajuba, Praia do Forte e Imbassaí, sem horário de excursão.'),
    ('reconcavo', 'Recôncavo', 'Cachoeira, São Félix e a Bahia que o turista apressado não vê.'),
]

DIAS = [
    ('familia', 'Família', [('Manhã', 'Saída depois do café, sem correria.'), ('Almoço', 'Mesa à beira-mar, escolhida com vocês.'),
                            ('Tarde', 'Praia e vila, com paradas quando precisar.'), ('Noite', 'Volta ao hotel com as crianças descansando.')]),
    ('estrangeiro', 'Visitante estrangeiro', [('Manhã', 'Pelourinho ainda tranquilo, com quem conta a história.'), ('Almoço', 'Moqueca com vista para a baía.'),
                                              ('Tarde', 'Bonfim, Ribeira e um sorvete.'), ('Pôr do sol', 'Ponta de Humaitá, e volta ao hotel.')]),
]


def momentos(lista):
    return '<ol class="colunas momentos">' + ''.join(f'<li><h3>{q}</h3><p>{t}</p></li>' for q, t in lista) + '</ol>'


def viajar():
    cartoes = ''.join(f'''<article class="cartao">
      <div class="cartao-arte">{arte(slug)}</div>
      <div class="cartao-texto">
        <h3>{nome}</h3>
        <p>{texto}</p>
        <a href="#contato" data-destino="{nome}">Reservar este passeio<span class="so-leitor">: {nome}</span></a>
      </div>
    </article>''' for slug, nome, texto in DESTINOS)
    abas = ''.join(f'<button type="button" data-aba="{slug}">{nome}</button>' for slug, nome, _ in DIAS)
    paineis = ''.join(f'<div class="painel" id="dia-{slug}"><h3 class="painel-titulo">{nome}</h3>{momentos(lista)}</div>' for slug, nome, lista in DIAS)
    opcoes = ''.join(f'<option>{nome}</option>' for _, nome, _ in DESTINOS)
    campos = (f'<label><span>Para onde</span><select name="destino" data-rotulo="Destino"><option value="">Ainda vou decidir</option>{opcoes}</select></label>'
              + campo('Quando', 'data', 'date')
              + campo('Quantas pessoas', 'pessoas', 'number', 'min="1" inputmode="numeric"')
              + campo('Idioma de preferência', 'idioma'))
    corpo = f'''{cabecalho('viajar')}
<main id="conteudo">
  <section class="destaque destaque-viajar">
    <div class="largura">
      <div class="destaque-texto">
        <p class="sobretitulo">Passeios privativos</p>
        <h1>Salvador, as ilhas e o litoral no seu ritmo.</h1>
        <p>Veículo exclusivo, horário seu e um roteiro que respeita quem viaja.</p>
        <a class="botao botao-cal" href="#contato">Planejar passeio</a>
      </div>
      <div class="destaque-arte arte-farol">{arte('farol')}</div>
    </div>
  </section>
  <section class="secao largura">
    <h2>Escolha por onde começar</h2>
    <div class="cartoes">{cartoes}</div>
  </section>
  <section class="um-dia">
    <div class="secao largura">
      <h2>Um dia com a gente</h2>
      <div class="abas" aria-label="Para quem é o dia">{abas}</div>
      {paineis}
    </div>
  </section>
  {formulario('Conte sua viagem', 'A proposta chega pelo WhatsApp.', campos, 'Receber proposta',
              'Olá! Quero planejar um passeio com a Bahia Vip Tour.', 'botao-azul')}
</main>
{rodape(('negocios.html', 'Vem a trabalho? Veja o transporte para empresas'))}'''
    pagina('viajar.html', 'Passeios privativos em Salvador e região · Bahia Vip Tour',
           'City tour, ilhas da Baía de Todos-os-Santos, Litoral Norte e Recôncavo com veículo exclusivo e motorista.', corpo)


# ---------- negócios ----------
def negocios():
    servicos = ''.join(f'<div class="servico"><h3>{t}</h3><p>{d}</p></div>' for t, d in [
        ('Transfer executivo', 'Recepção no aeroporto, voo acompanhado e bagagem cuidada.'),
        ('Carro à disposição', 'Motorista pelo período que a sua agenda pedir.'),
        ('Fretamento e eventos', 'Vans para equipes, congressos e convidados.')])
    trajetos = ''.join(f'<li><span>{a}</span><span>{b}</span></li>' for a, b in [
        ('Aeroporto — Salvador', 'Barra, Ondina, Rio Vermelho, Centro'), ('Aeroporto — Guarajuba', 'Linha Verde'),
        ('Aeroporto — Praia do Forte', 'Linha Verde'), ('Aeroporto — Imbassaí', 'Linha Verde'), ('Jacuípe e Barra do Pojuca', 'Sob consulta')])
    dia = momentos([('Chegada', 'Motorista à sua espera no desembarque.'), ('Manhã', 'Carro à disposição para as reuniões.'),
                    ('Tarde', 'Trajetos planejados em volta da sua agenda.'), ('Noite', 'Jantar e retorno ao hotel, sem preocupação.')])
    itens = ''.join(f'<div><h3>{t}</h3><p>{dado("empresas", k)}</p></div>' for k, t in
                    [('contrato', 'Contrato e faturamento'), ('atendimento', 'Atendimento'), ('frota', 'Frota')] if dado('empresas', k))
    empresa = f'<section class="para-empresa"><div class="secao largura"><h2>Para a sua empresa</h2><div class="colunas">{itens}</div></div></section>' if itens else ''
    campos = (campo('Empresa', 'empresa', extra='autocomplete="organization"')
              + campo('Serviço e trajeto', 'servico')
              + campo('Datas', 'datas')
              + campo('Passageiros', 'passageiros', 'number', 'min="1" inputmode="numeric"'))
    corpo = f'''{cabecalho('negocios')}
<main id="conteudo">
  <section class="destaque destaque-negocios">
    <div class="largura">
      <div class="destaque-texto">
        <p class="sobretitulo">Transporte executivo</p>
        <h1>Para quem não pode se atrasar.</h1>
        <p>Atendimento a executivos, empresas e eventos em Salvador e região.</p>
        <a class="botao botao-urucum" href="#contato">Pedir cotação</a>
      </div>
      <div class="destaque-arte arte-van">{arte('van')}</div>
    </div>
  </section>
  <section class="secao largura">
    <h2 class="so-leitor">Serviços</h2>
    <div class="servicos">{servicos}</div>
    <h2 class="trajetos-titulo">Trajetos frequentes</h2>
    <ul class="trajetos">{trajetos}</ul>
  </section>
  <section class="faixa-areia agenda">
    <div class="secao largura">
      <h2>Um dia de agenda cheia</h2>
      {dia}
    </div>
  </section>
  {empresa}
  {formulario('Peça uma cotação', 'Um só contato para resolver o transporte.', campos, 'Pedir cotação',
              'Olá! Quero uma cotação de transporte para empresa.', 'botao-urucum',
              'faixa-areia' if itens else '')}
</main>
{rodape(('viajar.html', 'Vem de férias? Veja os passeios'))}'''
    pagina('negocios.html', 'Transporte executivo e transfer em Salvador · Bahia Vip Tour',
           'Transfer de aeroporto, carro com motorista à disposição e fretamento para empresas e eventos em Salvador e Litoral Norte.', corpo)


def main():
    if '--publicar' in sys.argv and not ZAP:
        sys.exit('Não gerei: preencha "whatsapp" em dados.json (ex.: 5571900000000).')
    OUT.mkdir(exist_ok=True)
    inicio()
    viajar()
    negocios()
    for origem in [SRC / 'estilo.css', SRC / 'script.js', SRC / 'arte' / 'favicon.svg']:
        shutil.copy(origem, OUT / origem.name)
    print('Site gerado em', OUT)
    if not ZAP:
        print('Atenção: sem número de WhatsApp, os botões e formulários ainda não enviam.')


if __name__ == '__main__':
    main()
