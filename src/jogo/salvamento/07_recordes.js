// ── RECORDS ───────────────────────────────────────────────────
// Guarda as 5 melhores pontuações (chave "fronteira_records").
function salvarRecord(pts,grade,titulo,dias,acolhidos,perdidos,encaminhados=0){
  try{
    const raw=localStorage.getItem('fronteira_records');
    let records=raw?JSON.parse(raw):[];
    records.push({pts,grade,titulo,dias,acolhidos,perdidos,encaminhados,data:Date.now()});
    records.sort((a,b)=>b.pts-a.pts);
    records=records.slice(0,5);
    localStorage.setItem('fronteira_records',JSON.stringify(records));
  }catch(e){}
}

function carregarRecords(){
  try{
    const raw=localStorage.getItem('fronteira_records');
    return raw?JSON.parse(raw):[];
  }catch(e){return [];}
}

function limparRecords(){
  if(confirm('Apagar todos os recordes?')){
    localStorage.removeItem('fronteira_records');
    renderRecords();
    notif('Recordes apagados.','ok');
  }
}

function renderRecords(){
  const records=carregarRecords();
  const el=document.getElementById('records-list');
  if(records.length===0){
    el.innerHTML='<div class="no-records" style="text-align:center;padding:24px;color:var(--muted);">Nenhum recorde ainda.<br>Complete uma partida para aparecer aqui!</div>';
    return;
  }
  const rankIcons=['🥇','🥈','🥉','4º','5º'];
  const rankCls=['gold','silver','bronze','',''];
  const gradeColors={S:'#c8940a',A:'#1a6e3a',B:'#1a4a8a',C:'#7a5a1a',D:'#8a2020'};
  el.innerHTML=records.map((r,i)=>{
    const encaminhados=(r.encaminhados||0);
    const total=r.acolhidos+r.perdidos+encaminhados;
    const pctAcolhidos=total>0?Math.round(r.acolhidos/total*100):0;
    const data=new Date(r.data).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit',year:'2-digit'});
    const cor=gradeColors[r.grade]||'#888';
    return `<div style="display:flex;align-items:center;gap:12px;padding:12px;border-bottom:1px solid #e2e8f0;${i===0?'background:rgba(200,148,10,.08);border-radius:8px;':''}">
      <div style="font-size:22px;width:32px;text-align:center;">${rankIcons[i]}</div>
      <div style="flex:1;">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;">
          <span style="font-size:18px;font-weight:700;color:${cor}">${r.grade}</span>
          <span style="font-size:13px;font-weight:600;">${r.pts.toLocaleString('pt-BR')} pts</span>
          <span style="font-size:11px;color:var(--muted);background:#f1f5f9;padding:2px 8px;border-radius:4px;">${r.titulo}</span>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:4px;">
          <div style="font-size:10px;text-align:center;background:rgba(26,110,58,.15);border-radius:4px;padding:4px;">
            <div style="color:#4aaa70;font-size:13px;font-weight:700;">${r.acolhidos}</div>
            <div style="color:var(--muted);">acolhidos</div>
          </div>
          <div style="font-size:10px;text-align:center;background:rgba(180,40,40,.15);border-radius:4px;padding:4px;">
            <div style="color:#e06060;font-size:13px;font-weight:700;">${r.perdidos}</div>
            <div style="color:var(--muted);">perdidos</div>
          </div>
          <div style="font-size:10px;text-align:center;background:#f1f5f9;border-radius:4px;padding:4px;">
            <div style="color:#475569;font-size:13px;font-weight:700;">${encaminhados}</div>
            <div style="color:var(--muted);">encaminh.</div>
          </div>
          <div style="font-size:10px;text-align:center;background:rgba(30,80,160,.15);border-radius:4px;padding:4px;">
            <div style="color:#6090e0;font-size:13px;font-weight:700;">D${r.dias}</div>
            <div style="color:var(--muted);">${data}</div>
          </div>
        </div>
      </div>
    </div>`;
  }).join('');
}

