/* ═══════════════════════════════════════════════════════════════
   v18 · RETRATOS SEMIRREALISTAS (SVG procedural com sombreamento)
   Cada caso tem um perfil: gênero, idade, tom de pele, cabelo, roupa.
═══════════════════════════════════════════════════════════════ */
// Aparência fixa dos personagens: g (gênero), age (idade), pele (0 a 3),
// cabelo, roupa, acessórios e humor. Os outros casos usam perfilAuto(seed).
var PERFIL={
  "Família Pérez":{g:"m",age:34,pele:2,barba:"leve",roupa:"camisa",mochila:true,humor:"cansado",cabelo:"curto"},
  "Sr. Montoya":{g:"m",age:58,pele:1,oculos:true,roupa:"camisa",cabelo:"rarefeito"},
  "Jovens Ramírez":{g:"f",age:16,pele:2,cabelo:"longo",roupa:"moletom",humor:"cansado"},
  "Dra. Vásquez":{g:"f",age:41,pele:1,cabelo:"preso",roupa:"blusa"},
  "Sr. Gutiérrez":{g:"m",age:45,pele:2,bigode:true,cabelo:"curto",roupa:"camiseta"},
  "Família Flores":{g:"f",age:29,pele:2,cabelo:"longo",roupa:"blusa",humor:"cansado"},
  "Adolescente Torres":{g:"m",age:17,pele:3,cabelo:"curto",roupa:"moletom",humor:"assustado"},
  "Casal Hernández":{g:"f",age:50,pele:0,cabelo:"curto_f",roupa:"blusa"},
  "Sr. Pedraza":{g:"m",age:33,pele:3,barba:"cheia",cabelo:"curto",roupa:"camiseta"},
  "Sra. Mendoza":{g:"f",age:38,pele:2,cabelo:"preso",roupa:"blusa"},
  "Família Rivas":{g:"m",age:40,pele:1,cabelo:"lateral",roupa:"polo"},
  "Bebê Valentina":{g:"f",age:.3,pele:1,roupa:"manta",cabelo:"nenhum"},
  "Prof. Castillo":{g:"m",age:62,pele:0,oculos:true,cabelo:"rarefeito",roupa:"camisa"},
  "Grupo Artistas":{g:"m",age:25,pele:2,cabelo:"ondulado",roupa:"jaqueta",barba:"leve"},
  "Sra. Ochoa":{g:"f",age:44,pele:2,cabelo:"longo",roupa:"blusa",humor:"assustado"},
  "Família Suárez":{g:"f",age:32,pele:1,cabelo:"preso",roupa:"blusa",mochila:true,humor:"cansado"},
  "Sr. Bolivar":{g:"m",age:55,pele:1,oculos:true,cabelo:"lateral",roupa:"camisa",bigode:true},
  "Grupo Wayuu":{g:"f",age:68,pele:3,cabelo:"lenco",roupa:"manta_wayuu"},
  "Jovem Díaz":{g:"f",age:22,pele:1,cabelo:"longo",roupa:"moletom",mochila:true},
  "Eng. Salazar":{g:"m",age:36,pele:1,cabelo:"lateral",roupa:"polo",barba:"leve"},
  "Enf. Carolina Ruiz":{g:"f",age:31,pele:2,cabelo:"preso",roupa:"camiseta"},
  "Sra. Quintero":{g:"f",age:27,pele:2,cabelo:"longo",roupa:"blusa"},
  "Família Arias":{g:"m",age:39,pele:2,cabelo:"curto",roupa:"camiseta",barba:"leve"},
  "Rapazes do Contratante":{g:"m",age:22,pele:3,cabelo:"curto",roupa:"camiseta",humor:"assustado"},
  "Yusmary (15) e o “tio”":{g:"f",age:15,pele:2,cabelo:"longo",roupa:"moletom",humor:"assustado"}
};
var PELES=[
  {b:"#dcae8a",s:"#a8795a",h:"#efcdb0"},   /* clara */
  {b:"#c99169",s:"#946245",h:"#e0b08a"},   /* trigueira */
  {b:"#b27a54",s:"#7e4f32",h:"#cf9a72"},   /* morena */
  {b:"#8a5a3c",s:"#5a3622",h:"#a8754f"},   /* morena escura */
  {b:"#6a412b",s:"#40251a",h:"#855a40"}    /* negra */
];
var CABELOS=["#120a06","#1c110a","#2a1a10","#3a2515","#0d0806"];
var ROUPAS_M=["#4a5568","#3d4a3a","#5b4636","#2f3e55","#6b3a32","#55575c"];
var ROUPAS_F=["#7a3b4b","#3f5a6a","#5d4b6b","#8a6a3a","#3e6455","#6b4a3a"];

function hex2rgb(h){h=h.replace("#","");if(h.length===3)h=h[0]+h[0]+h[1]+h[1]+h[2]+h[2];return [parseInt(h.substr(0,2),16),parseInt(h.substr(2,2),16),parseInt(h.substr(4,2),16)];}
function mixHex(a,b,t){var x=hex2rgb(a),y=hex2rgb(b);return "#"+[0,1,2].map(function(i){var v=Math.round(x[i]+(y[i]-x[i])*t);return ("0"+v.toString(16)).slice(-2);}).join("");}
function perfilAuto(seed){
  var fem=rng(seed,4)>.45;
  return {g:fem?"f":"m",age:20+Math.floor(rng(seed,7)*40),pele:Math.floor(rng(seed,1)*4),cabelo:fem?(rng(seed,9)>.5?"longo":"preso"):"curto",roupa:"camiseta",mochila:rng(seed,10)>.4};
}

var _cacheRet={};
// Gera o retrato em SVG e guarda em cache como data URI.
function retrato(p,w,h){
  var key=p.nome_base+"|"+p.seed+"|"+w+"x"+h;
  if(_cacheRet[key])return _cacheRet[key];
  var uri="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(retratoSVG(p,w,h));
  _cacheRet[key]=uri;return uri;
}

// Desenha o rosto por partes: cabeça, olhos, nariz, boca, cabelo, barba e roupa.
function retratoSVG(p,w,h){
  var P=PERFIL[p.nome_base]||perfilAuto(p.seed),s=p.seed;
  function R(n){return rng(s,n+300);}
  var fem=P.g==="f",age=P.age,baby=age<2,kid=age<13&&!baby,teen=age>=13&&age<19;
  var sk=PELES[P.pele==null?2:P.pele];
  var cx=100;
  /* proporções do rosto */
  var W=fem?37:41,top=58,chin=160,eyeY=104,browY=92,noseY=130,mouthY=146;
  if(teen){W-=2;chin-=2;}
  if(kid){W=36;top=68;chin=160;eyeY=112;browY=101;noseY=135;mouthY=148;}
  if(baby){W=40;top=70;chin=164;eyeY=114;browY=104;noseY=138;mouthY=150;}
  W+=Math.round((R(1)-.5)*4);
  var Wj=W*(fem?.72:.84)*(age>55?1.02:1);
  var eyeScale=baby?1.2:kid?1.15:1;
  /* cores */
  var hairBase=CABELOS[Math.floor(R(2)*CABELOS.length)];
  var grey=Math.max(0,Math.min(1,(age-42)/28));
  var hairC=mixHex(hairBase,"#b8b4ae",grey*.85);
  var hairHi=mixHex(hairC,"#ffffff",.22),hairLo=mixHex(hairC,"#000000",.45);
  var irisPick=R(3);
  var iris=irisPick>.93?"#5f6b3a":irisPick>.82?"#7a5a2b":"#4a2b17";
  var lipC=fem?mixHex(sk.b,"#8a2f3a",.38):mixHex(sk.b,"#6a3028",.32);
  var cloth=(fem?ROUPAS_F:ROUPAS_M)[Math.floor(R(4)*6)];
  var humor=P.humor||(R(5)>.55?"cansado":"neutro");
  var bgPick=Math.floor(R(6)*3);
  var bg=[["#c9bfa8","#7d7461"],["#9fb0b8","#56656e"],["#cdb48f","#7b6446"]][bgPick];
  var gid_="g"+s;
  var d=[];
  /* defs */
  d.push('<defs>'
   +'<radialGradient id="bg" cx=".5" cy=".38" r=".85"><stop offset="0" stop-color="'+bg[0]+'"/><stop offset="1" stop-color="'+bg[1]+'"/></radialGradient>'
   +'<linearGradient id="skin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+sk.h+'"/><stop offset=".5" stop-color="'+sk.b+'"/><stop offset="1" stop-color="'+sk.s+'"/></linearGradient>'
   +'<radialGradient id="skinR" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="'+sk.h+'"/><stop offset=".55" stop-color="'+sk.b+'"/><stop offset="1" stop-color="'+sk.s+'"/></radialGradient>'
   +'<linearGradient id="neck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+mixHex(sk.s,"#000",.35)+'"/><stop offset=".4" stop-color="'+sk.s+'"/><stop offset="1" stop-color="'+sk.b+'"/></linearGradient>'
   +'<linearGradient id="hair" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+hairHi+'"/><stop offset=".45" stop-color="'+hairC+'"/><stop offset="1" stop-color="'+hairLo+'"/></linearGradient>'
   +'<linearGradient id="cl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+mixHex(cloth,"#fff",.16)+'"/><stop offset=".6" stop-color="'+cloth+'"/><stop offset="1" stop-color="'+mixHex(cloth,"#000",.4)+'"/></linearGradient>'
   +'<radialGradient id="iris" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="'+mixHex(iris,"#fff",.25)+'"/><stop offset=".7" stop-color="'+iris+'"/><stop offset="1" stop-color="'+mixHex(iris,"#000",.6)+'"/></radialGradient>'
   +'<linearGradient id="sc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2efe6"/><stop offset="1" stop-color="#cfc6b6"/></linearGradient>'
   +'<radialGradient id="vg" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".34"/></radialGradient>'
   +'<radialGradient id="bm2" cx=".5" cy=".5" r=".5"><stop offset=".55" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>'
   +'<filter id="b1" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2"/></filter>'
   +'<filter id="b2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4.5"/></filter>'
   +'<filter id="b05" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation=".55"/></filter>'
   +'<filter id="bgb" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="7"/></filter>'
   +'<filter id="stub" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.3" numOctaves="2" seed="'+(s%97)+'" result="t"/><feColorMatrix in="t" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  9 0 0 0 -3.9" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/><feGaussianBlur stdDeviation=".25"/></filter>'
   +'<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="'+(s%53)+'"/><feColorMatrix type="saturate" values="0"/></filter>'
   +'<mask id="bmask"><ellipse cx="100" cy="'+(chin-18)+'" rx="'+(W+6)+'" ry="38" fill="url(#bm2)"/></mask>'
   +'<clipPath id="headclip"><path d="'+headPath(cx,W,Wj,top,chin)+'"/></clipPath>'
   +'</defs>');
  /* fundo desfocado */
  d.push('<rect width="200" height="240" fill="url(#bg)"/>');
  d.push('<g filter="url(#bgb)" opacity=".55"><rect x="-10" y="30" width="60" height="150" fill="'+mixHex(bg[1],"#fff",.25)+'"/><rect x="150" y="10" width="70" height="120" fill="'+mixHex(bg[0],"#000",.18)+'"/><circle cx="160" cy="170" r="26" fill="'+mixHex(bg[0],"#fff",.3)+'"/></g>');
  /* cabelo de trás */
  d.push(cabeloTras(P,cx,W,top,hairC,hairLo));
  /* corpo e roupa */
  d.push(corpo(P,fem,age,baby,kid,cx,sk,cloth,R));
  /* pescoço */
  if(!baby){
    var nw=fem?15:18;if(kid)nw=13;
    d.push('<path d="M'+(cx-nw)+' 140 L'+(cx-nw-1)+' 188 Q'+cx+' 196 '+(cx+nw+1)+' 188 L'+(cx+nw)+' 140 Z" fill="url(#neck)"/>');
  }
  /* orelhas */
  var earY=eyeY+8,earW=baby?7:6;
  d.push('<ellipse cx="'+(cx-W-1)+'" cy="'+earY+'" rx="'+earW+'" ry="'+(baby?10:12)+'" fill="'+sk.s+'"/><ellipse cx="'+(cx+W+1)+'" cy="'+earY+'" rx="'+earW+'" ry="'+(baby?10:12)+'" fill="'+sk.s+'"/>');
  d.push('<ellipse cx="'+(cx-W-1)+'" cy="'+earY+'" rx="2.2" ry="6" fill="#000" opacity=".16"/><ellipse cx="'+(cx+W+1)+'" cy="'+earY+'" rx="2.2" ry="6" fill="#000" opacity=".16"/>');
  /* cabeça */
  d.push('<path d="'+headPath(cx,W,Wj,top,chin)+'" fill="url(#skinR)"/>');
  /* sombras e luzes na pele (recortadas na cabeça) */
  var sh=[];
  sh.push('<ellipse cx="'+(cx+W*.95)+'" cy="'+(eyeY+10)+'" rx="'+(W*.55)+'" ry="'+(chin-top)*.5+'" fill="'+sk.s+'" opacity=".55" filter="url(#b2)"/>');
  sh.push('<ellipse cx="'+cx+'" cy="'+(chin+4)+'" rx="'+(Wj+2)+'" ry="13" fill="'+mixHex(sk.s,"#000",.25)+'" opacity=".45" filter="url(#b1)"/>');
  sh.push('<ellipse cx="'+(cx-W*.35)+'" cy="'+(top+20)+'" rx="'+(W*.5)+'" ry="16" fill="'+sk.h+'" opacity=".55" filter="url(#b2)"/>');
  sh.push('<ellipse cx="'+(cx-W*.5)+'" cy="'+(noseY+2)+'" rx="10" ry="9" fill="#d0614a" opacity="'+(fem?.20:.14)+'" filter="url(#b1)"/>');
  sh.push('<ellipse cx="'+(cx+W*.5)+'" cy="'+(noseY+2)+'" rx="10" ry="9" fill="#d0614a" opacity="'+(fem?.17:.12)+'" filter="url(#b1)"/>');
  sh.push('<ellipse cx="'+(cx-18*eyeScale)+'" cy="'+eyeY+'" rx="15" ry="8" fill="'+mixHex(sk.s,"#000",.2)+'" opacity=".38" filter="url(#b1)"/>');
  sh.push('<ellipse cx="'+(cx+18*eyeScale)+'" cy="'+eyeY+'" rx="15" ry="8" fill="'+mixHex(sk.s,"#000",.2)+'" opacity=".42" filter="url(#b1)"/>');
  if(humor==="cansado"||age>45){
    sh.push('<ellipse cx="'+(cx-17*eyeScale)+'" cy="'+(eyeY+9)+'" rx="12" ry="3.4" fill="'+mixHex(sk.s,"#3a1a2a",.35)+'" opacity=".42" filter="url(#b1)"/>');
    sh.push('<ellipse cx="'+(cx+17*eyeScale)+'" cy="'+(eyeY+9)+'" rx="12" ry="3.4" fill="'+mixHex(sk.s,"#3a1a2a",.35)+'" opacity=".42" filter="url(#b1)"/>');
  }
  d.push('<g clip-path="url(#headclip)">'+sh.join("")+'</g>');
  /* nariz */
  d.push(nariz(cx,eyeY,noseY,sk,baby,kid));
  /* olhos */
  d.push(olho(cx-17*eyeScale,eyeY,eyeScale,sk,humor,-1,age)+olho(cx+17*eyeScale,eyeY,eyeScale,sk,humor,1,age));
  /* sobrancelhas */
  d.push(sobrancelhas(cx,browY,eyeScale,fem,hairC,humor,baby,age,R));
  /* boca */
  d.push(boca(cx,mouthY,fem,lipC,sk,humor,baby,kid));
  /* rugas */
  d.push(rugas(cx,W,eyeY,browY,noseY,mouthY,sk,age));
  /* barba */
  if(P.barba||P.bigode)d.push(barba(P,cx,W,Wj,chin,mouthY,hairC));
  /* cabelo da frente */
  d.push(cabeloFrente(P,cx,W,top,eyeY,hairC,hairHi,hairLo,age));
  /* óculos */
  if(P.oculos)d.push('<g fill="none" stroke="#1d1d1f" stroke-width="2.2" opacity=".9"><rect x="'+(cx-17*eyeScale-14)+'" y="'+(eyeY-9)+'" width="28" height="19" rx="7"/><rect x="'+(cx+17*eyeScale-14)+'" y="'+(eyeY-9)+'" width="28" height="19" rx="7"/><path d="M'+(cx-3)+' '+(eyeY-2)+' Q'+cx+' '+(eyeY-5)+' '+(cx+3)+' '+(eyeY-2)+'"/></g><g opacity=".14" fill="#fff"><rect x="'+(cx-17*eyeScale-12)+'" y="'+(eyeY-7)+'" width="12" height="7" rx="3"/><rect x="'+(cx+17*eyeScale-12)+'" y="'+(eyeY-7)+'" width="12" height="7" rx="3"/></g>');
  /* acabamento: textura, vinheta, tom */
  d.push('<rect width="200" height="240" filter="url(#grain)" opacity=".07" style="mix-blend-mode:multiply"/>');
  d.push('<rect width="200" height="240" fill="url(#vg)"/>');
  d.push('<rect width="200" height="240" fill="#f0c890" opacity=".05"/>');
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="22 36 156 187" width="'+w+'" height="'+h+'" preserveAspectRatio="xMidYMid slice">'+d.join("")+'</svg>';
}

function headPath(cx,W,Wj,top,chin){
  var L=cx-W,Rr=cx+W,cr=chin-6;
  return "M"+cx+" "+top
   +" C"+(cx+W*.78)+" "+top+" "+Rr+" "+(top+20)+" "+Rr+" "+(top+46)
   +" C"+Rr+" "+(top+86)+" "+(cx+Wj+11)+" "+(chin-12)+" "+(cx+Wj*.6)+" "+(cr+1)
   +" Q"+(cx+Wj*.3)+" "+(chin+2)+" "+cx+" "+chin
   +" Q"+(cx-Wj*.3)+" "+(chin+2)+" "+(cx-Wj*.62)+" "+(cr+1)
   +" C"+(cx-Wj-11)+" "+(chin-12)+" "+L+" "+(top+86)+" "+L+" "+(top+46)
   +" C"+L+" "+(top+20)+" "+(cx-W*.78)+" "+top+" "+cx+" "+top+" Z";
}

function corpo(P,fem,age,baby,kid,cx,sk,cloth,R){
  var o=[],r=P.roupa;
  if(baby){
    var bc=mixHex("#d9c7a0","#ffffff",.1);
    o.push('<path d="M10 240 Q18 188 70 178 Q100 172 130 178 Q182 188 190 240 Z" fill="'+bc+'"/>');
    o.push('<path d="M40 190 Q100 214 160 190 M30 205 Q100 232 170 205" stroke="#a9976f" stroke-width="2" fill="none" opacity=".6"/>');
    o.push('<path d="M10 240 Q18 188 70 178 Q100 172 130 178 Q182 188 190 240 Z" fill="#000" opacity=".08"/>');
    return o.join("");
  }
  var sw=kid?62:fem?72:82,y0=kid?190:182;
  var path='M'+(cx-sw-22)+' 240 L'+(cx-sw-18)+' 214 Q'+(cx-sw-6)+' 190 '+(cx-30)+' '+(y0-2)+' Q'+cx+' '+(y0+10)+' '+(cx+30)+' '+(y0-2)+' Q'+(cx+sw+6)+' 190 '+(cx+sw+18)+' 214 L'+(cx+sw+22)+' 240 Z';
  if(r==="manta_wayuu"){
    var m1="#c0392b",m2="#e8a317",m3="#2c5aa0";
    o.push('<path d="'+path+'" fill="'+m1+'"/>');
    o.push('<path d="'+path+'" fill="url(#cl)" opacity=".35"/>');
    for(var i=0;i<5;i++)o.push('<path d="M'+(cx-sw-10+i*6)+' '+(226+i*2)+' L'+(cx+sw+10-i*6)+' '+(226+i*2)+'" stroke="'+(i%2?m2:m3)+'" stroke-width="3" opacity=".9"/>');
    o.push('<path d="M'+(cx-22)+' '+(y0+6)+' Q'+cx+' '+(y0+24)+' '+(cx+22)+' '+(y0+6)+'" fill="'+m2+'" opacity=".9"/>');
  }else{
    o.push('<path d="'+path+'" fill="url(#cl)"/>');
    /* dobras */
    o.push('<path d="M'+(cx-sw*.55)+' 205 Q'+(cx-sw*.4)+' 222 '+(cx-sw*.5)+' 240" stroke="#000" stroke-width="3" opacity=".12" fill="none" filter="url(#b05)"/>');
    o.push('<path d="M'+(cx+sw*.5)+' 200 Q'+(cx+sw*.38)+' 222 '+(cx+sw*.46)+' 240" stroke="#000" stroke-width="3" opacity=".16" fill="none" filter="url(#b05)"/>');
    if(r==="camisa"||r==="polo"){
      o.push('<path d="M'+(cx-17)+' '+(y0-4)+' L'+(cx-4)+' '+(y0+22)+' L'+(cx-26)+' '+(y0+16)+' Z" fill="'+mixHex(cloth,"#fff",.2)+'"/>');
      o.push('<path d="M'+(cx+17)+' '+(y0-4)+' L'+(cx+4)+' '+(y0+22)+' L'+(cx+26)+' '+(y0+16)+' Z" fill="'+mixHex(cloth,"#000",.1)+'"/>');
      if(r==="camisa"){o.push('<line x1="'+cx+'" y1="'+(y0+20)+'" x2="'+cx+'" y2="240" stroke="#000" stroke-width="1.2" opacity=".25"/>');for(var b=0;b<3;b++)o.push('<circle cx="'+cx+'" cy="'+(y0+32+b*14)+'" r="1.8" fill="#fff" opacity=".45"/>');}
      else o.push('<path d="M'+cx+' '+(y0+6)+' L'+cx+' '+(y0+26)+'" stroke="#000" stroke-width="1.2" opacity=".25"/>');
    }else if(r==="moletom"){
      o.push('<path d="M'+(cx-30)+' '+(y0-6)+' Q'+cx+' '+(y0-22)+' '+(cx+30)+' '+(y0-6)+' Q'+(cx+20)+' '+(y0+16)+' '+cx+' '+(y0+20)+' Q'+(cx-20)+' '+(y0+16)+' '+(cx-30)+' '+(y0-6)+' Z" fill="'+mixHex(cloth,"#000",.28)+'"/>');
      o.push('<line x1="'+(cx-8)+'" y1="'+(y0+14)+'" x2="'+(cx-9)+'" y2="'+(y0+36)+'" stroke="#e9e5da" stroke-width="1.6" opacity=".8"/><line x1="'+(cx+8)+'" y1="'+(y0+14)+'" x2="'+(cx+9)+'" y2="'+(y0+36)+'" stroke="#e9e5da" stroke-width="1.6" opacity=".8"/>');
    }else if(r==="jaqueta"){
      o.push('<path d="M'+(cx-26)+' '+(y0-4)+' L'+(cx-8)+' 240 L'+(cx+8)+' 240 L'+(cx+26)+' '+(y0-4)+' Q'+cx+' '+(y0+14)+' '+(cx-26)+' '+(y0-4)+' Z" fill="'+mixHex("#d8d2c4","#000",.1)+'"/>');
      o.push('<line x1="'+cx+'" y1="'+(y0+10)+'" x2="'+cx+'" y2="240" stroke="#222" stroke-width="2" opacity=".7"/>');
    }else if(r==="manta"){
    }else{ /* camiseta / blusa: decote redondo */
      o.push('<path d="M'+(cx-24)+' '+(y0-4)+' Q'+cx+' '+(y0+(fem?22:16))+' '+(cx+24)+' '+(y0-4)+' Q'+cx+' '+(y0+6)+' '+(cx-24)+' '+(y0-4)+' Z" fill="'+mixHex(sk.s,"#000",.1)+'"/>');
      o.push('<path d="M'+(cx-24)+' '+(y0-4)+' Q'+cx+' '+(y0+(fem?22:16))+' '+(cx+24)+' '+(y0-4)+'" stroke="'+mixHex(cloth,"#000",.4)+'" stroke-width="2.5" fill="none"/>');
    }
  }
  if(P.mochila){
    o.push('<path d="M'+(cx-sw*.62)+' 200 Q'+(cx-sw*.5)+' 222 '+(cx-sw*.56)+' 240" stroke="#2a2118" stroke-width="9" fill="none" opacity=".9"/>');
    o.push('<path d="M'+(cx+sw*.62)+' 200 Q'+(cx+sw*.5)+' 222 '+(cx+sw*.56)+' 240" stroke="#2a2118" stroke-width="9" fill="none" opacity=".9"/>');
  }
  return o.join("");
}

function nariz(cx,eyeY,noseY,sk,baby,kid){
  var o=[],sc=baby?.65:kid?.82:1;
  var dk=mixHex(sk.s,"#000",.3);
  o.push('<path d="M'+(cx-5)+' '+(eyeY+4)+' Q'+(cx-8)+' '+(noseY-12)+' '+(cx-9*sc)+' '+(noseY-3)+'" stroke="'+dk+'" stroke-width="3.4" fill="none" opacity=".22" filter="url(#b1)"/>');
  o.push('<path d="M'+(cx+5)+' '+(eyeY+4)+' Q'+(cx+8)+' '+(noseY-12)+' '+(cx+9*sc)+' '+(noseY-3)+'" stroke="'+dk+'" stroke-width="3.6" fill="none" opacity=".3" filter="url(#b1)"/>');
  o.push('<path d="M'+cx+' '+(eyeY+8)+' L'+cx+' '+(noseY-8)+'" stroke="'+sk.h+'" stroke-width="3" opacity=".42" filter="url(#b1)"/>');
  o.push('<ellipse cx="'+cx+'" cy="'+(noseY-3)+'" rx="'+(6*sc)+'" ry="'+(5*sc)+'" fill="'+sk.h+'" opacity=".5" filter="url(#b1)"/>');
  o.push('<ellipse cx="'+(cx-7*sc)+'" cy="'+(noseY+0.5)+'" rx="'+(5*sc)+'" ry="'+(4*sc)+'" fill="'+sk.s+'" opacity=".45" filter="url(#b05)"/><ellipse cx="'+(cx+7*sc)+'" cy="'+(noseY+0.5)+'" rx="'+(5*sc)+'" ry="'+(4*sc)+'" fill="'+sk.s+'" opacity=".5" filter="url(#b05)"/>');
  o.push('<ellipse cx="'+(cx-3.6*sc)+'" cy="'+(noseY+2.6)+'" rx="'+(2.5*sc)+'" ry="1.5" fill="#1d0c06" opacity=".72"/><ellipse cx="'+(cx+3.6*sc)+'" cy="'+(noseY+2.6)+'" rx="'+(2.5*sc)+'" ry="1.5" fill="#1d0c06" opacity=".72"/>');
  o.push('<ellipse cx="'+cx+'" cy="'+(noseY+9)+'" rx="'+(8*sc)+'" ry="2.6" fill="#000" opacity=".22" filter="url(#b1)"/>');
  return o.join("");
}

function olho(x,y,sc,sk,humor,side,age){
  var o=[],w=8.6*sc,hh=(humor==="cansado"?4.0:4.7)*sc;
  var shape='M'+(x-w)+' '+y+' Q'+(x-w*.4)+' '+(y-hh*1.4)+' '+x+' '+(y-hh*1.35)+' Q'+(x+w*.6)+' '+(y-hh*1.2)+' '+(x+w)+' '+(y+.4*side)+' Q'+(x+w*.35)+' '+(y+hh*.95)+' '+(x-w*.2)+' '+(y+hh*.9)+' Q'+(x-w*.7)+' '+(y+hh*.6)+' '+(x-w)+' '+y+' Z';
  var id="e"+(side>0?"r":"l");
  o.push('<clipPath id="'+id+'"><path d="'+shape+'"/></clipPath>');
  o.push('<path d="'+shape+'" fill="url(#sc)"/>');
  var ix=x+(side*0.3),ir=3.9*sc;
  o.push('<g clip-path="url(#'+id+')">'
    +'<circle cx="'+ix+'" cy="'+(y-.2)+'" r="'+ir+'" fill="url(#iris)"/>'
    +'<circle cx="'+ix+'" cy="'+(y-.2)+'" r="'+(ir*.42)+'" fill="#0a0504"/>'
    +'<circle cx="'+(ix-ir*.38)+'" cy="'+(y-ir*.42)+'" r="'+(ir*.26)+'" fill="#fff" opacity=".92"/>'
    +'<ellipse cx="'+x+'" cy="'+(y-hh*.9)+'" rx="'+(w*1.1)+'" ry="'+(hh*.8)+'" fill="#000" opacity=".33" filter="url(#b05)"/>'
    +'</g>');
  o.push('<path d="M'+(x-w)+' '+y+' Q'+(x-w*.4)+' '+(y-hh*1.4)+' '+x+' '+(y-hh*1.35)+' Q'+(x+w*.6)+' '+(y-hh*1.2)+' '+(x+w)+' '+(y+.4*side)+'" stroke="#150a06" stroke-width="'+(1.9*sc)+'" fill="none" stroke-linecap="round"/>');
  o.push('<path d="M'+(x+w*side*.4)+' '+(y-hh*1.15)+' L'+(x+w*side*1.15)+' '+(y-hh*.3)+'" stroke="#150a06" stroke-width="1.5" opacity=".8" stroke-linecap="round"/>');
  o.push('<path d="M'+(x-w*.6)+' '+(y+hh*.7)+' Q'+x+' '+(y+hh*1.15)+' '+(x+w*.7)+' '+(y+hh*.6)+'" stroke="'+mixHex(sk.s,"#000",.25)+'" stroke-width=".9" fill="none" opacity=".55"/>');
  o.push('<path d="M'+(x-w*.8)+' '+(y-hh*1.75)+' Q'+x+' '+(y-hh*2.6)+' '+(x+w*.9)+' '+(y-hh*1.8)+'" stroke="'+mixHex(sk.s,"#000",.2)+'" stroke-width="1" fill="none" opacity=".45"/>');
  return o.join("");
}

function sobrancelhas(cx,by,sc,fem,hairC,humor,baby,age,R){
  var o=[],c=mixHex(hairC,"#000",.15),th=baby?1.2:fem?2.0:3.0,op=baby?.35:1;
  var inner=humor==="assustado"?-4:humor==="cansado"?-1.5:0;
  [-1,1].forEach(function(sd){
    var x0=cx+sd*7*sc,x1=cx+sd*28*sc,xm=cx+sd*17*sc;
    var yin=by+1+inner,yout=by+(fem?5:4)+Math.max(0,inner*-.2);
    var yarch=by-(fem?5.5:4.5)+(humor==="assustado"?-2:0);
    var p='M'+x0+' '+yin+' Q'+xm+' '+yarch+' '+x1+' '+yout;
    o.push('<path d="'+p+'" stroke="'+c+'" stroke-width="'+th+'" fill="none" stroke-linecap="round" opacity="'+(.9*op)+'" filter="url(#b05)"/>');
    o.push('<path d="'+p+'" stroke="'+c+'" stroke-width="'+(th*.5)+'" fill="none" stroke-linecap="round" opacity="'+op+'" transform="translate(0,-.8)"/>');
  });
  return o.join("");
}

function boca(cx,my,fem,lipC,sk,humor,baby,kid){
  var o=[],mw=baby?9:kid?11:fem?13:14,dn=humor==="cansado"?1.2:humor==="assustado"?.6:0;
  var up=mixHex(lipC,"#000",.12),lo=mixHex(lipC,"#fff",.08);
  var thick=(fem?1.25:1)*(baby?.8:1);
  o.push('<ellipse cx="'+cx+'" cy="'+(my+5)+'" rx="'+(mw*.75)+'" ry="4.5" fill="#000" opacity=".12" filter="url(#b1)"/>');
  o.push('<path d="M'+(cx-mw)+' '+(my+dn)+' Q'+(cx-mw*.45)+' '+(my-4.6*thick)+' '+cx+' '+(my-3.6*thick)+' Q'+(cx+mw*.45)+' '+(my-4.6*thick)+' '+(cx+mw)+' '+(my+dn)+' Q'+cx+' '+(my+1.2)+' '+(cx-mw)+' '+(my+dn)+' Z" fill="'+up+'"/>');
  o.push('<path d="M'+(cx-mw*.9)+' '+(my+dn+.3)+' Q'+cx+' '+(my+8.6*thick)+' '+(cx+mw*.9)+' '+(my+dn+.3)+' Q'+cx+' '+(my+1.8)+' '+(cx-mw*.9)+' '+(my+dn+.3)+' Z" fill="'+lo+'"/>');
  o.push('<ellipse cx="'+(cx-1)+'" cy="'+(my+4.6*thick)+'" rx="'+(mw*.32)+'" ry="1.2" fill="#fff" opacity=".22"/>');
  o.push('<path d="M'+(cx-mw)+' '+(my+dn)+' Q'+cx+' '+(my+2.2)+' '+(cx+mw)+' '+(my+dn)+'" stroke="#3a1612" stroke-width="1.3" fill="none" opacity=".85" stroke-linecap="round"/>');
  o.push('<path d="M'+(cx-mw-1.5)+' '+(my+dn-.6)+' q-1.5 1.2 -.2 2.6 M'+(cx+mw+1.5)+' '+(my+dn-.6)+' q1.5 1.2 .2 2.6" stroke="'+mixHex(sk.s,"#000",.35)+'" stroke-width="1" fill="none" opacity=".5"/>');
  return o.join("");
}

function rugas(cx,W,eyeY,browY,noseY,mouthY,sk,age){
  var o=[],k=Math.max(0,Math.min(1,(age-28)/38)),c=mixHex(sk.s,"#000",.35);
  if(age<13)return "";
  if(k>0){
    o.push('<path d="M'+(cx-11)+' '+(noseY-4)+' Q'+(cx-17)+' '+(mouthY-8)+' '+(cx-15)+' '+(mouthY+1)+'" stroke="'+c+'" stroke-width="1.6" fill="none" opacity="'+(.05+k*.26)+'" filter="url(#b05)"/>');
    o.push('<path d="M'+(cx+11)+' '+(noseY-4)+' Q'+(cx+17)+' '+(mouthY-8)+' '+(cx+15)+' '+(mouthY+1)+'" stroke="'+c+'" stroke-width="1.6" fill="none" opacity="'+(.05+k*.26)+'" filter="url(#b05)"/>');
  }
  if(k>.35){
    [-1,1].forEach(function(sd){for(var i=0;i<3;i++)o.push('<path d="M'+(cx+sd*(35-i*.5))+' '+(eyeY-2+i*3.4)+' L'+(cx+sd*(41))+' '+(eyeY-5+i*4.6)+'" stroke="'+c+'" stroke-width=".9" opacity="'+(.22*k+.08)+'"/>');});
  }
  if(k>.45){
    for(var j=0;j<3;j++)o.push('<path d="M'+(cx-20)+' '+(browY-11-j*5)+' Q'+cx+' '+(browY-14-j*5)+' '+(cx+20)+' '+(browY-11-j*5)+'" stroke="'+c+'" stroke-width="1" fill="none" opacity="'+(.08+k*.16)+'" filter="url(#b05)"/>');
  }
  return o.join("");
}

function barba(P,cx,W,Wj,chin,my,hc){
  var o=[],cheia=P.barba==="cheia",leve=P.barba==="leve";
  var col=mixHex(hc,"#000",.1);
  var jaw='M'+(cx-W+3)+' '+(my-26)+' C'+(cx-W-1)+' '+(chin-40)+' '+(cx-Wj-5)+' '+(chin-22)+' '+(cx-Wj*.62)+' '+(chin-4)+' Q'+cx+' '+(chin+8)+' '+(cx+Wj*.62)+' '+(chin-4)+' C'+(cx+Wj+5)+' '+(chin-22)+' '+(cx+W+1)+' '+(chin-40)+' '+(cx+W-3)+' '+(my-26)+' Q'+(cx+W*.5)+' '+(my-12)+' '+(cx+16)+' '+(my-8)+' Q'+cx+' '+(my-16)+' '+(cx-16)+' '+(my-8)+' Q'+(cx-W*.5)+' '+(my-12)+' '+(cx-W+3)+' '+(my-26)+' Z';
  if(P.barba){
    o.push('<g mask="url(#bmask)"><path d="'+jaw+'" fill="'+col+'" opacity="'+(cheia?.95:.62)+'" filter="url(#stub)"/></g>');
    if(cheia)o.push('<path d="'+jaw+'" fill="'+col+'" opacity=".35" filter="url(#b05)"/>');
  }
  if(P.bigode||P.barba){
    o.push('<path d="M'+(cx-16)+' '+(my-8)+' Q'+(cx-8)+' '+(my-14)+' '+cx+' '+(my-10)+' Q'+(cx+8)+' '+(my-14)+' '+(cx+16)+' '+(my-8)+' Q'+(cx+8)+' '+(my-6)+' '+cx+' '+(my-6.5)+' Q'+(cx-8)+' '+(my-6)+' '+(cx-16)+' '+(my-8)+' Z" fill="'+col+'" opacity="'+(P.bigode?.92:leve?.5:.85)+'" '+(P.bigode?'filter="url(#b05)"':'filter="url(#stub)"')+'/>');
  }
  return o.join("");
}

function cabeloTras(P,cx,W,top,hc,lo){
  var c=P.cabelo,o=[];
  if(c==="longo"){
    o.push('<path d="M'+(cx-W-6)+' 96 C'+(cx-W-14)+' 150 '+(cx-W-12)+' 200 '+(cx-W-4)+' 232 L'+(cx+W+4)+' 232 C'+(cx+W+12)+' 200 '+(cx+W+14)+' 150 '+(cx+W+6)+' 96 Z" fill="'+lo+'"/>');
    o.push('<path d="M'+(cx-W-6)+' 96 C'+(cx-W-14)+' 150 '+(cx-W-12)+' 200 '+(cx-W-4)+' 232" stroke="'+hc+'" stroke-width="5" fill="none" opacity=".6" filter="url(#b05)"/>');
  }else if(c==="preso"){
    o.push('<ellipse cx="'+cx+'" cy="'+(top-6)+'" rx="'+(W*.5)+'" ry="13" fill="'+lo+'"/><ellipse cx="'+cx+'" cy="'+(top-8)+'" rx="'+(W*.4)+'" ry="10" fill="'+hc+'" opacity=".9"/>');
  }else if(c==="curto_f"){
    o.push('<path d="M'+(cx-W-7)+' 90 C'+(cx-W-13)+' 128 '+(cx-W-8)+' 150 '+(cx-W+2)+' 156 Q'+cx+' 162 '+(cx+W-2)+' 156 C'+(cx+W+8)+' 150 '+(cx+W+13)+' 128 '+(cx+W+7)+' 90 Z" fill="'+hc+'"/>');
  }else if(c==="lenco"){
    o.push('<path d="M'+(cx-W-8)+' 86 C'+(cx-W-14)+' 130 '+(cx-W-6)+' 168 '+(cx-W+6)+' 178 L'+(cx+W-6)+' 178 C'+(cx+W+6)+' 168 '+(cx+W+14)+' 130 '+(cx+W+8)+' 86 Z" fill="#7d5a8a"/>');
  }
  return o.join("");
}

function cabeloFrente(P,cx,W,top,eyeY,hc,hi,lo,age){
  var c=P.cabelo,o=[];
  if(c==="nenhum"){
    o.push('<path d="M'+(cx-W-4)+' '+(eyeY-8)+' C'+(cx-W-6)+' '+(top-2)+' '+(cx-W*.5)+' '+(top-12)+' '+cx+' '+(top-12)+' C'+(cx+W*.5)+' '+(top-12)+' '+(cx+W+6)+' '+(top-2)+' '+(cx+W+4)+' '+(eyeY-8)+' C'+(cx+W*.6)+' '+(top+14)+' '+(cx-W*.6)+' '+(top+14)+' '+(cx-W-4)+' '+(eyeY-8)+' Z" fill="#e9dcb6"/>');
    o.push('<path d="M'+(cx-W-2)+' '+(eyeY-12)+' C'+(cx-W*.5)+' '+(top+16)+' '+(cx+W*.5)+' '+(top+16)+' '+(cx+W+2)+' '+(eyeY-12)+'" stroke="#b9a878" stroke-width="3" fill="none" opacity=".7"/>');
    o.push('<ellipse cx="'+(cx-W*.3)+'" cy="'+(top-2)+'" rx="'+(W*.4)+'" ry="6" fill="#fff" opacity=".3" filter="url(#b1)"/>');
    return o.join("");
  }
  var L=cx-W,Rr=cx+W,hl=top+((P.g==="m")?25:30);
  if(c==="lenco"){
    o.push('<path d="M'+(L-8)+' 90 C'+(L-6)+' 52 '+(cx-W*.5)+' '+(top-8)+' '+cx+' '+(top-8)+' C'+(cx+W*.5)+' '+(top-8)+' '+(Rr+6)+' 52 '+(Rr+8)+' 90 C'+(Rr-2)+' 82 '+(cx+W*.6)+' '+(hl-4)+' '+cx+' '+(hl-8)+' C'+(cx-W*.6)+' '+(hl-4)+' '+(L+2)+' 82 '+(L-8)+' 90 Z" fill="#7d5a8a"/>');
    o.push('<path d="M'+(L-6)+' 78 Q'+cx+' '+(hl-14)+' '+(Rr+6)+' 78" stroke="#e8a317" stroke-width="3" fill="none" opacity=".85"/>');
    o.push('<path d="M'+(L+6)+' 90 Q'+cx+' '+(hl-2)+' '+(Rr-6)+' 90" stroke="'+hc+'" stroke-width="3" fill="none" opacity=".35" filter="url(#b05)"/>');
    return o.join("");
  }
  if(c==="rarefeito"){
    o.push('<path d="M'+(L-1)+' '+(eyeY-6)+' C'+(L-4)+' '+(eyeY-26)+' '+(L+2)+' '+(eyeY-34)+' '+(L+7)+' '+(eyeY-34)+' C'+(L+3)+' '+(eyeY-18)+' '+(L+4)+' '+(eyeY-6)+' '+(L+4)+' '+(eyeY+8)+' Z" fill="'+hc+'" filter="url(#b05)"/>');
    o.push('<path d="M'+(Rr+1)+' '+(eyeY-6)+' C'+(Rr+4)+' '+(eyeY-26)+' '+(Rr-2)+' '+(eyeY-34)+' '+(Rr-7)+' '+(eyeY-34)+' C'+(Rr-3)+' '+(eyeY-18)+' '+(Rr-4)+' '+(eyeY-6)+' '+(Rr-4)+' '+(eyeY+8)+' Z" fill="'+hc+'" filter="url(#b05)"/>');
    o.push('<path d="M'+(cx-W*.55)+' '+(top+16)+' Q'+cx+' '+(top+2)+' '+(cx+W*.55)+' '+(top+16)+' Q'+cx+' '+(top+10)+' '+(cx-W*.55)+' '+(top+16)+' Z" fill="'+hc+'" opacity=".5" filter="url(#b05)"/>');
    o.push('<ellipse cx="'+(cx-W*.25)+'" cy="'+(top+14)+'" rx="'+(W*.35)+'" ry="9" fill="#fff" opacity=".2" filter="url(#b1)"/>');
    return o.join("");
  }
  var cap='M'+(L-3)+' 98 C'+(L-6)+' 60 '+(cx-W*.65)+' '+(top-9)+' '+cx+' '+(top-9)+' C'+(cx+W*.65)+' '+(top-9)+' '+(Rr+6)+' 60 '+(Rr+3)+' 98'
   +' C'+(Rr+1)+' 90 '+(Rr-3)+' 80 '+(cx+W*.62)+' '+(hl+2)
   +' C'+(cx+W*.4)+' '+(hl-8)+' '+(cx+W*.1)+' '+(hl-6)+' '+(cx-W*.12)+' '+(hl+2)
   +' C'+(cx-W*.4)+' '+(hl-8)+' '+(cx-W*.72)+' '+(hl-2)+' '+(L-1)+' 98 Z';
  if(c==="lateral"||c==="curto"||c==="longo"||c==="curto_f"||c==="preso"||c==="ondulado"||!c){
    if(c==="ondulado"){
      for(var i=0;i<9;i++){var a=Math.PI*(1.02+i*.12);o.push('<circle cx="'+(cx+Math.cos(a)*(W+2))+'" cy="'+(98+Math.sin(a)*(W+30))+'" r="'+(13+((i*7)%4))+'" fill="'+hc+'"/>');}
    }
    o.push('<path d="'+cap+'" fill="url(#hair)" filter="url(#b05)"/>');
    /* linha do cabelo suave */
    o.push('<path d="M'+(L+2)+' 96 C'+(cx-W*.7)+' '+(hl-1)+' '+(cx-W*.4)+' '+(hl-8)+' '+(cx-W*.12)+' '+(hl+2)+' C'+(cx+W*.1)+' '+(hl-6)+' '+(cx+W*.4)+' '+(hl-8)+' '+(Rr-2)+' 96" stroke="'+hc+'" stroke-width="3.2" fill="none" opacity=".55" filter="url(#b05)"/>');
    /* fios */
    o.push('<clipPath id="capc"><path d="'+cap+'"/></clipPath><g clip-path="url(#capc)">');
    var n=c==="ondulado"?14:11;
    for(var k=0;k<n;k++){
      var t=k/(n-1),x0=cx+(t-.5)*W*1.5,y0=hl-6+Math.abs(t-.5)*14;
      var x1=cx+(t-.5)*W*2.3,y1=top-4+Math.abs(t-.5)*30;
      o.push('<path d="M'+x0+' '+y0+' Q'+((x0+x1)/2+(t<.5?-3:3))+' '+((y0+y1)/2-6)+' '+x1+' '+y1+'" stroke="'+(k%3===0?hi:lo)+'" stroke-width=".9" fill="none" opacity="'+(k%3===0?.4:.28)+'"/>');
    }
    o.push('<ellipse cx="'+(cx-W*.3)+'" cy="'+(top+2)+'" rx="'+(W*.55)+'" ry="8" fill="#fff" opacity=".2" filter="url(#b1)"/></g>');
    if(c==="longo"||c==="curto_f"){
      o.push('<path d="M'+(L-3)+' 98 C'+(L-8)+' 130 '+(L-5)+' 160 '+(L-2)+' 176" stroke="'+hc+'" stroke-width="9" fill="none" opacity=".92" stroke-linecap="round"/>');
      o.push('<path d="M'+(Rr+3)+' 98 C'+(Rr+8)+' 130 '+(Rr+5)+' 160 '+(Rr+2)+' 176" stroke="'+hc+'" stroke-width="9" fill="none" opacity=".92" stroke-linecap="round"/>');
    }
  }
  return o.join("");
}

/* v19 · RETRATO EDITORIAL: ilustração semirrealista com proporções corretas, luz suave e poucos detalhes */
// Estilo de retrato usado no jogo (v19): ilustração semirrealista com luz suave.
function retratoEditorial(p,w,h){
  var P=PERFIL[p.nome_base]||perfilAuto(p.seed),s=p.seed;
  function R(n){return rng(s,n+900);}
  var fem=P.g==="f",age=P.age,baby=age<2,kid=age>=2&&age<13,teen=age>=13&&age<19;
  var sk=PELES[P.pele==null?2:P.pele];
  var skin=sk.b,skS=mixHex(sk.s,"#2a1208",.12),skH=mixHex(sk.h,"#ffffff",.12),skM=mixHex(sk.b,sk.s,.5);
  var hb=CABELOS[Math.floor(R(2)*CABELOS.length)];
  var hc=mixHex(hb,"#c9c4bc",Math.max(0,Math.min(1,(age-42)/28))*.9),hcL=mixHex(hc,"#ffffff",.22),hcD=mixHex(hc,"#000000",.35);
  var cl=(fem?ROUPAS_F:ROUPAS_M)[Math.floor(R(4)*6)],clD=mixHex(cl,"#000000",.3),clL=mixHex(cl,"#ffffff",.14);
  var bgs=[["#d9cdb4","#b7a98a"],["#b9c7cc","#8fa4ab"],["#cdb7a6","#a98f7b"],["#bcc5b0","#97a58a"]][Math.floor(R(6)*4)];
  var humor=P.humor||(R(5)>.55?"cansado":"neutro");
  var hs=P.cabelo,r=P.roupa;
  /* escala da cabeça por faixa etária */
  var sc=baby?1.12:kid?1.05:teen?1:1, cx=100;
  var HW=(baby?44:kid?40:fem?36:39), top=baby?60:58, chin=baby?166:kid?164:fem?167:169;
  var ey=baby?118:kid?116:teen?109:108, ex=baby?16:kid?15.5:17;
  var u='e'+(s%997);
  var d=[];
  d.push('<defs><linearGradient id="bg'+u+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+bgs[0]+'"/><stop offset="1" stop-color="'+bgs[1]+'"/></linearGradient>'
   +'<filter id="bl'+u+'"><feGaussianBlur stdDeviation="3.2"/></filter><filter id="bs'+u+'"><feGaussianBlur stdDeviation="1.2"/></filter>'
   +'<filter id="gr'+u+'"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="'+(s%50)+'"/><feColorMatrix type="matrix" values="0 0 0 0 .3 0 0 0 0 .25 0 0 0 0 .2 0 0 0 .12 0"/></filter>'
   +'<radialGradient id="vg'+u+'" cx=".5" cy=".42" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#1a1208" stop-opacity=".38"/></radialGradient></defs>');
  d.push('<rect width="200" height="240" fill="url(#bg'+u+')"/>');
  /* cabelo de trás */
  if(hs==="longo")d.push('<path d="M58 108 C48 150 50 196 46 232 L154 232 C150 196 152 150 142 108 Z" fill="'+hcD+'"/>');
  if(hs==="curto_f")d.push('<path d="M57 106 C50 138 54 160 62 168 L138 168 C146 160 150 138 143 106 Z" fill="'+hcD+'"/>');
  if(hs==="lenco")d.push('<path d="M54 100 C46 150 58 186 76 196 L124 196 C142 186 154 150 146 100 Z" fill="#6f5380"/>');
  /* tronco */
  var sw=kid||baby?58:fem?66:76, by=baby?190:196;
  if(baby){d.push('<path d="M14 240 C24 206 62 192 100 192 C138 192 176 206 186 240Z" fill="#e8dcbd"/><path d="M50 205 Q100 224 150 205" stroke="#c9b98f" stroke-width="3" fill="none"/>');}
  else{
    var bc=r==="manta_wayuu"?"#a8382b":cl;
    d.push('<path d="M'+(cx-sw-26)+' 240 C'+(cx-sw-22)+' 212 '+(cx-sw+8)+' 204 '+(cx-30)+' 198 L'+(cx+30)+' 198 C'+(cx+sw-8)+' 204 '+(cx+sw+22)+' 212 '+(cx+sw+26)+' 240Z" fill="'+bc+'"/>');
    d.push('<path d="M'+(cx+8)+' 200 C'+(cx+sw*.7)+' 204 '+(cx+sw+22)+' 214 '+(cx+sw+26)+' 240 L'+(cx+22)+' 240Z" fill="#000" opacity=".16"/>');
    d.push('<path d="M'+(cx-sw-26)+' 240 C'+(cx-sw-22)+' 214 '+(cx-sw+4)+' 206 '+(cx-sw*.5)+' 202 L'+(cx-sw*.5)+' 240Z" fill="#fff" opacity=".07"/>');
    if(r==="manta_wayuu"){d.push('<rect x="38" y="222" width="124" height="4" fill="#d89a1a"/><rect x="38" y="230" width="124" height="4" fill="#2c5aa0"/>');}
    if(r==="camisa"||r==="polo")d.push('<path d="M'+(cx-22)+' 196 L'+cx+' 222 L'+(cx-34)+' 214Z" fill="#ece7db"/><path d="M'+(cx+22)+' 196 L'+cx+' 222 L'+(cx+34)+' 214Z" fill="#d6d0c2"/>');
    if(r==="moletom")d.push('<path d="M'+(cx-34)+' 198 Q'+cx+' 176 '+(cx+34)+' 198 Q'+(cx+18)+' 216 '+cx+' 218 Q'+(cx-18)+' 216 '+(cx-34)+' 198Z" fill="'+clD+'"/><rect x="'+(cx-10)+'" y="212" width="2.4" height="24" rx="1.2" fill="#eee6d6"/><rect x="'+(cx+7)+'" y="212" width="2.4" height="24" rx="1.2" fill="#eee6d6"/>');
    if(r==="jaqueta")d.push('<path d="M'+(cx-28)+' 198 L'+(cx-6)+' 240 L'+(cx+6)+' 240 L'+(cx+28)+' 198 Q'+cx+' 212 '+(cx-28)+' 198Z" fill="#d8d1c1"/>');
    if(P.mochila)d.push('<path d="M'+(cx-sw*.62)+' 206 L'+(cx-sw*.62+9)+' 206 L'+(cx-sw*.62+14)+' 240 L'+(cx-sw*.62+2)+' 240Z" fill="#2a2118"/><path d="M'+(cx+sw*.62)+' 206 L'+(cx+sw*.62-9)+' 206 L'+(cx+sw*.62-14)+' 240 L'+(cx+sw*.62-2)+' 240Z" fill="#2a2118"/>');
    /* pescoço */
    d.push('<path d="M'+(cx-15)+' 150 L'+(cx+15)+' 150 C'+(cx+16)+' 176 '+(cx+22)+' 192 '+(cx+30)+' 200 L'+(cx-30)+' 200 C'+(cx-22)+' 192 '+(cx-16)+' 176 '+(cx-15)+' 150Z" fill="'+skM+'"/>');
    d.push('<path d="M'+(cx+2)+' 150 L'+(cx+15)+' 150 C'+(cx+16)+' 176 '+(cx+22)+' 192 '+(cx+30)+' 200 L'+(cx+6)+' 200Z" fill="'+skS+'" opacity=".55"/>');
    if(r==="camiseta"||r==="blusa"||!r)d.push('<path d="M'+(cx-30)+' 198 Q'+cx+' '+(fem?226:216)+' '+(cx+30)+' 198 Q'+cx+' 204 '+(cx-30)+' 198Z" fill="'+skM+'"/>');
  }
  /* sombra do queixo no pescoço */
  d.push('<ellipse cx="'+cx+'" cy="'+(chin+6)+'" rx="'+(HW*.62)+'" ry="9" fill="'+skS+'" opacity=".7" filter="url(#bl'+u+')"/>');
  /* orelhas */
  d.push('<ellipse cx="'+(cx-HW)+'" cy="'+(ey+6)+'" rx="6.4" ry="11" fill="'+skM+'"/><ellipse cx="'+(cx+HW)+'" cy="'+(ey+6)+'" rx="6.4" ry="11" fill="'+skS+'"/>');
  /* cabeça */
  var hp='M'+cx+' '+top+' C'+(cx+HW*.86)+' '+top+' '+(cx+HW+1)+' '+(top+30)+' '+(cx+HW)+' '+(ey+4)+' C'+(cx+HW-1)+' '+(ey+36)+' '+(cx+HW*.5)+' '+(chin-2)+' '+cx+' '+chin+' C'+(cx-HW*.5)+' '+(chin-2)+' '+(cx-HW+1)+' '+(ey+36)+' '+(cx-HW)+' '+(ey+4)+' C'+(cx-HW-1)+' '+(top+30)+' '+(cx-HW*.86)+' '+top+' '+cx+' '+top+'Z';
  d.push('<clipPath id="hp'+u+'"><path d="'+hp+'"/></clipPath><path d="'+hp+'" fill="'+skin+'"/>');
  d.push('<g clip-path="url(#hp'+u+')"><path d="M'+(cx+10)+' '+(top-4)+' C'+(cx+HW*1.4)+' '+(ey-20)+' '+(cx+HW*1.2)+' '+(chin-30)+' '+(cx+8)+' '+(chin+6)+' L'+(cx+HW+20)+' '+(chin+6)+' L'+(cx+HW+20)+' '+(top-4)+'Z" fill="'+skS+'" opacity=".5" filter="url(#bl'+u+')"/>'
   +'<ellipse cx="'+(cx-8)+'" cy="'+(top+22)+'" rx="22" ry="10" fill="'+skH+'" opacity=".5" filter="url(#bl'+u+')"/>'
   +'<ellipse cx="'+(cx-HW*.55)+'" cy="'+(ey+26)+'" rx="10" ry="8" fill="#d0675a" opacity="'+(fem?.2:.12)+'" filter="url(#bl'+u+')"/>'
   +'<ellipse cx="'+(cx+HW*.55)+'" cy="'+(ey+26)+'" rx="10" ry="8" fill="#b04a40" opacity=".12" filter="url(#bl'+u+')"/></g>');
  /* olhos */
  var es=baby?1.2:kid?1.1:1;
  [-1,1].forEach(function(sd){
    var X=cx+sd*ex*es,hw=9.5*es, lid=humor==="cansado"?3.6:humor==="assustado"?6.4:5;
    d.push('<ellipse cx="'+X+'" cy="'+(ey-1)+'" rx="'+(hw+4)+'" ry="6.5" fill="'+skS+'" opacity=".28" filter="url(#bs'+u+')"/>');
    d.push('<clipPath id="ey'+u+(sd<0?'a':'b')+'"><path d="M'+(X-hw)+' '+ey+' Q'+X+' '+(ey-lid*1.7)+' '+(X+hw)+' '+ey+' Q'+X+' '+(ey+lid*.9)+' '+(X-hw)+' '+ey+'Z"/></clipPath>');
    d.push('<path d="M'+(X-hw)+' '+ey+' Q'+X+' '+(ey-lid*1.7)+' '+(X+hw)+' '+ey+' Q'+X+' '+(ey+lid*.9)+' '+(X-hw)+' '+ey+'Z" fill="#ece5d8"/>');
    d.push('<g clip-path="url(#ey'+u+(sd<0?'a':'b')+')"><circle cx="'+(X+sd*-.4)+'" cy="'+(ey-.4)+'" r="'+(4.3*es)+'" fill="#3a2214"/><circle cx="'+(X+sd*-.4)+'" cy="'+(ey-.4)+'" r="'+(2)+'" fill="#120904"/><circle cx="'+(X-1.2)+'" cy="'+(ey-1.6)+'" r="1" fill="#fff" opacity=".8"/><rect x="'+(X-hw)+'" y="'+(ey-lid*1.9)+'" width="'+(hw*2)+'" height="'+(lid*.9)+'" fill="'+skS+'" opacity=".35"/></g>');
    d.push('<path d="M'+(X-hw-.5)+' '+(ey+.3)+' Q'+X+' '+(ey-lid*1.9)+' '+(X+hw+.5)+' '+(ey+.3)+'" stroke="#241208" stroke-width="'+(fem?2.3:1.9)+'" fill="none" stroke-linecap="round"/>');
    d.push('<path d="M'+(X-hw+2)+' '+(ey+3)+' Q'+X+' '+(ey+5.2)+' '+(X+hw-2)+' '+(ey+3)+'" stroke="'+skS+'" stroke-width="1" fill="none" opacity=".6"/>');
    if(humor==="cansado"||age>45)d.push('<path d="M'+(X-hw+1)+' '+(ey+8)+' Q'+X+' '+(ey+12)+' '+(X+hw-1)+' '+(ey+8)+'" stroke="'+skS+'" stroke-width="2" fill="none" opacity=".35" filter="url(#bs'+u+')"/>');
    var bo=humor==="assustado"?4:0, bt=baby?1.4:fem?3:4.4, by=ey-15-bo;
    if(!baby)d.push('<path d="M'+(X-hw-1)+' '+(by+(sd<0?3.5:1.5)+(humor==="cansado"?1.5:0))+' Q'+(X+sd*1)+' '+(by-3.2)+' '+(X+hw+2)+' '+(by+(sd<0?1.5:3.5)-(humor==="assustado"?2:0))+'" stroke="'+hc+'" stroke-width="'+bt+'" fill="none" stroke-linecap="round"/>');
  });
  /* nariz */
  var ny=ey+22;
  d.push('<path d="M'+(cx+3)+' '+(ey-2)+' Q'+(cx+6)+' '+(ny-6)+' '+(cx+8)+' '+(ny+3)+' Q'+cx+' '+(ny+9)+' '+(cx-8)+' '+(ny+3)+' Q'+(cx-5)+' '+(ny+1)+' '+(cx-3)+' '+(ny-4)+' Q'+(cx+1)+' '+(ey+8)+' '+(cx+3)+' '+(ey-2)+'Z" fill="'+skS+'" opacity=".38" filter="url(#bs'+u+')"/>');
  d.push('<path d="M'+(cx-7)+' '+(ny+3)+' Q'+(cx-4)+' '+(ny+6)+' '+(cx-1)+' '+(ny+4)+' M'+(cx+1)+' '+(ny+4)+' Q'+(cx+4)+' '+(ny+6)+' '+(cx+7)+' '+(ny+3)+'" stroke="'+mixHex(skS,"#000000",.35)+'" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".7"/>');
  d.push('<ellipse cx="'+(cx-3.4)+'" cy="'+(ny+5)+'" rx="1.5" ry="1" fill="#2a1208" opacity=".6"/><ellipse cx="'+(cx+3.4)+'" cy="'+(ny+5)+'" rx="1.5" ry="1" fill="#2a1208" opacity=".6"/>');
  /* boca */
  var my=ny+17+(baby?-2:0), mw=fem?11.5:12.5, lipC=mixHex(skin,fem?"#8d2f3b":"#6a3028",.55);
  var dn=humor==="cansado"?2.2:humor==="assustado"?.4:-.6;
  d.push('<path d="M'+(cx-mw)+' '+my+' Q'+(cx-mw*.5)+' '+(my-4.2)+' '+cx+' '+(my-2.6)+' Q'+(cx+mw*.5)+' '+(my-4.2)+' '+(cx+mw)+' '+my+' Q'+cx+' '+(my+1.4+dn*.3)+' '+(cx-mw)+' '+my+'Z" fill="'+mixHex(lipC,"#000000",.08)+'"/>');
  d.push('<path d="M'+(cx-mw)+' '+my+' Q'+cx+' '+(my+1.6+dn*.3)+' '+(cx+mw)+' '+my+' Q'+(cx+mw*.6)+' '+(my+(fem?7:5.6)+dn*.4)+' '+cx+' '+(my+(fem?7.4:5.8)+dn*.4)+' Q'+(cx-mw*.6)+' '+(my+(fem?7:5.6)+dn*.4)+' '+(cx-mw)+' '+my+'Z" fill="'+lipC+'"/>');
  d.push('<path d="M'+(cx-mw-.5)+' '+my+' Q'+cx+' '+(my+1.8)+' '+(cx+mw+.5)+' '+my+'" stroke="'+mixHex(lipC,"#000000",.55)+'" stroke-width="1.5" fill="none" stroke-linecap="round"/>');
  d.push('<ellipse cx="'+(cx-1)+'" cy="'+(my+3.2)+'" rx="4" ry="1" fill="#fff" opacity=".16"/>');
  d.push('<path d="M'+(cx-5)+' '+(my+(fem?10:9))+' Q'+cx+' '+(my+(fem?12.5:11.5))+' '+(cx+5)+' '+(my+(fem?10:9))+'" stroke="'+skS+'" stroke-width="2" fill="none" opacity=".3" filter="url(#bs'+u+')"/>');
  if(age>48&&!baby)d.push('<path d="M'+(cx-HW*.52)+' '+(ey+20)+' q-4 11 -1 22 M'+(cx+HW*.52)+' '+(ey+20)+' q4 11 1 22 M'+(cx-14)+' '+(top+18)+' q14 -4 28 0" stroke="'+skS+'" stroke-width="1.5" fill="none" opacity=".45"/>');
  /* barba */
  var bcol=mixHex(hc,"#000000",.1);
  if(P.barba==="cheia"||P.barba==="leve"){
    var op=P.barba==="cheia"?.88:.34;
    d.push('<g clip-path="url(#hp'+u+')"><path d="M'+(cx-HW-2)+' '+(ey+12)+' C'+(cx-HW+4)+' '+(ey+20)+' '+(cx-22)+' '+(my-6)+' '+(cx-15)+' '+(my-5)+' Q'+cx+' '+(my-10)+' '+(cx+15)+' '+(my-5)+' C'+(cx+22)+' '+(my-6)+' '+(cx+HW-4)+' '+(ey+20)+' '+(cx+HW+2)+' '+(ey+12)+' L'+(cx+HW+4)+' '+(chin+8)+' L'+(cx-HW-4)+' '+(chin+8)+'Z" fill="'+bcol+'" opacity="'+op+'"/>'
     +(P.barba==="cheia"?'<path d="M'+(cx-mw-1)+' '+my+' Q'+cx+' '+(my+2)+' '+(cx+mw+1)+' '+my+' Q'+cx+' '+(my+7)+' '+(cx-mw-1)+' '+my+'Z" fill="'+lipC+'"/>':'')+'</g>');
  }
  if(P.bigode||P.barba==="cheia")d.push('<path d="M'+(cx-15)+' '+(my-5)+' Q'+(cx-7)+' '+(my-13)+' '+cx+' '+(my-8)+' Q'+(cx+7)+' '+(my-13)+' '+(cx+15)+' '+(my-5)+' Q'+(cx+8)+' '+(my-6)+' '+cx+' '+(my-5)+' Q'+(cx-8)+' '+(my-6)+' '+(cx-15)+' '+(my-5)+'Z" fill="'+bcol+'"/>');
  /* cabelo da frente */
  var hl=function(path){d.push('<path d="'+path+'" fill="'+hc+'"/>');};
  function brilho(x0,y0,x1,y1,x2,y2){d.push('<path d="M'+x0+' '+y0+' Q'+x1+' '+y1+' '+x2+' '+y2+'" stroke="'+hcL+'" stroke-width="5" fill="none" stroke-linecap="round" opacity=".38" filter="url(#bs'+u+')"/>');}
  if(baby){hl('M'+(cx-HW-1)+' '+(ey-12)+' C'+(cx-HW)+' '+(top-4)+' '+(cx-14)+' '+(top-12)+' '+cx+' '+(top-10)+' C'+(cx+14)+' '+(top-12)+' '+(cx+HW)+' '+(top-4)+' '+(cx+HW+1)+' '+(ey-12)+' C'+(cx+HW*.6)+' '+(top+14)+' '+(cx-HW*.6)+' '+(top+14)+' '+(cx-HW-1)+' '+(ey-12)+'Z');d.push('<path d="M'+(cx-HW)+' '+(top+6)+' Q'+cx+' '+(top-8)+' '+(cx+HW)+' '+(top+6)+'" stroke="#fff" stroke-width="3" fill="none" opacity=".3"/>');}
  else if(hs==="rarefeito"){hl('M'+(cx-HW-3)+' '+(ey+2)+' C'+(cx-HW-6)+' '+(ey-26)+' '+(cx-HW+2)+' '+(ey-38)+' '+(cx-HW+10)+' '+(ey-40)+' C'+(cx-HW+4)+' '+(ey-24)+' '+(cx-HW+5)+' '+(ey-8)+' '+(cx-HW+4)+' '+(ey+8)+'Z');hl('M'+(cx+HW+3)+' '+(ey+2)+' C'+(cx+HW+6)+' '+(ey-26)+' '+(cx+HW-2)+' '+(ey-38)+' '+(cx+HW-10)+' '+(ey-40)+' C'+(cx+HW-4)+' '+(ey-24)+' '+(cx+HW-5)+' '+(ey-8)+' '+(cx+HW-4)+' '+(ey+8)+'Z');}
  else if(hs==="lenco"){hl('M'+(cx-HW-10)+' 104 C'+(cx-HW-10)+' 50 '+(cx-HW*.4)+' '+(top-14)+' '+cx+' '+(top-14)+' C'+(cx+HW*.4)+' '+(top-14)+' '+(cx+HW+10)+' 50 '+(cx+HW+10)+' 104 C'+(cx+HW+4)+' 90 '+(cx+HW*.5)+' '+(top+22)+' '+cx+' '+(top+20)+' C'+(cx-HW*.5)+' '+(top+22)+' '+(cx-HW-4)+' 90 '+(cx-HW-10)+' 104Z');d.push('<path d="M'+(cx-HW-6)+' 84 Q'+cx+' '+(top+12)+' '+(cx+HW+6)+' 84" stroke="#d89a1a" stroke-width="4" fill="none"/>');d.forEach(function(){});}
  else{
    var gap=(P.g==="m")?25:30, hy=top+gap;
    var cap='M'+(cx-HW-3)+' '+(ey+4)+' C'+(cx-HW-8)+' 62 '+(cx-HW*.55)+' '+(top-12)+' '+cx+' '+(top-12)+' C'+(cx+HW*.55)+' '+(top-12)+' '+(cx+HW+8)+' 62 '+(cx+HW+3)+' '+(ey+4)+' C'+(cx+HW)+' '+(ey-12)+' '+(cx+HW-2)+' '+(hy+10)+' '+(cx+HW*.55)+' '+(hy+3)+' C'+(cx+HW*.3)+' '+(hy-6)+' '+(cx+HW*.05)+' '+(hy-3)+' '+(cx-HW*.15)+' '+(hy+3)+' C'+(cx-HW*.4)+' '+(hy-6)+' '+(cx-HW*.75)+' '+(hy+2)+' '+(cx-HW+1)+' '+(ey-6)+'Z';
    if(hs==="ondulado")for(var i=0;i<8;i++){var a=Math.PI*(1.04+i*.134);d.push('<circle cx="'+(cx+Math.cos(a)*(HW+3))+'" cy="'+(96+Math.sin(a)*(HW+28))+'" r="'+(13+((i*5)%4))+'" fill="'+hc+'"/>');}
    if(hs==="preso")d.push('<circle cx="'+cx+'" cy="'+(top-17)+'" r="13" fill="'+hc+'"/>');
    hl(cap);brilho(cx-HW*.7,top-1,cx-HW*.2,top-11,cx+HW*.35,top-4);
    if(hs==="longo"||hs==="curto_f"){d.push('<path d="M'+(cx-HW-3)+' '+(ey+4)+' Q'+(cx-HW-8)+' '+(ey+36)+' '+(cx-HW-3)+' '+(hs==="longo"?190:166)+'" stroke="'+hc+'" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M'+(cx+HW+3)+' '+(ey+4)+' Q'+(cx+HW+8)+' '+(ey+36)+' '+(cx+HW+3)+' '+(hs==="longo"?190:166)+'" stroke="'+hcD+'" stroke-width="13" fill="none" stroke-linecap="round"/>');}
  }
  if(P.oculos)d.push('<g fill="#dfe8ee" fill-opacity=".14" stroke="#1d1d1f" stroke-width="2.6"><rect x="'+(cx-ex*es-14)+'" y="'+(ey-9)+'" width="28" height="19" rx="7"/><rect x="'+(cx+ex*es-14)+'" y="'+(ey-9)+'" width="28" height="19" rx="7"/><path d="M'+(cx-ex*es+14)+' '+(ey-2)+' Q'+cx+' '+(ey-6)+' '+(cx+ex*es-14)+' '+(ey-2)+'" fill="none"/></g>');
  d.push('<rect width="200" height="240" fill="url(#vg'+u+')"/><rect width="200" height="240" filter="url(#gr'+u+')"/>');
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="14 30 172 210" width="'+w+'" height="'+h+'" preserveAspectRatio="xMidYMid slice">'+d.join("")+'</svg>';
}

/* acabamentos sobre o editorial */
function _fxE(p,w,h,id,filt,over){
  var svg=retratoEditorial(p,w,h),vb=svg.match(/viewBox="([^"]+)"/)[1];
  var inner=svg.replace(/^<svg[^>]*>/,"").replace(/<\/svg>$/,"");
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+vb+'" width="'+w+'" height="'+h+'" preserveAspectRatio="xMidYMid slice"><defs>'+filt+'</defs><g filter="url(#'+id+')">'+inner+'</g>'+(over||"")+'</svg>';
}
function retratoEdLapis(p,w,h){
  var f='<filter id="el" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".3 .55 .15 0 0 .3 .55 .15 0 0 .3 .55 .15 0 0 0 0 0 1 0"/><feComponentTransfer result="t"><feFuncR type="gamma" amplitude="1.1" exponent="1.35" offset="0"/><feFuncG type="gamma" amplitude="1.1" exponent="1.35" offset="0"/><feFuncB type="gamma" amplitude="1.1" exponent="1.35" offset="0"/></feComponentTransfer><feTurbulence type="fractalNoise" baseFrequency=".6 .95" numOctaves="3" seed="9" result="g"/><feComposite in="t" in2="g" operator="arithmetic" k1="0" k2="1" k3=".3" k4="-.15"/><feColorMatrix type="matrix" values=".82 0 0 0 .17 0 .78 0 0 .16 0 0 .68 0 .13 0 0 0 1 0"/></filter>';
  return _fxE(p,w,h,"el",f);
}
function retratoEdPintura(p,w,h){
  var f='<filter id="ep" x="-3%" y="-3%" width="106%" height="106%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="3" result="d"/><feDisplacementMap in="SourceGraphic" in2="d" scale="5" xChannelSelector="R" yChannelSelector="G" result="w"/><feGaussianBlur in="w" stdDeviation=".7" result="b"/><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="3" seed="7" result="g"/><feComposite in="b" in2="g" operator="arithmetic" k1=".35" k2=".95" k3="0" k4="0"/></filter>';
  return _fxE(p,w,h,"ep",f);
}
function retratoEdNoir(p,w,h){
  var f='<filter id="en" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".3 .55 .15 0 0 .3 .55 .15 0 0 .3 .55 .15 0 0 0 0 0 1 0"/><feComponentTransfer result="t"><feFuncR type="gamma" amplitude="1.2" exponent="1.5" offset="-.03"/><feFuncG type="gamma" amplitude="1.2" exponent="1.5" offset="-.03"/><feFuncB type="gamma" amplitude="1.2" exponent="1.5" offset="-.03"/></feComponentTransfer><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="2" result="g"/><feComposite in="t" in2="g" operator="arithmetic" k1="0" k2="1" k3=".14" k4="-.07"/></filter>';
  var ov='<defs><linearGradient id="enl" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".5" stop-color="#000" stop-opacity=".08"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></linearGradient></defs><rect x="0" y="0" width="200" height="240" fill="url(#enl)"/>';
  return _fxE(p,w,h,"en",f,ov);
}

/* v19: estilo J (editorial pintura) é o retrato oficial */
retrato=function(p,w,h){
  var key="J|"+p.nome_base+"|"+p.seed+"|"+w+"x"+h;
  if(_cacheRet[key])return _cacheRet[key];
  var uri="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(retratoEdPintura(p,w,h));
  _cacheRet[key]=uri;return uri;
};


