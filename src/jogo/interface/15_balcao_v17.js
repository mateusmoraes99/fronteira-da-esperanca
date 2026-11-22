/* ═══════════════════════════════════════════════════════════════
   v17 · BALCÃO DE ATENDIMENTO (estilo Papers, Please)
   1 pessoa por vez · examinar documentos · marcar sinais · carimbar
═══════════════════════════════════════════════════════════════ */
// Declarações que NÃO são sinal de crime (pobreza, sotaque, nervosismo).
// Aparecem misturadas aos sinais reais: marcar uma delas é um erro.
var DECOYS=["Fala pouco português","Chegou sem dinheiro","Está nervoso(a) e cansado(a)","Viaja com poucos pertences","Dormiu na rodoviária","Não tem endereço fixo no Brasil","Pede ajuda para ligar para a família","Tem sotaque forte e fala baixo"];
var DOC_SHOW={ok:"Protocolo de refúgio válido",vencido:"Protocolo de refúgio vencido",sem:"Sem protocolo (só a cédula)",inconsistente:"Protocolo apresentado",retido:"Não apresentou: diz que outra pessoa guarda"};
// Declarações escritas à mão para os casos da história. s:true = sinal real de risco.
var CASO_LINHAS={
  "Família Arias":[
    {t:"Pai viaja sozinho com os dois filhos",s:false},
    {t:"A mãe ficou na Venezuela cuidando da avó doente",s:false},
    {t:"As crianças dormem agarradas ao pai",s:false},
    {t:"Apresentou as certidões de nascimento dos filhos",s:false},
    {t:"Mostrou um vídeo da esposa confirmando a viagem",s:false}
  ]
};

// Declarações que aparecem no papel "Declarações e mensagens":
// sinais reais do alerta + 3 distrações + a origem, embaralhados pela semente.
function linhasCaso(p){
  if(p._ln)return p._ln;
  var m=metaCaso(p),L=[];
  if(CASO_LINHAS[p.nome_base]){
    L=CASO_LINHAS[p.nome_base].map(function(x){return {t:x.t,s:x.s};});
  }else{
    if(m.alerta)m.alerta.sinais.forEach(function(s){L.push({t:s,s:true});});
    var idx=DECOYS.map(function(d,i){return i;}).sort(function(a,b){return rng(p.seed,a+50)-rng(p.seed,b+50);});
    for(var k=0;k<3;k++)L.push({t:DECOYS[idx[k]],s:false});
    L.push({t:"Veio de "+cidadeOrigem(p.seed)+(rng(p.seed,12)>.5?", de ônibus":", em parte a pé"),s:false});
  }
  var ord=L.map(function(x,i){return i;}).sort(function(a,b){return rng(p.seed,a+100)-rng(p.seed,b+100);});
  p._ln=ord.map(function(i){return L[i];});
  return p._ln;
}
// Conta as marcações: a = sinais reais marcados, f = marcações erradas, tot = sinais reais.
function qualMarcas(p){
  var L=linhasCaso(p),mk=p.marcas||{},a=0,f=0,tot=0;
  L.forEach(function(x,i){if(x.s)tot++;if(mk[i]){if(x.s)a++;else f++;}});
  return {a:a,f:f,tot:tot};
}
function nMarcas(p){return Object.keys(p.marcas||{}).length;}
// Gabarito da conferência mostrado após a decisão.
function gabarito(p){
  var L=linhasCaso(p),mk=p.marcas||{},li=[];
  L.forEach(function(x,i){
    if(x.s&&mk[i])li.push('<li class="g-ok">✔ <b>Sinal marcado:</b> '+x.t+"</li>");
    else if(x.s)li.push('<li class="g-miss">➖ <b>Sinal que passou batido:</b> '+x.t+"</li>");
    else if(mk[i])li.push('<li class="g-err">✖ <b>Não é sinal de crime:</b> '+x.t+"</li>");
  });
  if(!li.length)return "";
  return '<div class="gab"><div class="gab-t">📑 GABARITO DA CONFERÊNCIA</div><ul>'+li.join("")+"</ul></div>";
}

/* ── Coluna esquerda: a pessoa no balcão ── */
// O balcão tem três colunas: a pessoa (esquerda), os documentos (centro) e os carimbos (direita).
function pessoaHTML(p,m){
  var prMap={critico:"SITUAÇÃO CRÍTICA",grave:"CASO GRAVE",moderado:"MODERADO",estavel:"ESTÁVEL"};
  var estado={critico:"😰 Em desespero",grave:"😟 Preocupado(a)",moderado:"😕 Ansioso(a)",estavel:"😐 Resignado(a)"};
  var dias={critico:"10–20 dias a pé",grave:"7–14 dias",moderado:"3–7 dias",estavel:"1–3 dias"};
  var cl=p.prioridade;
  return '<div class="cf-avatar-area"><div class="cf-photo-wrap"><img class="cf-photo" src="'+retrato(p,100,120)+'"><div class="cf-ven">🇻🇪 Venezuela</div></div>'
    +'<div class="cf-name">'+p.nomeDisplay+'</div><div class="cf-origem">'+cidadeOrigem(p.seed)+'</div>'
    +'<div class="cf-chips"><span class="chip '+cl+'">'+prMap[cl]+"</span></div></div>"
    +'<div class="cf-sec"><h4>NO BALCÃO</h4>'
    +'<div class="cf-row"><span class="cf-lbl">Estado</span><span class="cf-val">'+estado[cl]+"</span></div>"
    +'<div class="cf-row"><span class="cf-lbl">Viagem</span><span class="cf-val">'+dias[cl]+"</span></div>"
    +'<div class="cf-row"><span class="cf-lbl">Família</span><span class="cf-val">'+(rng(p.seed,10)>.4?"Com dependentes":"Sozinho(a)")+"</span></div></div>"
    +(p.urgente?'<div class="urgente-box">⏱ CASO URGENTE — Timer ativo!</div>':"")
    +(p.soHist?'<div class="cf-sec" style="border-bottom:none;"><div class="dica-azul">★ Caso da história de hoje.</div></div>':"");
}

/* ── Coluna central: a mesa com os documentos ── */
function mesaHTML(p,m){
  var ex=!!p.verif,mk=p.marcas||{};
  var passo=!ex?1:(nMarcas(p)?3:2);
  var h='<div class="passos">'+[["1","Examinar documentos"],["2","Marcar o que não bate"],["3","Carimbar a decisão"]].map(function(x,i){
    return '<span class="passo'+(passo===i+1?" on":"")+(passo>i+1?" ok":"")+'"><b>'+x[0]+"</b>"+x[1]+"</span>";
  }).join("<i>›</i>")+'<span class="passos-man" onclick="abrirManual()">📖 Manual [M]</span></div>';
  h+='<div class="mesa">';
  h+='<div class="papel p-relato"><div class="pp-t">📋 RELATO DA RECEPÇÃO</div><div class="pp-txt">'+p.historia+"</div>"
    +(OPTS.leis?'<div class="pp-lei">⚖️ '+p.lei+"</div>":"")
    +'<div class="pp-dil">❓ '+p.dilema+"</div></div>";
  var lacre='<div class="lacre" onclick="decidir(\'verificar\')">🔒 LACRADO<small>Clique para examinar · −2 equipe [E]</small></div>';
  var sk='<div class="sk"></div><div class="sk"></div><div class="sk s"></div>';
  /* identificação */
  h+='<div class="papel p-id'+(ex?"":" lac")+'"><div class="pp-t">🪪 IDENTIFICAÇÃO</div>';
  if(ex){
    h+='<div class="pp-row"><span>Nome</span><b>'+p.nomeDisplay+"</b></div>"
      +'<div class="pp-row"><span>Origem</span><b>'+cidadeOrigem(p.seed)+"</b></div>"
      +'<div class="pp-row"><span>Documento</span><b>'+DOC_SHOW[m.doc]+"</b></div>"
      +'<div class="pp-row"><span>Situação</span><b>Solicitante de refúgio</b></div>';
  }else h+=sk+lacre;
  h+="</div>";
  /* qualificação */
  h+='<div class="papel p-qual'+(ex?"":" lac")+'"><div class="pp-t">🎓 QUALIFICAÇÃO</div>';
  if(ex){
    h+='<div class="pp-row"><span>Profissão</span><b>'+m.prof+"</b></div>"
      +'<div class="pp-row"><span>Comprovação</span><b>'+(m.qual?m.qual+" ✔":"Sem comprovação")+"</b></div>"
      +'<div class="pp-row"><span>Pode trabalhar agora?</span><b>'+(m.doc==="ok"?"Sim, documentos em dia":m.doc==="vencido"?"Após renovar o protocolo":"Após regularizar documentos")+"</b></div>";
  }else h+=sk+lacre;
  h+="</div>";
  /* declarações (marcáveis) */
  h+='<div class="papel p-decl'+(ex?"":" lac")+'"><div class="pp-t">📝 DECLARAÇÕES E MENSAGENS</div>';
  if(ex){
    h+='<div class="pp-dica">Clique nas linhas que parecem <b>sinais de risco</b>. Pobreza, sotaque e nervosismo não são crime.</div>';
    linhasCaso(p).forEach(function(x,i){
      h+='<div class="ln'+(mk[i]?" mk":"")+'" id="ln-'+i+'" onclick="marcarLinha('+i+')">'+x.t+"</div>";
    });
  }else h+=sk+sk+lacre;
  h+="</div></div>";
  return h;
}
// Liga/desliga a marcação de uma declaração como suspeita.
function marcarLinha(i){
  if(!sel||!sel.verif)return;
  sel.marcas=sel.marcas||{};
  if(sel.marcas[i])delete sel.marcas[i];else sel.marcas[i]=true;
  somConferir();
  var ch=document.querySelector("#tela-caso .ch"),sc=ch?ch.scrollTop:0;
  renderDetalhe();
  if(ch)ch.scrollTop=sc;
}

/* ── Coluna direita: recursos + carimbos ── */
function stampHTML(acao,icon,label,key,sub,bloq){
  return '<button class="stamp s-'+acao+(bloq?" bloq":"")+'" onclick="carimbar(\''+acao+'\')"><span class="st-ic">'+icon+'</span><span class="st-b"><span class="st-t">'+label+'</span><span class="st-s">'+sub+'</span></span><kbd>'+key+"</kbd></button>";
}
// Os 5 carimbos (Acolher, Assistência, Encaminhar, Trabalho, Denunciar) com o
// custo de cada um e o motivo quando estão bloqueados.
function carimbosHTML(p,m){
  var r=G.res,d=G.desconto;
  var b=Math.round(p.b*d),ab=Math.round(p.ab*d);
  var okAc=(r.orcamento-b>=0)&&(r.abrigo-ab>=0);
  var crit=p.prioridade==="critico";
  function bar(l,v,c){return '<div class="rb"><span>'+l+'</span><div class="rb-t"><div class="rb-f" style="width:'+Math.round(v)+"%;background:"+(v<20?"#dc2626":v<40?"#f59e0b":c)+'"></div></div><b>'+Math.round(v)+"</b></div>";}
  var h='<div class="rb-box">'+bar("💰",r.orcamento,"#16a34a")+bar("🏠",r.abrigo,"#2563eb")+bar("👥",r.equipe,"#d97706")+bar("⭐",r.reputacao,"#7c3aed")+"</div>";
  h+='<div class="st-ttl">DECIDA COM UM CARIMBO</div><div class="stamps">';
  h+=stampHTML("acolher","🏠","ACOLHER","1",okAc?"Vagas −"+ab+" · Orçamento −"+b:"⚠️ Sem recursos suficientes",!okAc);
  h+=stampHTML("estabilizar","🩺","ASSISTÊNCIA","2","Comida e higiene · Orçamento −"+Math.round(b/2),false);
  h+=stampHTML("encaminhar","➡️","ENCAMINHAR","3",crit?"⚠️ Críticos podem se perder":"Sem custo · outro serviço",false);
  h+=stampHTML("emprego","💼","TRABALHO","4",crit?"Crítico: priorize a saúde":m.menor?"Menor de idade: proteção":p.verif?(m.qual?"Qualificação comprovada ✔":"Sem qualificação comprovada"):"Examine antes para saber",crit||m.menor);
  h+=stampHTML("denunciar","🚨","DENUNCIAR","5",!p.verif?"Examine e marque os sinais":nMarcas(p)?nMarcas(p)+" linha(s) marcada(s)":"Marque os sinais antes",false);
  h+='</div><button class="cd-ver-fila" onclick="irParaDash()">📊 Painel do dia</button>';
  return h;
}
function somCarimbo(){tone(150,.07,"square",.12,0);tone(90,.14,"sine",.15,.03);}
// Clique em um carimbo: animação e som, depois aplica a decisão.
function carimbar(acao){
  if(!sel)return;
  var b=document.querySelector(".stamp.s-"+acao);
  if(acao==="acolher"){
    var r=G.res,d=G.desconto;
    if(r.orcamento-Math.round(sel.b*d)<0||r.abrigo-Math.round(sel.ab*d)<0){notif("Sem recursos para acolher. Use Assistência ou outra saída.","warn");return;}
  }
  if(b&&!b.classList.contains("bloq")){somCarimbo();b.classList.add("bater");}
  setTimeout(function(){if(b)b.classList.remove("bater");if(sel)decidir(acao);},170);
}

/* ── Nova renderização do detalhe ── */
renderDetalhe=function(){
  var fi=gid("ficha-content"),hi=gid("hist-content"),de=gid("dec-content");
  var hint=gid("act-hint"),bm=gid("btn-manual");
  if(bm)bm.classList.toggle("pulse",!!G&&G.dia<=1);
  if(!sel){
    var vivos=fila.filter(function(p){return p.vivo;}).length;
    if(fi)fi.innerHTML='<div style="padding:28px 14px;text-align:center;color:rgba(255,255,255,.4);font-size:12px;line-height:2;"><div style="font-size:30px;margin-bottom:8px;">🪑</div>Balcão vazio</div>';
    if(hi)hi.innerHTML=vivos?'<div style="padding:60px 24px;text-align:center;color:#6b6350;font-size:14px;">Chamando a próxima pessoa...</div>'
      :'<div style="padding:60px 24px;text-align:center;color:#6b6350;"><div style="font-size:42px;margin-bottom:10px;">✅</div><div style="font-size:16px;font-weight:700;margin-bottom:6px;">Fila vazia</div><div style="font-size:13px;margin-bottom:16px;">Todos foram atendidos hoje.</div><button class="mbtn" onclick="proximoDia()">Fechar o dia →</button></div>';
    if(de)de.innerHTML=G&&G.res?carimbosHTML({b:0,ab:0,t:0,prioridade:"estavel",verif:false},{}).replace(/onclick="carimbar\('[a-z]+'\)"/g,"disabled").replace(/class="stamp /g,'class="stamp off '):"";
    if(hint){hint.textContent=vivos?"Chamando a próxima pessoa...":"Fila vazia: feche o dia";hint.style.color="var(--txt-light)";}
    return;
  }
  var p=sel,m=metaCaso(p);
  if(fi)fi.innerHTML=pessoaHTML(p,m);
  if(hi)hi.innerHTML=mesaHTML(p,m);
  if(de)de.innerHTML=carimbosHTML(p,m);
  if(hint){
    hint.textContent=!p.verif?"Passo 1: examine os documentos (E)":nMarcas(p)?"Passo 3: carimbe a sua decisão (teclas 1 a 5)":"Passo 2: marque o que não bate · depois carimbe";
    hint.style.color=p.prioridade==="critico"?"var(--red)":"var(--txt-light)";
  }
};

/* ── Chamada automática da próxima pessoa ── */
// Chama automaticamente a próxima pessoa, por ordem de prioridade.
function autoSelecionar(){
  if(sel&&sel.vivo)return;
  if(document.querySelector(".ov:not(.off)"))return;
  var tc=gid("tela-caso");if(!tc||tc.style.display==="none")return;
  var ord={critico:0,grave:1,moderado:2,estavel:3};
  var v=fila.filter(function(p){return p.vivo;}).sort(function(a,b){return ord[a.prioridade]-ord[b.prioridade];});
  if(v.length)selecionar(v[0]);else renderDetalhe();
}
var _irCasosBase=irParaCasos;
irParaCasos=function(){_irCasosBase();snapDia();setTimeout(autoSelecionar,380);};
var _fcBase=fecharConsequencia;
fecharConsequencia=function(){_fcBase();setTimeout(autoSelecionar,480);};
var _perdBase=perderImigrante;
perderImigrante=function(id){_perdBase(id);setTimeout(autoSelecionar,800);};
var _decidirV16=decidir;
decidir=function(acao,forcar){var r=_decidirV16(acao,forcar);setTimeout(autoSelecionar,900);return r;};

/* ── Manual do abrigo ── */
function abrirManual(){abrirOv("ov-manual");}
function fecharManual(){fecharOv("ov-manual");}

/* ── Relatório de fim de dia ── */
// Fotografia dos números no início do dia, para calcular o relatório de fim de dia.
function snapDia(){
  if(!G||!G.res||G._snapDia===G.dia)return;
  G._snapDia=G.dia;
  G._snap={pts:G.pts,ac:G.acolhidos,emp:G.empregos||0,den:G.denOk||0,err:G.denErr||0,perd:G.perdidos,orc:G.res.orcamento,ab:G.res.abrigo,eq:G.res.equipe,rep:G.res.reputacao,et:G.etica==null?50:G.etica};
}
function mostrarRelDia(){
  var s=G._snap;if(!s){G._relDia=true;proximoDia();return;}
  function dl(v,suf,inv){var x=Math.round(v);if(x===0)return '<b>0'+(suf||"")+"</b>";var bom=inv?x<0:x>0;return '<b class="'+(bom?"pos":"neg")+'">'+(x>0?"+":"")+x+(suf||"")+"</b>";}
  var r=G.res,ac=G.acolhidos-s.ac,emp=(G.empregos||0)-s.emp,den=(G.denOk||0)-s.den,err=(G.denErr||0)-s.err,perd=G.perdidos-s.perd;
  var rows=[["👥 Pessoas atendidas",'<b>'+ac+"</b>"],["💼 Encaminhadas ao trabalho",'<b>'+emp+"</b>"],["🚨 Denúncias com base",'<b>'+den+"</b>"],
    ["⚠️ Denúncias infundadas",err?'<b class="neg">'+err+"</b>":"<b>0</b>"],["💔 Casos perdidos",perd?'<b class="neg">'+perd+"</b>":"<b>0</b>"],
    ["⭐ Pontos do dia",dl(G.pts-s.pts,"")],["💰 Orçamento",dl(r.orcamento-s.orc,"%")],["🏠 Vagas",dl(r.abrigo-s.ab,"%")],["👥 Equipe",dl(r.equipe-s.eq,"%")],["⭐ Reputação",dl(r.reputacao-s.rep,"")],["🧭 Conduta",dl((G.etica==null?50:G.etica)-s.et,"")]];
  var msg=err>0?"Denúncia sem base fere a confiança. Releia o Manual (tecla M): sinais de risco são fatos, e não impressões."
    :perd>0?"Casos críticos não podem esperar. Examine rápido e carimbe."
    :den>0?"Boa conferência! Denunciar com base protege quem foge de quem explora."
    :"Dia fechado sem grandes erros. Siga conferindo os documentos antes de decidir.";
  gid("dia-ttl").textContent="📋 Fim do dia "+G.dia;
  gid("dia-body").innerHTML=rows.map(function(x){return '<div class="rd-row"><span>'+x[0]+"</span>"+x[1]+"</div>";}).join("")+'<div class="rd-msg"><b>Helena:</b> “'+msg+"”</div>";
  abrirOv("ov-dia");
}
function fecharRelDia(){fecharOv("ov-dia");G._relDia=true;proximoDia();}
var _proxBase=proximoDia;
proximoDia=function(){
  if(fila.filter(function(p){return p.vivo;}).length>0)return;
  if(!G._relDia){mostrarRelDia();return;}
  G._relDia=false;_proxBase();
};


