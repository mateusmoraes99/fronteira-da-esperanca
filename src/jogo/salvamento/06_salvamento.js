// ── SAVE / LOAD ───────────────────────────────────────────────
// ── SALVAMENTO ──
// A partida é salva no LocalStorage do navegador ao fim de cada dia.
// Na versão em espanhol a chave vira "fronteira_save_es" (i18n/traduzir.js).
function salvarJogo(){
  try{
    const save={G,timestamp:Date.now(),versao:'1.0'};
    localStorage.setItem('fronteira_save',JSON.stringify(save));
  }catch(e){}
}

function carregarJogo(){
  try{
    const raw=localStorage.getItem('fronteira_save');
    if(!raw)return null;
    const save=JSON.parse(raw);
    return save;
  }catch(e){return null;}
}

function verificarSave(){
  const save=carregarJogo();
  const btn=document.getElementById('btn-continuar');
  const info=document.getElementById('continuar-info');
  if(save&&save.G&&!save.G.gameOver){
    btn.disabled=false;
    const d=new Date(save.timestamp);
    info.textContent=`Dia ${save.G.dia} · ${save.G.pts}pts`;
  } else {
    btn.disabled=true;
    info.textContent='Sem save';
  }
}

