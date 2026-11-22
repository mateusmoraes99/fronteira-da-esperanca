// ── RENDER ────────────────────────────────────────────────────
// Versão original da lista de casos (redefinida pelo controlador v14).
function renderFila(){
  const el=document.getElementById('fila-cards');
  if(!el)return;
  el.innerHTML='';
  const vivos=fila.filter(p=>p.vivo);
  if(vivos.length===0){
    el.innerHTML='<div class="fila-empty-msg">✅ Fila vazia — avance para o próximo dia!</div>';
    const bn=document.getElementById('btn-next');if(bn)bn.disabled=false;
    atualizarProgresso();return;
  }
  const bn=document.getElementById('btn-next');if(bn)bn.disabled=true;
  vivos.forEach(p=>{
    const d=document.createElement('div');
    d.className='icard '+p.prioridade+(sel&&sel.id===p.id?' sel':'')+(p.urgente?' urgente':'');
    d.id='icard-'+p.id;
    const cidade_curta=cidadeOrigem(p.seed).substring(0,8);
    d.innerHTML='<img class="ic-img" src="'+retrato(p,80,108)+'"><div class="ic-ov"></div><div class="ic-dot"></div>'
      +(p.urgente?'<div class="ic-timer" id="pt-'+p.id+'">⏱</div>':'')
      +'<div style="position:absolute;top:4px;right:4px;z-index:5;background:rgba(0,0,0,.7);border-radius:2px;overflow:hidden;display:flex;flex-direction:column;width:13px;">'
      +'<div style="background:#CF142B;height:3px;"></div><div style="background:#00247D;height:3px;"></div><div style="background:#F4C300;height:3px;"></div></div>'
      +'<div style="position:absolute;bottom:13px;left:0;right:0;text-align:center;z-index:3;font-size:7px;color:rgba(255,255,255,.55);">'+cidade_curta+'</div>'
      +'<div class="ic-name">'+(p.soHist?'★ ':'')+p.nomeDisplay+'</div>';
    d.onclick=()=>selecionar(p);
    el.appendChild(d);
  });
  atualizarProgresso();
  atualizarNavFila();
}

function selecionar(p){sel=p;renderFila();renderDetalhe();habilitarBtns();}

function renderDetalhe(){
  const fichaEl=document.getElementById('ficha-content');
  const histEl=document.getElementById('hist-content');
  const decEl=document.getElementById('dec-content');
  if(!sel){
    if(fichaEl)fichaEl.innerHTML='<div style="padding:28px 14px;text-align:center;color:var(--muted);font-size:12px;line-height:2;"><div style="font-size:30px;margin-bottom:8px;">👆</div>Selecione um imigrante<br>na fila acima</div>';
    if(histEl)histEl.innerHTML='<div style="padding:28px 18px;text-align:center;color:var(--muted);font-size:12px;line-height:2;"><div style="font-size:30px;margin-bottom:8px;">📋</div>História do Caso<br>aparecerá aqui</div>';
    if(decEl)decEl.innerHTML='<div style="padding:18px 13px;color:var(--muted);font-size:11px;text-align:center;line-height:1.8;">Selecione um caso<br>para ver as opções.</div>';
    return;
  }
  const prMap={critico:'SITUAÇÃO CRÍTICA',grave:'CASO GRAVE',moderado:'MODERADO',estavel:'ESTÁVEL'};
  const vuln={critico:'Alta (Crítica)',grave:'Alta',moderado:'Moderada',estavel:'Baixa'};
  const vColor={critico:'var(--red)',grave:'var(--amber)',moderado:'var(--green)',estavel:'var(--blue)'};
  const estado={critico:'😰 Em desespero',grave:'😟 Preocupado',moderado:'😕 Ansioso',estavel:'😐 Resignado'};
  const diasV={critico:'10–20 dias a pé',grave:'7–14 dias',moderado:'3–7 dias',estavel:'1–3 dias'};
  const cl=sel.prioridade;
  const bd=Math.round(sel.b*G.desconto),ab=Math.round(sel.ab*G.desconto);
  const pts=sel.pts+(sel.prioridade==='critico'?G.bonusPts:0);
  const cidade=cidadeOrigem(sel.seed);
  const temMochila=rng(sel.seed,10)>.4;
  const profissoes=['Professor(a)','Médico(a)','Engenheiro(a)','Trabalhador informal','Comerciante','Artista','Estudante'];
  const prof=profissoes[Math.floor(rng(sel.seed,20)*profissoes.length)];

  if(fichaEl) fichaEl.innerHTML=
    '<div class="c-avatar-wrap">'
    +'<img src="'+retrato(sel,98,118)+'">'
    +'<div class="c-ven-badge">🇻🇪 Venezuela</div>'
    +'<div class="c-name">'+sel.nomeDisplay+'</div>'
    +'<div class="c-origem">'+cidade+'</div>'
    +'<div class="c-chips"><span class="chip '+cl+'">'+prMap[sel.prioridade]+'</span></div>'
    +'</div>'
    +'<div class="c-sec"><h4>SITUAÇÃO LEGAL</h4>'
    +'<div class="c-row"><span class="c-lbl">Status</span><span class="c-val">Solicitante de refúgio</span></div>'
    +'<div class="c-row"><span class="c-lbl">Profissão</span><span class="c-val">'+prof+'</span></div>'
    +'<div class="c-row"><span class="c-lbl">Documento</span><span class="c-val">'+(rng(sel.seed,11)>.5?'Protocolo Refúgio':'Sem documentação')+'</span></div>'
    +'<div class="c-row"><span class="c-lbl">Família</span><span class="c-val">'+(temMochila?'Com dependentes':'Sozinho/a')+'</span></div>'
    +'</div>'
    +'<div class="c-sec"><h4>NÍVEL DE VULNERABILIDADE</h4>'
    +'<div class="vuln-pill" style="background:'+vColor[sel.prioridade]+'1a;border:1px solid '+vColor[sel.prioridade]+'44;color:'+vColor[sel.prioridade]+';">'+vuln[sel.prioridade]+'</div>'
    +'<div style="margin-top:6px;font-size:10px;color:var(--muted);line-height:1.5;">'+estado[sel.prioridade]+' · '+diasV[sel.prioridade]+'</div>'
    +'</div>'
    +(sel.urgente?'<div class="urgente-box">⏱ CASO URGENTE — Timer ativo!</div>':'')
    +'<div class="c-sec" style="border-bottom:none;"><div class="dica-box">💡 DICA: Analise a situação com cuidado. Recursos são limitados.</div></div>';

  if(histEl) histEl.innerHTML=
    '<div class="c-hist-sec"><h3>HISTÓRIA DO CASO</h3><div class="c-quote">'+sel.historia+'</div></div>'
    +'<div class="c-hist-sec"><h3>LEGISLAÇÃO APLICÁVEL</h3><div class="lei-box">'+sel.lei+'</div></div>'
    +'<div class="c-hist-sec"><h3>DILEMA MORAL</h3><div class="dil-box">'+sel.dilema+'</div></div>';

  if(decEl) decEl.innerHTML=
    '<div style="padding:7px 12px;font-size:8px;color:var(--muted);font-weight:700;text-transform:uppercase;letter-spacing:.7px;border-bottom:1px solid var(--border);">Escolha a melhor ação</div>'
    +'<div class="c-dec-body">'
    +'<div class="dec-opt acolher"><div class="dec-opt-top"><span class="dec-opt-icon">🏠</span><span class="dec-opt-title">Acolher</span></div>'
    +'<div class="dec-opt-desc">Receber no abrigo com acomodação completa.</div>'
    +'<div class="dec-impacts"><div class="dec-impact"><span class="lbl">Reputação</span><span class="pos">+15</span></div>'
    +'<div class="dec-impact"><span class="lbl">Vagas</span><span class="neg">-'+ab+'%</span></div>'
    +'<div class="dec-impact"><span class="lbl">Pressão</span><span class="neg">+10</span></div></div></div>'
    +'<div class="dec-opt assistencia"><div class="dec-opt-top"><span class="dec-opt-icon">🩺</span><span class="dec-opt-title">Assistência Básica</span></div>'
    +'<div class="dec-opt-desc">Oferecer alimentação, higiene e apoio temporário.</div>'
    +'<div class="dec-impacts"><div class="dec-impact"><span class="lbl">Orçamento</span><span class="neg">-'+Math.round(bd/2)+'%</span></div>'
    +'<div class="dec-impact"><span class="lbl">Pontos</span><span class="pos">+'+Math.round(pts*.5)+'</span></div>'
    +'<div class="dec-impact"><span class="lbl">Pressão</span><span class="neu">—</span></div></div></div>'
    +'<div class="dec-opt encaminhar"><div class="dec-opt-top"><span class="dec-opt-icon">➡️</span><span class="dec-opt-title">Encaminhar</span></div>'
    +'<div class="dec-opt-desc">Encaminhar para outro serviço ou instituição parceira.</div>'
    +'<div class="dec-impacts"><div class="dec-impact"><span class="lbl">Orçamento</span><span class="pos">R$ 0</span></div>'
    +'<div class="dec-impact"><span class="lbl">Reputação</span><span class="neg">-1</span></div>'
    +'<div class="dec-impact"><span class="lbl">'+(sel.prioridade==='critico'?'⚠️ Risco':'Risco')+'</span>'
    +'<span class="'+(sel.prioridade==='critico'?'neg':'neu')+'">'+(sel.prioridade==='critico'?'Pode se perder!':'Baixo')+'</span></div></div></div>'
    +'</div>';

  const h=document.getElementById('act-hint');
  if(h){
    if(sel.prioridade==='critico'){h.textContent='⚠️ Situação crítica!';h.style.color='var(--red)';}
    else if(sel.prioridade==='grave'){h.textContent='Caso grave — assistência é o mínimo.';h.style.color='var(--amber)';}
    else{h.textContent='Não urgente — encaminhar é adequado.';h.style.color='var(--muted)';}
  }
}

function renderCombo(){
  const n=Math.min(G.combo,5);
  for(let i=0;i<5;i++){const p=document.getElementById('pip'+i);if(p)p.className='combo-pip'+(i<n?' lit':'');}
  const msg=document.getElementById('combo-msg');
  if(G.combo>=5)msg.textContent='🔥 COMBO x2 — Pontos dobrados!';
  else if(G.combo>=3)msg.textContent='⚡ Combo x1.5!';
  else if(G.combo>=2)msg.textContent='✨ Combo!';
  else msg.textContent='';
}

