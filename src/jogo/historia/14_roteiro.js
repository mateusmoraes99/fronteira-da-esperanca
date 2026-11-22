/* ═══════════════════ ROTEIRO ═══════════════════ */
// A narrativa: um capítulo por dia. CENAS[dia] guarda a cena que abre cada dia.
var CAPITULOS=["O primeiro dia","A voluntária","O homem do portão","Nem todo mundo é suspeito","O nome repetido","O agente da PF","A fase crítica","A oferta","A operação","Ponto final"];
var CENAS={};
var CENA_PROLOGO={cap:"PRÓLOGO",titulo:"Primeiro dia no Abrigo Esperança",local:"Boa Vista · Roraima · 6h40",falas:[
  {q:"narr",t:"Boa Vista, Roraima. Segunda-feira, 6h40. O calor já pesa e a fila em frente ao Abrigo Esperança dá a volta no quarteirão. Você acaba de ser contratado(a) como técnico(a) de acolhimento. Hoje é o seu primeiro dia."},
  {q:"helena",t:"Você deve ser o(a) novato(a). Eu sou Helena Duarte, coordeno o abrigo em parceria com o ACNUR e a Operação Acolhida. Respire fundo: ninguém aprende isso em sala de aula."},
  {q:"voce",t:"Por onde eu começo?"},
  {q:"helena",t:"Pelas regras que valem para quem cruza aquela porta: atendimento sem discriminação, ninguém devolvido a um lugar onde corre perigo, sigilo sobre o que as pessoas contam, famílias juntas e a criança sempre em primeiro lugar. São as normas da ONU e da lei brasileira que seguimos."},
  {q:"voce",t:"E se os recursos não derem para todos?"},
  {q:"helena",t:"Não vão dar. Por isso você vai aprender a escolher bem. Pegue o seu Caderno do Novato: além de acolher e encaminhar, você tem três ferramentas."},
  {q:"helena",t:"📄 Conferir documentos: veja o que a pessoa realmente tem antes de decidir. 💼 Orientar para o trabalho: quem tem qualificação e papéis em dia precisa de autonomia, não de caridade. 🚨 Acionar denúncia: quando alguém está sendo explorado. Denunciamos quem explora, nunca quem foge."},
  {q:"helena",t:"Vamos ao primeiro atendimento. Hoje deve ser tranquilo... acho."}
]};
CENAS[2]={cap:"CAPÍTULO 2",titulo:CAPITULOS[1],local:"Abrigo Esperança · sala da coordenação",falas:[
  {q:"helena",t:"Sobreviveu ao primeiro dia! Esta é a Luz, que vai trabalhar com você."},
  {q:"luz",t:"Prazer! Sou Luz Marina, venezuelana, professora de Mérida. Traduzo e aviso quando algo não bate. Aqui, muita gente chega com a história inteira dentro de uma mochila."},
  {q:"luz",t:function(){return G.docsVer>0?"Vi que você já conferiu documentos. Ótimo. O protocolo de refúgio vence, e sem papel em dia a vaga de emprego some.":"Um conselho de quem já viu muita coisa: confira os documentos antes de decidir. O protocolo de refúgio vence, e sem papel em dia a vaga de emprego some.";}},
  {q:"helena",t:"O protocolo também autoriza a Carteira de Trabalho provisória (Lei 9.474/1997). Quem pode e quer trabalhar deve ser orientado a isso: é dignidade para a pessoa e vaga livre para quem não tem outra saída."}
]};
CENAS[3]={cap:"CAPÍTULO 3",titulo:CAPITULOS[2],local:"Portão do abrigo · fim da tarde",falas:[
  {q:"narr",t:"Do outro lado da grade, um homem de camisa social bem passada distribui cartões para quem espera na fila."},
  {q:"ramiro",t:"Boa tarde, amigos! Ramiro Barrios, agência de empregos. Salário em dólar, passagem paga, sem burocracia. Só preciso dos seus documentos para adiantar tudo."},
  {q:"luz",t:"“Sem burocracia” e ainda quer os documentos... Não gostei nada disso."},
  {q:"helena",t:"Ele não cometeu crime nenhum até agora. Estar no portão não é crime. Mas fique atento(a) aos sinais clássicos do aliciamento: contrato só de boca, documento retido, dívida pela viagem, “não conte a ninguém”."},
  {q:"helena",t:"Quando um desses sinais aparecer e você confirmar nos documentos, acione a denúncia. O tráfico de pessoas é crime (Lei 13.344/2016) e a vítima nunca é punida."}
]};
CENAS[4]={cap:"CAPÍTULO 4",titulo:CAPITULOS[3],local:"Corredor do abrigo",falas:[
  {q:"luz",t:"Hoje cedo um voluntário já cochichou que um pai sozinho com dois filhos “não parece certo”."},
  {q:"helena",t:"Desconfiar de todo mundo também é discriminar. A Convenção de 1951 proíbe a distinção por país de origem. Sinal de risco é fato, como documento retido, dívida ou medo. Não é preconceito."},
  {q:"luz",t:"Confira antes de julgar. Uma denúncia sem base machuca quem já sofreu demais e quebra a confiança no abrigo."},
  {q:"helena",t:"E lembre-se do sigilo: o que a pessoa conta aqui não sai sem motivo legal."}
]};
CENAS[5]={cap:"CAPÍTULO 5",titulo:CAPITULOS[4],local:"Sala da coordenação · hora do café",falas:[
  {q:"narr",t:"Na hora do café, Luz e Helena comparam anotações."},
  {q:"luz",t:"O nome “Barrios” apareceu na conversa de WhatsApp de duas pessoas diferentes. Sempre com a mesma promessa: dólar, passagem paga, sem contrato."},
  {q:"helena",t:function(){return G.denOk>0?"Você já fez "+G.denOk+" denúncia(s) fundamentada(s). Continue registrando: um caso é um relato, vários viram um padrão.":"Ninguém denunciou ainda. Registrar os sinais é o que transforma desconfiança em prova. Uma ficha conferida vale mais que mil suspeitas.";}},
  {q:"narr",t:"Você anota o nome no Caderno do Novato e o sublinha duas vezes."}
]};
CENAS[6]={cap:"CAPÍTULO 6",titulo:CAPITULOS[5],local:"Recepção do abrigo",falas:[
  {q:"moreira",t:"Agente Moreira, Polícia Federal. A Helena falou bem de você."},
  {q:"moreira",t:"Vou ser direto: só consigo abrir inquérito com denúncia consistente, com nome, relato e documentos conferidos. Suspeita solta não sustenta investigação."},
  {q:"moreira",t:function(){return "Até agora, o abrigo me entregou "+G.provas+" ficha(s) com prova documentada ligada ao aliciador. "+(G.provas>=2?"Está ficando sério.":"Preciso de mais.");}},
  {q:"helena",t:"Fique de olho nos próximos dias. Se aparecer algo, confira os documentos primeiro e denuncie com base."}
]};
CENAS[7]={cap:"CAPÍTULO 7",titulo:CAPITULOS[6],local:"Abrigo Esperança · manhã",falas:[
  {q:"narr",t:"A fila dobrou. A equipe está no limite e o calor não dá trégua. Helena te olha, cansada, e fala baixo."},
  {q:"helena",t:"A parte difícil começa agora. Priorize quem não pode esperar, cuide de quem está cuidando e não esqueça das suas ferramentas. Hoje pode chegar alguém de quem a rede precisa."}
]};
CENAS[8]={cap:"CAPÍTULO 8",titulo:CAPITULOS[7],local:"Portão do abrigo · noite",falas:[
  {q:"narr",t:"Um carro escuro para na porta. Ramiro desce com um envelope na mão."},
  {q:"ramiro",t:"Boa noite, colega! Soube que o abrigo anda apertado. Trouxe uma doação de R$ 5.000, sem papelada. Só peço que vocês parem de fazer tantas perguntas sobre os meus clientes."},
  {q:"luz",t:"Isso é suborno. Dinheiro agora, silêncio depois."}
],escolhas:[
  {txt:"Recusar e anotar a placa do carro",fx:function(){G.provas++;G.recusouSuborno=true;G.etica=clamp100(G.etica+6);G.res.reputacao=Math.min(100,G.res.reputacao+5);G.res.equipe=Math.max(0,G.res.equipe-5);return "Você recusa o envelope e anota a placa. Ramiro sorri sem humor e vai embora. A equipe passa a noite em alerta, mas o seu nome está no caderno da PF. (+1 prova, conduta +6, reputação +5, equipe −5)";}},
  {txt:"Chamar a Helena para tratar do assunto",fx:function(){G.provas++;G.etica=clamp100(G.etica+3);G.res.equipe=Math.max(0,G.res.equipe-3);return "Helena chega, recusa a doação e liga para o Agente Moreira diante do próprio Ramiro, que desaparece na noite. (+1 prova, conduta +3, equipe −3)";}},
  {txt:"Aceitar a doação e seguir em frente",fx:function(){G.suborno=true;G.res.orcamento=Math.min(100,G.res.orcamento+30);G.etica=clamp100(G.etica-18);return "O envelope pesa no bolso. O abrigo respira por alguns dias, mas você sabe o que acabou de fazer. (Orçamento +30, conduta −18)";}}
]};
CENAS[9]=function(){
  var f;
  if(G.suborno){
    f=[{q:"narr",t:"Madrugada, na rodoviária de Boa Vista. As viaturas chegam e o ônibus fretado já não está lá."},
       {q:"moreira",t:"Chegamos tarde. Alguém avisou a rede. Barrios sumiu antes de a gente chegar."},
       {q:"helena",t:"Não vou perguntar de onde veio o aviso. Mas você vai se lembrar disso por muito tempo."}];
  }else if(G.provas>=3){
    f=[{q:"narr",t:"Madrugada, na rodoviária de Boa Vista. A Polícia Federal fecha as saídas enquanto o ônibus fretado ainda está com as portas abertas."},
       {q:"moreira",t:"Operação concluída. Prendemos Barrios e dois comparsas e resgatamos 11 pessoas que seriam levadas para trabalho forçado."},
       {q:"moreira",t:"Sem as denúncias documentadas do abrigo, o juiz não teria autorizado o mandado. Bom trabalho."},
       {q:"luz",t:"Você viu a cara dele quando percebeu que tinha sido o caderno de um novato que o derrubou?"}];
  }else if(G.provas>=1){
    f=[{q:"narr",t:"Madrugada, na rodoviária de Boa Vista. A PF consegue interceptar o ônibus, mas o homem que esperava por ele já não está lá."},
       {q:"moreira",t:"Pegamos dois intermediários, mas Barrios escapou. Com mais provas documentadas teria sido completo. Vou manter o inquérito aberto."},
       {q:"helena",t:"Foi um passo importante. Falta a próxima ficha conferida."}];
  }else{
    f=[{q:"narr",t:"Madrugada. O abrigo recebe uma ligação da PF."},
       {q:"moreira",t:"Sem provas documentadas, não consegui o mandado. Barrios segue solto, oferecendo vagas no portão de outro abrigo."},
       {q:"helena",t:"O que a gente não registra não existe para a Justiça. Ainda temos um dia."}];
  }
  return {cap:"CAPÍTULO 9",titulo:CAPITULOS[8],local:"Rodoviária de Boa Vista · madrugada",falas:f};
};
// Cena final, que muda conforme a partida: colapso, conduta, denúncias e suborno.
function epilogo(col){
  var f,cap="EPÍLOGO",tit,loc="Abrigo Esperança · dia 10";
  if(col){
    tit="Portas fechadas";
    f=[{q:"narr",t:"O abrigo chegou ao limite. Sem recursos, sem equipe e com a reputação em ruínas, a prefeitura determinou o fechamento temporário das portas."},
       {q:"helena",t:"Isso não foi só culpa sua. Mas aprenda: gestão sem cuidado com a equipe e com as pessoas não se sustenta. Vamos reabrir, e você vai estar lá."}];
  }else if(G.provas>=3&&!G.suborno&&G.denErr===0&&G.etica>=70){
    tit="Guardião(ã) da Fronteira";
    f=[{q:"narr",t:"Dez dias depois, a fila em frente ao abrigo ainda dá a volta no quarteirão. Mas agora você sabe ler o que ela carrega."},
       {q:"helena",t:"Você chegou como novato(a). Hoje não é mais. Acolheu, orientou, conferiu e denunciou sem nunca punir quem fugia. É assim que a norma vira prática."},
       {q:"luz",t:"Sabe quantas pessoas saíram daqui com emprego? "+G.empregos+". E "+G.denOk+" saíram protegidas de quem as explorava."},
       {q:"moreira",t:"Se todo abrigo tivesse uma equipe assim, o aliciador não teria onde trabalhar."},
       {q:"narr",t:"Você fecha o Caderno do Novato. Na capa, Helena escreveu a lápis: “Colega”."}];
  }else if(G.etica>=50&&!G.suborno){
    tit="Aprendiz dedicado(a)";
    f=[{q:"narr",t:"Dez dias depois, o abrigo segue de pé. Mais cheio, mais cansado e um pouco mais sábio."},
       {q:"helena",t:"Você errou aqui e ali, como todo mundo, mas aprendeu. A norma não é um papel na parede. É o que você escolhe quando ninguém está olhando."},
       {q:"luz",t:G.empregos+" pessoa(s) saíram daqui com trabalho e "+G.denOk+" denúncia(s) fundamentada(s) foram feitas. Nada mal para um começo."},
       {q:"narr",t:"Você guarda o Caderno do Novato no bolso. Amanhã tem fila de novo."}];
  }else{
    tit="Lições duras";
    f=[{q:"narr",t:"Dez dias depois, o abrigo segue aberto. Mas algumas escolhas pesaram mais do que você imaginava."},
       {q:"helena",t:G.suborno?"Aquele envelope vai me dar uma conversa séria com você. A norma que seguimos não tem preço.":"Alguns erros pesam mais que outros. Perdemos gente que a gente podia ter protegido."},
       {q:"luz",t:"Ainda dá tempo de fazer diferente. O abrigo tem outro dia amanhã."}];
  }
  return {cap:cap,titulo:tit,local:loc,falas:f};
}

/* ── Encerramento com epílogo ── */
var _encerrarBase=encerrarJogoV14;
encerrarJogoV14=function(col){
  if(G.encerrando)return;
  G.encerrando=true;clearAllTimers();
  mostrarCena(epilogo(col),function(){
    _encerrarBase(col);
    var e=gid("fim-s-eventos");if(e)e.textContent=G.acolhidos+" acol. · "+G.empregos+" emp. · "+G.denOk+" den.";
  });
};

/* ── Dashboard: capítulos, caderno e dicas ── */
var DICAS_V16=[
  "Helena: “Confira os documentos antes de decidir. Custa pouco e evita erros caros.”",
  "Helena: “Quem tem qualificação e papéis em dia precisa de autonomia: oriente para o trabalho.”",
  "Luz: “Denunciamos quem explora, nunca quem foge. Convenção de 1951, Art. 31.”",
  "Helena: “Desconfiar de todo mundo também é discriminar. Procure fatos, não preconceito.”",
  "Agente Moreira: “Denúncia sem prova documentada não sustenta inquérito.”"
];
var _atualizarDashBase=atualizarDash;
atualizarDash=function(){
  _atualizarDashBase();
  if(!G||!G.res)return;
  function el(id,v){var e=gid(id);if(e)e.textContent=v;}
  var d=G.dia||1;
  el("d-tag","CAPÍTULO "+d+" · DIA "+d+" / 10");
  el("d-titulo",CAPITULOS[Math.min(d-1,CAPITULOS.length-1)]);
  el("d-dica",DICAS_V16[d%DICAS_V16.length]);
  var nF=fila.filter(function(p){return p.vivo;}).length;
  el("d-fila-num",nF);
  el("d-fila-sub","Existem "+nF+" pessoa"+(nF!==1?"s":"")+" aguardando atendimento"+(fila.some(function(p){return p.soHist;})?" · ★ caso da história hoje":"")+".");
  el("cad-docs",G.docsVer||0);el("cad-emp",G.empregos||0);el("cad-den",G.denOk||0);el("cad-pro",G.provas||0);
  var et=Math.round(G.etica==null?50:G.etica);
  el("cad-etica-val",et+" / 100");
  var f=gid("cad-etica");if(f){f.style.width=et+"%";f.style.background=et<30?"#dc2626":et<50?"#f59e0b":"#0891b2";}
};


