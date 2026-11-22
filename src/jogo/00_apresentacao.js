/* ═══════════════════════════════════════════════════════════════════════
   FRONTEIRA DA ESPERANÇA — código do jogo
   Jogo sério de gestão humanitária sobre a migração venezuelana em Roraima.
   TCC · Ciência da Computação · UFRR · Mateus Moraes de Moura
   Orientador: Prof. Dr. Luciano Ferreira Silva

   COMO O CÓDIGO ESTÁ ORGANIZADO
   -----------------------------
   O código está separado por assunto nas pastas de src/jogo/ (dados,
   nucleo, interface, historia, visual, salvamento). O build junta os
   arquivos em um único roteiro, na ordem de src/jogo/ordem.json; o número
   no início do nome de cada arquivo indica essa ordem.

   O jogo foi construído em versões sucessivas (v12 → v21). Em vez de
   reescrever as funções antigas, cada versão nova as ESTENDE com o padrão:

       var _base = funcao;              // guarda a versão anterior
       funcao = function(){             // redefine
         _base();                       // reaproveita o comportamento antigo
         ...                            // e acrescenta o novo
       };

   Por isso uma mesma função (ex.: decidir, renderDetalhe, gabarito) pode
   aparecer mais de uma vez: a última definição é a que vale, e ela chama as
   anteriores. Os blocos, em ordem (veja o arquivo de cada um em ordem.json):

     1. Retratos simples, dados dos casos, melhorias e eventos  (CASOS, UPGRADES, EVENTOS)
     2. Estado da partida, fila de atendimento e regras básicas (G, gerarFila, decidir)
     3. Salvamento, recordes e opções                           (LocalStorage)
     4. Controlador v14: sons, HUD, painel do dia, fim de jogo
     5. v16: história do novato e o "Caderno" (examinar, trabalho, denúncia)
     6. v16: motor de cenas e roteiro em 10 capítulos
     7. v17: balcão de atendimento (documentos, marcação de sinais, carimbos)
     8. v18/v19: retratos semirrealistas em SVG gerados por código
     9. v20: guia do primeiro caso e resumo da conferência

   Recursos do abrigo (0 a 100%): orçamento, vagas (abrigo), equipe e
   reputação. A partida dura 10 dias ou termina antes se os recursos colapsarem.

   O roteiro em espanhol é gerado automaticamente a partir deste código
   (ver i18n/traduzir.js); os arquivos de src/jogo/ são o único
   código-fonte do jogo.
═══════════════════════════════════════════════════════════════════════ */

