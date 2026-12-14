"use strict";
var L = function(id,t,obj){return {id:id,t:t,obj:obj};};

var M0 = {
 id:"0", t:"Segurança, bancada e diário", sem:1, full:true,
 objetivo:"No fim tens uma bancada segura e organizada, um diário em uso e uma rotina semanal. Consegues classificar os riscos de qualquer aparelho antes de o abrir.",
 prereq:"Nenhum.",
 duracao:"1 semana (cerca de 15 h). Se sobrar tempo e o material já tiver chegado, adianta a lição 1.1.1.",
 projeto:"Bancada pronta: zonas definidas, lista de nunca afixada, diferencial de casa testado, um aparelho a pilhas desmontado e remontado, e a primeira entrada completa no diário (avaria provocada, diagnosticada sem instrumentos).",
 teste:"Em 20 minutos, com um aparelho que nunca abriste (a pilhas ou com transformador externo): responde por escrito às três perguntas de segurança, desmonta-o com fotografias e mapa de parafusos, e volta a montá-lo.",
 criterios:[
  "As três perguntas de segurança estão respondidas antes de tocares num parafuso.",
  "O aparelho fecha sem folgas, sem parafusos a sobrar e funciona como antes.",
  "A entrada do diário tem o valor esperado escrito antes de cada teste.",
  "Respondes de memória a pelo menos 80 % das perguntas de verificação do módulo.",
  "Fotografias da bancada, do aparelho desmontado e a entrada do diário enviadas ao mentor e criticadas."
 ],
 reprova:"Se falhar qualquer um dos três primeiros critérios, repete o teste com outro aparelho.",
 lessons:[
 {id:"0.1", t:"Mapa de riscos",
  obj:"Identificar, antes de abrir qualquer equipamento, o que nele te pode ferir e que regra se aplica.",
  conceito:[
   "O perigo na bancada raramente está onde o principiante olha. O que mata é a corrente através do corpo: a 230 V bastam algumas dezenas de miliamperes pelo peito. O diferencial de 30 mA de casa protege de um contacto entre fase e terra. Não protege de um contacto entre fase e neutro, nem no secundário de um transformador de isolamento.",
   "Energia armazenada. O condensador principal de uma fonte comutada fica a cerca de 325 V DC (230 V × √2) e pode manter carga minutos ou horas depois de tirares a ficha. Uma bateria de carro não dá choque, mas fornece centenas de amperes: um anel ou uma chave em curto ficam ao rubro em segundos. Uma célula de lítio furada ou em curto entra em fuga térmica.",
   "No automóvel. Airbags e pré-tensores são pirotécnicos e disparam com correntes pequenas. A alta tensão de híbridos e elétricos (cabos cor de laranja, 200 a 800 V DC) é letal. O common-rail trabalha acima de 1500 bar e um jato de gasóleo perfura a pele.",
   "Riscos banais, que são os que acontecem todas as semanas: ferro a 350 °C, salpicos de solda nos olhos, fumos de fluxo.",
   "Âmbito por nível. Níveis 0 e 1 e módulos 2.1 a 2.4: só baixa tensão (até 24 V, USB ou transformador externo). Módulo 2.5: rede, com isolamento. Nível 4 em diante: carro. Módulo 6.5: alta tensão só em teoria."
  ],
  lista:[
   "Nunca abrir, medir ou desligar nada do circuito de alta tensão de um híbrido ou elétrico sem formação certificada.",
   "Nunca medir a resistência de um airbag ou pré-tensor com o multímetro, nem lhe ligar uma fonte.",
   "Nunca desapertar tubos de alta pressão de combustível com o motor a trabalhar ou acabado de desligar.",
   "Nunca trabalhar em equipamento aberto ligado aos 230 V antes de concluir o módulo 2.5.",
   "Nunca ligar a massa do osciloscópio a um circuito ligado à rede sem isolamento (explicado no 2.5).",
   "Nunca carregar, furar ou dessoldar células de lítio inchadas.",
   "Nunca trabalhar com tensões perigosas quando estás cansado ou sozinho em casa."
  ],
  como:"Aqui a ordem é ler primeiro e fazer depois: a segurança é a exceção à regra de experimentar antes de estudar. Logo a seguir tornas tudo concreto com uma inspeção à tua casa, porque te lembras melhor de uma regra ligada ao teu quadro elétrico do que de uma regra abstrata.",
  onde:[
   "Livro: Michael Geier, How to Diagnose and Fix Everything Electronic. Lê o capítulo 3, «Danger, Danger! Staying Safe» (2.ª edição de 2015; já existe uma 3.ª edição de 2024 com numeração possivelmente diferente).",
   "YouTube: EEVblog #279, How NOT To Blow Up Your Oscilloscope. Vê só os primeiros 10 minutos por agora; voltas a ele no módulo 2.5.",
   "Documentação: as precauções de segurança para airbags e alta tensão do fabricante, no portal erWin da Volkswagen. Atenção: o portal novo deixou de aceitar particulares e só vende acesso a empresas registadas. No Nível 4 vês alternativas.",
   "Portugal: as Regras Técnicas das Instalações Elétricas de Baixa Tensão exigem diferencial de alta sensibilidade nas tomadas. Se a tua casa é antiga, confirma que existe."
  ],
  passos:[
   "No quadro elétrico, localiza o interruptor diferencial e lê a sensibilidade. Deve dizer 30 mA (ou 0,03 A).",
   "Avisa quem está em casa, desliga o computador e carrega no botão de teste (T). O diferencial tem de disparar.",
   "Identifica o disjuntor que alimenta a tomada da bancada e cola-lhe uma etiqueta.",
   "Escreve à mão a lista de nunca e afixa-a na bancada.",
   "Combina o plano de emergência com quem vive contigo: onde se corta a corrente, ligar 112, e nunca tocar em alguém que esteja em contacto com tensão antes de a cortar.",
   "Pega em três aparelhos de casa, sem os abrir. Para cada um, regista no diário: como é alimentado (rede direta, transformador externo, bateria), que energia fica armazenada depois de desligado e o que te poderia ferir lá dentro."
  ],
  resultado:"O diferencial disparou no teste, a lista está afixada e tens no diário a classificação de três aparelhos.",
  material:["Nada a comprar. Papel, caneta e fita-cola."],
  erros:[
   "Tratar o diferencial como proteção total. Ele não vê um contacto entre fase e neutro.",
   "Pensar que tirar a ficha torna o aparelho seguro. Os condensadores continuam carregados.",
   "Pensar que 12 V não fazem mal. O perigo é a corrente de curto-circuito e o calor.",
   "Usar anéis, pulseiras ou relógio metálico junto de baterias."
  ],
  seg:"Se o diferencial não disparar no teste, ou não existir, não avances para nada ligado à rede e chama um eletricista.",
  verif:[
   ["Porque é que o condensador principal de uma fonte comutada tem cerca de 325 V se a rede é de 230 V?","230 V é o valor eficaz. Depois da retificação, o condensador carrega até ao valor de pico, 230 × √2 ≈ 325 V. Em fontes com correção ativa do fator de potência chega a 380–400 V."],
   ["O diferencial de 30 mA protege-te se tocares na fase e no neutro ao mesmo tempo? Porquê?","Não. O diferencial compara a corrente que sai pela fase com a que volta pelo neutro. Nesse contacto a corrente passa por ti e volta pelo neutro, a soma é zero e ele não dispara."],
   ["Se 12 V não dão choque, qual é o perigo de uma bateria de carro?","A corrente de curto-circuito, de centenas a mais de mil amperes: metal ao rubro, queimaduras, arco, cablagem a arder e, com faíscas junto de uma bateria a carregar, explosão do hidrogénio libertado."],
   ["Porque não se mede um airbag com o multímetro?","O multímetro injeta uma corrente de teste e o ignitor tem resistência muito baixa (poucos ohms). Essa corrente pode ser suficiente para o detonar. O circuito diagnostica-se pela unidade de comando com a ferramenta de diagnóstico."],
   ["Que três perguntas fazes antes de abrir qualquer equipamento?","Como é alimentado? Que energia fica armazenada depois de desligado? O que me pode ferir lá dentro (elétrico, térmico, mecânico, químico) e que regra da lista se aplica?"]
  ],
  rev:"É a primeira lição, não há nada para rever. Guarda as respostas acima para os primeiros cartões de revisão da lição 0.4."
 },
 {id:"0.2", t:"ESD e organização da bancada",
  obj:"Montar uma bancada onde os componentes não morrem por descarga eletrostática e onde nada se perde.",
  conceito:[
   "A andar em casa carregas-te a vários quilovolts. Só sentes a descarga acima de uns 3 kV, e muitos circuitos integrados estão classificados para cerca de 2 kV no modelo do corpo humano. Ou seja, consegues danificar um componente sem sentires nada.",
   "O pior dano é o latente: o componente passa no teste e falha semanas depois. Numa reparação entregue a um cliente, isto é devastador porque nunca vais relacionar a falha com a causa.",
   "A proteção consiste em pôr tudo ao mesmo potencial: tapete, pulseira, tu e a placa. A resistência de 1 MΩ no cabo da pulseira serve para te proteger a ti, limitando a corrente se tocares numa tensão. Pega nas placas pelas bordas e guarda-as em sacos metalizados.",
   "Organização. Define três zonas na mesa: zona quente (soldar), zona de medição e zona de desmontagem. Tem um só projeto aberto de cada vez. Fotografa antes de cada passo de desmontagem e guarda os parafusos num mapa que reproduza a posição de origem."
  ],
  como:"Fazer primeiro: desmontas um aparelho morto e sem valor só para treinar o processo de desmontagem documentada. É um hábito motor e de procedimento, e esses aprendem-se com as mãos.",
  onde:[
   "Guias de desmontagem do iFixit (ifixit.com): escolhe um guia de um aparelho parecido com o teu e repara na técnica com palhetas e nos clipes escondidos.",
   "Datasheet do 74HC00 (Nexperia ou Texas Instruments): procura a linha de classificação ESD (HBM) na tabela de valores máximos.",
   "YouTube: pesquisa «EEVblog ESD». Há vídeos do Dave Jones sobre mitos de ESD; não tenho o número exato do episódio.",
   "Fórum: EEVblog Forum, secção Beginners, para mostrares a bancada e pedires críticas."
  ],
  passos:[
   "Marca as três zonas na mesa. Põe o tapete na zona de trabalho e liga a pulseira ao ponto de terra do tapete.",
   "Abre o datasheet do 74HC00, encontra a classificação ESD (HBM) e anota o valor ao lado dos 3 kV que consegues sentir.",
   "Escolhe um aparelho a pilhas avariado (comando, rato, brinquedo). Tira as pilhas.",
   "Desmonta-o com fotografia antes de cada passo. Procura parafusos debaixo de etiquetas e pés de borracha. Põe cada parafuso no mapa.",
   "Se houver cabos planos, levanta a patilha do conector antes de puxar.",
   "Volta a montar. Tem de fechar sem folgas e sem sobras.",
   "Regista no diário o que te surpreendeu."
  ],
  resultado:"Aparelho remontado sem parafusos a sobrar, sequência de fotografias guardada e o valor HBM anotado (tipicamente na ordem dos 2 kV).",
  material:[
   "Tapete de silicone resistente ao calor ou tapete ESD.",
   "Pulseira antiestática com cabo de 1 MΩ.",
   "Kit de chaves de precisão com palhetas de plástico.",
   "Tabuleiro magnético ou caixa de compartimentos (uma cuvete de gelo serve).",
   "Um aparelho a pilhas avariado. Onde arranjar: gavetas de casa, familiares, anúncios «para peças»."
  ],
  erros:[
   "Forçar plásticos. Se não abre, falta um parafuso ou um clipe.",
   "Trocar parafusos de comprimentos diferentes. Um parafuso comprido no sítio errado fura uma pista ou um ecrã.",
   "Ter a pulseira no pulso mas ligada a nada.",
   "Puxar cabos planos sem levantar a patilha do conector."
  ],
  seg:"Nesta lição só abres aparelhos a pilhas, sem pilhas lá dentro. Nada com fonte de 230 V interna (regra 4 da lista de nunca).",
  verif:[
   ["Para que serve a resistência de 1 MΩ da pulseira?","Para limitar a corrente através do teu corpo se tocares numa tensão perigosa. A descarga estática continua a escoar depressa: com cerca de 100 pF de capacidade do corpo, a constante de tempo é da ordem de 0,1 ms."],
   ["Porque é que o dano latente é pior do que a falha imediata?","Porque o componente passa no teste e falha mais tarde, em serviço. Não consegues relacionar a falha com a causa e a reparação volta para trás."],
   ["Qual é a diferença entre um saco rosa e um saco metalizado?","O saco rosa apenas não gera carga. O metalizado tem uma camada condutora que blinda o conteúdo contra campos e descargas externas. O que sai da bancada vai em saco metalizado."],
   ["Porque fazes um mapa de parafusos em vez de os juntar numa taça?","Porque têm comprimentos e roscas diferentes. Um parafuso mais comprido no furo errado danifica o que está por baixo, e a remontagem fica mais lenta e incerta."]
  ],
  rev:"Lição 0.1: antes de abrires o aparelho, responde em voz alta às três perguntas de segurança."
 },
 {id:"0.3", t:"Diário de bancada",
  obj:"Registar qualquer diagnóstico no formato sintoma, hipótese, medição, conclusão.",
  conceito:[
   "O diário é o teu registo de depuração. O método é o mesmo que usas em software: reproduzir, formular hipóteses, instrumentar, dividir o problema ao meio.",
   "A disciplina central é escrever o valor esperado antes de medir. Sem isso, qualquer medição parece fazer sentido depois de a veres, e deixas de aprender com as surpresas.",
   "Ordena as hipóteses por probabilidade e por facilidade de teste. Os testes baratos vão primeiro. Uma medição só vale a pena se o resultado for diferente consoante a hipótese que estiver certa.",
   "Regista também os falhanços. Com o tempo, o diário torna-se a tua base de conhecimento de avarias e a prova de competência que mostras a um cliente."
  ],
  modelo:[
   "Equipamento: marca, modelo, origem e custo.",
   "Sintoma: o que faz, o que não faz, em que condições, desde quando.",
   "Inspeção inicial: visual, cheiro, consumo em repouso.",
   "Hipóteses, ordenadas por probabilidade e facilidade de teste.",
   "Medições, uma linha por medição: hipótese testada, onde medi, o que esperava, o que medi, conclusão.",
   "Causa raiz.",
   "Reparação feita.",
   "Validação: como provei que ficou bom.",
   "O que aprendi e o que faria de outra forma."
  ],
  como:"Fazer primeiro: aplicas o método hoje, a uma avaria que não precisa de instrumentos, para perceberes que ele não depende das ferramentas. No fim usas o método de Feynman: explicas o diagnóstico em três frases a alguém que não é da área.",
  onde:[
   "Livro: David Agans, Debugging: The 9 Indispensable Rules. Curto e escrito para quem depura hardware e software. Lê as regras «Make it fail», «Quit thinking and look» e «Change one thing at a time».",
   "Livro: Geier, How to Diagnose and Fix Everything Electronic, capítulo 4, «I Fix, Therefore I Am: The Philosophy of Troubleshooting» (2.ª edição).",
   "Nesta página: o separador Diário de bancada tem o modelo pronto a preencher."
  ],
  passos:[
   "Pede a alguém que avarie uma lanterna ou um comando sem te dizer como: uma pilha ao contrário, um bocado de fita-cola num contacto, uma pilha gasta. É a tua primeira avaria provocada.",
   "Abre o Diário de bancada e cria uma entrada. Escreve o sintoma exato.",
   "Lista pelo menos três hipóteses e ordena-as.",
   "Para cada teste, escreve o que esperas ver antes de o fazeres. Sem multímetro tens: troca por pilhas boas conhecidas, inspeção dos contactos, e a câmara do telemóvel para ver o LED infravermelho de um comando.",
   "Regista a causa raiz e valida: o aparelho funciona dez vezes seguidas?",
   "Explica o diagnóstico em três frases a alguém."
  ],
  resultado:"Uma entrada completa com três ou mais hipóteses, cada teste com o valor esperado escrito antes, e a causa validada.",
  material:["Uma lanterna ou comando a pilhas e duas pilhas boas."],
  erros:[
   "Escrever o diário no fim, de memória. Isso é uma reconstrução e esconde os passos errados.",
   "Sintoma vago, do tipo «não funciona».",
   "Saltar logo para a hipótese preferida sem listar as outras.",
   "Mudar duas coisas ao mesmo tempo.",
   "Dar a reparação por concluída sem a validar."
  ],
  seg:"Sem riscos específicos nesta lição.",
  verif:[
   ["Porque escreves o valor esperado antes de medir?","Porque torna a hipótese refutável. Depois de ver o resultado, a tendência é achar que já o esperávamos. A diferença entre o esperado e o medido é a informação mais útil do diagnóstico."],
   ["Tens três hipóteses: A (60 %, 30 minutos para testar), B (30 %, 1 minuto) e C (10 %, 1 minuto). Por que ordem as testas?","B, C e depois A. Em dois minutos eliminas ou confirmas 40 % da probabilidade. Se nenhuma se confirmar, A fica quase certa antes de gastares os 30 minutos."],
   ["O que distingue uma boa medição de uma medição inútil?","Uma boa medição dá resultados diferentes consoante a hipótese verdadeira. Se todas as hipóteses preveem o mesmo valor, a medição não elimina nenhuma."],
   ["Reescreve o sintoma «o rádio não funciona» de forma útil.","Por exemplo: «Não liga. Com 12 V na alimentação e na linha de ignição, o ecrã fica apagado e não há som. Consumo de 0 mA. Deixou de funcionar depois de um arranque com cabos.» Diz o que faz, o que não faz, as condições e o histórico."]
  ],
  rev:"Lição 0.1: as três perguntas de segurança. Lição 0.2: para onde vão os parafusos."
 },
 {id:"0.4", t:"Método de estudo",
  obj:"Montar a rotina semanal que transforma horas de bancada em competência que fica.",
  conceito:[
   "Das tuas 15 horas, cerca de 70 % devem ser de mãos na bancada, 20 % de estudo dirigido a uma dúvida concreta e 10 % de revisão.",
   "Prática deliberada: escolhes uma sub-competência no limite do que consegues, tens retorno imediato (fotografia da junta, medido contra esperado) e repetes corrigindo uma variável de cada vez.",
   "Recuperação ativa: fechas o material e respondes de memória, por escrito, antes de veres as respostas. Reler dá a sensação de saber; tentar lembrar é o que fixa.",
   "Repetição espaçada: os cartões servem para factos, valores e regras. As competências manuais e o raciocínio de diagnóstico revêem-se na bancada, e é para isso que cada lição tem uma secção de revisão espaçada.",
   "Regra do vídeo: não vês nenhum vídeo que não esteja ligado a uma tarefa de bancada dessa semana."
  ],
  rotina:[
   "Noite 1: lição nova. Conceito e início do exercício.",
   "Noites 2 e 3: exercício de bancada.",
   "Noite 4: verificação de memória, cartões novos e diário em dia.",
   "Sábado: bloco longo para o projeto ou reparação. Nos últimos 30 minutos planeias a semana seguinte e fazes o ponto de situação com o mentor."
  ],
  como:"Montar o sistema agora, numa só sessão. Um sistema de estudo que depende de força de vontade diária não dura; um que está no calendário dura.",
  onde:[
   "Livro: Brown, Roediger e McDaniel, Make It Stick, capítulos 1 a 3 (recuperação ativa e prática espaçada).",
   "Software: Anki (apps.ankiweb.net), gratuito em Windows e Android.",
   "Curso online: Learning How to Learn, de Barbara Oakley, no Coursera. Continua ativo e tem legendas em português. Para o fazer de graça escolhe «audit» e não o período de teste; o certificado é pago."
  ],
  passos:[
   "Bloqueia no calendário as quatro noites e o sábado das próximas quatro semanas.",
   "Instala o Anki e cria o baralho «Bancada».",
   "Cria dez cartões a partir das lições 0.1 a 0.3. Um facto por cartão. Exemplo: «Tensão no condensador principal de uma fonte comutada a 230 V?»",
   "Responde de memória, por escrito, às perguntas de verificação das lições 0.1 a 0.3. Só depois abres as respostas na página do módulo.",
   "Marca no diário as perguntas que falhaste e transforma-as em cartões."
  ],
  resultado:"Calendário bloqueado, baralho com dez cartões e as verificações do módulo respondidas de memória.",
  material:["Nada a comprar."],
  erros:[
   "Cartões longos, com parágrafos copiados.",
   "Acumular vídeos «para ver depois».",
   "Saltar a verificação por achares que já sabes.",
   "Insistir em estudar teoria nas noites de cansaço em vez de fazer tarefas manuais simples."
  ],
  seg:"O cansaço é um fator de risco. As noites em que estás exausto são para baixa tensão, revisão ou arrumação.",
  verif:[
   ["Porque é que reler é pior do que tentar responder de memória?","Reler cria familiaridade, que se confunde com saber. O esforço de recuperar a resposta reforça a memória e mostra exatamente o que ainda não sabes."],
   ["Que tipo de conhecimento vai para o Anki e que tipo não vai?","Vão factos, valores, regras e sequências. Não vão a destreza manual nem o raciocínio de diagnóstico, que só se consolidam a repetir na bancada."],
   ["O que torna uma prática «deliberada»?","Uma sub-competência específica, no limite do que consegues, com retorno imediato e repetição com correção."]
  ],
  rev:"Todo o módulo: é esse o objetivo do passo 4 do exercício."
 }
 ]
};

var M11 = {
 id:"1.1", t:"Soldadura e retrabalho básico", sem:3, full:true,
 objetivo:"No fim soldas e dessoldas componentes through-hole, passivos 0603 e SOIC com ferro, sem danificar placas, e fazes cablagem cravada que passa num teste de tração.",
 prereq:"Módulo 0.",
 duracao:"3 semanas (cerca de 45 h). Semana 1: lição 1.1.1 e início da 1.1.2. Semana 2: 1.1.2 e 1.1.3. Semana 3: 1.1.4 e projeto.",
 projeto:"Uma placa de treino SMD funcional (do tipo sequenciador de LEDs, com um integrado SOIC e passivos 0603 ou 0805) montada de raiz. Depois dessoldas o SOIC, voltas a soldá-lo, e a placa tem de continuar a funcionar.",
 teste:"Cronometrado, 60 minutos. Numa placa de sucata: retirar um SOIC8 e quatro passivos 0603, limpar as ilhas e voltar a soldar tudo. Fazer três cravações em fio de 0,5 mm².",
 criterios:[
  "Nenhuma ilha levantada.",
  "Nenhuma ponte de solda depois de inspeção à lupa.",
  "Todas as juntas molham as duas superfícies.",
  "As três cravações passam no teste de tração.",
  "Fotografias das juntas e das cravações enviadas ao mentor e criticadas (ou publicadas no fórum EEVblog / r/soldering), sem defeitos por corrigir.",
  "Pelo menos 80 % das perguntas de verificação respondidas de memória."
 ],
 reprova:"Uma ilha levantada ou uma ponte por detetar reprova. Faz mais 20 juntas na técnica que falhou e repete.",
 lessons:[
 {id:"1.1.1", t:"A junta through-hole",
  obj:"Produzir juntas through-hole boas de forma repetível e saber dizer porque é que uma junta é má.",
  conceito:[
   "A solda liga-se ao cobre formando uma camada intermetálica. Para isso as duas superfícies têm de estar quentes e limpas. O fluxo faz a limpeza, removendo óxidos.",
   "Por isso aquece-se a junta e não a solda. A ponta toca na ilha e no terminal ao mesmo tempo, a solda entra pelo lado oposto, e tudo demora 2 a 3 segundos.",
   "Temperatura: 320 a 350 °C para solda com chumbo (a 63/37 funde a 183 °C) e 350 a 380 °C para solda sem chumbo (a SAC305 funde perto de 217 °C). Quando o calor não chega à junta, a solução é uma ponta com mais massa e mais área de contacto. Uma ponta de bisel de 2,4 mm transfere muito melhor do que uma cónica.",
   "Mantém a ponta sempre estanhada. Uma ponta oxidada não transfere calor.",
   "Junta boa: filete côncavo, em forma de cone, que molha a ilha e o terminal, com o contorno do terminal visível. A solda com chumbo fica brilhante; a sem chumbo fica naturalmente mais baça. Junta fria: baça e granulada, em forma de bola pousada na ilha.",
   "Uma ilha ligada a um plano de massa rouba calor e precisa de mais tempo ou de uma ponta maior. Guarda esta ideia de massa térmica: volta em força nas placas de ECUs, que têm cobre espesso."
  ],
  como:"Ver primeiro (20 minutos de vídeo) e fazer logo a seguir, criticando cada junta à lupa. Numa competência motora precisas do modelo visual correto antes de repetir, senão treinas o erro. Trabalha em lotes de dez juntas: fotografas, avalias e mudas uma variável.",
  onde:[
   "YouTube, canal PACE Worldwide: Basic Soldering Lesson 1 (Solder & Flux) e Lesson 6 (Component Soldering). São dos anos 80 e continuam a ser a melhor explicação; confirma a numeração na lista de reprodução.",
   "YouTube: EEVblog #180, Soldering Tutorial Part 1 (ferramentas), e #183, Soldering Tutorial Part 2 (through-hole).",
   "NASA Workmanship Standards, Pictorial Reference (workmanship.nasa.gov), secção de soldadura through-hole. É uma referência visual e não uma norma. Tem fotografias de juntas aceitáveis e rejeitadas.",
   "Fórum: EEVblog Forum (secção Beginners) ou r/soldering, para publicares fotografias e pedires críticas."
  ],
  passos:[
   "Estação a 330 °C (com chumbo) ou 360 °C (sem chumbo), com ponta de bisel de 2,4 mm. Estanha a ponta e limpa-a na lã de latão.",
   "Numa placa de treino, solda dez resistências. Sequência: a ponta toca na ilha e no terminal, conta um segundo, a solda entra pelo lado oposto, tiras a solda, tiras o ferro. Máximo de 3 segundos.",
   "Classifica cada junta à lupa: boa, fria, com excesso ou com falta. Fotografa.",
   "Faz três juntas más de propósito: uma fria (aquece só o terminal), uma com excesso e uma perturbada (mexe o terminal enquanto solidifica). Fotografa-as. É o teu catálogo de referência.",
   "Monta o primeiro kit completo, dos componentes mais baixos para os mais altos: resistências, díodos, integrados, condensadores, conectores. Confirma a polaridade antes de soldar.",
   "Liga o kit. Se não funcionar, abre uma entrada no diário e diagnostica antes de voltares a soldar ao acaso."
  ],
  resultado:"Kit a funcionar, pelo menos 90 % das juntas classificadas como boas na tua avaliação à lupa e um catálogo com três juntas más.",
  material:[
   "Estação de soldar com controlo de temperatura e ponta de bisel de 2,4 mm.",
   "Solda com fluxo, 0,5 a 0,8 mm.",
   "Limpa-pontas de lã de latão e suporte do ferro.",
   "Lupa de 10× ou lupa de cabeça.",
   "Alicate de corte rente.",
   "Dois ou três kits de montagem through-hole.",
   "Óculos de proteção e extrator de fumos (ou janela aberta).",
   "Onde comprar: AliExpress e Amazon.es para kits e consumíveis; em Portugal, lojas como Mauser, Botnroll ou PTRobotics (confirma stock e preços)."
  ],
  erros:[
   "Levar a solda na ponta até à junta. O fluxo queima-se pelo caminho e a junta fica fria.",
   "Subir a temperatura para compensar uma ponta demasiado fina.",
   "Limpar a ponta e pousar o ferro seco. Deixa-a sempre com solda.",
   "Soprar para arrefecer a junta.",
   "Usar a esponja encharcada. A lã de latão não dá choque térmico à ponta."
  ],
  seg:"Óculos sempre: a solda salpica e os terminais saltam ao cortar. Ferro sempre no suporte. Fumos de fluxo irritam as vias respiratórias, por isso usa extrator ou janela aberta. Com solda de chumbo, não comas na bancada e lava as mãos no fim. Em caso de queimadura, água fria corrente durante pelo menos 10 minutos.",
  verif:[
   ["Porque se aquece a junta e não a solda?","Porque a solda só molha superfícies que estejam acima do seu ponto de fusão e limpas pelo fluxo. Solda derretida na ponta e levada até à junta chega com o fluxo queimado a uma superfície fria e oxidada: junta fria."],
   ["Uma junta numa ilha de massa não molha a 330 °C. Indica duas correções melhores do que subir para 420 °C.","Ponta maior com mais área de contacto, mais tempo de permanência, fluxo adicional, ou pré-aquecer a placa. Um aumento moderado de temperatura é aceitável; 420 °C degrada o fluxo e a placa."],
   ["Descreve três sinais visuais de junta fria.","Superfície baça e granulada (em solda com chumbo), forma de bola convexa com ângulo de contacto abrupto, fenda ou anel visível entre a solda e o terminal ou a ilha, terminal que mexe."],
   ["Porque é que uma boa junta sem chumbo parece baça?","As ligas sem chumbo solidificam com uma superfície mais rugosa. O brilho deixa de ser critério; avalia pela forma do filete e pelo ângulo de molhagem."],
   ["Por que ordem se montam os componentes e porquê?","Dos mais baixos para os mais altos. Assim a placa virada ao contrário assenta na mesa e segura os componentes encostados enquanto soldas."]
  ],
  rev:"Lição 0.3: se o kit não funcionar, entrada no diário antes de tocar no ferro. Lição 0.2: os integrados do kit são sensíveis a ESD, pega-lhes pelas bordas."
 },
 {id:"1.1.2", t:"SMD: passivos e SOIC",
  obj:"Soldar passivos 0603 e integrados SOIC8 com ferro, sem pontes e sem peças levantadas.",
  conceito:[
   "Em SMD quem trabalha é a tensão superficial. Com fluxo suficiente, a solda líquida alinha a peça e retira-se da máscara entre ilhas. A técnica resume-se a muito fluxo e pouca solda.",
   "Passivos: estanha uma ilha, desliza a peça com a pinça enquanto refundes essa solda, solda o outro topo e retoca o primeiro.",
   "SOIC: prende um pino de canto, confirma o alinhamento dos dois lados, prende o canto oposto. Depois soldas pino a pino ou por arrasto, com uma gota de solda na ponta de bisel a correr sobre os pinos com fluxo.",
   "Pontes: fluxo e ponta limpa (a tensão superficial puxa o excesso para a ponta) ou malha dessoldadora.",
   "Os condensadores cerâmicos (MLCC) racham com aquecimento desigual, força da pinça ou flexão da placa. Um MLCC rachado numa linha de alimentação é uma avaria clássica de módulos automóveis, e vais encontrá-la no Nível 2 e no Nível 6.",
   "Tamanhos: 0603 em código imperial são 1,6 × 0,8 mm."
  ],
  como:"Ver um vídeo curto por técnica e depois fazer volume. As placas de treino existem para isto: 1206, depois 0805, depois 0603, depois SOIC. Muda uma variável por lote e procura consistência.",
  onde:[
   "YouTube: EEVblog #186, Soldering Tutorial parte 3 (Surface Mount).",
   "YouTube, canal Mr SolderFix: vídeos curtos de técnica SMD com ferro, por exemplo «Simple Method To Improve Your Soldering». Não encontrei um vídeo dele dedicado só à soldadura por arrasto.",
   "YouTube: John Gammell, Professional SMT Soldering: Hand Soldering Techniques. É longo; vê a parte dos componentes de dois terminais. A ligação certa está em «Ligações diretas» (o endereço antigo deixou de funcionar).",
   "PDF: NASA Workmanship Standards, Pictorial Reference, secção de componentes de montagem superficial."
  ],
  passos:[
   "Põe fluxo em gel nas ilhas dos 1206 da placa de treino.",
   "Solda 10 peças 1206, depois 10 peças 0805 e depois 20 peças 0603, pelo método da ilha pré-estanhada.",
   "Verifica à lupa: peça assente e direita, filete nos dois topos, sem bolas de solda soltas.",
   "SOIC: confirma o pino 1, prende um canto, verifica o alinhamento, prende o canto oposto, aplica fluxo e solda por arrasto.",
   "Cria de propósito uma ponte entre dois pinos. Remove-a de duas maneiras: só com fluxo e ponta limpa, e com malha.",
   "Limpa com álcool isopropílico e escova. Inspeciona entre os pinos.",
   "Se a placa de treino for funcional, liga-a."
  ],
  resultado:"40 passivos e pelo menos dois SOIC sem pontes, placa funcional, e menos de 30 segundos por 0603 no fim da sessão.",
  material:[
   "Fluxo em gel no-clean, em seringa.",
   "Pinças de precisão, uma reta e uma curva.",
   "Malha dessoldadora de 2 mm.",
   "Álcool isopropílico a 99 % e escova.",
   "Duas ou três placas de treino SMD com 1206, 0805, 0603 e SOIC.",
   "A ponta de bisel que já tens serve. Não precisas de ponta de agulha."
  ],
  erros:[
   "Solda a mais. É o erro mais frequente.",
   "Fluxo a menos.",
   "Usar ponta de agulha, que tem pouca massa térmica.",
   "Apertar a peça com a pinça: racha o condensador ou atira-o para longe.",
   "Soldar o SOIC rodado 180°. Confirma o pino 1 antes de prenderes o segundo canto.",
   "Não limpar o fluxo e não ver uma ponte fina por baixo."
  ],
  seg:"As peças SMD saltam da pinça: óculos. O fluxo em gel salpica quando aquece. O álcool isopropílico é inflamável: frasco fechado e longe do ferro.",
  verif:[
   ["Porque é que mais fluxo resolve mais pontes do que mais calor?","A ponte mantém-se porque a solda está oxidada à superfície e não flui. O fluxo remove o óxido e baixa a tensão superficial, e a solda recolhe para o metal dos pinos e da ponta."],
   ["O que causa o efeito de lápide (peça levantada num topo) e como o evitas à mão?","Um topo funde e molha antes do outro, e a tensão superficial levanta a peça. À mão, prende primeiro um topo numa ilha pré-estanhada e só depois solda o outro."],
   ["Porque é que um MLCC rachado é uma avaria traiçoeira?","A fissura raramente se vê e pode criar um curto de baixa resistência ou intermitente entre as placas internas, por vezes só com temperatura ou flexão. Numa linha de alimentação, deita a linha abaixo."],
   ["Como confirmas a orientação de um SOIC antes de soldar?","Pelo ponto ou pela aresta chanfrada do lado do pino 1, comparados com a marca na serigrafia e com o datasheet. Confirma antes de prender o segundo canto."],
   ["Quanto mede um 0603 em milímetros?","1,6 × 0,8 mm. Atenção: existe um 0603 métrico, de 0,6 × 0,3 mm, que é outro componente."]
  ],
  rev:"Lição 1.1.1: «aquece a junta, não a solda». Como se aplica isto ao método da ilha pré-estanhada? Lição 0.2: manuseamento de integrados."
 },
 {id:"1.1.3", t:"Dessoldar sem destruir",
  obj:"Remover componentes through-hole e SMD deixando ilhas e pistas intactas.",
  conceito:[
   "Uma ilha levanta por dois motivos juntos: o adesivo entre o cobre e o substrato enfraquece com calor ao longo do tempo, e depois qualquer força mecânica descola-a.",
   "Daí as regras: nunca puxes enquanto todas as juntas do componente não estiverem líquidas ao mesmo tempo, e reduz o tempo de aquecimento em vez da temperatura.",
   "Antes de tirar solda, acrescenta solda fresca e fluxo. A solda velha está oxidada e transfere mal o calor; a mistura com solda nova funde melhor.",
   "Through-hole: bomba (com a junta totalmente líquida e a ponta encostada) ou malha com fluxo. Em conectores, limpa pino a pino e confirma que cada pino mexe antes de extrair.",
   "Quando o componente já está avariado, corta-lhe os terminais e tira os pinos um a um. A placa vale mais do que a peça.",
   "SMD de dois terminais: uma gota de solda a cobrir os dois topos e a peça desliza. SOIC só com ferro: faz uma barra de solda em cada fila de pinos e alterna o aquecimento, ou usa uma liga de baixo ponto de fusão (tipo Chip Quik). O ar quente chega no módulo 2.4."
  ],
  como:"Fazer primeiro, em sucata. Começas por destruir uma ilha de propósito para sentires onde está o limite. As placas de sucata são multicamada e sem chumbo, ou seja, o caso real.",
  onde:[
   "YouTube, canal Mr SolderFix: vídeos sobre dessoldadura through-hole e remoção de SMD com ferro. Pesquisa «Mr SolderFix desoldering».",
   "YouTube, canal Learn Electronics Repair: os vídeos de introdução a ferramentas e técnicas de dessoldadura.",
   "PDF: NASA Workmanship Standards, Pictorial Reference, critérios de dano em ilhas e pistas."
  ],
  passos:[
   "Numa placa de sucata, marca cinco componentes through-hole (eletrolíticos, um conector), dez passivos SMD e um SOIC8.",
   "Teste destrutivo: num canto da placa, aquece uma ilha pequena durante 15 segundos e puxa com a pinça. Regista no diário quantos segundos previas e quantos foram.",
   "Eletrolítico: solda fresca nas duas juntas, alterna o aquecimento e inclina a peça para fora. Limpa os furos com a bomba.",
   "Conector: bomba pino a pino. Abana cada pino com a pinça antes de extrair.",
   "Passivos SMD: gota de solda a cobrir os dois topos e desliza a peça para fora da ilha.",
   "SOIC8: barra de solda nos dois lados, alterna o aquecimento e levanta sem força. Limpa as ilhas com malha e fluxo.",
   "Inspeciona as ilhas à lupa. Volta a soldar o SOIC8 e cinco passivos nos sítios de origem.",
   "Se a placa funcionava antes, tem de funcionar depois."
  ],
  resultado:"16 componentes removidos, nenhuma ilha levantada fora do teste destrutivo e o SOIC ressoldado sem pontes.",
  material:[
   "Bomba de dessoldar.",
   "Malha dessoldadora de 2 a 3 mm.",
   "Placas de sucata de aparelhos com transformador externo (router, box de TV, autorrádio). Onde arranjar: gavetas, amigos, lojas de reparação que as deitam fora, anúncios «para peças»."
  ],
  erros:[
   "Puxar antes de tudo estar líquido.",
   "Usar malha sem fluxo, ou malha já oxidada.",
   "Arrastar a malha fria sobre a ilha. Levanta-a sempre com o ferro.",
   "Usar uma ponta pequena numa placa multicamada: obriga a mais tempo e a ilha levanta.",
   "Ficar 20 segundos na mesma ilha. Pára, deixa arrefecer, põe fluxo e tenta de novo."
  ],
  seg:"Só placas de aparelhos com alimentação externa de baixa tensão. Nada de placas com fonte de 230 V, micro-ondas ou televisores. Ganha já o hábito de descarregar os eletrolíticos grandes com uma resistência antes de os dessoldar. A bomba projeta solda: óculos.",
  verif:[
   ["Quais são os dois fatores que, juntos, levantam uma ilha?","Calor durante demasiado tempo, que enfraquece a adesão do cobre ao substrato, e força mecânica aplicada enquanto a junta não está totalmente líquida."],
   ["Porque se acrescenta solda antes de retirar solda?","A solda fresca com fluxo melhora o contacto térmico, dilui a liga antiga e dá à bomba ou à malha massa líquida suficiente para arrastar tudo de uma vez."],
   ["Quando é correto cortar os terminais do componente?","Quando o componente já está avariado ou é barato e a placa é o que tem valor. Tiram-se os pinos um a um, com esforço mínimo sobre as ilhas."],
   ["Um pino de massa de um conector não liberta. O que fazes e o que não fazes?","Faço: ponta maior, solda fresca e fluxo, aumento moderado de temperatura, pré-aquecimento da placa. Não faço: puxar à força nem ficar indefinidamente em cima da ilha."]
  ],
  rev:"Lição 1.1.2: a ressoldadura do SOIC e dos passivos. Lição 1.1.1: massa térmica. Lição 0.3: o teste destrutivo é uma hipótese com valor esperado."
 },
 {id:"1.1.4", t:"Fios, conectores e terminais",
  obj:"Fazer ligações de fio fiáveis, soldadas e cravadas, e saber qual usar em cada caso.",
  conceito:[
   "No automóvel a cablagem repara-se por cravação. A solda sobe pelos filamentos e cria um troço rígido; a transição entre rígido e flexível concentra a fadiga por vibração e o fio parte aí. Uma boa cravação é uma soldadura a frio, estanque ao ar.",
   "Os fabricantes prescrevem-no. A Volkswagen repara cablagens com uniões cravadas e manga termorretrátil com adesivo, do conjunto de reparação VAS 1978.",
   "Uma cravação avalia-se assim: filamentos visíveis à frente da cravação do condutor, boca de sino atrás, isolamento agarrado só pela cravação traseira, nenhum filamento cortado, e teste de tração.",
   "Os terminais open-barrel exigem o alicate com a matriz certa. Um alicate universal esmaga o terminal mas não crava.",
   "Na bancada, os fios soldados são aceitáveis: estanha o fio e a ilha separadamente, junta, põe manga e alivia o esforço mecânico.",
   "Secções: na Europa usam-se mm² (0,35, 0,5, 0,75, 1,5). A secção define a queda de tensão e o aquecimento, tema que volta no módulo 1.2 e no 4.2."
  ],
  como:"Fazer com teste destrutivo: cada cravação é puxada até falhar, e uma é cortada ao meio para veres a compactação. E constróis algo que vais usar, os teus cabos de bancada.",
  onde:[
   "PDF: Molex, Quality Crimp Handbook (n.º 63800-0029; não está no site da Molex, mas há cópia num distribuidor, em «Ligações diretas»). Lê as secções sobre boca de sino (bellmouth), escova do condutor e força de tração.",
   "PDF: NASA Workmanship Standards, Pictorial Reference, secção de cravação.",
   "YouTube, canal HP Academy: vídeos gratuitos sobre fundamentos de cablagem automóvel. O curso completo é pago e só faz sentido no Nível 4.",
   "Documentação Volkswagen sobre reparação de cablagens com o conjunto VAS 1978. O erWin já não vende acesso a particulares; no Nível 4 vês alternativas."
  ],
  passos:[
   "Descarna dez pontas de fio de 0,5 mm² sem cortar filamentos. Conta-os.",
   "Estanha cinco pontas. A solda sobe só até à borda do isolamento.",
   "Faz uma emenda soldada em linha entre dois fios. Enfia a manga antes de soldar.",
   "Crava dez terminais open-barrel com o alicate certo. Inspeciona à lupa.",
   "Teste de tração: puxa cada cravação com força crescente. Uma balança de bagagem dá-te números. O valor de referência da norma IEC 60352-2 para 0,5 mm² é de 60 N, cerca de 6 kg.",
   "Faz uma cravação má de propósito com um alicate universal e compara no teste.",
   "Constrói os teus cabos de bancada: dois pares banana–crocodilo em 1,5 mm² (vermelho e preto) com cerca de 50 cm. Vais usá-los com a fonte no módulo 1.2."
  ],
  resultado:"Dez cravações que passam no teste de tração e os cabos de bancada feitos, com a manga bem retraída.",
  material:[
   "Alicate de cravar para terminais open-barrel (tipo SN-28B) e terminais sortidos.",
   "Descarnador de fios.",
   "Fio multifilar de 0,5 e 1,5 mm², vermelho e preto.",
   "Manga termorretrátil, fichas banana de 4 mm e crocodilos.",
   "Uma balança de bagagem para o teste de tração (opcional).",
   "Onde arranjar fio barato: cablagens cortadas de desmantelador ou de eletrodomésticos antigos."
  ],
  erros:[
   "Descarnador mal ajustado, que corta filamentos.",
   "Esquecer a manga antes de soldar.",
   "Apanhar isolamento dentro da cravação do condutor.",
   "Usar a matriz errada para o terminal.",
   "Reforçar a cravação com solda: cria exatamente o ponto rígido que se quer evitar."
  ],
  seg:"Fonte de calor para a manga longe do álcool isopropílico. As pontas de fio saltam ao cortar: óculos.",
  verif:[
   ["Porque é que a indústria automóvel crava em vez de soldar?","A solda sobe pelos filamentos e cria um ponto rígido onde a vibração concentra a fadiga. A cravação é estanque ao ar, repetível em produção e não deixa resíduos de fluxo corrosivos."],
   ["Indica três sinais de boa cravação à lupa.","Filamentos visíveis à frente da cravação do condutor, boca de sino na traseira dessa cravação, isolamento agarrado só pela cravação traseira e nenhum filamento cortado ou fora do terminal."],
   ["Cortaste 3 de 16 filamentos ao descarnar. Qual é a consequência prática?","Perdes cerca de 19 % da secção nesse ponto: mais resistência e aquecimento local, menos resistência mecânica e um ponto de início de fadiga. Corta e descarna de novo."],
   ["Porque não se reforça uma cravação com solda?","Porque a solda sobe pelo fio e recria o troço rígido que a cravação evita. Além disso, o calor pode relaxar a compressão da cravação."]
  ],
  rev:"Lição 1.1.1: estanhar. Lição 0.1: a corrente de curto de uma bateria explica porque a secção do fio e a qualidade das ligações importam."
 }
 ]
};

/* Resumo de 30 segundos por lição. */
var RESUMO = {
 "0.1":["O que mata é a corrente pelo corpo; o diferencial não te protege entre fase e neutro.","Desligar não chega: condensadores e baterias guardam energia.","Até ao módulo 2.5 só trabalhas em baixa tensão, e há uma lista de nunca para o curso inteiro."],
 "0.2":["Danificas componentes com descargas que nem sentes; o dano pode só aparecer semanas depois.","Tapete, pulseira e placa ao mesmo potencial; pega nas placas pelas bordas.","Desmonta com fotografia de cada passo e mapa de parafusos."],
 "0.3":["Antes de cada medição escreves o valor que esperas.","Lista três hipóteses e testa primeiro a mais barata de verificar.","Uma reparação só está feita depois de validada."],
 "0.4":["70 % bancada, 20 % estudo dirigido, 10 % revisão.","Responde de memória antes de ler; reler engana.","Rotina fixa no calendário: quatro noites e o sábado."],
 "1.1.1":["Aquece a junta (ilha e terminal) e deixa a solda entrar pelo outro lado, em 2 a 3 segundos.","Ponta de bisel com massa térmica e sempre estanhada; não compenses com temperatura.","Junta boa: filete côncavo que molha tudo e deixa ver o terminal."],
 "1.1.2":["Em SMD trabalha a tensão superficial: muito fluxo, pouca solda.","Passivos pela ilha pré-estanhada; SOIC preso por dois cantos e depois arrasto.","Pontes saem com fluxo e ponta limpa; limpa o fluxo e inspeciona à lupa."],
 "1.1.3":["A ilha levanta com calor prolongado mais força mecânica.","Acrescenta solda fresca e fluxo antes de retirar solda; só puxa com tudo líquido.","Componente morto corta-se; a placa vale mais do que a peça."],
 "1.1.4":["No automóvel crava-se: a solda cria um ponto rígido que parte com vibração.","Cravação boa: filamentos à vista, boca de sino, isolamento só na cravação traseira.","Testa à tração e conta os filamentos depois de descarnar."]
};

/* Aprofundamento das lições: conceito adicional, valores de referência, desafios, verificação extra e sinais de domínio. */
var DEEP = {
 "0.1":{
  mais:[
   "Efeitos da corrente a 50 Hz, em ordem de grandeza: 1 mA sente-se, cerca de 10 mA já impede largar, e acima de 30 mA durante mais de uma fração de segundo há risco de fibrilhação. A resistência do corpo de mão a mão vai de cerca de 1 kΩ com a pele molhada a dezenas de kΩ com a pele seca. A 230 V isso dá entre poucos miliamperes e mais de 200 mA. A pele seca não é proteção.",
   "Energia num condensador: E = ½CV². Um condensador de 220 µF a 325 V guarda cerca de 11,6 J, o suficiente para fundir a ponta de uma chave de fendas e para uma descarga perigosa. Por isso descarrega-se sempre com uma resistência e confirma-se com o multímetro, técnica que aprendes no módulo 2.5.",
   "Na regulamentação automóvel (UNECE R100), considera-se alta tensão tudo acima de 60 V DC ou 30 V AC eficazes. Um híbrido suave de 48 V fica abaixo do limiar; os sistemas de 200 V ou mais ficam muito acima.",
   "Baterias de lítio: uma célula 18650 fornece 20 A ou mais em curto. Sinais de perigo são inchaço, cheiro adocicado e aquecimento em repouso. Células soltas guardam-se numa caixa própria, nunca numa gaveta com objetos metálicos.",
   "Airbags: depois de desligar a bateria, a unidade de comando mantém energia de reserva em condensadores para poder disparar num acidente em que a bateria se perca. Os fabricantes mandam esperar antes de desligar fichas do sistema. O tempo exato está no manual de cada modelo."
  ],
  ref:[
   ["Limiar de perceção (50 Hz)","≈ 1 mA"],
   ["Não consegues largar","≈ 10 mA"],
   ["Risco de fibrilhação","> 30 mA"],
   ["Diferencial doméstico","30 mA"],
   ["Condensador principal de fonte a 230 V","≈ 325 V DC (até 400 V com PFC)"],
   ["Alta tensão em automóvel (UNECE R100)","> 60 V DC ou > 30 V AC"],
   ["Bateria de tração de híbrido ou elétrico","200–800 V DC"],
   ["Corrente de arranque de uma bateria de 12 V","300–800 A"],
   ["Pressão de common-rail","1600–2500 bar"]
  ],
  desafios:[
   "Calcula a energia no condensador principal de uma fonte com 150 µF a 400 V e compara com os 11,6 J do exemplo.",
   "Calcula a corrente através do corpo a 230 V para 1 kΩ, 5 kΩ e 50 kΩ e situa cada valor na tabela de efeitos.",
   "Procura no manual do teu Golf o tempo de espera indicado depois de desligar a bateria e antes de mexer em componentes do airbag. Anota a fonte."
  ],
  verif:[
   ["Um híbrido suave de 48 V é considerado alta tensão? Porquê?","Não. O limiar regulamentar é de 60 V DC. Continua a exigir cuidado pela corrente disponível e pelos arcos, mas não está abrangido pelas regras de alta tensão."],
   ["Quanta energia guarda um condensador de 220 µF carregado a 325 V?","E = ½ × 220 µF × 325² ≈ 11,6 J."]
  ],
  dominas:[
   "Classificas um aparelho desconhecido em menos de um minuto, sem o abrir.",
   "Sabes a lista de nunca de cor.",
   "Quem vive contigo sabe o que fazer se levares um choque."
  ]
 },
 "0.2":{
  mais:[
   "Os datasheets usam dois modelos de descarga. No HBM (modelo do corpo humano) descarregam-se 100 pF através de 1,5 kΩ. No CDM (modelo do dispositivo carregado) é o próprio componente que se carrega, por exemplo ao deslizar num tubo ou num saco, e descarrega por um pino quando toca em metal. O CDM é muito mais rápido e é o que mais mata componentes ao serem manuseados.",
   "Humidade: abaixo de 30 % de humidade relativa, típico do inverno com aquecimento ligado, as tensões geradas sobem uma ordem de grandeza. Roupa sintética e cadeiras com rodas de plástico são bons geradores.",
   "Módulos automóveis: os pinos do conector têm filtros e proteções pensados para o carro. Com a placa fora da caixa, tocas diretamente em pinos de microcontrolador e de memórias sem proteção nenhuma. Abrir uma ECU é a situação de maior risco de ESD que vais ter.",
   "A desmontagem documentada é um hábito profissional: fotografia de cada conector antes de o desligar, etiqueta em cada ficha e a regra de um módulo por caixa. Quando tiveres três módulos de clientes na bancada, é isto que impede trocas."
  ],
  ref:[
   ["Tensão que consegues sentir","≈ 3 kV"],
   ["Classificação HBM típica de lógica CMOS","≈ 2 kV"],
   ["Modelo HBM","100 pF através de 1,5 kΩ"],
   ["Andar sobre alcatifa com ar seco","10–35 kV"],
   ["Resistência do cabo da pulseira","1 MΩ"],
   ["Superfície dissipativa do tapete","10⁶ a 10⁹ Ω"]
  ],
  desafios:[
   "Quando tiveres multímetro (lição 1.2.1), mede a resistência entre a chapa metálica da pulseira e a ponta do cabo. Deve dar perto de 1 MΩ.",
   "Desmonta um segundo aparelho, desta vez com cabos planos, e cronometra: desmontagem e remontagem em menos de 20 minutos, sem sobras."
  ],
  verif:[
   ["O que é o modelo CDM e porque importa quando tiras um integrado de um saco?","É o modelo em que o próprio componente está carregado e descarrega por um pino ao tocar num condutor. A descarga é muito rápida e intensa. Por isso pousa-se primeiro o saco no tapete e toca-se na massa antes de retirar a peça."],
   ["Porque é que abrir uma ECU aumenta o risco de ESD em relação a tocar nos pinos do conector?","Os pinos do conector passam por filtros e proteções. Dentro da caixa tocas em nós internos ligados diretamente ao microcontrolador e às memórias, sem qualquer proteção."]
  ],
  dominas:[
   "Ligas a pulseira antes de tocar numa placa sem teres de pensar nisso.",
   "Remontas um aparelho sem sobras à primeira.",
   "Encontras a classificação ESD num datasheet em menos de um minuto."
  ]
 },
 "0.3":{
  mais:[
   "Estratégias de pesquisa. Dividir ao meio: escolhe a medição que separa o sistema em duas metades. Seguir o sinal: da entrada para a saída, até ele desaparecer. Seguir a energia: da ficha até à carga. Comparar com um bom conhecido: outra unidade igual, outro canal, o lado esquerdo contra o direito. A substituição de peças fica para o fim, uma de cada vez.",
   "No carro, um código de avaria é uma hipótese. «Sensor de pressão: sinal implausível» quer dizer que a ECU viu no pino um valor fora do esperado. A causa pode ser o sensor, o fio, a ficha, a alimentação de 5 V, a própria ECU ou uma pressão que está mesmo errada. O diário obriga-te a separar estas hipóteses em vez de trocares o sensor.",
   "Causa próxima e causa raiz. Um fusível queimado é a causa próxima; a pergunta do diário é porque queimou. Uma reparação que só trata a causa próxima volta à bancada.",
   "Três enviesamentos a vigiar: o de confirmação (só fazes as medições que confirmam a hipótese preferida), a ancoragem (a primeira ideia não te larga) e o da última avaria (a que viste na semana passada parece sempre a mais provável)."
  ],
  ref:[
   ["Dividir ao meio","Cadeias longas: alimentação, sinal, rede"],
   ["Seguir o sinal","Há uma entrada e uma saída claras"],
   ["Seguir a energia","O aparelho está morto"],
   ["Comparar com bom conhecido","Tens duas unidades ou dois canais iguais"],
   ["Substituir","Só no fim, uma peça de cada vez"]
  ],
  desafios:[
   "Repete o exercício com duas avarias provocadas em simultâneo. Regista como a segunda escondeu a primeira.",
   "Pega num problema de software que depuraste esta semana e escreve-o no mesmo modelo. Onde saltaste passos?"
  ],
  verif:[
   ["O carro regista «sensor de pressão: sinal demasiado baixo». Indica quatro hipóteses além do sensor.","Fio de sinal em curto à massa, alimentação de 5 V do sensor em falta, ficha corroída ou com mau contacto, entrada da ECU avariada, ou a pressão estar realmente baixa por uma causa mecânica."],
   ["Qual é a diferença entre causa próxima e causa raiz? Dá um exemplo.","A causa próxima é o que falhou por último; a causa raiz é o que provocou essa falha. Exemplo: o regulador queimou (próxima) porque um condensador em curto a jusante o sobrecarregou (raiz). Trocar só o regulador faz a avaria voltar."]
  ],
  dominas:[
   "Escreves o valor esperado sem que ninguém te lembre.",
   "Listas três hipóteses antes de pegares numa ferramenta.",
   "Não dás nada por reparado sem validação."
  ]
 },
 "0.4":{
  mais:[
   "Intercalar: mistura na mesma sessão tarefas diferentes (soldar, medir, ler um datasheet) em vez de blocos longos da mesma coisa. Parece menos eficiente e fixa melhor, porque te obriga a escolher o procedimento certo de cada vez, tal como num diagnóstico real.",
   "Dificuldade certa, como regra prática: se acertas mais de 90 % das vezes, o exercício está fácil demais; abaixo de 60 %, difícil demais. Ajusta com componentes mais pequenos, menos tempo ou menos ajudas.",
   "Ponto de situação semanal com o mentor: o que fizeste, o que falhou, fotografias e uma dúvida concreta. Explicar por palavras tuas mostra logo onde o teu modelo mental tem buracos.",
   "Portefólio: guarda o diário, as fotografias e os scripts num repositório Git privado. Daqui a um ano é a tua prova de competência perante clientes e formadores."
  ],
  ref:[
   ["Mãos na bancada","≈ 70 % (10–11 h por semana)"],
   ["Estudo dirigido","≈ 20 % (3 h)"],
   ["Revisão e verificação","≈ 10 % (1–2 h)"],
   ["Cartões novos por semana","10–15"],
   ["Revisão diária de cartões","5–10 minutos"]
  ],
  desafios:[
   "Cria um repositório Git privado com as pastas diario, fotos, scripts e datasheets.",
   "Escreve um script Python que receba uma entrada do diário copiada desta página e a guarde num ficheiro Markdown com a data no nome."
  ],
  verif:[
   ["Porque é que intercalar tarefas fixa melhor do que fazer blocos longos da mesma tarefa?","Porque cada mudança te obriga a recuperar e a escolher o procedimento adequado. Em blocos longos repetes em piloto automático e a escolha nunca é treinada."],
   ["O que levas para o ponto de situação semanal com o mentor?","O que fiz, o que falhou, fotografias ou medições, e uma dúvida concreta. E explico por palavras minhas o que aprendi."]
  ],
  dominas:[
   "Tens quatro semanas seguidas com as sessões cumpridas no calendário.",
   "Respondes às verificações por escrito antes de abrires as respostas.",
   "O diário e as fotografias estão num repositório, com cópia de segurança."
  ]
 },
 "1.1.1":{
  mais:[
   "A camada intermetálica entre o cobre e o estanho tem cerca de 1 µm numa junta boa. Tempo e temperatura a mais engrossam-na e tornam a junta frágil. É por isso que retrabalhar muitas vezes a mesma junta a degrada.",
   "Fluxos: o núcleo da solda é normalmente de resina ou no-clean. Fluxo solúvel em água e fluxo ácido de canalizador são corrosivos e não se usam em eletrónica. O resíduo de no-clean que não chegou a aquecer por completo pode ficar ligeiramente condutor, por isso limpa-se sempre junto de pinos de alta impedância.",
   "Controlo de temperatura: as estações com o sensor na própria ponta (cartuchos T12 ou C245) repõem o calor em menos de um segundo. Um ferro sem controlo sobreaquece em vazio e arrefece na junta. É esta a razão técnica para comprar uma estação.",
   "Misturar ligas: retocar uma junta sem chumbo com solda 63/37 é prática corrente em reparação e baixa o ponto de fusão da mistura. Regista-o no diário quando o fizeres.",
   "Fissuras em anel: as juntas de componentes pesados ou que aquecem (relés, conectores, reguladores, bobinas) fissuram em anel à volta do terminal ao fim de anos de ciclos térmicos e vibração. É uma das avarias mais comuns em módulos automóveis antigos e reconhece-se à lupa por um anel escuro à volta do pino."
  ],
  ref:[
   ["Fusão da solda 63/37","183 °C"],
   ["Fusão da solda SAC305","217–220 °C"],
   ["Ponta, solda com chumbo","320–350 °C"],
   ["Ponta, solda sem chumbo","350–380 °C"],
   ["Tempo de contacto por junta","2–3 s"],
   ["Diâmetro da solda para through-hole","0,5–0,8 mm"],
   ["Ponta recomendada","bisel de 2,4 mm"]
  ],
  desafios:[
   "Solda um fio grosso a um plano de massa largo de uma placa de sucata. Regista quanto tempo demorou a molhar e o que tiveste de mudar.",
   "Procura numa placa antiga uma junta com fissura em anel num conector ou relé e fotografa-a à lupa.",
   "Faz dez juntas seguidas em menos de um minuto e classifica-as."
  ],
  verif:[
   ["Porque é que retrabalhar muitas vezes a mesma junta a enfraquece?","A camada intermetálica engrossa e fica frágil, o fluxo esgota-se e a adesão da ilha à placa degrada-se com o calor acumulado."],
   ["Onde procuras fissuras em anel num módulo automóvel antigo, e porquê aí?","Nos pinos de componentes pesados ou que aquecem: relés, conectores, reguladores e bobinas. São os que sofrem mais ciclos térmicos e mais esforço mecânico por vibração."]
  ],
  dominas:[
   "Fazes dez juntas seguidas em menos de um minuto, todas boas.",
   "Identificas uma junta fria numa fotografia.",
   "Escolhes ponta e temperatura para uma ilha de massa sem tentativa e erro."
  ]
 },
 "1.1.2":{
  mais:[
   "Encapsulamentos que vais encontrar em módulos: passivos de 0402 a 1206, SOT-23 (transístores e díodos), SOIC e TSSOP (memórias, transceivers CAN), QFP (microcontroladores), DPAK e D2PAK (MOSFETs e reguladores de potência) e, nos módulos recentes, QFN e BGA.",
   "Aba térmica: num DPAK a aba metálica está soldada a uma área larga de cobre. Com ferro precisas de ponta grande e de pré-estanhar a ilha. É o primeiro caso em que vais sentir falta de ar quente e de pré-aquecimento.",
   "Marcações: as resistências têm 3 ou 4 dígitos (103 são 10 kΩ, 4702 são 47 kΩ, 0 é uma ponte). Os condensadores cerâmicos não têm marcação: se misturares dois valores, só o medidor os distingue. Trabalha com uma fita aberta de cada vez.",
   "A limpeza faz parte da junta. Resíduos de fluxo entre pinos de passo fino criam fugas de corrente que dão avarias estranhas em nós de alta impedância, como osciladores e entradas analógicas.",
   "Inspeção: a luz rasante mostra pinos levantados, porque um pino que não molhou reflete de forma diferente. Passa uma agulha suavemente pelos pinos; o que mexer não está soldado."
  ],
  ref:[
   ["0402","1,0 × 0,5 mm"],
   ["0603","1,6 × 0,8 mm"],
   ["0805","2,0 × 1,25 mm"],
   ["1206","3,2 × 1,6 mm"],
   ["Passo dos pinos de um SOIC","1,27 mm"],
   ["Passo dos pinos de um TSSOP","0,65 mm"],
   ["Resistência marcada 103","10 kΩ"],
   ["Resistência marcada 4702","47 kΩ"]
  ],
  desafios:[
   "Solda por arrasto um TSSOP ou um QFP da placa de treino.",
   "Solda um DPAK, ou outro componente com aba, numa ilha larga só com ferro. Regista o que tiveste de mudar.",
   "Solda cinco 0402, se a placa de treino os tiver."
  ],
  verif:[
   ["Que valor tem uma resistência SMD marcada 472?","4,7 kΩ: os dois primeiros dígitos são 47 e o terceiro é o número de zeros."],
   ["Porque é que soldar a aba de um DPAK é difícil com ferro?","A aba está ligada a uma área larga de cobre com muita massa térmica, que absorve o calor. Precisa de ponta grande, ilha pré-estanhada e, idealmente, pré-aquecimento."]
  ],
  dominas:[
   "Soldas um 0603 em menos de 30 segundos, direito e sem excesso.",
   "Soldas um SOIC8 por arrasto sem pontes à primeira.",
   "Removes uma ponte só com fluxo e a ponta limpa."
  ]
 },
 "1.1.3":{
  mais:[
   "Placas multicamada: os furos metalizados ligam aos planos internos. Um pino de massa numa placa de 4 ou 6 camadas dissipa o calor por todas elas, e é normal precisares de 380 a 400 °C com ponta larga e ainda de pré-aquecimento. Arrancar um componente com solda ainda no furo arranca o revestimento metálico do furo e corta a ligação às camadas internas, um dano muito difícil de reparar.",
   "Verniz de proteção: muitos módulos automóveis têm a placa envernizada (conformal coating). Tem de ser removido no local, com álcool isopropílico, removedor próprio ou raspagem cuidadosa, antes de dessoldar. Caso contrário carboniza e contamina a junta. A maioria dos vernizes fluoresce com luz ultravioleta.",
   "Escolha da técnica em três perguntas: o componente é para aproveitar? Quantos pinos tem? Quanta massa térmica tem a placa nesse ponto? Componente morto com muitos pinos: corta-se. Componente a aproveitar com muitos pinos: liga de baixo ponto de fusão ou ar quente.",
   "Depois de retirar, a ilha deve ficar plana e brilhante. Se ficou cobre nu, estanha-a de novo antes de montares o componente.",
   "Pré-aquecer a placa por baixo a 100–120 °C reduz muito o tempo de ferro em cima. No módulo 2.4 passas a usar um pré-aquecedor; por agora fica a ideia."
  ],
  ref:[
   ["Tempo máximo numa ilha antes de parar","≈ 5 s"],
   ["Ponta para pinos de massa em multicamada","bisel de 3 mm ou mais, 380–400 °C"],
   ["Pré-aquecimento da placa","100–120 °C"],
   ["Malha para SOIC","2 mm"],
   ["Malha para furos e ilhas grandes","3 mm"]
  ],
  desafios:[
   "Retira inteiro, e reutilizável, um conector de dez ou mais pinos.",
   "Retira um eletrolítico ligado a um plano de massa numa placa de 4 camadas sem danificar o furo. Confirma o furo contra a luz.",
   "Com uma lanterna ultravioleta, procura verniz de proteção numa placa de módulo automóvel, se já tiveres alguma."
  ],
  verif:[
   ["O que se danifica quando arrancas um pino com solda ainda no furo de uma placa multicamada?","O revestimento metálico do furo, que faz a ligação às camadas internas. Sem ele, o pino fica ligado só à camada exterior, ou a nenhuma."],
   ["Porque tens de remover o verniz de proteção antes de dessoldar?","Porque carboniza com o ferro, impede a transferência de calor e a molhagem, e contamina a junta e a ponta."]
  ],
  dominas:[
   "Tiras um SOIC8 só com ferro, sem levantar ilhas.",
   "Decides em segundos se cortas o componente ou o retiras inteiro.",
   "Deixas os furos limpos e as ilhas planas, prontas para o componente novo."
  ]
 },
 "1.1.4":{
  mais:[
   "Fio automóvel: tem isolamento de parede fina (tipo FLRY) e é classificado por temperatura. O fio de instalação doméstica é mais grosso por fora e resiste pior à temperatura e ao óleo. Em reparações no carro usa-se fio automóvel; na bancada qualquer multifilar serve.",
   "Terminais selados: as fichas do compartimento do motor têm um vedante individual por fio, e a cravação traseira agarra o vedante. Um vedante esquecido deixa entrar água e dá corrosão verde meses depois.",
   "Corrosão: cobre verde ou preto por baixo do isolamento significa que a água subiu pelo fio por capilaridade. Corta até encontrares cobre brilhante. Uma cravação sobre cobre oxidado dá uma ligação de alta resistência.",
   "Queda de tensão: um metro de fio de 0,5 mm² tem cerca de 35 mΩ. A 10 A perde 0,35 V e dissipa 3,5 W. É por isto que a secção importa, e é esta conta que vais confirmar com o multímetro no módulo 1.2.",
   "Num feixe com vários fios reparados, as emendas escalonam-se ao longo do comprimento. Todas no mesmo sítio criam um ponto grosso e rígido."
  ],
  ref:[
   ["Cobre, 0,35 mm²","≈ 50 mΩ por metro"],
   ["Cobre, 0,5 mm²","≈ 35 mΩ por metro"],
   ["Cobre, 0,75 mm²","≈ 23 mΩ por metro"],
   ["Cobre, 1,5 mm²","≈ 12 mΩ por metro"],
   ["Cobre, 2,5 mm²","≈ 7 mΩ por metro"],
   ["Tração mínima, 0,5 mm² (IEC 60352-2)","60 N"],
   ["Tração mínima, 1,5 mm² (IEC 60352-2)","150 N"]
  ],
  desafios:[
   "Calcula a queda de tensão nos teus cabos de bancada (1 m de fio de 1,5 mm² no total, ida e volta) a 5 A. Vais medir o valor real na lição 1.2.4.",
   "Corta uma cravação ao meio e observa à lupa: os filamentos devem estar compactados, sem vazios.",
   "Arranja uma ficha automóvel selada num desmantelador, despina um terminal e volta a montá-lo com o vedante."
  ],
  verif:[
   ["Quanto cai a tensão em 2 m de fio de 0,5 mm² a 10 A?","Cerca de 70 mΩ × 10 A = 0,7 V, com 7 W dissipados no fio."],
   ["Ao descarnar um fio do carro encontras cobre verde. O que fazes?","Corto até encontrar cobre brilhante e substituo o troço. Depois procuro por onde entrou a água, normalmente um vedante ou uma ficha danificada, porque essa é a causa raiz."]
  ],
  dominas:[
   "As tuas cravações passam no teste de tração sem exceção.",
   "Distingues à lupa uma cravação boa de uma esmagada.",
   "Estimas de cabeça a queda de tensão de um fio a partir da secção e da corrente."
  ]
 }
};
[M0,M11].forEach(function(m){ m.lessons.forEach(function(l){
  var d=DEEP[l.id]; if(!d) return;
  l.mais=d.mais; l.verif=l.verif.concat(d.verif); l.resumo=RESUMO[l.id];
  l.ref=d.ref; l.desafios=d.desafios; l.dominas=d.dominas;
}); });


/* ============ DADOS ADICIONAIS: tempo, risco, pares errado/certo ============ */
var META = {
 "0.1":["3 h","Baixo"], "0.2":["4 h","Baixo"], "0.3":["3 h","Baixo"], "0.4":["3 h","Baixo"],
 "1.1.1":["10 h","Médio: queimaduras e fumos"], "1.1.2":["12 h","Médio: queimaduras e fumos"],
 "1.1.3":["12 h","Médio: queimaduras e salpicos"], "1.1.4":["8 h","Baixo"]
};
var PARES = {
 "0.1":[
  ["«O diferencial protege-me de tudo.»","Protege de fugas à terra. Entre fase e neutro não dispara."],
  ["«Tirei a ficha, está seguro.»","Descarrega e mede os condensadores antes de tocar."],
  ["«12 V não fazem mal.»","Trata a bateria como uma fonte de centenas de amperes: tira anéis e isola as chaves."],
  ["Trabalhar com tensão perigosa cansado e sozinho.","Nesses dias, só baixa tensão ou arrumação."]],
 "0.2":[
  ["Forçar a caixa até abrir.","Procurar o parafuso ou o clipe que falta, debaixo de etiquetas e pés."],
  ["Parafusos todos na mesma taça.","Mapa de parafusos que reproduz a posição de origem."],
  ["Pulseira no pulso, cabo solto.","Cabo ligado ao ponto de terra do tapete."],
  ["Puxar o cabo plano.","Levantar a patilha do conector; o cabo sai sem força."]],
 "0.3":[
  ["Escrever o diário no fim, de memória.","Escrever cada passo no momento em que o fazes."],
  ["«Não funciona.»","Dizer o que faz, o que não faz, em que condições e desde quando."],
  ["Testar só a hipótese preferida.","Listar três e começar pelo teste mais barato."],
  ["Mudar duas coisas de uma vez.","Uma alteração, um teste, um registo."],
  ["Dar por reparado quando liga.","Validar com dez ciclos seguidos ou nas condições em que falhava."]],
 "0.4":[
  ["Cartões com parágrafos inteiros.","Um facto por cartão, resposta numa linha."],
  ["Lista de vídeos «para ver depois».","Ver só o vídeo ligado à tarefa de bancada desta semana."],
  ["Saltar a verificação porque «já sei».","Responder por escrito e só depois abrir a resposta."],
  ["Teoria nas noites de cansaço.","Tarefas manuais simples, revisão ou arrumação."]],
 "1.1.1":[
  ["Levar a solda na ponta até à junta.","Ponta na ilha e no terminal; a solda entra pelo lado oposto."],
  ["Subir a temperatura porque a ponta é fina.","Trocar para uma ponta de bisel com mais massa."],
  ["Limpar a ponta e pousar o ferro seco.","Deixar sempre uma gota de solda na ponta."],
  ["Soprar para arrefecer.","Deixar solidificar sem mexer, um a dois segundos."],
  ["Esponja encharcada.","Lã de latão, sem choque térmico."]],
 "1.1.2":[
  ["Mais solda para «garantir».","Menos solda e mais fluxo."],
  ["Ponta de agulha para peças pequenas.","Bisel de 1,6 a 2,4 mm: mais calor, menos tempo."],
  ["Apertar a peça com a pinça.","Segurar com leveza, de lado, sem flexão."],
  ["Conferir o pino 1 depois de soldar tudo.","Conferir o pino 1 antes de prender o segundo canto."],
  ["Deixar o fluxo na placa.","Limpar com álcool isopropílico e inspecionar entre pinos."]],
 "1.1.3":[
  ["Puxar quando «já deve estar».","Só mexer quando todas as juntas estão líquidas ao mesmo tempo."],
  ["Malha seca sobre solda velha.","Fluxo na malha e solda fresca na junta."],
  ["Arrastar a malha fria.","Levantar a malha e o ferro em conjunto."],
  ["Ponta fina numa placa multicamada.","Ponta larga, e pré-aquecimento se for preciso."],
  ["Insistir 20 segundos na mesma ilha.","Parar aos 5 segundos, arrefecer, pôr fluxo e tentar de novo."]],
 "1.1.4":[
  ["Descarnar com o alicate de corte.","Descarnador ajustado à secção; contar os filamentos."],
  ["Cravar com alicate universal.","Alicate com a matriz certa para o terminal."],
  ["Isolamento dentro da cravação do condutor.","Isolamento só na cravação traseira."],
  ["Reforçar a cravação com solda.","Uma cravação bem feita não leva solda."],
  ["Lembrar-se da manga depois de soldar.","Enfiar a manga antes de fazer a emenda."]]
};
[M0,M11].forEach(function(m){ m.lessons.forEach(function(l){
  var x=META[l.id]; if(x){ l.tempo=x[0]; l.risco=x[1]; }
  l.pares=PARES[l.id];
}); });

