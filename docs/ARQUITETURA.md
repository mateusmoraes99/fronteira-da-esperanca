# Arquitetura

O Fronteira da Esperança é uma aplicação web estática: HTML5, CSS3 e JavaScript puro, sem frameworks e sem servidor. Tudo é entregue em **um único arquivo** (`index.html`, cerca de 850 KB), o que permite jogar offline, publicar no itch.io e no GitHub Pages sem configuração.

| Tecnologia | Uso |
|---|---|
| HTML5 + CSS3 | Interface responsiva (computador, tablet e celular) |
| JavaScript (ES2020) | Toda a lógica do jogo |
| SVG gerado por código | Retratos dos personagens (nenhuma imagem de pessoa é usada) |
| Web Audio API | Efeitos sonoros sintetizados na hora (sem arquivos de áudio) |
| LocalStorage | Partida salva, recordes, opções e idioma |
| Node.js (só no build) | Tradução para o espanhol e montagem do arquivo final |
| Playwright (só nos testes) | Testes automatizados no Chromium |

## Do código-fonte ao jogo

```mermaid
flowchart LR
  J[src/jogo/*<br>18 arquivos] --> P[build/jogo.pt.js<br>código em português]
  P --> T[i18n/traduzir.js]
  D[i18n/es/*.json<br>dicionários] --> T
  T --> E[build/jogo.es.js<br>código em espanhol]
  P --> B[tools/build.js]
  E --> B
  H[src/html/*<br>19 partes da página] --> B
  C[src/estilos/*<br>17 folhas de estilo] --> B
  I[src/assets/<br>imagens] --> B
  B --> O[index.html<br>jogo completo]
  B --> Z[build/...itchio.zip]
```

Dentro do `index.html`, os dois roteiros ficam guardados como `<script type="text/plain" id="game-pt">` e `id="game-es"`, que o navegador **não executa**. Um pequeno carregador no fim da página:

1. lê o idioma salvo (`localStorage.fronteira_lang`, padrão `pt`);
2. em espanhol, traduz os textos fixos do HTML com o dicionário `interface.json`;
3. executa apenas o roteiro do idioma escolhido.

Trocar de idioma no menu grava a escolha e recarrega a página.

## Organização de `src/html/` e `src/estilos/`

A página também é montada a partir de partes. Cada arquivo de `src/html/` guarda o HTML de uma tela ou janela do jogo, e cada arquivo de `src/estilos/` guarda o CSS correspondente. O build junta as partes na ordem do `ordem.json` de cada pasta: o resultado é o mesmo `index.html` de antes, em um único arquivo.

| HTML (`src/html/`) | CSS (`src/estilos/`) |
|---|---|
| `00_inicio_documento.html`: cabeçalho da página e marcador `{{ESTILOS}}` | `01_base.css`, `02_cores.css`: base e paleta de cores |
| `01_menu.html`, `02_recordes.html`, `03_opcoes.html` | `03_janelas_sobrepostas.css`, `04_menu.css` |
| `04_cabecalho.html`, `05_painel_do_dia.html` | `05_cabecalho.css`, `06_painel_do_dia.css` |
| `06_fila.html`, `07_barra_de_informacoes.html` | `07_fila.css`, `08_barra_de_informacoes.css` |
| `08_tela_do_caso.html`, `09_barra_de_acoes.html` | `09_tela_do_caso.css`, `10_barra_de_acoes.css` |
| `10_legado.html`: elementos antigos mantidos ocultos para compatibilidade | — |
| `11_tutorial.html`, `12_manual_do_abrigo.html`, `13_fim_do_dia.html`, `14_cenas_da_historia.html` | `13_historia_caderno_v16.css`, `14_balcao_v17.css`, `15_guia_v20.css` |
| `15_janelas_de_decisao.html`: melhorias, eventos e consequências | `12_extras.css` |
| `16_relatorio_final.html` | `11_relatorio_final.css` |
| `17_pausa_atalhos_confirmacao.html` | `16_correcoes_v20_4.css` |
| `18_scripts_e_fim_documento.html`: roteiros do jogo, carregador de idioma e barra de ações no celular | `17_acoes_no_celular.css` |

## Organização de `src/jogo/`

O código do jogo fica separado por assunto em pastas. Na hora do build, o `tools/build.js` junta os arquivos **na ordem de `src/jogo/ordem.json`** em um único roteiro. O número no início de cada arquivo mostra essa ordem:

| Pasta | Arquivos |
|---|---|
| (raiz) | `00_apresentacao.js`: comentário de apresentação do código |
| `visual/` | `01_avatar_simples.js`, `16_retratos_v18_v19.js` |
| `dados/` | `02_casos_melhorias_eventos.js` |
| `nucleo/` | `03_estado.js`, `05_decisao.js`, `10_controlador_v12.js`, `11_controlador_v14.js`, `12_caderno_v16.js` |
| `interface/` | `04_render.js`, `08_opcoes.js`, `09_menu.js`, `15_balcao_v17.js`, `17_guia_v20.js` |
| `salvamento/` | `06_salvamento.js`, `07_recordes.js` |
| `historia/` | `13_motor_de_cenas.js`, `14_roteiro.js` |

A ordem importa porque

o jogo cresceu em versões (v12 a v21) e, em vez de reescrever funções, cada versão **estende** a anterior:

```js
var _decidirBase = decidir;          // guarda a versão anterior
decidir = function (acao, forcar) {  // redefine
  _decidirBase(acao, forcar);        // mantém o comportamento antigo
  /* ... e acrescenta regras novas ... */
};
```

Por isso algumas funções aparecem mais de uma vez no código; vale a última definição, que chama as anteriores. Os blocos, na ordem em que aparecem:

| Bloco | Conteúdo principal |
|---|---|
| Dados | `CASOS` (25 casos), `UPGRADES` (10 melhorias), `EVENTOS` (10 eventos de crise) |
| Estado e regras básicas | `G`, `fila`, `gerarFila`, `decidir` (acolher, assistência, encaminhar) |
| Persistência | `salvarJogo`, `carregarJogo`, `salvarRecord`, `OPTS` |
| Controlador v14 | Sons, HUD, painel do dia, avanço de dia, nota final (`encerrarJogoV14`) |
| v16 · Caderno | `META` (profissão, documentos, alertas), `decidirNova` (examinar, trabalho, denúncia), `PRINC` |
| v16 · História | Motor de cenas (`mostrarCena`), `CAPITULOS`, `CENAS`, `epilogo` |
| v17 · Balcão | Papéis lacrados, declarações (`CASO_LINHAS`, `DECOYS`), marcação de sinais, carimbos |
| v18/v19 · Retratos | `PERFIL` e funções que desenham o rosto em SVG |
| v20 · Clareza | Guia do primeiro caso e resumo de uma frase da conferência |

## Estado da partida

Todo o estado fica no objeto global `G`, que é exatamente o que vai para o save:

```js
G = {
  dia: 1, maxDia: 10,
  res: { orcamento: 100, abrigo: 100, equipe: 100, reputacao: 80 },
  pts: 0, combo: 0,
  acolhidos: 0, encaminhados: 0, perdidos: 0,
  empregos: 0, denOk: 0, denErr: 0,   // v16
  etica: 50,                           // conduta
  // ...efeitos de melhorias (desconto, encSalvo, bonusPts, shieldLegal...)
};
```

Outras variáveis globais: `sel` (pessoa no balcão), `fila` (pessoas do dia) e `timers` (cronômetros dos casos urgentes).

## Ciclo de uma partida

```mermaid
flowchart TD
  M[Menu] --> P[Prólogo]
  P --> D[Painel do dia]
  D --> B[Balcão: próxima pessoa]
  B --> X[Examinar documentos]
  X --> S[Marcar sinais ou 'Nada suspeito']
  S --> C[Carimbar decisão]
  C --> Q[Consequência + princípio legal + gabarito]
  Q --> F{Fila vazia?}
  F -- não --> B
  F -- sim --> R[Relatório do dia]
  R --> U{Dia par?}
  U -- sim --> UP[Escolher melhoria]
  U -- não --> N
  UP --> N[Novo dia: cena da história + evento?]
  N --> K{Dia 10 ou colapso?}
  K -- não --> D
  K -- sim --> E[Epílogo e relatório final]
```

As regras numéricas de cada etapa estão em [REGRAS.md](REGRAS.md).

## Persistência

| Chave do LocalStorage | Conteúdo |
|---|---|
| `fronteira_save` / `fronteira_save_es` | Partida em andamento, salva no início de cada dia |
| `fronteira_records` / `fronteira_records_es` | 5 melhores pontuações |
| `fronteira_opts` | Opções (dificuldade, cronômetro, leis, animações, consequências) |
| `fronteira_lang` | Idioma escolhido (`pt` ou `es`) |

As chaves com `_es` são criadas automaticamente na tradução, para que partidas em idiomas diferentes não se misturem.
