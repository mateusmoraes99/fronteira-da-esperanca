// ── NAVEGAÇÃO DE MENU ─────────────────────────────────────────
function abrirMenu(){
  clearAllTimers();
  document.getElementById('tela-menu').classList.remove('off');
  verificarSave();
}

function voltarMenu(){
  if(!confirm('Voltar ao menu? O progresso do dia atual não será salvo.'))return;
  clearAllTimers();
  salvarJogo();
  document.getElementById('tela-menu').classList.remove('off');
  verificarSave();
}


function menuContinuar(){
  const save=carregarJogo();
  if(!save||!save.G)return;
  G=Object.assign(novoEstadoHist(),save.G);
  sel=null;fila=[];timers={};
  document.getElementById('tela-menu').classList.add('off');
  renderFila();renderDetalhe();atualizarHUD();desabilitarBtns();
  renderCombo();
  document.getElementById('btn-next').disabled=fila.filter(p=>p.vivo).length>0;
  notif('Jogo carregado — Dia '+G.dia,'good');
  setTimeout(iniciarTimers,600);
}

function menuRecords(){
  renderRecords();
  abrirOv('ov-records');
}

function menuOpcoes(){
  aplicarOpcoes();
  const bc=document.getElementById('opt-som-cfg');
  if(bc)bc.className='opt-toggle'+(somOn?' on':'');
  abrirOv('ov-opcoes');
}


