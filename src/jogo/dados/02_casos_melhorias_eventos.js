// ── CASOS (contextualizados em Roraima/Venezuela) ─────────────
/* ── CASOS DE ATENDIMENTO ────────────────────────────────────
   Cada objeto é uma pessoa (ou família) que chega ao abrigo.
     nome_base      nome exibido e chave para META, CASO_LINHAS e PERFIL
     prioridade     'critico' | 'grave' | 'moderado' | 'estavel'
     historia       relato lido no balcão
     lei            base legal mostrada ao jogador
     dilema         o conflito da decisão (dica)
     consequencias  texto para acolher / estabilizar (Assistência) / encaminhar
     b, ab, t       custo de Acolher em orçamento, vagas e equipe (%)
     pts            pontos base do caso
     soHist, dia    casos da história: aparecem só no dia indicado
   ─────────────────────────────────────────────────────────── */
const CASOS=[
  {
    nome_base:'Família Pérez',prioridade:'critico',
    historia:'Diego Pérez, 34, chegou com esposa e dois filhos após 14 dias a pé desde Pacaraima. Abandonou Caracas após ameaças de grupos armados. A filha de 6 anos apresenta sinais de desidratação severa.',
    lei:'Lei 9.474/1997 (Lei do Refúgio), Art. 1º, III — é refugiado quem deixa o país por grave e generalizada violação de direitos humanos. Desde 2019, o CONARE reconhece essa situação na Venezuela e analisa os pedidos de venezuelanos de forma simplificada.',
    dilema:'Diego tem documentos venezuelanos mas sem visto brasileiro. A lei permite atendimento independente de documentação, mas a burocracia interna do abrigo exige registro. Atender ou aguardar triagem?',
    consequencias:{acolher:'A família recebe acolhimento. A criança se recupera. Diego consegue emprego em Boa Vista 3 semanas depois.',estabilizar:'Assistência básica prestada. A criança melhora, mas a família dorme na rua por mais 4 dias.',encaminhar:'Sem encaminhamento efetivo — família não encontra o serviço indicado. Criança agrava quadro.'},
    b:9,ab:9,t:7,pts:55,flag:'🇻🇪'
  },
  {
    nome_base:'Sr. Montoya',prioridade:'critico',
    historia:'Carlos Montoya, 58, professor universitário de Mérida. Diabético sem acesso a insulina há 3 semanas. Veio sozinho, perdeu contato com a família durante a viagem.',
    lei:'Lei 13.445/2017, Art. 4º, VIII — o migrante tem acesso à saúde pública sem discriminação pela condição migratória. Art. 196 CF/88 — saúde como direito universal.',
    dilema:'O posto de saúde está lotado. Encaminhar significa fila de 6h. Acolher no abrigo permite acesso à insulina do estoque da ONG — mas esgotaria 80% do estoque para o mês.',
    consequencias:{acolher:'Sr. Montoya recebe insulina e estabiliza. Relata sua história que vira notícia local, aumentando doações.',estabilizar:'Assistência parcial. Carlos aguarda na fila e recebe insulina tarde — complicação evitada por pouco.',encaminhar:'Encaminhado para UPA já superlotada. Carlos entra em coma hiperglicêmico. Situação crítica.'},
    b:10,ab:8,t:6,pts:58,flag:'🇻🇪'
  },
  {
    nome_base:'Jovens Ramírez',prioridade:'critico',
    historia:'Três irmãos: Ana (16), Pablo (14) e Lúcia (8). Desacompanhados. Mãe morreu durante a travessia. Pai permaneceu na Venezuela. Encontrados por voluntários na rodoviária de Boa Vista.',
    lei:'ECA Art. 98 — crianças em risco devem receber medidas de proteção. Resolução Conjunta nº 1/2017 (CONANDA, CONARE, CNIg e DPU) — proteção especial a crianças e adolescentes desacompanhados ou separados. ACNUR recomenda acolhimento imediato.',
    dilema:'O abrigo está no limite de capacidade. Acolher os três irmãos significa recusar a próxima família que chegar. Separar os irmãos libera mais vagas, mas pode traumatizar ainda mais as crianças.',
    consequencias:{acolher:'Os três irmãos ficam juntos. Ana começa a estudar. Caso vira referência de boas práticas do ACNUR.',estabilizar:'Assistência prestada mas sem vaga. ONG parceira acolhe os menores com algum atraso.',encaminhar:'Crianças passam a noite em abrigo emergencial improvisado. Equipe do Conselho Tutelar acionada.'},
    b:9,ab:10,t:8,pts:60,flag:'🇻🇪'
  },
  {
    nome_base:'Dra. Vásquez',prioridade:'grave',
    historia:'María Vásquez, 41, médica pediatra de Maracaibo. Veio com diploma mas sem revalidação. Quer trabalhar voluntariamente no abrigo enquanto aguarda processo.',
    lei:'Lei 13.959/2019 (Revalida) — o diploma de medicina obtido no exterior precisa ser revalidado para exercer a profissão no Brasil. Lei 13.445/2017, Art. 14 — visto temporário para trabalho.',
    dilema:'Aceitar sua ajuda voluntária sem documentação pode criar problemas legais para a ONG. Mas o abrigo está sem médico há 3 dias. O risco jurídico versus a necessidade imediata.',
    consequencias:{acolher:'María atende 12 crianças no dia. Processo de revalidação acelerado. Continua voluntária por 2 meses.',estabilizar:'Orientada mas não autorizada a atender. Faz triagem informal. Situação ambígua para a ONG.',encaminhar:'Encaminhada ao CFM. Burocracia leva meses. Abrigo continua sem médico.'},
    b:7,ab:5,t:5,pts:38,flag:'🇻🇪'
  },
  {
    nome_base:'Sr. Gutiérrez',prioridade:'grave',
    historia:'Ramón Gutiérrez, 45, ex-policial de Caracas. Afirma ter sido perseguido pelo governo após se recusar a participar de repressão a manifestantes. Sem comprovação documental.',
    lei:'Lei 9.474/97 Art. 1º, I — perseguição por opinião política justifica refúgio. Manual de Procedimentos do ACNUR — na falta de documentos, o relato coerente deve receber o benefício da dúvida.',
    dilema:'Sem documentos que comprovem perseguição política, o caso é juridicamente frágil. Mas negar pode enviar alguém de volta a um risco real. Benefício da dúvida ou protocolo estrito?',
    consequencias:{acolher:'Ramón é acolhido. Semanas depois, carta de perseguição de grupo político venezuelano confirma sua história.',estabilizar:'Assistência básica enquanto analisa. Ramón fica em situação irregular por 60 dias.',encaminhar:'Encaminhado ao CONARE. Aguarda 8 meses. Retorna à Venezuela por desespero.'},
    b:6,ab:5,t:4,pts:35,flag:'🇻🇪'
  },
  {
    nome_base:'Família Flores',prioridade:'grave',
    historia:'Esperanza Flores, 29, com filho de 2 anos e grávida de 7 meses. Marido ficou preso na fronteira após confusão com documentos. Ela veio em frente para buscar ajuda.',
    lei:'Lei 13.445/2017, Art. 4º, VIII — acesso à saúde sem discriminação pela condição migratória, incluindo o pré-natal pelo SUS. Art. 196 CF/88 — saúde como direito universal. Lei 13.445/2017, Art. 37 — residência para reunião familiar.',
    dilema:'Esperanza precisa de pré-natal urgente e o marido está retido. Ajudar significa usar recursos de abrigo e também acionar advogado voluntário para a situação do marido — custo alto.',
    consequencias:{acolher:'Esperanza recebe pré-natal. Marido liberado em 5 dias com intervenção jurídica. Família reunida.',estabilizar:'Pré-natal garantido, mas marido continua retido por falta de acompanhamento jurídico.',encaminhar:'Encaminhada a UBS. Marido permanece retido por semanas. Esperanza entra em trabalho de parto prematuramente.'},
    b:8,ab:7,t:5,pts:42,flag:'🇻🇪'
  },
  {
    nome_base:'Adolescente Torres',prioridade:'moderado',
    historia:'Jhonny Torres, 17, viajou sozinho de Bolívar. Diz ter 18 para evitar processos de tutela. Comportamento evasivo, marcas no corpo sugerem possível situação de violência.',
    lei:'ECA Art. 5º e 7º — criança e adolescente têm direito à proteção contra violência e exploração. Resolução Conjunta nº 1/2017 (CONANDA, CONARE, CNIg e DPU) — proteção a adolescentes desacompanhados. Lei 13.344/2016 — prevenção e repressão ao tráfico de pessoas.',
    dilema:'Se Jhonny é menor, o Conselho Tutelar deve ser acionado — mas isso pode afastá-lo do sistema de proteção se ele tiver trauma institucional. Questionar a idade pode quebrar a confiança.',
    consequencias:{acolher:'Acolhido sem questionar. Psicóloga voluntária estabelece vínculo. Jhonny revela ter 16 anos e situação de tráfico.',estabilizar:'Assistência prestada com distância. Jhonny some no dia seguinte.',encaminhar:'Encaminhado a albergue geral. Sem acompanhamento especializado. Caso encerrado sem resolução.'},
    b:5,ab:5,t:4,pts:28,flag:'🇻🇪'
  },
  {
    nome_base:'Casal Hernández',prioridade:'moderado',
    historia:'Luis e Carmen Hernández, 52 e 48, professores aposentados de Valencia. Chegaram com documentos em ordem. Querem regularizar situação mas não sabem por onde começar.',
    lei:'Lei 13.445/2017, Art. 14, §3º — visto e residência por acolhida humanitária. Portaria Interministerial MJSP/MRE nº 19/2021 — autorização de residência para venezuelanos.',
    dilema:'O casal tem condições de se virar, mas sem orientação adequada pode cair em armadilhas de intermediários ilegais que cobram por serviços gratuitos. Vale alocar um técnico para orientação?',
    consequencias:{acolher:'Orientação jurídica prestada. Casal regulariza situação em 2 semanas. Passam a ajudar como voluntários.',estabilizar:'Orientação básica. Casal tenta sozinho, perde tempo, mas eventualmente regulariza em 2 meses.',encaminhar:'Caem em mãos de "despachante" que cobra R$800 por serviço gratuito.'},
    b:4,ab:3,t:3,pts:22,flag:'🇻🇪'
  },
  {
    nome_base:'Sr. Pedraza',prioridade:'estavel',
    historia:'Héctor Pedraza, 33, mecânico de Maracaibo. Chegou há 3 dias, está dormindo na rua. Tem habilidade profissional mas sem documentos para trabalhar formalmente.',
    lei:'Portaria Interministerial MJSP/MRE nº 19/2021 — autorização de residência para venezuelanos, que permite emitir a Carteira de Trabalho. Lei 9.474/1997, Art. 21, §1º — o protocolo de refúgio também dá direito à Carteira de Trabalho provisória.',
    dilema:'Héctor não precisa de abrigo urgente, mas sem documentação de trabalho, ficará preso na informalidade. Investir tempo de equipe nisso agora libera uma vaga de abrigo mais tarde.',
    consequencias:{acolher:'Orientado e encaminhado ao SINE. Consegue emprego formal em 3 semanas. Deixa de usar serviços do abrigo.',estabilizar:'Recebe lista de serviços. Demora 2 meses para regularizar por conta própria.',encaminhar:'Fica na informalidade. Renda baixa e irregular. Volta a pedir assistência em 1 mês.'},
    b:3,ab:3,t:2,pts:18,flag:'🇻🇪'
  },
  {
    nome_base:'Sra. Mendoza',prioridade:'estavel',
    historia:'Patricia Mendoza, 38, cozinheira de Caracas. Chegou há 1 semana com irmã já estabelecida em Boa Vista. Precisa apenas de orientação para regularização.',
    lei:'Portaria Interministerial MJSP/MRE nº 19/2021 — autorização de residência para venezuelanos. Lei 13.445/2017, Art. 30 e Art. 37 — residência para reunião familiar.',
    dilema:'O caso é simples e Patricia tem apoio da irmã. Mas ela relata que várias amigas estão em situação mais grave e não sabem onde buscar ajuda. Orientá-la a trazer as amigas aumenta a demanda.',
    consequencias:{acolher:'Patricia regularizada rapidamente. Traz 4 amigas que também recebem ajuda.',estabilizar:'Orientação básica. Patricia se resolve, amigas continuam sem apoio.',encaminhar:'Resolve sozinha com a irmã. Sem impacto coletivo.'},
    b:2,ab:2,t:1,pts:12,flag:'🇻🇪'
  },
  {
    nome_base:'Família Rivas',prioridade:'estavel',
    historia:'Roberto Rivas, 40, com esposa e três filhos adolescentes. Chegaram em situação estável, com algum dinheiro economizado. Buscam orientação sobre escola para os filhos.',
    lei:'Art. 205 CF/88 — educação é direito de todos. Resolução CNE/CEB nº 1/2020 — garante a matrícula de crianças migrantes e refugiadas na escola pública, mesmo sem documentos.',
    dilema:'Escola pública tem vagas, mas diretor local está relutante em aceitar as crianças por pressão de pais brasileiros. Intervir diretamente pode criar conflito com a gestão escolar local.',
    consequencias:{acolher:'Intervenção junto à escola. Crianças matriculadas. Diretor recebe capacitação sobre direitos.',estabilizar:'Carta de orientação fornecida. Família tenta negociar, consegue matrícula com dificuldade.',encaminhar:'Família busca apoio na Defensoria. Processo lento. Crianças perdem 1 mês de aula.'},
    b:2,ab:2,t:1,pts:10,flag:'🇻🇪'
  },

  {
    nome_base:'Bebê Valentina',prioridade:'critico',
    historia:'Uma mulher desconhecida deixou uma bebê de 3 meses na entrada do abrigo com bilhete: "Me chamo Valentina. Minha mãe não consegue me cuidar. Por favor." Bebê em boa saúde, mas precisando de leite e fraldas urgente.',
    lei:'ECA Art. 7º e 19 — criança tem direito à vida e à convivência familiar. ECA Art. 93 — o acolhimento de urgência deve ser comunicado ao Juiz da Infância em até 24 horas. ECA Art. 13 — o Conselho Tutelar deve ser comunicado.',
    dilema:'Acolher significa assumir responsabilidade legal pela criança até o Conselho Tutelar agir. Encaminhar diretamente pode expô-la a riscos no percurso. Cada hora conta.',
    consequencias:{acolher:'Valentina é acolhida. Mãe localizada 2 dias depois — estava em crise psicológica. Recebe apoio e reencontra a filha.',estabilizar:'Assistência de primeiros cuidados prestada. Conselho Tutelar acionado. Bebê aguarda em segurança.',encaminhar:'Transferida para UPA. Sistema lento. Bebê fica sem cuidado específico por horas.'},
    b:11,ab:9,t:8,pts:65,flag:'🇻🇪'
  },
  {
    nome_base:'Prof. Castillo',prioridade:'grave',
    historia:'Eduardo Castillo, 62, ex-reitor de universidade em Valencia. Chegou com sua esposa Lidia, 60, que tem Alzheimer em estágio inicial. Eduardo é cuidador integral. Ambos vieram para ficar perto do filho estabelecido em Manaus — mas o filho sumiu.',
    lei:'Art. 230 CF/88 — proteção à pessoa idosa. Estatuto da Pessoa Idosa (Lei 10.741/2003), Art. 3º — prioridade e proteção integral. Lei 13.445/2017, Art. 4º, VIII — acesso à saúde e à assistência social.',
    dilema:'O abrigo não tem estrutura de cuidado para Alzheimer. Acolher significa improviso. Encaminhar para serviço geriátrico sobrecarrega o SUS local. Contatar o filho ausente consome tempo da equipe.',
    consequencias:{acolher:'Casal acolhido. Filho localizado em 3 dias — havia trocado de número. Família reunida em Manaus.',estabilizar:'Assistência básica. Lidia fica desorientada no ambiente novo. Eduardo exausto.',encaminhar:'Encaminhados ao CRAS. Fila de 3 semanas. Eduardo cuida sozinho sem apoio.'},
    b:7,ab:8,t:6,pts:40,flag:'🇻🇪'
  },
  {
    nome_base:'Grupo Artistas',prioridade:'moderado',
    historia:'Cinco músicos de uma banda de rock de Caracas. Jovens entre 22 e 28 anos, saudáveis, com equipamentos. Querem trabalhar com música em Boa Vista mas não sabem como regularizar sua situação artística.',
    lei:'Lei 13.445/2017, Art. 14 — visto temporário para trabalho. Portaria Interministerial MJSP/MRE nº 19/2021 — autorização de residência para venezuelanos. Convenção da UNESCO sobre a diversidade cultural (2005).',
    dilema:'O grupo não está em situação de vulnerabilidade imediata, mas sem orientação pode cair na informalidade ou ser explorado por promotores locais. Dedicar atenção a eles agora libera recursos no futuro.',
    consequencias:{acolher:'Orientados e regularizados. Fazem show beneficente para o abrigo. Arrecadam doações extras.',estabilizar:'Orientação básica. Se viram parcialmente, trabalham informalmente por 2 meses.',encaminhar:'Caem nas mãos de empresário que leva 60% dos cachês. Exploração disfarçada.'},
    b:3,ab:2,t:3,pts:20,flag:'🇻🇪'
  },
  {
    nome_base:'Sra. Ochoa',prioridade:'critico',
    historia:'Luisa Ochoa, 44, com sinais claros de violência doméstica — hematomas no rosto e braços. Veio com o agressor, que afirma ser seu marido e diz que ela "caiu". Ela não fala, olha para o chão.',
    lei:'Lei 11.340/2006 (Maria da Penha), Art. 2º — protege toda mulher, inclusive estrangeiras. Art. 22 — medidas protetivas de urgência, como o afastamento do agressor. Art. 226, §8º CF/88.',
    dilema:'O agressor está presente e agressivo. Separar Luisa imediatamente pode provocar reação violenta no local. Mas não agir a deixa em perigo. Cada minuto importa.',
    consequencias:{acolher:'Luisa separada com discrição. Aciona-se a delegacia da mulher. Ela revela situação de cárcere privado de 2 anos.',estabilizar:'Assistência prestada com o agressor presente. Luisa não consegue falar a verdade. Situação continua.',encaminhar:'Encaminhados juntos. Situação de violência continua sem interrupção.'},
    b:9,ab:8,t:10,pts:62,flag:'🇻🇪'
  },
  {
    nome_base:'Família Suárez',prioridade:'critico',
    historia:'Carmen Suárez, 32, chegou com três filhos pequenos (2, 5 e 7 anos) após o marido ser preso em Caracas por participar de protesto. Ela atravessou a fronteira à noite com as crianças e foi encontrada desorientada perto da rodovia BR-174.',
    lei:'ACNUR Diretrizes de Proteção — mulheres chefes de família em situação de risco merecem atenção prioritária. ECA Art. 98 — crianças em risco devem ser imediatamente acolhidas.',
    dilema:'Carmen está em estado de choque e as crianças com fome. O abrigo feminino está lotado. Usar vagas do abrigo misto pode expor as crianças a situações inadequadas, mas não atender é inadmissível.',
    consequencias:{acolher:'Família acolhida em espaço separado improviado. Crianças recebem alimentação. Carmen começa acompanhamento psicológico.',estabilizar:'Alimentação fornecida, mas família dorme em área comum. Crianças choram a noite toda.',encaminhar:'Referenciada para abrigo municipal já no limite. Família passa 3 dias sem atenção especializada.'},
    b:10,ab:10,t:8,pts:62,flag:'🇻🇪'
  },
  {
    nome_base:'Sr. Bolivar',prioridade:'grave',
    historia:'Ernesto Bolívar, 55, jornalista independente de Caracas. Chegou com pen-drives contendo documentação de violações de direitos humanos pelo governo venezuelano. Teme ser perseguido e quer solicitar refúgio político.',
    lei:'Lei 9.474/97 Art. 1º, I — perseguição por opinião política e atividade jornalística. Convenção sobre o Estatuto dos Refugiados (1951) — Art. 1º.',
    dilema:'Os pen-drives podem colocar o abrigo em risco caso agentes venezuelanos monitorem a fronteira. Mas as evidências são valiosas para organizações de direitos humanos. Receber ou orientar a entrar em contato com ONGs especializadas?',
    consequencias:{acolher:'Ernesto acolhido. Material encaminhado para ACNUR com seu consentimento. Refúgio concedido em 2 meses.',estabilizar:'Assistência básica. Ernesto mantém os pen-drives, fica em situação irregular por semanas.',encaminhar:'Ernesto vai a outra cidade buscar ajuda. No caminho, é abordado e o material destruído.'},
    b:6,ab:5,t:5,pts:38,flag:'🇻🇪'
  },
  {
    nome_base:'Grupo Wayuu',prioridade:'moderado',
    historia:'Família indígena Wayuu — avó (68), filha (35) e netos (8 e 11). Vieram da região de Maicao. Falam pouco português e espanhol; sua língua principal é o wayuunaiki. Buscam comunidade Wayuu já estabelecida em Roraima.',
    lei:'Constituição Federal Art. 231 — proteção aos povos indígenas. Lei 13.445/17 — proteção especial a grupos vulneráveis. Convenção 169 OIT — direitos dos povos indígenas.',
    dilema:'O atendimento sem intérprete Wayuu é ineficaz e pode traumatizar a família. Esperar por um intérprete demora 2 dias. Atender sem comunicação adequada ou buscar apoio da FUNAI antes?',
    consequencias:{acolher:'FUNAI acionada, intérprete voluntário encontrado em 1 dia. Família reencontra comunidade Wayuu em Pacaraima.',estabilizar:'Atendimento precário com gestos e espanhol básico. Família fica desorientada, mas segura.',encaminhar:'Encaminhados ao CRAS sem intérprete. Família não consegue comunicar suas necessidades. Voltam sozinhos.'},
    b:4,ab:4,t:6,pts:28,flag:'🇻🇪'
  },
  {
    nome_base:'Jovem Díaz',prioridade:'estavel',
    historia:'Gabriela Díaz, 22, estudante de engenharia de Mérida. Veio sozinha, com laptop e documentos acadêmicos. Quer transferir seus créditos para a UFRR e solicitar bolsa para continuar os estudos.',
    lei:'Lei 9.394/96 (LDB), Art. 48 — revalidação de diplomas estrangeiros. Resolução CNE/CES nº 3/2016 — normas de revalidação de diplomas. Lei 9.474/1997, Art. 44 — o reconhecimento de diplomas de refugiados deve ser facilitado.',
    dilema:'Gabriela não precisa de abrigo, mas precisa de orientação jurídica e académica detalhada que consome tempo de equipe. Dar atenção plena agora pode ajudar outras jovens a buscar o mesmo caminho.',
    consequencias:{acolher:'Orientada completamente. Gabriela ingressa na UFRR com aproveitamento de 60% dos créditos. Torna-se embaixadora do programa.',estabilizar:'Orientação básica. Gabriela passa 3 meses navegando a burocracia sozinha.',encaminhar:'Encaminhada à Diretoria Acadêmica da UFRR sem apoio. Processo trava por documentação.'},
    b:2,ab:2,t:3,pts:15,flag:'🇻🇪'
  },
  /* ═══ CASOS DA HISTÓRIA (v16) — aparecem em dias fixos ═══ */
  {
    nome_base:"Eng. Salazar",prioridade:"estavel",soHist:true,dia:1,
    historia:"Rafael Salazar, 36, engenheiro eletricista de Valencia. Chegou há duas semanas com o protocolo de refúgio na mão e um currículo impresso. Fala português básico e diz uma frase por dia: “Eu não vim pedir esmola, vim trabalhar.”",
    lei:"Lei 9.474/1997, Art. 21, §1º — o protocolo de refúgio autoriza a emissão da Carteira de Trabalho provisória. Lei 13.445/2017 (Lei de Migração) — acesso ao trabalho e igualdade de tratamento.",
    dilema:"Acolher ocupa uma vaga de que outra família pode precisar. Já um profissional qualificado e com documentos em dia consegue se sustentar em poucas semanas, se alguém o conectar a uma vaga.",
    consequencias:{acolher:"Rafael fica no abrigo por duas semanas, estuda português à noite e acaba conseguindo um emprego por conta própria. Funcionou, mas ocupou uma vaga por mais tempo que o necessário.",estabilizar:"Recebe alimentação e orientação básica. Rafael segue procurando emprego sozinho, sem apoio para chegar às vagas.",encaminhar:"Encaminhado ao SINE sem acompanhamento. Rafael volta três vezes por falta de informação sobre os documentos."},
    b:3,ab:3,t:2,pts:20,flag:"🇻🇪"
  },
  {
    nome_base:"Enf. Carolina Ruiz",prioridade:"moderado",soHist:true,dia:2,
    historia:"Carolina Ruiz, 31, enfermeira de Barquisimeto, com dez anos de hospital. Pegou o ônibus até Boa Vista com o diploma na bolsa e uma carta de recomendação. O protocolo de refúgio venceu faz um mês e ela tem medo de ser multada.",
    lei:"Lei 9.474/1997, Art. 21 — o protocolo deve ser renovado junto à Polícia Federal. Lei 13.445/2017, Art. 3º — a irregularidade documental não pode impedir o acesso a direitos básicos.",
    dilema:"Sem protocolo válido, nenhuma clínica vai contratá-la. Por outro lado, ela tem uma qualificação rara em Boa Vista. Resolver o documento primeiro ou procurar a vaga já?",
    consequencias:{acolher:"Carolina ganha um teto e ajuda a equipe de saúde do abrigo, mas o protocolo continua vencido por mais uma semana.",estabilizar:"Recebe orientação e kit de higiene. Continua com o protocolo vencido e o medo de ser multada.",encaminhar:"Encaminhada à PF sem acompanhamento. Perde a vez na fila e volta ao abrigo sem solução."},
    b:4,ab:3,t:3,pts:28,flag:"🇻🇪"
  },
  {
    nome_base:"Sra. Quintero",prioridade:"grave",soHist:true,dia:3,
    historia:"Marisol Quintero, 27, mãe solo de uma menina de 4 anos. Mostra no celular uma conversa de WhatsApp: um “Sr. Barrios” oferece trabalho de doméstica em Manaus, com salário em dólar e passagem paga. Ela está animada, mas não sabe dizer o endereço nem o nome da família que a contrataria.",
    lei:"Lei 13.344/2016 — define o tráfico de pessoas, inclusive pelo aliciamento com falsa oferta de emprego. Protocolo de Palermo (ONU, 2000) — a vítima não é criminalizada e tem direito à proteção.",
    dilema:"Ela é adulta e quer ir. Mas as ofertas muito vantajosas, sem contrato e com exigência de segredo costumam ser armadilhas. Respeitar a escolha ou intervir?",
    consequencias:{acolher:"Marisol fica no abrigo e agradece, mas ainda conversa com o “Sr. Barrios” por mensagem.",estabilizar:"Recebe alimentação e uma conversa de orientação. Quem decide é ela, e ela segue em contato com o aliciador.",encaminhar:"Encaminhada ao CRAS sem alerta sobre a oferta. Marisol aceita o convite na semana seguinte."},
    b:4,ab:4,t:4,pts:40,flag:"🇻🇪"
  },
  {
    nome_base:"Família Arias",prioridade:"moderado",soHist:true,dia:4,
    historia:"Gustavo Arias, 39, eletricista de Maracay, chegou sozinho com os filhos Mateo (9) e Sofía (5). Os dois dormem agarrados a ele. Um voluntário cochichou: “Pai sozinho com duas crianças calmas demais... não parece certo.” Gustavo mostra certidões de nascimento e um vídeo da esposa, que ficou cuidando da avó doente e chega em duas semanas.",
    lei:"Convenção de 1951, Art. 3º — não discriminação por país de origem. Lei 13.445/2017, Art. 3º — repúdio à xenofobia. Lei 9.474/1997 — proteção à unidade familiar.",
    dilema:"Desconfiar de todo pai sozinho é preconceito. Ignorar sinais reais é negligência. A diferença está nos fatos conferidos, e não na impressão.",
    consequencias:{acolher:"A família é acolhida. Duas semanas depois a mãe chega e a família se reúne no abrigo. Gustavo vira voluntário da manutenção elétrica.",estabilizar:"Gustavo recebe apoio básico e agradece. Dorme pouco, mas conta com a equipe.",encaminhar:"Encaminhados a outro abrigo, a família perde dois dias de acolhida e a confiança na equipe."},
    b:4,ab:4,t:3,pts:25,flag:"🇻🇪"
  },
  {
    nome_base:"Rapazes do Contratante",prioridade:"grave",soHist:true,dia:5,
    historia:"Quatro rapazes entre 19 e 24 anos chegaram juntos de um ônibus fretado. Dizem que já têm emprego em uma obra “do outro lado do estado” e que só param no abrigo para tomar banho. Um deles tem o celular tomado e olha o tempo todo para um carro estacionado do outro lado da rua.",
    lei:"Código Penal, Art. 149 — reduzir alguém a condição análoga à de escravo, inclusive por dívida contraída. Lei 13.344/2016 — tráfico de pessoas para trabalho forçado.",
    dilema:"Eles dizem que estão bem e querem ir. Mas se estiverem endividados e sem documentos, a “liberdade” é só aparente. Aceitar a versão deles ou investigar?",
    consequencias:{acolher:"Os rapazes tomam banho, comem, dormem uma noite e seguem viagem na manhã seguinte, no mesmo ônibus.",estabilizar:"Recebem alimentação e uma conversa rápida. Nenhum quer falar sobre o contratante.",encaminhar:"Encaminhados a outro serviço, eles somem antes de chegar."},
    b:5,ab:5,t:4,pts:42,flag:"🇻🇪"
  },
  {
    nome_base:"Yusmary (15) e o “tio”",prioridade:"critico",soHist:true,dia:7,
    historia:"Yusmary tem 15 anos. Chegou de mãos dadas com um homem que se apresenta como “tio”, mas ele não sabe a data de nascimento dela. A menina só responde depois de olhar para ele. O homem diz que vai levá-la “para um trabalho” e se irrita quando a equipe tenta falar com ela a sós.",
    lei:"ECA, Art. 98 e Art. 5º — crianças e adolescentes em risco devem ser protegidos com prioridade absoluta. Lei 13.344/2016. Convenção sobre os Direitos da Criança (ONU), Art. 3º — interesse superior da criança.",
    dilema:"O homem tem um documento que diz ser parente dela. Mas os fatos não batem. Separar a menina dele sem prova pode machucar. Deixá-la ir pode ser irreversível.",
    consequencias:{acolher:"Yusmary é acolhida no abrigo, mas o “tio” volta à noite com um papel assinado e a leva embora.",estabilizar:"Recebe água, comida e um cobertor. Antes do amanhecer, o homem a leva.",encaminhar:"Encaminhada sem acompanhamento, Yusmary desaparece do registro do abrigo."},
    b:6,ab:6,t:6,pts:60,flag:"🇻🇪"
  }

];

// Melhorias: a cada 2 dias o jogador escolhe 1 entre 3 sorteadas
// (ver mostrarUpgrade). Cada uma altera os recursos ou uma regra do dia.
const UPGRADES=[
  {icon:'💰',nome:'Captação de Recursos',desc:'Orçamento +25%',apply:G=>{G.res.orcamento=Math.min(100,G.res.orcamento+25);}},
  {icon:'🏠',nome:'Expansão do Abrigo',desc:'Capacidade de abrigo +25%',apply:G=>{G.res.abrigo=Math.min(100,G.res.abrigo+25);}},
  {icon:'👥',nome:'Voluntários Novos',desc:'Equipe +25%',apply:G=>{G.res.equipe=Math.min(100,G.res.equipe+25);}},
  {icon:'📺',nome:'Reportagem Positiva',desc:'Reputação +20% e orçamento +10%',apply:G=>{G.res.reputacao=Math.min(100,G.res.reputacao+20);G.res.orcamento=Math.min(100,G.res.orcamento+10);}},
  {icon:'⚡',nome:'Protocolo Ágil',desc:'Próximo acolhimento custa 30% menos',apply:G=>{G.desconto=(G.difBase||1)*.7;}},
  {icon:'🚐',nome:'Van de Apoio',desc:'Encaminhar não perde casos críticos (1x)',apply:G=>{G.encSalvo=true;}},
  {icon:'🤝',nome:'ONG Parceira',desc:'Assistência recupera 5% de abrigo',apply:G=>{G.assistBonus=true;}},
  {icon:'🏅',nome:'Equipe Especializada',desc:'Acolher dá +20 pontos extras',apply:G=>{G.bonusPts=20;}},
  {icon:'⚖️',nome:'Assessoria Jurídica',desc:'Dilemas legais não afetam reputação',apply:G=>{G.shieldLegal=true;}},
  {icon:'🔋',nome:'Força-tarefa',desc:'Equipe não se desgasta neste dia',apply:G=>{G.semDesgaste=true;}},
];

// Eventos de crise: ao começar um dia há 45% de chance de um deles aparecer.
// Cada opção (choices) aplica efeitos diferentes nos recursos (fx).
const EVENTOS=[
  {titulo:'🌧️ Chuva Torrencial',desc:'Tempestade fecha a rodovia BR-174. Família vulnerável fica presa do lado venezuelano por 2 dias.',choices:[
    {txt:'Mobilizar equipe na fronteira',fx:G=>{G.res.equipe=Math.max(0,G.res.equipe-15);G.res.reputacao=Math.min(100,G.res.reputacao+10);notif('Equipe -15, reputação +10.','warn');}},
    {txt:'Aguardar reabertura da via',fx:G=>{G.res.reputacao=Math.max(0,G.res.reputacao-8);notif('Família aguarda. Reputação -8.','warn');}},
  ]},
  {titulo:'📦 Doação da ACNUR',desc:'ACNUR aprovou uma doação emergencial de suprimentos para o abrigo.',choices:[
    {txt:'Aceitar e redistribuir',fx:G=>{G.res.orcamento=Math.min(100,G.res.orcamento+20);G.res.abrigo=Math.min(100,G.res.abrigo+15);notif('Orçamento +20, Abrigo +15!','good');}},
  ]},
  {titulo:'📰 Reportagem Negativa',desc:'Jornal local publicou matéria questionando o custo do abrigo para "recursos públicos". Pressão política.',choices:[
    {txt:'Dar entrevista com dados reais',fx:G=>{G.res.reputacao=Math.min(100,G.res.reputacao+12);notif('Reputação +12. Transparência funciona!','good');}},
    {txt:'Ignorar a reportagem',fx:G=>{G.res.reputacao=Math.max(0,G.res.reputacao-12);notif('Reputação -12. Silêncio foi mal interpretado.','err');}},
  ]},
  {titulo:'✊ Protesto Local',desc:'Moradores do bairro fizeram protesto contra a instalação do abrigo. Situação tensa.',choices:[
    {txt:'Promover reunião comunitária aberta',fx:G=>{G.res.equipe=Math.max(0,G.res.equipe-10);G.res.reputacao=Math.min(100,G.res.reputacao+15);notif('Diálogo: equipe -10, reputação +15.','warn');}},
    {txt:'Acionar segurança e isolar o abrigo',fx:G=>{G.res.orcamento=Math.max(0,G.res.orcamento-12);G.res.reputacao=Math.max(0,G.res.reputacao-10);notif('Escalou o conflito.','err');}},
  ]},

  {titulo:'🔥 Incêndio no Galpão',desc:'Um incêndio destruiu 30% da área de armazenamento de suprimentos. Sem vítimas, mas os recursos materiais foram comprometidos.',choices:[
    {txt:'Acionar bombeiros e reorganizar espaço',fx:G=>{G.res.abrigo=Math.max(0,G.res.abrigo-20);G.res.equipe=Math.max(0,G.res.equipe-10);notif('Abrigo -20, equipe -10. Tragédia controlada.','err');}},
    {txt:'Pedir ajuda emergencial à prefeitura',fx:G=>{G.res.orcamento=Math.max(0,G.res.orcamento-10);G.res.reputacao=Math.min(100,G.res.reputacao+8);notif('Orçamento -10, reputação +8.','warn');}},
  ]},
  {titulo:'🌟 Visita da ONU',desc:'Representantes do ACNUR visitarão o abrigo amanhã para avaliação. Uma boa impressão pode garantir financiamento.',choices:[
    {txt:'Preparar apresentação e organizar o espaço',fx:G=>{G.res.equipe=Math.max(0,G.res.equipe-8);G.res.reputacao=Math.min(100,G.res.reputacao+20);G.res.orcamento=Math.min(100,G.res.orcamento+15);notif('Visita um sucesso! Reputação +20, orçamento +15.','good');}},
    {txt:'Continuar a rotina normalmente',fx:G=>{notif('Visita sem impacto especial.','ok');}},
  ]},
  {titulo:'😷 Surto de Gripe',desc:'Vários imigrantes e funcionários estão doentes. A capacidade operacional cai temporariamente.',choices:[
    {txt:'Isolar área e chamar equipe médica voluntária',fx:G=>{G.res.orcamento=Math.max(0,G.res.orcamento-15);G.res.equipe=Math.min(100,G.res.equipe+10);notif('Surto controlado. Orçamento -15, equipe +10.','warn');}},
    {txt:'Aguardar a melhora natural',fx:G=>{G.res.equipe=Math.max(0,G.res.equipe-20);notif('Sem intervenção — equipe -20.','err');}},
  ]},
  {titulo:'📱 Viral nas Redes',desc:'Um vídeo de um acolhimento emocionante viralizou e o abrigo virou destaque positivo nas redes sociais.',choices:[
    {txt:'Aproveitar e lançar campanha de doações',fx:G=>{G.res.orcamento=Math.min(100,G.res.orcamento+20);G.res.reputacao=Math.min(100,G.res.reputacao+15);notif('Campanha! Orçamento +20, reputação +15!','good');}},
  ]},

  {titulo:'🤲 Voluntários Espontâneos',desc:'Grupo de estudantes universitários quer ajudar voluntariamente no fim de semana.',choices:[
    {txt:'Aceitar e capacitar rapidamente',fx:G=>{G.res.equipe=Math.min(100,G.res.equipe+18);notif('Equipe +18! Voluntários integrados.','good');}},
    {txt:'Agradecer mas declinar por falta de estrutura',fx:G=>{notif('Sem impacto nos recursos.','ok');}},
  ]},
  {titulo:'🏛️ Recurso Federal',desc:'Governo federal liberou verba emergencial para estados de fronteira.',choices:[
    {txt:'Solicitar formalmente',fx:G=>{G.res.orcamento=Math.min(100,G.res.orcamento+25);notif('Orçamento +25!','good');}},
  ]},
];

