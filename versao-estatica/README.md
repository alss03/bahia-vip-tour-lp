# Site da Bahia Vip Tour

Três páginas estáticas (início, Viajar, Negócios), sem banco de dados e sem servidor próprio.

## Como gerar e ver

```bash
python3 build.py
```

```bash
python3 -m http.server 4321 --directory site
```

Depois abra http://localhost:4321.

## Onde mexer

| O quê | Arquivo |
|---|---|
| WhatsApp, e-mail, Cadastur, depoimento e outros dados | `dados.json` |
| Textos das páginas | `build.py` |
| Cores e visual | `src/estilo.css` |
| Abas e formulários | `src/script.js` |
| Desenhos | `src/arte/` |

A pasta `site/` é gerada: não edite nada nela.

## Dados que faltam

Campo vazio em `dados.json` não aparece no site.

| Campo | Formato | O que acontece enquanto está vazio |
|---|---|---|
| `whatsapp` | `5571900000000` | **botões e formulários não enviam** |
| `telefone`, `email`, `instagram` | texto | não aparecem no rodapé |
| `cadastur` | número | não aparece |
| `horario` | texto curto | não aparece |
| `dominio` | `https://www.bahiaviptour.com` | sem endereço oficial para o Google |
| `empresas` | contrato, atendimento, frota | o bloco "Para a sua empresa" fica oculto |
| `depoimento` | texto real e autor | a faixa de depoimento fica oculta |

## Confirmar antes de publicar

Estes textos foram escritos na fase de proposta e ninguém da empresa confirmou:

- [ ] Recepção no aeroporto, voo acompanhado e bagagem
- [ ] Vans para equipes, congressos e eventos
- [ ] Atendimento a contratos de empresas
- [ ] Travessia organizada para as ilhas
- [ ] Passeios ao Recôncavo (Cachoeira, São Félix)
- [ ] Os roteiros de "um dia" (família, estrangeiro, executivo)
- [ ] Lista de trajetos de transfer
- [ ] Qualidade do serviço: motorista, pontualidade, conhecimento
- [ ] "Fretes": só passageiros ou também carga?

Do site antigo vieram "desde 2004", veículos executivos e a atuação no Litoral Norte.

## Publicar

```bash
python3 build.py --publicar
```

Esse comando recusa gerar o site sem o número de WhatsApp. Depois envie o conteúdo de `site/` para a hospedagem.

## Fora desta versão

- Inglês e espanhol: a tela proposta mostrava "PT · EN · ES", mas só existe o texto em português, então o seletor saiu.
- Fotos: o site usa desenhos até haver fotos profissionais.
