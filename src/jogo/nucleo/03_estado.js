// ── ESTADO DO JOGO ────────────────────────────────────────────
// G     → estado completo da partida (dia, recursos, pontos, contadores); é o que vai para o save
// sel   → pessoa atendida no balcão neste momento
// fila  → pessoas do dia (cada uma é uma cópia de CASOS com id, seed e vivo)
// timers→ contagens regressivas dos casos urgentes
let G={};let sel=null;let fila=[];let timers={};let pendConsequencia=null;

function iniciarJogo(){iniciarJogoReal();}

// Quantas pessoas chegam por dia: a demanda cresce ao longo da partida.
function tamanhoFila(){
  if(G.dia<=2)return 2;if(G.dia<=4)return 3;if(G.dia<=6)return 4;return 5+Math.floor(Math.random()*2);
}

// Monta a fila do dia: primeiro os casos fixos da história daquele dia,
// depois casos sorteados até completar o tamanho da fila.
// A partir do dia 4, casos críticos ficam "urgentes" (com cronômetro).
function gerarFila(){
  fila=[];
  const n=tamanhoFila();
  const forc=CASOS.filter(c=>c.soHist&&c.dia===G.dia);
  const rest=[...CASOS].filter(c=>!c.soHist).sort(()=>Math.random()-.5).slice(0,Math.max(0,n-forc.length));
  const pool=[...forc,...rest].sort(()=>Math.random()-.5);
  pool.forEach((c,i)=>{
    const seed=Math.floor(Math.random()*9999);
    const urgente=G.dia>=4&&c.prioridade==='critico';
    fila.push({...c,id:i,seed,vivo:true,urgente,nomeDisplay:c.nome_base});
  });
}

// Cronômetro de 30 s para casos urgentes. O tempo pausa quando há janela aberta
// ou o jogo está pausado. Se zerar, a pessoa é perdida (perderImigrante).
function iniciarTimers(){
  if(!OPTS.timer)return;
  fila.filter(p=>p.urgente&&p.vivo&&!timers[p.id]).forEach(p=>{
    let t=30;
    const el=document.getElementById('pt-'+p.id);
    if(el)el.textContent=t+'s';
    timers[p.id]=setInterval(()=>{
      if(pausado||document.querySelector('.ov:not(.off)')||document.getElementById('tela-caso').style.display==='none')return;
      t--;
      const e=document.getElementById('pt-'+p.id);
      if(e){e.textContent=t+'s';if(t<=5)e.style.background='rgba(200,0,0,.95)';}
      if(t<=5&&t>0)somTick();
      if(t<=0){clearInterval(timers[p.id]);delete timers[p.id];perderImigrante(p.id);}
    },1000);
  });
}
function clearAllTimers(){Object.values(timers).forEach(clearInterval);timers={};}
function clearTimer(id){if(timers[id]){clearInterval(timers[id]);delete timers[id];}}

