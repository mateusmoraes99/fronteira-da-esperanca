/* ═══════════════════ MOTOR DE CENAS ═══════════════════ */
/* Personagens que falam nas cenas da história.
   Cada cena: {cap, titulo, local, falas:[{q: personagem, t: texto}], escolhas}. */
var SPK={
  helena:{n:"Helena Duarte",c:"Coordenadora do abrigo",e:"👩‍💼",cor:"#38bdf8"},
  luz:{n:"Luz Marina",c:"Voluntária e intérprete",e:"👩‍🏫",cor:"#4ade80"},
  moreira:{n:"Agente Moreira",c:"Polícia Federal",e:"👮",cor:"#94a3b8"},
  ramiro:{n:"Ramiro Barrios",c:"“Agenciador de empregos”",e:"🕴️",cor:"#f87171"},
  voce:{n:"Você",c:"Técnico(a) de acolhimento · novato(a)",e:"🙋",cor:"#c4b5fd"},
  narr:{n:"",c:"",e:"📖",cor:"#fbbf24"}
};
var CENA=null,_cenaTimer=null;

// Abre uma cena com efeito de digitação; ao terminar chama fim().
function mostrarCena(c,fim){
  if(typeof c==="function")c=c();
  if(!c){if(fim)fim();return;}
  CENA={c:c,i:0,fim:fim||null,digitando:false,txt:""};
  gid("cena-cap").textContent=c.cap||"";
  gid("cena-titulo").textContent=c.titulo||"";
  gid("cena-local").textContent=c.local?"📍 "+c.local:"";
  abrirOv("ov-cena");
  renderFala();
}
function renderFala(){
  var c=CENA.c,f=c.falas[CENA.i],sp=SPK[f.q]||SPK.narr;
  var t=typeof f.t==="function"?f.t():f.t;
  var box=gid("cena-stage");
  box.style.setProperty("--spk",sp.cor);
  gid("cena-avatar").textContent=sp.e;
  gid("cena-nome").textContent=sp.n;
  gid("cena-cargo").textContent=sp.c;
  var te=gid("cena-texto");te.className="cena-texto"+(f.q==="narr"?" narr":"");
  var pr="";for(var i=0;i<c.falas.length;i++)pr+="<i"+(i<=CENA.i?' class="on"':"")+"></i>";
  gid("cena-prog").innerHTML=pr;
  var ac=gid("cena-acoes"),ult=CENA.i===c.falas.length-1;
  if(ult&&c.escolhas){
    ac.innerHTML=c.escolhas.map(function(e,k){return '<button class="mbtn cena-esc" onclick="escolherCena('+k+')">'+e.txt+"</button>";}).join("");
  }else{
    ac.innerHTML='<button class="mbtn" onclick="proxFala()">'+(ult?"Fechar ✔":"Continuar ▶")+"</button>";
  }
  clearInterval(_cenaTimer);CENA.digitando=true;CENA.txt=t;
  var n=0;te.textContent="";
  _cenaTimer=setInterval(function(){n+=2;te.textContent=t.slice(0,n);if(n>=t.length){clearInterval(_cenaTimer);CENA.digitando=false;}},16);
}
function proxFala(){
  if(!CENA)return;
  if(CENA.digitando){clearInterval(_cenaTimer);gid("cena-texto").textContent=CENA.txt;CENA.digitando=false;return;}
  var c=CENA.c;
  if(CENA.i<c.falas.length-1){CENA.i++;renderFala();return;}
  if(c.escolhas)return;
  fecharCena();
}
function fecharCena(){
  clearInterval(_cenaTimer);
  var fim=CENA&&CENA.fim;CENA=null;fecharOv("ov-cena");
  if(fim)setTimeout(fim,60);
}
function pularCena(){
  if(!CENA)return;
  if(CENA.c.escolhas){CENA.i=CENA.c.falas.length-1;renderFala();return;}
  fecharCena();
}
// Escolhas dentro das cenas (ex.: aceitar ou recusar o suborno de Ramiro).
function escolherCena(k){
  var c=CENA.c,e=c.escolhas[k],ret=e.fx();
  CENA.c={cap:c.cap,titulo:c.titulo,local:c.local,falas:[{q:"narr",t:ret}]};
  CENA.i=0;renderFala();atualizarHUD();
}
document.addEventListener("keydown",function(e){
  var oc=gid("ov-cena");
  if(oc&&!oc.classList.contains("off")){
    if(e.key==="ArrowRight"||((e.key===" "||e.key==="Enter")&&!(document.activeElement&&document.activeElement.tagName==="BUTTON"))){e.preventDefault();proxFala();}
    return;
  }
  if(document.querySelector(".ov:not(.off)")||pausado)return;
  var k=e.key.toLowerCase();
  if(k==="m"){e.preventDefault();abrirManual();return;}
  if(!sel)return;
  var acs={"1":"acolher","2":"estabilizar","3":"encaminhar","4":"emprego","5":"denunciar"};
  if(acs[k]){e.preventDefault();carimbar(acs[k]);}
  if(k==="e"){e.preventDefault();decidir("verificar");}
});

