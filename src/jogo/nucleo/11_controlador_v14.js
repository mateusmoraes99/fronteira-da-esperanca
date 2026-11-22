/* A partir daqui, o "controlador v14" redefine várias funções do bloco acima
   (renderFila, renderDetalhe, atualizarHUD, proximoDia...). Quando a mesma
   função aparece de novo, vale a definição mais recente. */
// ════════════════ CONTROLADOR v14 ════════════════
var audioCtx=null,somOn=true,pausado=false,_nt;
function getACtx(){if(!somOn)return null;if(!audioCtx){try{audioCtx=new(window.AudioContext||window.webkitAudioContext)();}catch(e){return null;}}if(audioCtx.state==='suspended')audioCtx.resume();return audioCtx;}
function tone(freq,dur,type,vol,delay){type=type||'sine';vol=vol||0.12;delay=delay||0;var ctx=getACtx();if(!ctx)return;var o=ctx.createOscillator(),g=ctx.createGain();o.connect(g);g.connect(ctx.destination);o.type=type;o.frequency.setValueAtTime(freq,ctx.currentTime+delay);g.gain.setValueAtTime(0,ctx.currentTime+delay);g.gain.linearRampToValueAtTime(vol,ctx.currentTime+delay+0.01);g.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+delay+dur);o.start(ctx.currentTime+delay);o.stop(ctx.currentTime+delay+dur+0.05);}
// Efeitos sonoros gerados na hora pela Web Audio API (sem arquivos de áudio):
// tone(frequência, duração, forma de onda, volume, atraso).
function somAcolher(){tone(330,.12,'sine',.12,0);tone(415,.12,'sine',.12,.08);tone(495,.18,'sine',.14,.16);}
function somEstabilizar(){tone(280,.15,'sine',.10,0);tone(350,.15,'sine',.10,.1);}
function somEncaminhar(){tone(300,.12,'sine',.10,0);tone(240,.20,'sine',.08,.1);}
function somPerda(){tone(180,.08,'sawtooth',.08,0);tone(120,.35,'sine',.12,.06);}
function somCombo(n){var m=[[440,554,659],[440,554,659,880],[440,554,659,880,1108],[523,659,784,1047,1319]][Math.min(n-2,3)]||[440];m.forEach(function(f,i){tone(f,.10,'sine',.12,i*.07);});}
function somUpgrade(){tone(523,.10,'sine',.13,0);tone(659,.10,'sine',.13,.09);tone(784,.10,'sine',.13,.18);tone(1047,.25,'sine',.15,.27);}
function somTick(){tone(880,.04,'square',.06);}
function somCrise(){tone(220,.08,'sawtooth',.10,0);tone(196,.08,'sawtooth',.10,.1);}
function somDia(){tone(392,.12,'sine',.10,0);tone(523,.20,'sine',.12,.12);}
function somMenu(){tone(440,.08,'sine',.08);}
function toggleSom(){somOn=!somOn;var b=document.getElementById('btn-som');if(b)b.textContent=somOn?'🔊':'🔇';notif(somOn?'Som ativado':'Som desativado','ok');}
function toggleOptSom(){toggleSom();var t=document.getElementById('opt-som-cfg');if(t)t.className='opt-toggle'+(somOn?' on':'');}
function togglePausa(){pausado=!pausado;var ov=document.getElementById('pausa-overlay');var btn=document.getElementById('btn-pausa');if(pausado){ov.classList.remove('off');if(btn)btn.textContent='▶ Continuar';}else{ov.classList.add('off');if(btn)btn.textContent='⏸ Pausa';}}
// Aviso rápido no canto da tela. Tipos: 'ok', 'good', 'warn', 'err'.
function notif(m,t){t=t||'ok';var e=document.getElementById('notif');if(!e)return;e.textContent=m;e.className='show '+t;clearTimeout(_nt);_nt=setTimeout(function(){e.classList.remove('show');},3000);}
function flashMorte(){var f=document.getElementById('death-flash');if(f){f.classList.add('show');setTimeout(function(){f.classList.remove('show');},350);}}
function shake(){document.body.classList.add('shaking');setTimeout(function(){document.body.classList.remove('shaking');},450);}
function showBanner(t){var b=document.getElementById('boss-banner');if(b){b.textContent=t;b.classList.add('show');setTimeout(function(){b.classList.remove('show');},3500);}}
function popPts(t){var d=document.createElement('div');d.className='score-pop';d.textContent=t;d.style.cssText='left:'+(30+Math.random()*30)+'%;top:'+(20+Math.random()*30)+'%;position:fixed;';document.body.appendChild(d);setTimeout(function(){d.remove();},1000);}
function animCard(id,cls){var c=document.getElementById('icard-'+id);if(c)c.classList.add(cls);}
function mostrarStreakBadge(n){var m={2:'✨ Combo!',3:'⚡ Triple!',4:'🔥 Incrível!',5:'💥 MÁXIMO!'};if(!m[n])return;var b=document.getElementById('streak-badge');b.textContent=m[n];b.classList.add('show');setTimeout(function(){b.classList.remove('show');},900);}
function toggleKbdHint(){document.getElementById('kbd-hint').classList.toggle('show');}
function navegarFila(dir){var vivos=fila.filter(function(p){return p.vivo;});if(!vivos.length)return;var idx=sel?vivos.findIndex(function(p){return p.id===sel.id;}):-1;var next=idx+dir;if(next<0)next=vivos.length-1;if(next>=vivos.length)next=0;selecionar(vivos[next]);var card=document.getElementById('icard-'+vivos[next].id);if(card)card.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'});}
function atualizarNavFila(){var vivos=fila.filter(function(p){return p.vivo;});var idx=sel?vivos.findIndex(function(p){return p.id===sel.id;}):-1;var txt=document.getElementById('fila-idx');if(txt)txt.textContent=vivos.length>0?(idx+1)+'/'+vivos.length:'—';var prev=document.getElementById('nav-prev');var nxt=document.getElementById('nav-next');if(prev)prev.disabled=vivos.length<=1;if(nxt)nxt.disabled=vivos.length<=1;}
document.addEventListener('keydown',function(e){if(e.target.tagName==='INPUT'||e.target.tagName==='SELECT')return;if(document.querySelector('.ov:not(.off)'))return;if(pausado&&e.key!=='p'&&e.key!=='P')return;if(e.key===' '){e.preventDefault();var b3=document.getElementById('btn-next');if(b3&&!b3.disabled)proximoDia();}if(e.key==='ArrowLeft')navegarFila(-1);if(e.key==='ArrowRight')navegarFila(1);if(e.key==='p'||e.key==='P')togglePausa();});
function cancelarConfirm(){var bar=document.getElementById('confirm-bar');if(bar)bar.classList.remove('show');}
function confirmarEncaminhar(){cancelarConfirm();decidir('encaminhar',true);}
// Decide se o botão "Ajudar" vai Acolher ou dar Assistência, conforme os recursos.
function calcularModoAjuda(){if(!sel)return null;return(G.res.orcamento-Math.round(sel.b*G.desconto)>=0)&&(G.res.abrigo-Math.round(sel.ab*G.desconto)>=0)?'acolher':'estabilizar';}
function decidirAjudar(){var m=calcularModoAjuda();if(m)decidir(m);}
function atualizarBtnAjudar(){var btn=document.getElementById('btn-ajudar');if(!btn||!sel)return;var m=calcularModoAjuda();btn.classList.remove('modo-acolher','modo-assist');var icon=document.getElementById('btn-ajudar-icon'),sub=document.getElementById('btn-ajudar-sub'),tip=document.getElementById('btn-ajudar-tooltip');if(m==='acolher'){btn.classList.add('modo-acolher');if(icon)icon.textContent='🏠';if(sub)sub.textContent='Integrar ao abrigo';if(tip)tip.innerHTML='Recursos suficientes.<br>Vai acolher completamente.';}else{btn.classList.add('modo-assist');if(icon)icon.textContent='🤝';if(sub)sub.textContent='Apoio básico';if(tip)tip.innerHTML='Recursos escassos.<br>Assistência parcial.';}}
function atualizarBtnEnc(){var btn=document.getElementById('btn-encaminhar');if(!btn)return;if(sel&&sel.prioridade==='critico')btn.classList.add('critico-sel');else btn.classList.remove('critico-sel');}
habilitarBtns=function(){var ba=document.getElementById('btn-ajudar');if(ba)ba.disabled=!sel;var be=document.getElementById('btn-encaminhar');if(be)be.disabled=!sel;atualizarBtnEnc();if(sel)atualizarBtnAjudar();};
desabilitarBtns=function(){['btn-ajudar','btn-encaminhar'].forEach(function(id){var e=document.getElementById(id);if(e){e.disabled=true;e.classList.remove('critico-sel','modo-acolher','modo-assist');}});var icon=document.getElementById('btn-ajudar-icon');if(icon)icon.textContent='🤝';var sub=document.getElementById('btn-ajudar-sub');if(sub)sub.textContent='Calcular melhor apoio';};
var _selBase=selecionar;selecionar=function(p){_selBase(p);atualizarNavFila();atualizarBtnEnc();atualizarBtnAjudar();};

function atualizarProgresso(){var pc=document.getElementById('prog-casos'),pt=document.getElementById('prog-texto');if(!pc||!G)return;pc.innerHTML='';fila.forEach(function(p){var dot=document.createElement('div');dot.className='prog-dot '+(p.vivo?p.prioridade:'concluido');pc.appendChild(dot);});var tot=fila.length,vivos=fila.filter(function(p){return p.vivo;}).length;if(pt)pt.textContent=(tot-vivos)+'/'+tot;}

renderFila=function(){
  var el=document.getElementById('fila-cards');if(!el)return;el.innerHTML='';
  var vivos=fila.filter(function(p){return p.vivo;});
  if(vivos.length===0){el.innerHTML='<div class="fila-empty-msg">✅ Fila vazia — avance para o próximo dia!</div>';var bn=document.getElementById('btn-next');if(bn)bn.disabled=false;atualizarProgresso();return;}
  var bn=document.getElementById('btn-next');if(bn)bn.disabled=true;
  vivos.forEach(function(p){
    var d=document.createElement('div');
    d.className='icard '+p.prioridade+(sel&&sel.id===p.id?' sel':'')+(p.urgente?' urgente':'');
    d.id='icard-'+p.id;
    var cc=cidadeOrigem(p.seed).substring(0,8);
    d.innerHTML='<img class="ic-img" src="'+retrato(p,80,106)+'"><div class="ic-ov"></div><div class="ic-dot"></div>'+(p.urgente?'<div class="ic-timer" id="pt-'+p.id+'">⏱</div>':'')+'<div style="position:absolute;top:4px;right:4px;z-index:5;background:rgba(0,0,0,.7);border-radius:2px;overflow:hidden;display:flex;flex-direction:column;width:12px;"><div style="background:#CF142B;height:3px;"></div><div style="background:#00247D;height:3px;"></div><div style="background:#F4C300;height:3px;"></div></div><div style="position:absolute;bottom:12px;left:0;right:0;text-align:center;z-index:3;font-size:7px;color:rgba(255,255,255,.5);">'+cc+'</div><div class="ic-name">'+(p.soHist?'★ ':'')+p.nomeDisplay+'</div>';
    d.onclick=function(){selecionar(p);};
    el.appendChild(d);
  });
  atualizarProgresso();atualizarNavFila();
};

renderDetalhe=function(){
  var fichaEl=document.getElementById('ficha-content'),histEl=document.getElementById('hist-content'),decEl=document.getElementById('dec-content');
  if(!sel){
    if(fichaEl)fichaEl.innerHTML='<div style="padding:28px 14px;text-align:center;color:rgba(255,255,255,.35);font-size:12px;line-height:2;"><div style="font-size:30px;margin-bottom:8px;">👆</div>Selecione um imigrante<br>na fila acima</div>';
    if(histEl)histEl.innerHTML='<div style="padding:28px 18px;text-align:center;color:var(--txt-light);font-size:12px;line-height:2;"><div style="font-size:30px;margin-bottom:8px;">📋</div>História do Caso<br>aparecerá aqui</div>';
    if(decEl)decEl.innerHTML='<div style="padding:18px 13px;color:var(--txt-light);font-size:11px;text-align:center;line-height:1.8;">Selecione um caso<br>para ver as opções.</div>';
    return;
  }
  var prMap={critico:'SITUAÇÃO CRÍTICA',grave:'CASO GRAVE',moderado:'MODERADO',estavel:'ESTÁVEL'};
  var vColor={critico:'critico',grave:'grave',moderado:'moderado',estavel:'estavel'};
  var vulnLabel={critico:'Alto (Crítico)',grave:'Alto',moderado:'Moderado',estavel:'Baixo'};
  var estadoLabel={critico:'😰 Em desespero',grave:'😟 Preocupado',moderado:'😕 Ansioso',estavel:'😐 Resignado'};
  var diasLabel={critico:'10–20 dias a pé',grave:'7–14 dias',moderado:'3–7 dias',estavel:'1–3 dias'};
  var bd=Math.round(sel.b*G.desconto),ab=Math.round(sel.ab*G.desconto);
  var pts=sel.pts+(sel.prioridade==='critico'?G.bonusPts:0);
  var cidade=cidadeOrigem(sel.seed),mochila=rng(sel.seed,10)>.4;
  var profs=['Professor(a)','Médico(a)','Engenheiro(a)','Trabalhador informal','Comerciante','Artista','Estudante'];
  var prof=profs[Math.floor(rng(sel.seed,20)*profs.length)];

  if(fichaEl)fichaEl.innerHTML=
    '<div class="cf-avatar-area"><div class="cf-photo-wrap"><img class="cf-photo" src="'+retrato(sel,100,120)+'"><div class="cf-ven">🇻🇪 Venezuela</div></div>'
    +'<div class="cf-name">'+sel.nomeDisplay+'</div><div class="cf-origem">'+cidade+'</div>'
    +'<div class="cf-chips"><span class="chip '+vColor[sel.prioridade]+'">'+prMap[sel.prioridade]+'</span></div></div>'
    +'<div class="cf-sec"><h4>SITUAÇÃO LEGAL</h4>'
    +'<div class="cf-row"><span class="cf-lbl">Status</span><span class="cf-val">Solicitante de refúgio</span></div>'
    +'<div class="cf-row"><span class="cf-lbl">Profissão</span><span class="cf-val">'+metaCaso(sel).prof+'</span></div>'
    +'<div class="cf-row"><span class="cf-lbl">Qualificação</span><span class="cf-val">'+linhaQual(sel)+'</span></div>'
    +'<div class="cf-row"><span class="cf-lbl">Documento</span><span class="cf-val">'+linhaDoc(sel)+'</span></div>'
    +'<div class="cf-row"><span class="cf-lbl">Família</span><span class="cf-val">'+(mochila?'Com dependentes':'Sozinho/a')+'</span></div></div>'
    +'<div class="cf-sec"><h4>NÍVEL DE VULNERABILIDADE</h4>'
    +'<div class="vuln-pill '+vColor[sel.prioridade]+'">🔴 '+vulnLabel[sel.prioridade]+'</div>'
    +'<div style="margin-top:6px;font-size:10px;color:rgba(255,255,255,.4);line-height:1.5;">'+estadoLabel[sel.prioridade]+' · '+diasLabel[sel.prioridade]+'</div></div>'
    +(sel.urgente?'<div class="urgente-box">⏱ CASO URGENTE — Timer ativo!</div>':'')
    +'<div class="cf-sec" style="border-bottom:none;"><div class="dica-azul">💡 DICA: Analise a situação com cuidado. Recursos são limitados.</div></div>'
    +'<div class="cf-footer-note">DICA: Analise cuidadosamente a situação e os impactos de cada decisão. Seus recursos são limitados e a diferença.</div>';

  if(histEl)histEl.innerHTML=blocoConferencia(sel)
    +'<div class="ch-sec historia"><h3>HISTÓRIA DO CASO</h3><div class="ch-quote-wrap"><span class="ch-quote-mark">"</span><div class="ch-quote-text">'+sel.historia+'</div></div></div>'
    +(OPTS.leis?'<div class="ch-sec lei"><h3>LEGISLAÇÃO APLICÁVEL</h3><div class="lei-box">'+sel.lei+'</div></div>':'')
    +'<div class="ch-sec dilema"><h3>DILEMA MORAL</h3><div class="dil-box">'+sel.dilema+'</div></div>';

  if(decEl)decEl.innerHTML=
    '<div style="padding:7px 12px;font-size:8px;color:var(--txt-muted);font-weight:700;text-transform:uppercase;letter-spacing:.7px;border-bottom:1px solid var(--border);">Escolha a melhor ação para este caso</div>'
    +'<div class="cd-body">'
    +'<div class="dec-opt acolher"><div class="dec-opt-top"><div class="dec-opt-icon-wrap">🏠</div><span class="dec-opt-title">Acolher</span></div>'
    +'<div class="dec-opt-desc">Receber a família no abrigo com acomodação completa.</div>'
    +'<div class="dec-impacts"><div class="dec-impact"><span class="lbl">Reputação</span><span class="pos">+15</span></div>'
    +'<div class="dec-impact"><span class="lbl">Vagas</span><span class="neg">-'+ab+'%</span></div>'
    +'<div class="dec-impact"><span class="lbl">Pressão</span><span class="neg">+10</span></div></div></div>'
    +'<div class="dec-opt assistencia"><div class="dec-opt-top"><div class="dec-opt-icon-wrap">🤝</div><span class="dec-opt-title">Assistência Básica</span></div>'
    +'<div class="dec-opt-desc">Oferecer alimentação, higiene e apoio por alguns dias.</div>'
    +'<div class="dec-impacts"><div class="dec-impact"><span class="lbl">Orçamento</span><span class="neg">-'+Math.round(bd/2)+'%</span></div>'
    +'<div class="dec-impact"><span class="lbl">Pontos</span><span class="pos">+'+Math.round(pts*.5)+'</span></div>'
    +'<div class="dec-impact"><span class="lbl">Pressão</span><span class="neu">—</span></div></div></div>'
    +'<div class="dec-opt encaminhar"><div class="dec-opt-top"><div class="dec-opt-icon-wrap">➡️</div><span class="dec-opt-title">Encaminhar</span></div>'
    +'<div class="dec-opt-desc">Encaminhar para outro serviço ou instituição parceira.</div>'
    +'<div class="dec-impacts"><div class="dec-impact"><span class="lbl">Orçamento</span><span class="pos">R$ 0</span></div>'
    +'<div class="dec-impact"><span class="lbl">Reputação</span><span class="neg">-1</span></div>'
    +'<div class="dec-impact"><span class="lbl">'+(sel.prioridade==='critico'?'⚠️ Risco':'Risco')+'</span><span class="'+(sel.prioridade==='critico'?'neg':'neu')+'">'+(sel.prioridade==='critico'?'Pode se perder!':'Baixo')+'</span></div></div></div>'
    +cardFerramentas(sel)
    +'</div>'
    +'<button class="cd-ver-fila" onclick="irParaDash()">👤 Ver Relatório do Abrigo</button>';

  var h=document.getElementById('act-hint');
  if(h){if(sel.prioridade==='critico'){h.textContent='⚠️ Situação crítica!';h.style.color='#ef4444';}else if(sel.prioridade==='grave'){h.textContent='Caso grave — assistência é o mínimo.';h.style.color='#f59e0b';}else{h.textContent='Não urgente — encaminhar é adequado.';h.style.color='var(--txt-light)';}}
};

renderCombo=function(){var n=Math.min(G.combo,5);for(var i=0;i<5;i++){var p=document.getElementById('pip'+i);if(p)p.className='cpip'+(i<n?' lit':'');}var msg=document.getElementById('combo-msg');if(!msg)return;if(G.combo>=5)msg.textContent='🔥 x2!';else if(G.combo>=3)msg.textContent='⚡ x1.5!';else if(G.combo>=2)msg.textContent='✨';else msg.textContent='';};

atualizarHUD=function(){
  function el(id,v){var e=document.getElementById(id);if(e)e.textContent=v;}
  if(!G)return;
  el('s-dia',G.dia+' / 10');
  el('s-pts',Math.round(G.res?G.res.reputacao:50)+' / 100');
  var pressao=G.res?Math.max(0,100-G.res.equipe):0;
  el('s-pressao-hdr',Math.round(pressao)+' / 100');
  var lp=document.getElementById('s-perdidos');if(lp){lp.textContent=G.perdidos;lp.className='hpill-val'+(G.perdidos>=3?' danger':G.perdidos>=1?' warn':'');}
  var bf=document.getElementById('badge-fase');if(bf)bf.textContent='Dia '+G.dia+(G.dia>=7?' 🔴':G.dia>=4?' ⚠️':'');
  var fl=document.getElementById('fila-lbl');if(fl)fl.textContent='Fila de Atendimento'+(G.dia>=4?' — com timer':'');
  var pf=document.getElementById('pressao-fill-strip');if(pf){pf.style.width=Math.round(pressao)+'%';pf.style.background=pressao>70?'#ef4444':pressao>40?'#f59e0b':'#22c55e';}
  var pv=document.getElementById('pressao-val-strip');if(pv)pv.textContent=Math.round(pressao)+'%';
};

// Painel do dia (tela entre o fim de um dia e o próximo atendimento).
function atualizarDash(){
  if(!G||!G.res)return;
  var r=G.res,d=G.dia||1;
  function el(id,v){var e=document.getElementById(id);if(e)e.textContent=v;}
  var titulos=['Um novo dia começa no abrigo.','A fila cresce. Novas histórias chegam.','Recursos escassos, demandas crescentes.','Casos urgentes — timers ativados!','A pressão aumenta. Mantenha o foco.','Fase crítica — cada vaga conta.','Os últimos dias. Seu legado está em jogo.'];
  var dicas=['Priorize os casos mais vulneráveis e mantenha seus recursos equilibrados. Cada decisão importa!','Casos críticos têm timer a partir do Dia 4. Decida rapidamente!','Mantenha sua reputação alta para garantir doações e parcerias.','Upgrades a cada 2 dias — escolha melhorias estratégicas.','Encaminhar casos críticos pode custar vidas. Use com cautela.'];
  var quotes=['A empatia é o primeiro passo para transformar realidades.','Cada pessoa que passa pela fronteira carrega uma história de resistência.','Gerir com humanidade é também um ato político.','A dignidade humana não tem fronteiras.'];
  var pressao=Math.max(0,100-r.equipe);
  var nF=fila.length;
  el('dash-dia-num',d);
  el('d-tag','INFORMAÇÕES DO DIA · DIA '+d+' / 10');
  el('d-titulo',titulos[Math.min(d-1,titulos.length-1)]);
  el('d-sub',d===1?'Novas histórias, novos desafios.':d>=8?'O abrigo chega à reta final.':'Continue tomando boas decisões.');
  el('d-orc','R$ '+Math.round(r.orcamento*100).toLocaleString('pt-BR'));
  el('d-vagas',Math.round(r.abrigo)+' / 100');
  el('d-rep',Math.round(r.reputacao)+' / 100');
  el('d-pressao',Math.round(pressao)+' / 100');
  el('d-fila-num',nF);
  el('d-fila-sub','Existem '+nF+' pessoa'+(nF!==1?'s':'')+' aguardando atendimento. Analise cada caso com atenção.');
  el('d-dica',dicas[d%dicas.length]);
  el('d-quote',quotes[d%quotes.length]);
  var recs=[['dr-orc',r.orcamento,'#16a34a','dr-orc-val','R$ '+Math.round(r.orcamento*100).toLocaleString('pt-BR')+' / R$ 10.000'],['dr-ab',r.abrigo,'#2563eb','dr-ab-val',Math.round(r.abrigo)+' / 100'],['dr-eq',r.equipe,'#d97706','dr-eq-val',Math.round(r.equipe)+' / 100'],['dr-rep',r.reputacao,'#7c3aed','dr-rep-val',Math.round(r.reputacao)+' / 100']];
  recs.forEach(function(x){var f=document.getElementById(x[0]);if(f){f.style.width=Math.round(x[1])+'%';f.style.background=x[1]<20?'#dc2626':x[1]<40?'#f59e0b':x[2];}el(x[3],x[4]);});
  var dpf=document.getElementById('dr-pressao');if(dpf){dpf.style.width=Math.round(pressao)+'%';dpf.style.background=pressao>70?'#dc2626':pressao>40?'#f59e0b':'#22c55e';}
  var bu=document.getElementById('d-btn-upg');if(bu)bu.style.display=(G.dia%2===0&&G.dia>1)?'flex':'none';
}

function mostrarEl(id,d){var e=document.getElementById(id);if(e)e.style.display=d||'flex';}
function ocultarEl(id){var e=document.getElementById(id);if(e)e.style.display='none';}
// Navegação entre as três telas: menu, painel do dia e balcão de atendimento.
function irParaDash(){ocultarEl('tela-caso');ocultarEl('fila-strip');ocultarEl('info-strip');ocultarEl('acoes');mostrarEl('tela-dash','grid');mostrarEl('hdr');atualizarDash();atualizarHUD();}
function irParaCasos(){ocultarEl('tela-dash');mostrarEl('fila-strip','block');mostrarEl('info-strip');mostrarEl('tela-caso','grid');mostrarEl('acoes','block');mostrarEl('hdr');renderFila();renderDetalhe();renderCombo();atualizarProgresso();setTimeout(iniciarTimers,300);}
function irParaMenu(){['hdr','tela-dash','tela-caso','fila-strip','info-strip','acoes'].forEach(ocultarEl);document.getElementById('tela-menu').classList.remove('off');verificarSave();}

// Estado inicial: dia 1 de 10, orçamento/vagas/equipe em 100% e reputação em 80%.
function iniciarJogoReal(){G={dia:1,maxDia:10,res:{orcamento:100,abrigo:100,equipe:100,reputacao:80},acolhidos:0,perdidos:0,encaminhados:0,pts:0,combo:0,maxCombo:0,critSalvos:0,_wOrc:false,_wAbr:false,_wEq:false,_wRep:false,desconto:1,difBase:1,encSalvo:false,assistBonus:false,bonusPts:0,shieldLegal:false,semDesgaste:false,upgrades:[],decisoesConsecutivas:0,gameOver:false};G.difBase=OPTS.dificuldade==='facil'?0.7:OPTS.dificuldade==='dificil'?1.4:1.0;G.desconto=G.difBase;Object.assign(G,novoEstadoHist());sel=null;fila=[];clearAllTimers();gerarFila();desabilitarBtns();var bn=document.getElementById('btn-next');if(bn)bn.disabled=true;renderCombo();salvarJogo();irParaDash();}
iniciarJogo=iniciarJogoReal;

// Fim do dia: só avança com a fila vazia. Nos dias pares, antes de avançar,
// o jogador escolhe uma melhoria.
proximoDia=function(){clearAllTimers();if(fila.filter(function(p){return p.vivo;}).length>0)return;somDia();if(G.dia%2===0){mostrarUpgrade();return;}avancarDiaInterno();};
// Novo dia: desgaste natural da equipe (-4 a +1) e das vagas (-3), avisos
// dos dias 4 e 7, nova fila, salvamento automático, cena da história do dia
// e, depois dela, 45% de chance de um evento de crise.
function avancarDiaInterno(){G.dia++;G.semDesgaste=false;if(G.dia>G.maxDia){encerrarJogoV14();return;}G.res.equipe=Math.min(100,Math.max(0,G.res.equipe-4+Math.floor(Math.random()*6)));G.res.abrigo=Math.max(0,G.res.abrigo-3);if(G.dia===4)showBanner('⚠️ DIA 4 — Timers ativos nos casos críticos!');if(G.dia===7)showBanner('🔴 FASE CRÍTICA — Alta demanda e recursos escassos!');gerarFila();sel=null;desabilitarBtns();var bn=document.getElementById('btn-next');if(bn)bn.disabled=true;atualizarHUD();checarColapso();salvarJogo();irParaDash();setTimeout(function(){var depois=function(){if(Math.random()<.45)mostrarEvento(EVENTOS[Math.floor(Math.random()*EVENTOS.length)]);};var c=CENAS[G.dia];if(c)mostrarCena(c,depois);else depois();},400);}
avancarDia=avancarDiaInterno;

mostrarUpgrade=function(){var pool=[].concat(UPGRADES).sort(function(){return Math.random()-.5;}).slice(0,3);document.getElementById('upg-sub').textContent='Dia '+G.dia+' concluído! '+G.acolhidos+' pessoas acolhidas. Escolha um recurso:';var grid=document.getElementById('upg-grid');grid.innerHTML='';pool.forEach(function(u){var d=document.createElement('div');d.className='upg-card';d.innerHTML='<div class="upg-icon">'+u.icon+'</div><div class="upg-name">'+u.nome+'</div><div class="upg-desc">'+u.desc+'</div>';d.onclick=function(){u.apply(G);G.upgrades.push(u.nome);fecharOv('ov-upgrade');somUpgrade();notif('Recurso: '+u.nome+'!','good');avancarDiaInterno();};grid.appendChild(d);});abrirOv('ov-upgrade');};

/* ── FIM DE JOGO E NOTA ──
   O desempenho combina pontos e conduta:
     pct = min(1, pontos / máximo_esperado) × (0,55 + 0,45 × min(1, conduta/70))
   Notas: S ≥ 55% · A ≥ 40% · B ≥ 28% · C ≥ 18% · D abaixo disso.
   Também registra o recorde e apaga o save da partida encerrada. */
function encerrarJogoV14(col){col=col||false;clearAllTimers();var mx=CASOS.reduce(function(a,c){return a+c.pts;},0)*G.maxDia*.35;var pct=Math.min(1,G.pts/Math.max(1,mx*1.1))*(0.55+0.45*Math.min(1,(G.etica==null?50:G.etica)/70));var grade,titulo;if(pct>=.55){grade='S';titulo='Gestor Humanitário Exemplar';}else if(pct>=.40){grade='A';titulo='Coordenador Dedicado';}else if(pct>=.28){grade='B';titulo='Gestor em Desenvolvimento';}else if(pct>=.18){grade='C';titulo='Atuação Insuficiente';}else{grade='D';titulo='Sistema em Colapso';}salvarRecord(G.pts,grade,titulo,G.dia-1,G.acolhidos,G.perdidos,G.encaminhados);try{localStorage.removeItem('fronteira_save');}catch(e){}
  var v=!col&&G.perdidos<3&&G.pts>=80;
  var gC={S:'#d97706',A:'#16a34a',B:'#2563eb',C:'#d97706',D:'#dc2626'}[grade]||'#2563eb';
  var gBg={S:'#fffbeb',A:'#f0fdf4',B:'#eff6ff',C:'#fffbeb',D:'#fef2f2'}[grade]||'#eff6ff';
  var total=G.acolhidos+(G.encaminhados||0)+G.perdidos;
  var pFinal=Math.round(Math.max(0,100-G.res.equipe));
  var aval={S:'Gestão exemplar! Você equilibrou recursos e empatia com maestria, salvando praticamente todos os casos.',A:'Ótima gestão! Demonstrou compromisso humanitário na maioria dos casos.',B:'Sua gestão foi boa. Você conseguiu ajudar muitas pessoas, mas ainda há espaço para melhorias na distribuição dos recursos e na redução da pressão operacional.',C:'Gestão regular. Muitos casos poderiam ter sido atendidos com melhor planejamento de recursos.',D:'A gestão precisa melhorar significativamente. O sistema entrou em colapso por falta de planejamento.'};
  var refs=['Roraima concentra a maior rota de migração venezuelana do Brasil. Entre 2017 e 2023, mais de 700 mil venezuelanos entraram pelo estado.','A Lei 9.474/1997 garante refúgio a quem sofreu violação de direitos humanos.','Estudos de Martins et al. (2025) mostram que simulações de dilemas migratórios aumentam a empatia com populações vulneráveis.','Este jogo compartilha a premissa de Papers, Please: colocar o jogador na posição de quem decide sobre vidas reais.'];
  function s(id,v2){var e=document.getElementById(id);if(e)e.textContent=v2;}
  var rl=document.getElementById('fim-result-lbl');if(rl){rl.textContent=v?'PARABÉNS!':col?'COLAPSO':'MISSÃO ENCERRADA';rl.className='fim-result-title '+(v?'ok':col?'bad':'mid');}
  s('fim-result-sub',v?'Você completou os 10 dias de gestão do abrigo.':'A gestão foi encerrada antes do prazo.');
  var fc=document.getElementById('fim-circle');if(fc){fc.style.borderColor=gC;fc.style.background=gBg;}
  var fl=document.getElementById('fim-letter');if(fl){fl.textContent=grade;fl.style.color=gC;}
  s('fim-grade-title',titulo);
  s('fim-s-dias',(G.dia-1)+' / '+G.maxDia);
  s('fim-s-atendidos',total);
  s('fim-s-rep',Math.round(G.res.reputacao)+' / 100');
  s('fim-s-recursos','R$ '+Math.round(G.res.orcamento*100).toLocaleString('pt-BR'));
  s('fim-s-eventos',G.acolhidos+' acol. · '+(G.encaminhados||0)+' enc.');
  var sp=document.getElementById('fim-s-pressao');if(sp){sp.textContent=pFinal+' / 100';sp.style.color=pFinal>60?'#dc2626':pFinal>30?'#d97706':'#16a34a';}
  s('fim-ref',aval[grade]||aval['B']);
  s('fim-ref-edu',refs[Math.floor(Math.random()*refs.length)]);
  s('fim-pts',G.pts+' pts');s('fim-grade','Nota '+grade);
  abrirOv('ov-fim');
}
encerrarJogo=function(col){encerrarJogoV14(col);};

// Botões do menu inicial.
function menuJogar(){somMenu();document.getElementById('tela-menu').classList.add('off');mostrarCena(CENA_PROLOGO,function(){abrirOv('ov-tut');});}
function menuContinuar(){var save=carregarJogo();if(!save||!save.G)return;G=Object.assign(novoEstadoHist(),save.G);sel=null;fila=[];timers={};document.getElementById('tela-menu').classList.add('off');gerarFila();atualizarHUD();desabilitarBtns();var bn=document.getElementById('btn-next');if(bn)bn.disabled=true;notif('Jogo carregado — Dia '+G.dia,'good');irParaDash();}
function menuRecords(){renderRecords();abrirOv('ov-records');}
function menuOpcoes(){aplicarOpcoes();var t=document.getElementById('opt-som-cfg');if(t)t.className='opt-toggle'+(somOn?' on':'');abrirOv('ov-opcoes');}
function voltarMenuConfirm(){if(!confirm('Voltar ao menu? Progresso do dia não será salvo.'))return;clearAllTimers();salvarJogo();irParaMenu();}
voltarMenu=voltarMenuConfirm;
function abrirMenu(){irParaMenu();}

// Ao abrir a página: carrega opções, verifica se há partida salva e mostra o menu.
window.onload=function(){carregarOpcoes();verificarSave();['hdr','tela-dash','fila-strip','info-strip','tela-caso','acoes'].forEach(function(id){var e=document.getElementById(id);if(e)e.style.display='none';});document.getElementById('tela-menu').classList.remove('off');};

