/* ═══════════════════════════════════════════════════════════════
   v20 · CLAREZA: guia no 1º caso · opções escalonadas ·
        contador de marcações · resumo de uma frase
═══════════════════════════════════════════════════════════════ */
// Botão "Nada suspeito": libera o passo 3 sem marcar nenhuma declaração.
function semSinais(){if(!sel)return;sel._pronto=true;var ch=document.querySelector("#tela-caso .ch"),sc=ch?ch.scrollTop:0;renderDetalhe();if(ch)ch.scrollTop=sc;}
var _rdV19=renderDetalhe;
renderDetalhe=function(){
  _rdV19();
  try{guiaV20();}catch(e){}
};
// Guia passo a passo exibido apenas no primeiro caso da partida.
function guiaV20(){
  if(!G||!fila)return;
  fila.forEach(function(q){if(!q.vivo&&!q._cnt){q._cnt=1;G._resTot=(G._resTot||0)+1;}});
  if(!sel)return;
  var p=sel,ex=!!p.verif,nm=nMarcas(p),guiado=(G._resTot||0)<1;
  var hi=gid("hist-content"),de=gid("dec-content");
  if(!hi)return;
  var passo=!ex?1:((nm||p._pronto)?3:2);
  var pb=hi.querySelector(".passos");
  if(pb){pb.querySelectorAll(".passo").forEach(function(el,i){el.classList.toggle("on",passo===i+1);el.classList.toggle("ok",passo>i+1);});}
  /* contador de marcações + saída "nada suspeito" */
  var dica=hi.querySelector(".p-decl .pp-dica");
  if(dica&&ex){
    var c=document.createElement("div");c.className="decl-cnt"+(nm?" tem":"");
    c.innerHTML='<span>🚩 Marcadas: <b>'+nm+'</b></span>'+(nm?'<span class="dc-ok">Pronto: carimbe a decisão →</span>':(p._pronto?'<span class="dc-ok">✔ Sem marcações: carimbe a decisão →</span>':'<button class="dc-btn" onclick="semSinais()">Nada suspeito → ir ao passo 3</button>'));
    dica.insertAdjacentElement("afterend",c);
  }
  /* guia do primeiro caso */
  if(guiado&&pb){
    var txt={
      1:'<b>👉 Passo 1.</b> Clique em qualquer papel <b>🔒 LACRADO</b> (ou aperte <kbd>E</kbd>) para examinar os documentos desta pessoa.',
      2:'<b>👉 Passo 2.</b> Leia as declarações. Clique só nas linhas que parecem <b>sinal de risco</b> (ex.: promessa de emprego sem contrato, documento retido por outra pessoa). Pobreza, sotaque e nervosismo <b>não</b> são sinais. Não viu nada suspeito? Use o botão “Nada suspeito”.',
      3:'<b>👉 Passo 3.</b> Escolha um carimbo à direita: <b>Acolher</b> (dá vaga e abrigo), <b>Encaminhar</b> (sem custo), <b>Trabalho</b> (quem tem qualificação e documentos) ou <b>Denunciar</b> (só se você marcou sinais reais).'
    }[passo];
    var b=document.createElement("div");b.className="guia-bub";b.innerHTML=txt+'<span class="gb-tag">GUIA DO 1º CASO</span>';
    pb.insertAdjacentElement("afterend",b);
    hi.querySelectorAll(".lacre").forEach(function(l){l.classList.toggle("pulsa",passo===1);});
  }
  /* carimbos: opções escalonadas nos 2 primeiros dias */
  if(de){
    var st=de.querySelector(".stamps");
    if(st){
      if(guiado)st.classList.toggle("dim",passo!==3);
      if(guiado&&passo===3)st.classList.add("guia-st");
      if(G.dia<=2){
        var cm=de.querySelector(".stamp.s-estabilizar");if(cm)cm.classList.add("compacto");
        var cd=de.querySelector(".stamp.s-denunciar");
        if(cd){if(nm>0&&p.verif)cd.classList.add("destaque");else cd.classList.add("compacto");}
      }
    }
  }
}
/* resumo de uma frase + detalhes recolhidos */
var _gabV19=gabarito;
gabarito=function(p){
  var det=_gabV19(p);
  if(!det)return "";
  var q=qualMarcas(p),m=metaCaso(p),msg,cls;
  if(q.tot>0){
    if(q.a>=Math.min(2,q.tot)&&q.f===0){msg="✔ Muito bem: você marcou "+q.a+" de "+q.tot+" sinais reais de risco.";cls="ok";}
    else if(q.a>=1){msg="➖ Você marcou "+q.a+" de "+q.tot+" sinais reais"+(q.f?" e "+q.f+" linha(s) que não são crime":"")+". Ainda passou algo batido.";cls="mid";}
    else{msg="✖ Havia "+q.tot+" sinais reais de risco e você não marcou nenhum.";cls="err";}
  }else{
    if(q.f===0){msg="✔ Correto: não havia sinais de crime neste caso.";cls="ok";}
    else{msg="✖ Você marcou "+q.f+" linha(s) que não são sinal de crime. Pobreza e nervosismo não são suspeita.";cls="err";}
  }
  return '<div class="resumo1 '+cls+'">'+msg+'</div><details class="gab-det"><summary>Ver detalhes da conferência</summary>'+det+'</details>';
};

