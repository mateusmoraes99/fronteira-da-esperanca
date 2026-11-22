// ── AVATAR VENEZUELANO (SVG local) ───────────────────────────
// Tons de pele latinos — predominantemente moreno/mulato/mestiço
const SK=['#C8956C','#B8784A','#D4A070','#C07848','#A86030','#E0B090','#C89060','#906040','#D4956A','#B87050'];
// Cabelos escuros predominantes (venezuelanos têm maioria de cabelos escuros)
const HR=['#0a0500','#1a0800','#2a1200','#3a1a00','#1a0a00','#0d0600','#251000','#160800'];
// Roupas: cores vibrantes latinoamericanas + roupas de viagem desgastadas
const SH_M=['#1a3a6a','#8b1a1a','#1a6a2a','#4a3a1a','#6a4a1a','#2a4a2a','#3a2a4a','#5a3a1a','#1a4a5a','#6a2a1a'];
const SH_F=['#c0392b','#8e44ad','#16a085','#d35400','#2980b9','#c0392b','#27ae60','#e74c3c','#8e44ad','#f39c12'];
// Acessórios de viagem
const BAGS=['mochila','sacola','sem'];
// Cidades venezuelanas de origem
const CIDADES=['Caracas','Maracaibo','Valencia','Barquisimeto','Mérida','Maracay','Barcelona','Maturín','Bolívar','Porlamar'];

// Gerador pseudoaleatório determinístico: a mesma semente (seed) sempre gera
// o mesmo número. Usado para que cada pessoa tenha sempre a mesma aparência,
// cidade de origem e ordem de declarações.
function rng(s,n){let x=Math.sin(s*9301+n*49297)*233280;return x-Math.floor(x);}

// Avatar da primeira versão (mantido por compatibilidade).
// O retrato exibido hoje é gerado por retrato() — ver bloco v18/v19.
function avatar(s,w,h){
  const sk = SK[Math.floor(rng(s,1)*SK.length)];
  const hr = HR[Math.floor(rng(s,2)*HR.length)];
  const fem = rng(s,4) > .45; // ligeiramente mais mulheres (contexto migratório)
  const sh = fem ? SH_F[Math.floor(rng(s,3)*SH_F.length)] : SH_M[Math.floor(rng(s,3)*SH_M.length)];
  const ec = '#3a2010'; // olhos castanhos (predominante em venezuelanos)
  const cx=50, hy=40;
  const cansado = rng(s,8) > .5; // expressão cansada de viagem

  // Cabelo feminino: varia entre liso longo, preso, curto
  const femHairStyle = Math.floor(rng(s,9)*3);
  let hair;
  if(fem){
    if(femHairStyle===0){
      // Liso longo
      hair=`<ellipse cx="${cx}" cy="${hy-10}" rx="24" ry="28" fill="${hr}"/>
      <rect x="${cx-24}" y="${hy-5}" width="9" height="45" rx="4" fill="${hr}"/>
      <rect x="${cx+15}" y="${hy-5}" width="9" height="45" rx="4" fill="${hr}"/>`;
    } else if(femHairStyle===1){
      // Preso (coque)
      hair=`<ellipse cx="${cx}" cy="${hy-14}" rx="23" ry="20" fill="${hr}"/>
      <ellipse cx="${cx}" cy="${hy-28}" rx="10" ry="8" fill="${hr}"/>
      <circle cx="${cx}" cy="${hy-34}" r="6" fill="${hr}"/>`;
    } else {
      // Curto ondulado
      hair=`<ellipse cx="${cx}" cy="${hy-10}" rx="24" ry="22" fill="${hr}"/>
      <ellipse cx="${cx-18}" cy="${hy-2}" rx="8" ry="6" fill="${hr}"/>
      <ellipse cx="${cx+18}" cy="${hy-2}" rx="8" ry="6" fill="${hr}"/>`;
    }
  } else {
    const mHairStyle = Math.floor(rng(s,9)*3);
    if(mHairStyle===0){
      // Curto liso
      hair=`<ellipse cx="${cx}" cy="${hy-14}" rx="22" ry="17" fill="${hr}"/>`;
    } else if(mHairStyle===1){
      // Raspado nas laterais
      hair=`<ellipse cx="${cx}" cy="${hy-16}" rx="18" ry="14" fill="${hr}"/>
      <rect x="${cx-22}" y="${hy-20}" width="6" height="12" rx="3" fill="${hr}" opacity=".4"/>
      <rect x="${cx+16}" y="${hy-20}" width="6" height="12" rx="3" fill="${hr}" opacity=".4"/>`;
    } else {
      // Ondulado com volume
      hair=`<ellipse cx="${cx}" cy="${hy-12}" rx="23" ry="19" fill="${hr}"/>
      <ellipse cx="${cx-14}" cy="${hy-14}" rx="10" ry="8" fill="${hr}"/>
      <ellipse cx="${cx+14}" cy="${hy-14}" rx="10" ry="8" fill="${hr}"/>`;
    }
  }

  // Barba fina (homens, 40% chance)
  const barba = !fem && rng(s,5) > .6
    ? `<ellipse cx="${cx}" cy="${hy+14}" rx="13" ry="7" fill="${hr}" opacity=".5"/>
       <ellipse cx="${cx-8}" cy="${hy+10}" rx="5" ry="4" fill="${hr}" opacity=".4"/>
       <ellipse cx="${cx+8}" cy="${hy+10}" rx="5" ry="4" fill="${hr}" opacity=".4"/>` : '';

  // Bigode (homens, 25% chance)  
  const bigode = !fem && rng(s,6) > .75
    ? `<ellipse cx="${cx}" cy="${hy+8}" rx="9" ry="3.5" fill="${hr}" opacity=".6"/>` : '';

  // Expressão: boca cansada ou neutra
  const boca = cansado
    ? `<path d="M${cx-5} ${hy+14} Q${cx} ${hy+13} ${cx+5} ${hy+14}" stroke="#5a3020" stroke-width="1.5" fill="none" opacity=".7"/>`
    : `<path d="M${cx-5} ${hy+14} Q${cx} ${hy+17} ${cx+5} ${hy+14}" stroke="#5a3020" stroke-width="1.5" fill="none" opacity=".6"/>`;

  // Sobrancelhas expressivas
  const sobrancelha = cansado
    ? `<path d="M${cx-13} ${hy-10} Q${cx-9} ${hy-13} ${cx-5} ${hy-10}" stroke="${hr}" stroke-width="2" fill="none"/>
       <path d="M${cx+5} ${hy-10} Q${cx+9} ${hy-13} ${cx+13} ${hy-10}" stroke="${hr}" stroke-width="2" fill="none"/>`
    : `<path d="M${cx-13} ${hy-11} Q${cx-9} ${hy-14} ${cx-5} ${hy-11}" stroke="${hr}" stroke-width="1.8" fill="none"/>
       <path d="M${cx+5} ${hy-11} Q${cx+9} ${hy-14} ${cx+13} ${hy-11}" stroke="${hr}" stroke-width="1.8" fill="none"/>`;

  // Roupa: camisa com detalhe de botões ou blusa
  const roupa = fem
    ? `<ellipse cx="${cx}" cy="${hy+30}" rx="21" ry="13" fill="${sh}"/>
       <rect x="${cx-21}" y="${hy+29}" width="42" height="55" rx="3" fill="${sh}"/>
       <ellipse cx="${cx-11}" cy="${hy+6}" rx="3.5" ry="6.5" fill="${sk}"/>
       <ellipse cx="${cx+11}" cy="${hy+6}" rx="3.5" ry="6.5" fill="${sk}"/>`
    : `<ellipse cx="${cx}" cy="${hy+30}" rx="21" ry="13" fill="${sh}"/>
       <rect x="${cx-21}" y="${hy+29}" width="42" height="55" rx="3" fill="${sh}"/>
       <line x1="${cx}" y1="${hy+29}" x2="${cx}" y2="140" stroke="rgba(255,255,255,.15)" stroke-width="1.5"/>
       <circle cx="${cx}" cy="${hy+34}" r="1.5" fill="rgba(255,255,255,.3)"/>
       <circle cx="${cx}" cy="${hy+42}" r="1.5" fill="rgba(255,255,255,.3)"/>
       <circle cx="${cx}" cy="${hy+50}" r="1.5" fill="rgba(255,255,255,.3)"/>
       <ellipse cx="${cx-11}" cy="${hy+6}" rx="3.5" ry="6.5" fill="${sk}"/>
       <ellipse cx="${cx+11}" cy="${hy+6}" rx="3.5" ry="6.5" fill="${sk}"/>`;

  // Mochila de viagem (60% chance — contexto migratório)
  const temMochila = rng(s,10) > .4;
  const mochila = temMochila
    ? `<rect x="${cx+14}" y="${hy+22}" width="14" height="22" rx="3" fill="#7a5a30" opacity=".9"/>
       <rect x="${cx+15}" y="${hy+23}" width="12" height="8" rx="2" fill="#8a6a40"/>
       <line x1="${cx+16}" y1="${hy+22}" x2="${cx+16}" y2="${hy+20}" stroke="#5a4020" stroke-width="2"/>
       <line x1="${cx+24}" y1="${hy+22}" x2="${cx+24}" y2="${hy+20}" stroke="#5a4020" stroke-width="2"/>`
    : '';

  // Mini bandeira da Venezuela no peito (sempre presente)
  const bandeira = `
    <rect x="${cx-7}" y="${hy+30}" width="14" height="10" rx="1" fill="#CF142B"/>
    <rect x="${cx-7}" y="${hy+33.3}" width="14" height="3.4" fill="#00247D"/>
    <rect x="${cx-7}" y="${hy+36.7}" width="14" height="3.3" fill="#F4C300"/>
  `;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 140" width="${w}" height="${h}">
    ${hair}
    <ellipse cx="${cx}" cy="${hy}" rx="22" ry="26" fill="${sk}"/>
    ${sobrancelha}
    <ellipse cx="${cx-9}" cy="${hy-2}" rx="4.5" ry="5" fill="white"/>
    <ellipse cx="${cx+9}" cy="${hy-2}" rx="4.5" ry="5" fill="white"/>
    <circle cx="${cx-9}" cy="${hy-2}" r="2.8" fill="${ec}"/>
    <circle cx="${cx+9}" cy="${hy-2}" r="2.8" fill="${ec}"/>
    <circle cx="${cx-8}" cy="${hy-3}" r=".9" fill="rgba(255,255,255,.8)"/>
    <circle cx="${cx+10}" cy="${hy-3}" r=".9" fill="rgba(255,255,255,.8)"/>
    ${boca}
    ${barba}
    ${bigode}
    <ellipse cx="${cx}" cy="${hy+19}" rx="9" ry="6" fill="${sk}"/>
    ${roupa}
    ${bandeira}
    ${mochila}
  </svg>`;

  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

// Cidade de origem baseada no seed
// Cidade venezuelana de origem, escolhida pela semente da pessoa.
function cidadeOrigem(seed) {
  const cidades = ['Caracas','Maracaibo','Valencia','Barquisimeto','Mérida','Maracay','Barcelona','Maturín','Ciudad Bolívar','Porlamar','Cumaná','San Cristóbal'];
  return cidades[Math.floor(rng(seed, 11) * cidades.length)];
}

