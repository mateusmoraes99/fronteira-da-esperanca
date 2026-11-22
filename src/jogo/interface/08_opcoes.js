// ── OPÇÕES ────────────────────────────────────────────────────
// Opções do menu: dificuldade, cronômetro dos casos urgentes, mostrar leis,
// animações e janela de consequência.
let OPTS={dificuldade:'normal',timer:true,leis:true,anim:true,conseq:true};

function carregarOpcoes(){
  try{
    const raw=localStorage.getItem('fronteira_opts');
    if(raw)OPTS={...OPTS,...JSON.parse(raw)};
  }catch(e){}
  aplicarOpcoes();
}

function salvarOpcoes(){
  OPTS.dificuldade=document.getElementById('opt-dificuldade').value;
  try{localStorage.setItem('fronteira_opts',JSON.stringify(OPTS));}catch(e){}
}

function aplicarOpcoes(){
  document.getElementById('opt-dificuldade').value=OPTS.dificuldade;
  ['timer','leis','anim','conseq'].forEach(k=>{
    const el=document.getElementById('opt-'+k);
    if(el){el.className='opt-toggle'+(OPTS[k]?' on':'');}
  });
  // Aplicar opt-leis: esconder/mostrar legislação
  const lei=document.getElementById('bloco-lei');
  if(lei)lei.style.display=OPTS.leis?'':'none';
  // Aplicar opt-anim: desativar flash e shake via CSS
  document.body.classList.toggle('no-anim',!OPTS.anim);
  // Aplicar dificuldade nos custos
}

function toggleOpt(id){
  const key=id.replace('opt-','');
  OPTS[key]=!OPTS[key];
  const el=document.getElementById(id);
  el.className='opt-toggle'+(OPTS[key]?' on':'');
  salvarOpcoes();
}

function apagarSave(){
  if(confirm('Apagar o save atual?')){
    localStorage.removeItem('fronteira_save');
    verificarSave();
    notif('Save apagado.','ok');
  }
}

