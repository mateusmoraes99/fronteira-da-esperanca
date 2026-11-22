// ── DECISÃO ───────────────────────────────────────────────────
/* ── REGRA BÁSICA DAS DECISÕES ───────────────────────────────
   acolher     → paga o custo inteiro (b, ab, t) e ganha os pontos inteiros;
                 aumenta o combo (3 seguidos = x1,5; 5 seguidos = x2)
   estabilizar → "Assistência": metade do custo e metade dos pontos
   encaminhar  → sem custo e sem pontos; se o caso for crítico, a pessoa é
                 perdida (pede confirmação antes) e a reputação cai 20
   As ações "verificar", "emprego" e "denunciar" são tratadas em
   decidirNova (v16), e o gancho mais abaixo soma os efeitos de conduta.
   ─────────────────────────────────────────────────────────── */
function decidir(acao,forcar){
  if(!sel)return;
  if(acao==='encaminhar'&&sel.prioridade==='critico'&&!G.encSalvo&&!forcar){var cb=document.getElementById('confirm-bar');if(cb)cb.classList.add('show');return;}
  cancelarConfirm();
  const p=sel;clearTimer(p.id);
  const r=G.res,d=G.desconto;
  let pts=p.pts+(p.prioridade==='critico'?G.bonusPts:0);
  const mult=G.combo>=5?2:G.combo>=3?1.5:1;

  if(acao==='acolher'){
    r.orcamento=Math.max(0,r.orcamento-Math.round(p.b*d));
    r.abrigo=Math.max(0,r.abrigo-Math.round(p.ab*d));
    if(!G.semDesgaste)r.equipe=Math.max(0,r.equipe-Math.round(p.t*d));
    pts=Math.round(pts*mult);
    G.pts+=pts;G.acolhidos++;
    if(p.prioridade==='critico'){G.critSalvos++;r.reputacao=Math.min(100,r.reputacao+5);}
    G.combo=Math.min(G.combo+1,5);G.maxCombo=Math.max(G.maxCombo,G.combo);
    if(G.combo>=2){somCombo(G.combo);mostrarStreakBadge(G.combo);}
    G.desconto=G.difBase||1;
    somAcolher();animCard(p.id,'salvo');popPts('+'+pts+(mult>1?` (x${mult})`:''));
    mostrarConsequencia(p,'acolher',pts);
  } else if(acao==='estabilizar'){
    const h=.5*d;
    r.orcamento=Math.max(0,r.orcamento-Math.round(p.b*h));
    r.abrigo=Math.max(0,r.abrigo-Math.round(p.ab*h));
    if(!G.semDesgaste)r.equipe=Math.max(0,r.equipe-Math.round(p.t*h));
    if(G.assistBonus)r.abrigo=Math.min(100,r.abrigo+5);
    pts=Math.round(pts*.5*mult);G.pts+=pts;G.acolhidos++;
    if(p.prioridade==='critico'){r.reputacao=Math.max(0,r.reputacao-5);G.combo=0;}
    else G.combo=Math.max(0,G.combo);
    somEstabilizar();animCard(p.id,'salvo');popPts('+'+pts);
    mostrarConsequencia(p,'estabilizar',pts);
  } else {
    G.encaminhados++;somEncaminhar();
    if(p.prioridade==='critico'&&!G.encSalvo){
      G.perdidos++;r.reputacao=Math.max(0,r.reputacao-20);G.combo=0;
      p.vivo=false;flashMorte();shake();
      notif(p.nomeDisplay+' — situação crítica sem acolhimento.','err');
      G.desconto=G.difBase||1;sel=null;
      setTimeout(()=>{renderFila();renderDetalhe();atualizarHUD();checarColapso();},650);
      desabilitarBtns();document.getElementById('act-hint').textContent='Selecione o próximo caso';document.getElementById('act-hint').style.color='var(--muted)';
      renderCombo();return;
    }
    if(G.encSalvo&&p.prioridade==='critico')G.encSalvo=false;
    if(p.prioridade==='grave')r.reputacao=Math.max(0,r.reputacao-(G.shieldLegal?0:8));
    G.combo=Math.max(0,G.combo-1);
    G.desconto=G.difBase||1;
    sel=null;p.vivo=false;
    pendConsequencia={p:p,acao:acao};
    desabilitarBtns();
    renderCombo();
    mostrarConsequencia(p,'encaminhar',0);return;
  }
  G.desconto=G.difBase||1;
  sel=null;p.vivo=false;
  pendConsequencia={p,acao};
  desabilitarBtns();
  document.getElementById('act-hint').textContent='Selecione o próximo caso';
  document.getElementById('act-hint').style.color='var(--muted)';
  renderCombo();
}

// Janela que mostra o resultado da decisão (texto de p.consequencias).
function mostrarConsequencia(p,acao,pts){
  if(!OPTS.conseq){notif(p.nomeDisplay+(acao==='acolher'?' acolhido(a)':acao==='estabilizar'?' recebeu assistência':' encaminhado(a)')+(pts>0?' · +'+pts+' pts':''),acao==='acolher'?'good':'ok');setTimeout(fecharConsequencia,50);return;}
  const icons={acolher:'✅',estabilizar:'🤝',encaminhar:'➡️'};
  const titulos={acolher:'Acolhido!',estabilizar:'Assistência Prestada',encaminhar:'Encaminhado'};
  const cq=p.consequencias[acao];
  const tipo=acao==='acolher'?'bom':acao==='encaminhar'&&p.prioridade==='critico'?'ruim':'neutro';
  document.getElementById('cq-icon').textContent=icons[acao];
  document.getElementById('cq-titulo').textContent=titulos[acao];
  document.getElementById('cq-desc').innerHTML=p.nomeDisplay+' <span style="font-size:11px;color:var(--muted);">· de '+cidadeOrigem(p.seed)+'</span>';
  document.getElementById('cq-impacto').innerHTML=`<div class="consequence-card ${tipo}">${cq}</div>${pts>0?`<div style="text-align:center;margin-top:8px;font-size:18px;font-weight:700;color:var(--gold)">+${pts} pontos</div>`:''}`;
  abrirOv('ov-consequencia');
}

function fecharConsequencia(){
  fecharOv('ov-consequencia');
  const p=pendConsequencia?pendConsequencia.p:null;
  pendConsequencia=null;
  if(p){
    const card=document.getElementById('icard-'+p.id);
    if(card){card.classList.add('morrendo');setTimeout(()=>renderFila(),400);}else renderFila();
  }else renderFila();
  renderDetalhe();atualizarHUD();checarColapso();
}

// Caso crítico que não foi atendido a tempo.
function perderImigrante(id){
  const p=fila.find(x=>x.id===id);if(!p||!p.vivo)return;
  p.vivo=false;G.perdidos++;G.res.reputacao=Math.max(0,G.res.reputacao-18);G.combo=0;
  animCard(id,'morrendo');flashMorte();shake();somPerda();
  notif('⚠️ '+p.nomeDisplay+' aguardou demais e se perdeu no sistema.','err');
  if(sel&&sel.id===id){sel=null;renderDetalhe();desabilitarBtns();}
  setTimeout(()=>{renderFila();atualizarHUD();checarColapso();renderCombo();},650);
}


// ── PRÓXIMO DIA ───────────────────────────────────────────────
function proximoDia(){
  clearAllTimers();
  if(fila.filter(p=>p.vivo).length>0)return;
  somDia();
  if(G.dia%2===0){mostrarUpgrade();return;}
  avancarDiaInterno();
}

function avancarDia(){avancarDiaInterno();}

function mostrarUpgrade(){
  const pool=[...UPGRADES].sort(()=>Math.random()-.5).slice(0,3);
  document.getElementById('upg-sub').textContent=`Dia ${G.dia} concluído! Você tem ${G.acolhidos} pessoas acolhidas. Escolha um recurso:`;
  const grid=document.getElementById('upg-grid');grid.innerHTML='';
  pool.forEach(u=>{
    const d=document.createElement('div');d.className='upg-card';
    d.innerHTML=`<div class="upg-icon">${u.icon}</div><div class="upg-nome">${u.nome}</div><div class="upg-desc">${u.desc}</div>`;
    // fix: use upg-name not upg-nome in HTML
    d.querySelector('.upg-nome').style.cssText='font-size:13px;font-weight:700;margin-bottom:4px;';
    d.onclick=()=>{u.apply(G);G.upgrades.push(u.nome);fecharOv('ov-upgrade');somUpgrade();notif('Recurso: '+u.nome+'!','good');avancarDiaInterno();};
    grid.appendChild(d);
  });
  abrirOv('ov-upgrade');
}

function mostrarEvento(ev){
  document.getElementById('ev-titulo').textContent=ev.titulo;
  document.getElementById('ev-desc').textContent=ev.desc;
  const ch=document.getElementById('ev-choices');ch.innerHTML='';
  ev.choices.forEach((c,i)=>{
    const b=document.createElement('button');b.className='ev-btn'+(i===0?' main':'');b.textContent=c.txt;
    b.onclick=()=>{c.fx(G);fecharOv('ov-evento');atualizarHUD();};
    ch.appendChild(b);
  });
  abrirOv('ov-evento');
}

// ── FIM DE JOGO ───────────────────────────────────────────────
// Encerra a partida se algum recurso essencial chegar a zero.
function checarColapso(){
  if(G.res.orcamento<=0&&G.res.abrigo<=0){encerrarJogoV14(true);return;}
  if(G.res.orcamento<=0&&!G._wOrc){G._wOrc=true;showBanner('🔴 Orçamento esgotado! Só assistência básica disponível.');flashMorte();}
  if(G.res.abrigo<=0&&!G._wAbr){G._wAbr=true;showBanner('🔴 Abrigo lotado! Novos acolhimentos impossíveis.');flashMorte();}
  if(G.res.equipe<=10&&!G._wEq){G._wEq=true;showBanner('⚠️ Equipe exausta! Capacidade de atendimento reduzida.');}
  if(G.res.reputacao<=20&&!G._wRep){G._wRep=true;showBanner('⚠️ Reputação crítica! Doadores podem retirar apoio.');}
}
function encerrarJogo(col){encerrarJogoV14(col);}

function atualizarHUD(){
  const e=(id,v)=>{const el=document.getElementById(id);if(el)el.textContent=v;};
  if(!G)return;
  e('s-dia',G.dia);e('s-acolhidos',G.acolhidos);e('s-pts',G.pts);
  const lp=document.getElementById('s-perdidos');
  if(lp){lp.textContent=G.perdidos;lp.className='sp-val'+(G.perdidos>=3?' danger':G.perdidos>=1?' warn':'');}
  if(!G.res)return;
  const r=G.res;
  const bf=document.getElementById('badge-fase');
  if(bf)bf.textContent='Dia '+(G.dia||1)+(G.dia>=7?' 🔴':G.dia>=4?' ⚠️':'');
  const fl=document.getElementById('fila-lbl');
  if(fl)fl.textContent='Fila de Atendimento'+(G.dia>=4?' — casos com timer':'');
  const pressao=Math.max(0,100-r.equipe);
  const pf=document.getElementById('pressao-fill-strip');
  if(pf){pf.style.width=pressao+'%';pf.style.background=pressao>70?'var(--red)':pressao>40?'var(--amber)':'var(--green)';}
  const pv=document.getElementById('pressao-val-strip');if(pv)pv.textContent=Math.round(pressao)+'%';
  // legacy compat
  ['orcamento','abrigo','equipe','reputacao'].forEach(k=>{
    const v=Math.round(r[k]);
    const f=document.getElementById('rf-'+k);if(f){f.style.width=v+'%';}
    const rv=document.getElementById('rv-'+k);if(rv)rv.textContent=v+'%';
  });
}

function abrirOv(id){document.getElementById(id).classList.remove('off');}
function fecharOv(id){document.getElementById(id).classList.add('off');}

// window.onload movido para o fim do arquivo

