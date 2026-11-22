// ═══════════════════════════════════════════════════
// CONTROLADOR v12 — TELAS FIÉIS ÀS IMAGENS
// ═══════════════════════════════════════════════════

// Estado de tela atual
let telaAtual = 'menu'; // 'menu' | 'dash' | 'caso'

function mostrarEl(id, disp='flex'){const e=document.getElementById(id);if(e)e.style.display=disp;}
function ocultarEl(id){const e=document.getElementById(id);if(e)e.style.display='none';}


// ── SOM (Web Audio API) ──────────────────────────────────────
function getACtx(){
  if(!somOn)return null;
  if(!audioCtx){try{audioCtx=new(window.AudioContext||window.webkitAudioContext)();}catch(e){return null;}}
  if(audioCtx.state==='suspended')audioCtx.resume();
  return audioCtx;
}
function tone(freq,dur,type,vol,delay){
  type=type||'sine';vol=vol||0.12;delay=delay||0;
  var ctx=getACtx();if(!ctx)return;
  var o=ctx.createOscillator(),g=ctx.createGain();
  o.connect(g);g.connect(ctx.destination);
  o.type=type;o.frequency.setValueAtTime(freq,ctx.currentTime+delay);
  g.gain.setValueAtTime(0,ctx.currentTime+delay);
  g.gain.linearRampToValueAtTime(vol,ctx.currentTime+delay+0.01);
  g.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+delay+dur);
  o.start(ctx.currentTime+delay);o.stop(ctx.currentTime+delay+dur+0.05);
}


// ── OVERRIDE SELECIONAR ───────────────────────────────────────
var _selecionarBase=selecionar;


