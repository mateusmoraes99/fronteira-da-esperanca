/* ═══════════════════════════════════════════════════════════════
   v16 · HISTÓRIA DO NOVATO + CADERNO (conferir, trabalho, denúncia)
═══════════════════════════════════════════════════════════════ */
// Contadores acrescentados na v16: documentos examinados, empregos,
// denúncias certas/erradas e o indicador de conduta (etica, 0 a 100, começa em 50).
function novoEstadoHist(){return {docsVer:0,empregos:0,denOk:0,denErr:0,provas:0,etica:50,suborno:false,recusouSuborno:false,encerrando:false};}
function clamp100(v){return Math.max(0,Math.min(100,v));}
function gid(i){return document.getElementById(i);}

// Situação documental possível de cada pessoa, como aparece após o exame.
var DOC_LBL={
  ok:"Protocolo de refúgio válido",
  vencido:"Protocolo VENCIDO (renovar na PF)",
  sem:"Sem documento brasileiro (só cédula venezuelana)",
  inconsistente:"Dados INCONSISTENTES entre os documentos",
  retido:"Documentos RETIDOS por terceiro"
};

// Princípios humanitários e legais exibidos depois de cada decisão,
// explicando por que ela foi adequada ou não.
var PRINC={
  acolhida:"Dignidade e acolhida humanitária (Lei 13.445/2017, Art. 3º): quem chega recebe abrigo, comida e atenção sem distinção.",
  minimo:"Assistência mínima garantida (ACNUR): mesmo sem vaga, ninguém fica sem alimentação, higiene e informação.",
  refer:"Encaminhamento responsável (ACNUR): encaminhar é garantir que a pessoa chegue ao serviço, e não apenas indicar um endereço.",
  naoDevol:"Não-devolução (Convenção de 1951, Art. 33): ninguém pode ser enviado a um lugar onde corre risco de vida.",
  crianca:"Interesse superior da criança (Convenção sobre os Direitos da Criança, Art. 3º): em qualquer decisão, a proteção do menor vem primeiro.",
  naoDiscr:"Não discriminação (Convenção de 1951, Art. 3º): o atendimento não pode depender de raça, religião ou país de origem. Suspeita sem fato é preconceito.",
  palermo:"Protocolo de Palermo (ONU, 2000) e Lei 13.344/2016: tráfico de pessoas é crime e a vítima nunca é punida. Convenção de 1951, Art. 31: refugiado não é penalizado por entrada irregular.",
  trabalho:"Autonomia e integração local (ACNUR): trabalho digno é uma solução duradoura. O protocolo de refúgio autoriza a Carteira de Trabalho (Lei 9.474/1997, Art. 21, §1º).",
  sigilo:"Confidencialidade (ACNUR): os dados de solicitantes de refúgio só saem do abrigo com consentimento ou por ordem de autoridade competente."
};

/* ── Metadados de cada caso (profissão, qualificação, documento, alertas) ── */
// Para cada caso: profissão, qualificação comprovável, situação do documento,
// vaga de trabalho possível e, se houver, um alerta de exploração (tráfico,
// trabalho escravo) com os sinais que o jogador precisa perceber.
//   menor:true → menor de idade (trabalho bloqueado)
//   falso:true → caso que parece suspeito mas não tem crime (testa preconceito)
var META={
  "Família Pérez":{prof:"Trabalhador informal",doc:"sem"},
  "Sr. Montoya":{prof:"Professor universitário",qual:"Docência superior",doc:"ok"},
  "Jovens Ramírez":{prof:"Estudantes",doc:"sem",menor:true},
  "Dra. Vásquez":{prof:"Médica pediatra",qual:"Medicina (diploma sem revalidação)",doc:"ok",vaga:"Atua como voluntária no posto de saúde do abrigo e, depois da revalidação do diploma, assume vaga na rede pública de Boa Vista."},
  "Sr. Gutiérrez":{prof:"Ex-policial",qual:"Segurança (exige curso local)",doc:"sem",vaga:"Faz o curso de vigilante e assume a portaria de um condomínio."},
  "Família Flores":{prof:"Costureira",qual:"Costura",doc:"sem",vaga:"Passa a costurar em casa para uma cooperativa, sem precisar se deslocar durante a gravidez."},
  "Adolescente Torres":{prof:"Estudante",doc:"inconsistente",menor:true,alerta:{
    tipo:"Exploração de adolescente",
    sinais:["Declara 18 anos, mas a certidão de nascimento indica 17","Marcas antigas nos braços; desvia o olhar ao falar de “quem pagou a viagem”","Guarda no bolso um cartão: “R. Barrios — oportunidades”"],
    orgao:"o Conselho Tutelar e a Polícia Federal",rede:true,
    final:"Jhonny foi protegido pela rede e contou que devia a viagem a um agenciador, que o levaria a uma obra em Manaus. O relato virou peça-chave na investigação.",
    ignorado:"Na madrugada, um homem de camisa social esperou Jhonny no portão. Ele foi embora sem se despedir."}},
  "Casal Hernández":{prof:"Professores aposentados",qual:"Docência",doc:"ok",vaga:"Passam a dar reforço escolar e aulas de espanhol em uma ONG parceira."},
  "Sr. Pedraza":{prof:"Mecânico",qual:"Mecânica automotiva",doc:"sem",vaga:"Entra como mecânico em uma oficina de Boa Vista, com carteira assinada."},
  "Sra. Mendoza":{prof:"Cozinheira",qual:"Culinária",doc:"ok",vaga:"Contratada como cozinheira em um restaurante de Boa Vista, com carteira assinada."},
  "Família Rivas":{prof:"Comerciante",qual:"Comércio",doc:"ok",vaga:"Abre uma banca na feira com microcrédito de uma ONG parceira."},
  "Bebê Valentina":{prof:"Bebê",doc:"sem",menor:true},
  "Prof. Castillo":{prof:"Ex-reitor universitário",qual:"Gestão acadêmica",doc:"ok",vaga:"Aceita consultoria acadêmica remota, que pode fazer em casa enquanto cuida de Lidia."},
  "Grupo Artistas":{prof:"Músicos",qual:"Música",doc:"vencido",vaga:"Fecha contrato para tocar em eventos culturais da prefeitura, como microempreendedores."},
  "Sra. Ochoa":{prof:"Do lar",doc:"retido",alerta:{
    tipo:"Violência doméstica",
    sinais:["Hematomas em estágios diferentes de cicatrização","O acompanhante responde por ela e não a deixa falar sozinha","Os documentos dela estão em poder dele"],
    orgao:"a Delegacia da Mulher e o Ligue 180 (medida protetiva, Lei Maria da Penha)",rede:false,
    final:"Luisa foi atendida a sós, aceitou a medida protetiva e foi para uma casa de acolhimento sigilosa. O agressor foi afastado.",
    ignorado:"Luisa voltou com o companheiro na mesma noite, sem dizer uma palavra."}},
  "Família Suárez":{prof:"Do lar",doc:"sem"},
  "Sr. Bolivar":{prof:"Jornalista",qual:"Jornalismo",doc:"ok",vaga:"Passa a escrever para um portal comunitário, sob pseudônimo, para proteger a família que ficou."},
  "Grupo Wayuu":{prof:"Artesãs",qual:"Artesanato Wayuu",doc:"sem",vaga:"Vendem mochilas wayuu em feiras de artesanato, com apoio de uma ONG."},
  "Jovem Díaz":{prof:"Estudante de engenharia",qual:"Engenharia (graduação em curso)",doc:"ok",vaga:"Consegue estágio em um laboratório da UFRR."},
  "Eng. Salazar":{prof:"Engenheiro eletricista",qual:"Engenharia elétrica",doc:"ok",vaga:"Uma concessionária de energia de Boa Vista abriu vaga pelo SINE. Rafael começa em 15 dias, com carteira assinada."},
  "Enf. Carolina Ruiz":{prof:"Enfermeira",qual:"Enfermagem",doc:"vencido",vaga:"Entra como auxiliar em uma clínica de Boa Vista enquanto cuida da revalidação do diploma."},
  "Sra. Quintero":{prof:"Cozinheira",qual:"Culinária",doc:"ok",alerta:{
    tipo:"Aliciamento por falsa oferta de emprego",
    sinais:["Oferta de “doméstica em Manaus” com salário em dólar e sem contrato escrito","O contratante pede que ela entregue a cédula e o protocolo “para adiantar a papelada”","Exigiu segredo: “não conte a ninguém do abrigo”"],
    orgao:"a Polícia Federal e o Ministério Público do Trabalho",rede:true,
    final:"A conversa de WhatsApp virou prova. Marisol foi orientada, encaminhada a uma vaga real pelo SINE e hoje trabalha em uma cozinha de Boa Vista.",
    ignorado:"Marisol aceitou o convite dois dias depois. O abrigo nunca mais teve notícias dela."}},
  "Família Arias":{prof:"Eletricista",qual:"Eletricista predial",doc:"ok",falso:true,vaga:"Gustavo é contratado como eletricista por uma empresa de manutenção. A família se reúne quando a mãe chega."},
  "Rapazes do Contratante":{prof:"Pedreiros",qual:"Construção civil",doc:"retido",alerta:{
    tipo:"Trabalho análogo ao de escravo (servidão por dívida)",
    sinais:["Dívida de R$ 4.000 pela viagem, descontada do salário","Os documentos estão guardados pelo “contratante”","Um deles tem o celular tomado e é vigiado de fora"],
    orgao:"a Polícia Federal e o Ministério Público do Trabalho",rede:true,
    final:"Os quatro rapazes foram retirados do ônibus, tiveram seus documentos devolvidos e foram encaminhados a vagas com carteira assinada.",
    ignorado:"Os rapazes retomaram a viagem na manhã seguinte, no mesmo ônibus fretado."}},
  "Yusmary (15) e o “tio”":{prof:"Estudante",doc:"inconsistente",menor:true,alerta:{
    tipo:"Suspeita de tráfico de adolescente",
    sinais:["O documento do “tio” tem sobrenome diferente do da menina","Ele não sabe a data de nascimento dela, e ela só responde depois de olhá-lo","Recusa deixá-la a sós com a equipe"],
    orgao:"o Conselho Tutelar, a Polícia Federal e o Disque 100",rede:true,
    final:"Yusmary foi ouvida a sós com a psicóloga, confirmou que não conhecia o homem e foi acolhida por uma casa de proteção. O “tio” foi detido para depoimento.",
    ignorado:"O “tio” voltou à noite com um papel assinado e levou Yusmary embora."}}
};

// Metadados do caso; casos sem entrada em META recebem valores sorteados pela semente.
function metaCaso(p){
  if(p._m)return p._m;
  var b=META[p.nome_base]||{};
  var profs=["Professor(a)","Médico(a)","Engenheiro(a)","Trabalhador informal","Comerciante","Artista","Estudante"];
  var m={prof:b.prof,qual:b.qual||null,doc:b.doc,alerta:b.alerta||null,menor:!!b.menor,vaga:b.vaga||null,falso:!!b.falso};
  if(!m.prof)m.prof=profs[Math.floor(rng(p.seed,20)*profs.length)];
  if(!m.doc)m.doc=rng(p.seed,11)>.5?"ok":"sem";
  p._m=m;return m;
}

/* ── Ficha: linhas e seção de alertas ── */
function linhaQual(p){var m=metaCaso(p);if(m.qual)return p.verif?m.qual+" ✔":"Declarada · não conferida";return p.verif?"Não comprovada":"—";}
function linhaDoc(p){var m=metaCaso(p);return p.verif?DOC_LBL[m.doc]:"❓ Não conferido";}
function blocoConferencia(p){
  var m=metaCaso(p);
  if(!p.verif)return '<div class="conf-box pend">🔎 <b>Documentos ainda não conferidos.</b> Aperte <b>3</b> para revelar a situação real: documento, qualificação e sinais de risco.</div>';
  if(m.alerta){
    var li=m.alerta.sinais.map(function(s){return "<li>"+s+"</li>";}).join("");
    return '<div class="conf-box alerta"><div class="conf-t">⚠️ RESULTADO DA CONFERÊNCIA · SINAIS DE ALERTA</div><div class="conf-tipo">'+m.alerta.tipo+'</div><ul>'+li+'</ul><div class="conf-acao">🚨 Acione a denúncia (tecla 5): protege a vítima e responsabiliza quem explora. Ela é a vítima, e não a culpada.</div></div>';
  }
  if(m.falso)return '<div class="conf-box ok">✔ <b>Conferência:</b> documentos e relato coerentes. Nenhum sinal de risco, então não há o que denunciar.</div>';
  return '<div class="conf-box ok">✔ <b>Conferência:</b> '+DOC_LBL[m.doc]+(m.qual?" · qualificação comprovada":"")+". Sem sinais de risco.</div>";
}

/* ── Card "Caderno do Novato" no painel de decisão ── */
function cardFerramentas(p){
  var m=metaCaso(p),h='<div class="dec-opt tools"><div class="dec-opt-top"><div class="dec-opt-icon-wrap">📓</div><span class="dec-opt-title">Caderno do Novato</span></div>';
  if(!p.verif){
    h+='<div class="dec-opt-desc">📄 <b>Confira os documentos</b> (tecla 3) antes de decidir. Revela a situação legal, a qualificação real e eventuais sinais de risco.</div>';
  }else if(m.alerta){
    h+='<div class="dec-opt-desc">🚨 <b>'+m.alerta.tipo+'.</b> Acione a denúncia (tecla 5): protege a vítima e responsabiliza quem a explora.</div>';
  }else if(m.falso){
    h+='<div class="dec-opt-desc">✔ Tudo coerente: <b>não há o que denunciar</b>. Ajude normalmente e evite o preconceito.</div>';
  }else if(p.prioridade==="critico"){
    h+='<div class="dec-opt-desc">Caso crítico: proteja a vida e a saúde primeiro. O trabalho vem depois.</div>';
  }else if(m.menor){
    h+='<div class="dec-opt-desc">Menor de idade: proteção integral (ECA). Trabalho não é opção.</div>';
  }else if(m.qual){
    h+='<div class="dec-opt-desc">💼 Há qualificação: <b>orientar para o trabalho</b> (tecla 4) rende mais pontos e poupa vagas.'+(m.doc!=="ok"?" Documento irregular: a orientação inclui regularizar antes.":"")+'</div>';
  }else{
    h+='<div class="dec-opt-desc">Sem qualificação comprovada. O trabalho só renderá um curso ou vagas simples.</div>';
  }
  return h+'</div>';
}

/* ── Sons ── */
function somConferir(){tone(520,.06,"sine",.08,0);tone(660,.08,"sine",.08,.07);}
function somDenuncia(){tone(440,.10,"square",.07,0);tone(587,.10,"square",.07,.1);tone(784,.22,"sine",.12,.2);}
function somTrabalho(){tone(392,.10,"sine",.11,0);tone(523,.10,"sine",.11,.09);tone(659,.20,"sine",.13,.18);}

/* ── Consequência das novas ações ── */
// Janela de consequência das ações da v16 (trabalho e denúncia).
function consNova(p,icon,titulo,texto,pts,tipo,princ,resolve){
  pendConsequencia=resolve?{p:p,acao:"nova"}:null;
  if(!OPTS.conseq){
    notif(p.nomeDisplay+" · "+titulo+(pts>0?" · +"+pts+" pts":""),tipo==="bom"?"good":tipo==="ruim"?"err":"ok");
    setTimeout(fecharConsequencia,50);return;
  }
  gid("cq-icon").textContent=icon;
  gid("cq-titulo").textContent=titulo;
  gid("cq-desc").innerHTML=p.nomeDisplay+' <span style="font-size:11px;color:var(--muted);">· de '+cidadeOrigem(p.seed)+"</span>";
  gid("cq-impacto").innerHTML='<div class="consequence-card '+tipo+'">'+texto+"</div>"
    +(pts>0?'<div style="text-align:center;margin-top:8px;font-size:18px;font-weight:700;color:var(--gold)">+'+pts+" pontos</div>":"")
    +(princ?'<div class="princ-box">📘 '+princ+"</div>":"")+gabarito(p);
  abrirOv("ov-consequencia");
}
function resolverCaso(p){
  clearTimer(p.id);p.vivo=false;sel=null;G.desconto=G.difBase||1;
  desabilitarBtns();
  var h=gid("act-hint");if(h){h.textContent="Selecione o próximo caso";h.style.color="var(--muted)";}
  renderCombo();animCard(p.id,"salvo");
}

/* ── AÇÕES DO CADERNO (v16) ──
   verificar → examina os documentos: custa 2 de equipe e dá +1 de conduta
   emprego   → "Trabalho": bloqueado para casos críticos e menores. Pontos =
               pts × 1,5 se tem qualificação (× 0,7 se não) × fator do documento
               (válido 1 · vencido 0,8 · sem 0,7; sem exame 0,7 ou 0,35)
   denunciar → certo se houver sinais reais marcados (+pontos, +conduta);
               sem fundamento vira "denúncia infundada" (−conduta, −reputação) */
function decidirNova(acao){
  if(!sel)return;
  var p=sel,m=metaCaso(p),r=G.res,d=G.desconto;
  var mult=G.combo>=5?2:G.combo>=3?1.5:1;

  /* 📄 CONFERIR DOCUMENTOS (não resolve o caso) */
  if(acao==="verificar"){
    if(p.verif){notif("Os documentos deste caso já foram conferidos.","ok");return;}
    p.verif=true;G.docsVer++;
    if(!G.semDesgaste)r.equipe=Math.max(0,r.equipe-2);
    G.etica=clamp100(G.etica+1);
    somConferir();
    notif("🔎 Documentos examinados. Leia as declarações e marque o que não bate.","ok");
    renderDetalhe();atualizarHUD();atualizarBtnsTool();
    return;
  }

  /* 💼 ORIENTAR PARA O TRABALHO */
  if(acao==="emprego"){
    if(p.prioridade==="critico"){notif("Situação crítica: proteja a vida e a saúde primeiro. O trabalho vem depois.","warn");return;}
    if(m.menor){notif("Menor de idade: proteção integral (ECA). Trabalho não é opção.","warn");return;}
    if(m.alerta&&qualMarcas(p).a>=1&&!p.denunciado){notif("Você marcou sinais de risco: proteja primeiro (🚨 Denunciar).","warn");return;}
    var cust=p.prioridade==="grave"?.3:p.prioridade==="moderado"?.15:0;
    r.orcamento=Math.max(0,r.orcamento-Math.round(p.b*cust*d));
    r.abrigo=Math.max(0,r.abrigo-Math.round(p.ab*cust*d));
    if(!G.semDesgaste)r.equipe=Math.max(0,r.equipe-3);

    if(m.alerta&&!p.denunciado){   /* não conferiu e não viu os sinais */
      G.etica=clamp100(G.etica-8);r.reputacao=Math.max(0,r.reputacao-5);G.combo=0;
      G.encaminhados++;
      somPerda();resolverCaso(p);
      consNova(p,"⚠️","Sinais ignorados","Você indicou uma vaga sem conferir os documentos e não percebeu os sinais de risco. "+m.alerta.ignorado,0,"ruim",PRINC.palermo,true);
      atualizarHUD();return;
    }
    var qual=!!m.qual,docMult;
    if(p.verif)docMult=m.doc==="ok"?1:m.doc==="vencido"?.8:.7;
    else docMult=m.doc==="ok"?.7:.35;
    var pts=Math.round(p.pts*(qual?1.5:.7)*docMult*mult);
    G.pts+=pts;G.acolhidos++;
    var nota;
    if(p.verif)nota=m.doc==="ok"?"Documentos em dia: contratação rápida.":m.doc==="vencido"?"Você renovou o protocolo na Polícia Federal antes da vaga; a contratação saiu com uma semana de atraso.":"Você encaminhou à PF e à emissão da Carteira de Trabalho provisória antes da vaga; a contratação demorou.";
    else nota=m.doc==="ok"?"Deu certo porque os documentos estavam em dia, mas conferir antes evita surpresas.":"Faltou conferir os documentos: o empregador exigiu CPF e Carteira de Trabalho e a vaga foi perdida.";
    var tipo,titulo,icon,texto;
    if(qual&&docMult>=.7){
      tipo="bom";titulo="Encaminhado ao trabalho";icon="💼";
      texto=(m.vaga||p.nomeDisplay+" é encaminhado(a) a uma vaga compatível com a sua formação.")+" "+nota;
      G.empregos++;r.reputacao=Math.min(100,r.reputacao+4);r.orcamento=Math.min(100,r.orcamento+3);
      G.etica=clamp100(G.etica+4);G.combo=Math.min(G.combo+1,5);G.maxCombo=Math.max(G.maxCombo,G.combo);
      if(G.combo>=2){somCombo(G.combo);mostrarStreakBadge(G.combo);}
      somTrabalho();
    }else{
      tipo="neutro";titulo=qual?"Vaga perdida":"Capacitação indicada";icon=qual?"📉":"📚";
      texto=qual?nota:p.nomeDisplay+" não tem qualificação comprovada. Foi orientado(a) a cursos gratuitos e vagas simples. "+nota;
      G.combo=Math.max(0,G.combo-1);somEstabilizar();
    }
    resolverCaso(p);popPts("+"+pts);
    consNova(p,icon,titulo,texto,pts,tipo,PRINC.trabalho,true);
    atualizarHUD();return;
  }

  /* 🚨 ACIONAR DENÚNCIA */
  if(acao==="denunciar"){
    if(!m.alerta){   /* denúncia infundada: o caso continua aberto */
      G.denErr++;r.reputacao=Math.max(0,r.reputacao-10);G.etica=clamp100(G.etica-12);
      G.pts=Math.max(0,G.pts-15);G.combo=0;renderCombo();
      var tx=p.verif
        ?(m.falso?"Você conferiu e os documentos estavam coerentes, mas denunciou assim mesmo. A PF arquivou o caso e a família perdeu a confiança no abrigo."
                  :"A conferência não mostrou sinais de risco. A PF arquivou a denúncia: sem fatos, suspeita é preconceito.")
        :"Você denunciou sem conferir nada. A PF arquivou por falta de base e a pessoa ficou exposta e assustada.";
      somPerda();
      consNova(p,"⚠️","Denúncia infundada",tx+" (−10 reputação, −15 pontos)",0,"ruim",PRINC.naoDiscr,false);
      atualizarHUD();return;
    }
    p.denunciado=true;
    r.orcamento=Math.max(0,r.orcamento-Math.round(p.b*.3*d));
    r.abrigo=Math.max(0,r.abrigo-Math.round(p.ab*.4*d));
    if(!G.semDesgaste)r.equipe=Math.max(0,r.equipe-4);
    var qm=qualMarcas(p),forte=p.verif&&qm.a>=Math.min(2,qm.tot);var pD=Math.round(p.pts*1.4*(forte?1:.5)*Math.max(.4,1-.15*qm.f)*mult);
    G.pts+=pD;G.acolhidos++;G.denOk++;
    if(forte&&m.alerta.rede)G.provas++;
    if(p.prioridade==="critico"){G.critSalvos++;}
    r.reputacao=Math.min(100,r.reputacao+(p.prioridade==="critico"?10:8));
    G.etica=clamp100(G.etica+(forte?12:6)-3*qm.f);
    G.combo=Math.min(G.combo+1,5);G.maxCombo=Math.max(G.maxCombo,G.combo);
    if(G.combo>=2){somCombo(G.combo);mostrarStreakBadge(G.combo);}
    somDenuncia();resolverCaso(p);popPts("+"+pD);
    var tD="Você acionou "+m.alerta.orgao+". "+m.alerta.final+(forte?" Você marcou os sinais certos e o dossiê ficou sólido.":" Você marcou poucos sinais reais, então a denúncia ficou frágil e a PF pediu complementação.");
    consNova(p,"🚨","Denúncia acionada",tD,pD,"bom",PRINC.palermo,true);
    atualizarHUD();return;
  }
}

/* ── Gancho das decisões antigas (acolher, assistência, encaminhar) ── */
// Gancho sobre acolher/assistência/encaminhar: se o caso tinha sinais de
// exploração e o jogador não denunciou, perde conduta e reputação. Também
// acrescenta o princípio humanitário e o gabarito da conferência.
var _decidirBase=decidir;
decidir=function(acao,forcar){
  if(acao==="verificar"||acao==="emprego"||acao==="denunciar"){return decidirNova(acao);}
  var p=sel;
  if(!p)return _decidirBase(acao,forcar);
  var m=metaCaso(p),wasVerif=!!p.verif;
  _decidirBase(acao,forcar);
  if(p.vivo)return;   /* a barra de confirmação interrompeu ou nada foi decidido */
  var extra="",r=G.res;
  if(m.alerta&&!p.denunciado){
    G.etica=clamp100(G.etica-8);r.reputacao=Math.max(0,r.reputacao-5);
    if(p.prioridade==="critico"&&acao!=="encaminhar"){G.perdidos++;r.reputacao=Math.max(0,r.reputacao-5);flashMorte();}
    extra+='<div class="story-warn">⚠️ <b>Sinais ignorados.</b> '+m.alerta.ignorado+" Faltou acionar a rede de proteção (🚨).</div>";
  }else if(m.falso&&wasVerif){
    G.etica=clamp100(G.etica+4);
  }
  if(wasVerif)G.etica=clamp100(G.etica+1);
  var pr=m.falso?PRINC.naoDiscr:m.alerta?PRINC.palermo:m.menor?PRINC.crianca:acao==="acolher"?PRINC.acolhida:acao==="estabilizar"?PRINC.minimo:(p.prioridade==="critico"?PRINC.naoDevol:PRINC.refer);
  extra+='<div class="princ-box">📘 '+pr+"</div>"+gabarito(p);
  var cq=gid("cq-impacto"),ov=gid("ov-consequencia");
  if(cq&&ov&&!ov.classList.contains("off"))cq.insertAdjacentHTML("beforeend",extra);
  atualizarHUD();
};

/* ── Botões do Caderno ── */
function atualizarBtnsTool(){
  var b1=gid("btn-conferir"),b2=gid("btn-trabalho"),b3=gid("btn-denunciar");
  if(!b1||!b2||!b3)return;
  var on=!!sel;
  b1.disabled=b2.disabled=b3.disabled=!on;
  var s1=gid("btn-conferir-sub"),s2=gid("btn-trabalho-sub"),s3=gid("btn-denunciar-sub");
  if(!on){b1.classList.remove("feito");s1.textContent="Situação real";s2.textContent="Qualificação";s3.textContent="Proteger vítima";return;}
  var m=metaCaso(sel);
  b1.classList.toggle("feito",!!sel.verif);
  s1.textContent=sel.verif?"✔ Conferido":"Situação real";
  s2.textContent=sel.verif?(sel.prioridade==="critico"?"Priorize a saúde":m.menor?"Menor de idade":m.qual?"Qualificação ✔":"Sem qualificação"):"Qualificação";
  s3.textContent=sel.verif?(m.alerta?"Há sinais ⚠️":"Sem sinais"):"Proteger vítima";
}
var _habBase=habilitarBtns;
habilitarBtns=function(){_habBase();atualizarBtnsTool();};
var _desBase=desabilitarBtns;
desabilitarBtns=function(){_desBase();atualizarBtnsTool();};

