var M12 = {
 id:"1.2", t:"Multímetro e fonte como instrumentos de diagnóstico", sem:2, full:true,
 objetivo:"No fim sabes quanto o teu multímetro altera cada medição e quando a leitura não é de confiança, medes em circuito sem alimentação sem te deixares enganar por caminhos paralelos, ligas uma placa desconhecida pela primeira vez com a fonte em limite de corrente sem a danificar, e localizas curtos e más ligações medindo quedas de tensão de milivolts com corrente injetada.",
 prereq:"Módulo 0 (diário, segurança, ESD) e módulo 1.1 (vais levantar terminais para isolar componentes, soldar curtos de propósito e usar os cabos de bancada banana–crocodilo).",
 duracao:"2 semanas (cerca de 30 h). Semana 1: lição 1.2.1 (6 h), lição 1.2.2 (7 h) e início da 1.2.3. Semana 2: resto da 1.2.3 (7 h no total), lição 1.2.4 (7 h), projeto e teste (3 h).",
 projeto:"Localizar um curto por queda de tensão em milivolts. Parte 1: numa placa de sucata, um curto de poucos miliohms (um filamento de cobre) entre um barramento de 3,3 V ou 5 V e a massa, tão baixo que não aquece o suficiente para ser encontrado pelo calor. Encontras o condensador exato só com a fonte em corrente constante e o multímetro em mV, com um mapa de tensões registado no diário. Parte 2: num cabo de 10 m com dois condutores em curto num ponto desconhecido, calculas a distância a partir de duas quedas de tensão e confirmas com fita métrica.",
 teste:"Cronometrado, 90 minutos, com material preparado por outra pessoa (o mentor, ou alguém em casa a seguir instruções escritas por ti). Parte A (60 min): placa de sucata com um filamento de cobre soldado sobre um de seis condensadores de um barramento, todos tapados com fita kapton e com um ponto de solda igual. Localizas o condensador só com a fonte em CC e o multímetro em mV e declaras uma única resposta antes de levantar a fita. Parte B (20 min): cabo de pelo menos 10 m com curto entre dois condutores; calculas a distância. Parte C (10 min): três previsões escritas antes de medir (efeito de carga num divisor de alta impedância, corrente lida na gama de mA com tensão de carga, leitura de um sinal PWM em DC e em AC).",
 criterios:[
  "Parte A: condensador correto na primeira e única declaração, dentro de 60 minutos, com hora de início e de fim registadas no diário.",
  "Parte A: tabela com pelo menos oito leituras (posição, corrente injetada, valor em mV) e fotografia do ecrã da fonte a mostrar uma tensão de injeção não superior à nominal do barramento.",
  "Parte A: retirado o curto, a placa arranca com consumo dentro de ±10 % do valor registado antes da avaria (fotografia do ecrã da fonte nos dois momentos).",
  "Parte B: distância calculada com erro inferior a 3 % do comprimento do cabo, confirmada com fita métrica e fotografada.",
  "Parte C: as três previsões escritas antes da medição, cada uma dentro de ±5 % do valor medido, ou com o desvio explicado por escrito.",
  "Nenhum fusível do multímetro queimado e nenhum componente danificado durante o teste.",
  "Fotografias e medições enviadas ao mentor e criticadas.",
  "Pelo menos 80 % das perguntas de verificação respondidas de memória."
 ],
 reprova:"Curto não encontrado no tempo, mais de uma resposta declarada na parte A, injeção acima da tensão nominal do barramento ou fusível do multímetro queimado reprovam. Faz mais duas avarias provocadas preparadas por outra pessoa, com registo completo no diário, e repete o teste com outra placa.",
 lessons:[
 {id:"1.2.1", t:"O que o multímetro mente",
  tempo:"6 h", risco:"Baixo",
  obj:"Saber, antes de medir, quanto o multímetro altera o circuito e qual é a incerteza da leitura, e não queimar o aparelho por ter as pontas no sítio errado.",
  resumo:[
   "O multímetro faz parte do circuito: em tensão é uma resistência de cerca de 10 MΩ em paralelo, em corrente é uma resistência em série, e em resistência é uma fonte de corrente.",
   "Resolução não é exatidão: os dígitos dizem-te o que o aparelho distingue, a especificação ±(% + dígitos) diz-te quanto pode estar errado.",
   "Com a ponta na entrada de corrente, o multímetro é um curto-circuito; em AC, só é de confiança dentro da largura de banda e com sinais próximos de sinusoides."
  ],
  conceito:[
   "Pensa no multímetro como um modelo equivalente que se acrescenta ao circuito. Em tensão DC é uma resistência de entrada de cerca de 10 MΩ (às vezes com algumas dezenas a centenas de pF em paralelo). Em corrente é um shunt em série, mais o fusível e as pontas. Em resistência e em modo díodo é uma fonte de corrente pequena com tensão máxima limitada. A pergunta de engenharia antes de cada medição é sempre a mesma: quanto é que o instrumento altera aquilo que estou a medir?",
   "Efeito de carga. O nó que medes tem uma resistência de Thévenin R_th; a leitura é V × R_in/(R_in + R_th), ou seja, o erro relativo é cerca de R_th/R_in. Num barramento de alimentação (R_th de miliohms) é irrelevante. Com R_th de 100 kΩ já perdes 1 %, com 1 MΩ perdes cerca de 9 %, e num divisor de 10 MΩ + 10 MΩ alimentado a 10 V lês 3,33 V em vez de 5 V. Na prática isto morde nos divisores de realimentação de reguladores, nas redes de referência e nas entradas de sensores com pull-up. No carro, um fio partido ligado a uma entrada com pull-up mostra a tensão completa ao multímetro porque este quase não puxa corrente: «tem tensão» não quer dizer «consegue fornecer corrente». É por isso que a lição 1.2.4 mede sob carga.",
   "Tensão de carga (burden voltage). Na medição de corrente, o aparelho intercala uma resistência; a queda nela é a tensão de carga, especificada em mV/mA ou em volts a fundo de escala. Como exemplo, o Fluke 87V especifica cerca de 1,8 mV/mA na gama de mA e 0,03 V/A na gama de 10 A; o teu tem valores da mesma ordem e estão no manual. A 100 mA na gama de mA são 180 mV, mais as pontas. Numa placa de 3,3 V isso é mais de 5 % de queda, o suficiente para um microcontrolador entrar em brown-out e reiniciar. Conclusão prática: o «reinicia sozinha quando meço a corrente» é quase sempre o instrumento. Usa a gama mais alta que ainda dá resolução, lê o consumo na fonte, ou mede a queda numa resistência conhecida (shunt), técnica que generalizas na 1.2.4.",
   "As pontas no sítio errado. Na entrada A ou mA o multímetro tem poucos miliohms a poucos ohms entre as pontas: é um curto. Encostado a 12 V de uma fonte sem limite ou a uma bateria de automóvel, que fornece centenas de amperes, passa a corrente que o circuito deixar até o fusível atuar. Por isso os bons multímetros têm fusíveis HRC (alto poder de corte) classificados para 1000 V, de cerâmica e cheios de areia, que interrompem o arco. Um fusível de vidro qualquer pode não interromper o arco e rebentar dentro do aparelho. Os hábitos que evitam o acidente: olhar para as entradas antes de cada medição, voltar a pôr a ponta vermelha em VΩ logo que acabas de medir corrente, e verificar os fusíveis periodicamente com o ohmímetro. Alguns modelos apitam se a ponta está na entrada de corrente com a função errada; não confies nisso.",
   "Resolução contra exatidão. Um aparelho de 22 000 contagens mostra 2,1999 V na gama de 2,2 V: resolve 0,1 mV. A exatidão vem na forma ±(% da leitura + n dígitos). Com ±(0,05 % + 5), uma leitura de 1,2000 V vale ±(0,6 + 0,5) mV, ou seja, ±1,1 mV. A resolução serve para ver variações (uma queda de tensão que muda 20 µV ao deslocar a ponta), a exatidão serve para valores absolutos (o regulador está nos 3,30 V da especificação?). Em resistência com duas pontas, a gama mais baixa mostra centésimos de ohm, mas as pontas e os contactos somam 0,05 a 0,3 Ω e variam com a pressão: usa REL (zero relativo) e, abaixo de 1 Ω, desconfia. A medição de miliohms faz-se de outra maneira, na 1.2.4.",
   "AC, true RMS e categorias CAT. Um aparelho de resposta média retifica, faz a média e multiplica por 1,11 (o fator de forma da sinusoide): em sinusoides acerta, numa quadrada de 50 % lê 11 % a mais, em PWM erra de forma imprevisível. Um true RMS calcula o valor eficaz, mas quase sempre só da componente AC (acoplamento AC), com largura de banda limitada (muitas vezes especificada até 1 kHz ou poucos kHz) e com fator de crista máximo. No carro há muitos sinais PWM (válvula N75 do turbo no TDI, válvula EGR, ventilador): mede-os em DC, que te dá o valor médio, e em % de ciclo; a forma de onda fica para o osciloscópio no Nível 2. As categorias CAT (IEC 61010) descrevem os transitórios da rede de 230 V que o aparelho aguenta: CAT II nas tomadas, CAT III no quadro, CAT IV na origem da instalação. No automóvel não se aplicam diretamente, mas um CAT III verdadeiro garante fusíveis, distâncias de isolamento e proteções internas decentes. As pontas também têm categoria (IEC 61010-031); as pontas finas sem proteção servem para baixa tensão e nunca para 230 V."
  ],
  mais:[
   "PWM em números. Um sinal de amplitude A e ciclo D tem valor médio A·D, valor eficaz total A·√D e componente AC eficaz A·√(D(1−D)). Para 12 V e D = 50 %: 6,0 V em DC, 6,0 V em AC acoplado e 8,49 V no total. Para D = 25 %: 3,0 V, 5,20 V e 6,0 V. Confirma: √(DC² + AC²) = total. Um aparelho de resposta média lê a componente AC da quadrada de 50 % como 6,66 V (6 V × 1,11). Se o teu tiver modo AC+DC, lê diretamente o total.",
   "Fator de crista. A componente AC de um PWM tem pico A(1−D) e valor eficaz A·√(D(1−D)), logo fator de crista √((1−D)/D). Com D = 10 % dá 3, com D = 5 % dá 4,4. Muitos multímetros especificam a exatidão até fator de crista 3; com ciclos pequenos a leitura AC deixa de ser fiável, mesmo em true RMS.",
   "Tensões fantasma. Com 10 MΩ de entrada, um fio desligado mas paralelo a outros pode mostrar tensão induzida ou de fuga. Alguns multímetros têm modo LoZ (cerca de 3 kΩ) que carrega o fio e faz desaparecer a tensão fantasma. Na gama de mV, muitos aparelhos têm impedância de entrada muito mais alta, na ordem dos GΩ; confirma no manual do teu e mede-a (passo 3).",
   "Verificar o próprio aparelho. Um módulo de referência de tensão barato (do tipo AD584, com saídas de 2,5, 5, 7,5 e 10 V) permite confirmar a exatidão em DC de tempos a tempos. Os módulos baratos podem trazer integrados recondicionados ou falsificados: trata-os como verificação grosseira, não como calibração. Regista no diário a data e o resultado.",
   "MIN/MAX e registo. A função MIN/MAX apanha variações lentas (por exemplo a tensão mínima da bateria durante o arranque do motor), mas o tempo de resposta é de dezenas a centenas de milissegundos: não vê picos de microssegundos. Alguns multímetros, como o UT61E+, têm saída USB ótica com cabo próprio, e há projetos abertos em Python para ler os valores; nem todos os modelos têm, e o protocolo muda entre versões. Sem USB, a tabela à mão no diário funciona."
  ],
  ref:[
   ["Impedância de entrada típica em DC V","≈ 10 MΩ (gama de mV muitas vezes > 1 GΩ; confirma no manual)"],
   ["Erro de carga com R_th = 1 MΩ e R_in = 10 MΩ","≈ 9 %"],
   ["Divisor 10 MΩ + 10 MΩ a 10 V lido com 10 MΩ","3,33 V (em vez de 5,00 V)"],
   ["Tensão de carga, gama de mA (exemplo Fluke 87V)","≈ 1,8 mV/mA"],
   ["Tensão de carga, gama de 10 A (exemplo Fluke 87V)","≈ 0,03 V/A"],
   ["Resistência de um par de pontas com contactos","0,05–0,3 Ω"],
   ["Fator de forma da sinusoide (eficaz/média retificada)","1,11"],
   ["PWM 12 V, 50 %: DC / AC acoplado / total","6,0 V / 6,0 V / 8,49 V"]
  ],
  como:"Prever e depois medir. Para cada «mentira» escreves no diário o valor esperado, calculado a partir do modelo equivalente e das especificações do manual, e só depois medes. A diferença entre o previsto e o medido é o que te ensina, e é exatamente o formato sintoma → hipótese → valor esperado → medição → conclusão do módulo 0. És engenheiro: as fórmulas sabes, o que falta é a reação automática de desconfiar do número no ecrã.",
  onde:[
   "Fluke, nota de aplicação «ABCs of Multimeter Safety» (PDF gratuito no site da Fluke): categorias CAT, fusíveis HRC e pontas. É a melhor explicação curta das categorias.",
   "Manual do teu multímetro (no UT61E+, o manual da Uni-T no site do fabricante): tabela de especificações. Procura a impedância de entrada por gama, a tensão de carga ou resistência do shunt, os fusíveis (corrente, tensão e dimensões), a largura de banda em AC e se o true RMS é acoplado em AC.",
   "Folha de especificações do Fluke 87V: exemplo de tensão de carga expressa em mV/mA, útil para comparar com o teu aparelho.",
   "YouTube, EEVblog (Dave Jones): vídeos sobre tensão de carga (burden voltage) e sobre o uCurrent, o amplificador de corrente que ele criou por causa deste problema. Pesquisa «EEVblog burden voltage»; não confirmo os números dos episódios.",
   "Keysight: notas de aplicação sobre fundamentos de medição com multímetros digitais e sobre true RMS. Pesquisa «Keysight DMM measurement fundamentals»; não confirmo o título exato atual.",
   "EEVblog Forum, secção Test Equipment: tópicos de utilizadores sobre o UT61E+ com medições de impedância de entrada, fusíveis e protocolo USB."
  ],
  passos:[
   "Lê o manual e copia para o diário uma tabela com: impedância de entrada por gama, tensão de carga ou resistência do shunt em mA e em A, fusíveis (corrente, tensão, dimensões), largura de banda AC, tipo de acoplamento AC e exatidão em DC V. Onde o manual for omisso, escreve «medir».",
   "Verifica os fusíveis: função Ω, ponta vermelha em VΩ e preta solta; encosta a ponta vermelha ao interior da entrada A, depois ao da entrada mA. Esperado: valor baixo e finito (o valor exato depende do modelo, e nalguns a entrada de mA lê mais por causa de resistências internas). OL significa fusível aberto.",
   "Mede a impedância de entrada: mede primeiro uma resistência de 10 MΩ (R1) com o ohmímetro. Fonte a 10,00 V, confirmada com o multímetro. Põe R1 em série com a ponta vermelha e mede. Se R_in = 10 MΩ esperas cerca de 5,0 V; calcula R_in = R1 × V/(10 − V). Repete na gama de mV com a fonte a 0,15 V: se a leitura quase não mudar com R1 em série, a gama de mV tem impedância de GΩ.",
   "Efeito de carga: monta dois divisores alimentados a 10,00 V, um de 1 MΩ + 1 MΩ e outro de 10 MΩ + 10 MΩ. Escreve o esperado antes de medir: 4,76 V e 3,33 V. Mede o ponto médio e compara. Diferenças de 1 a 2 % vêm da tolerância das resistências: mede-as e refaz a conta.",
   "Tensão de carga: resistência de 10 Ω medida com REL. Fonte a 1,00 V com limite de 200 mA. Mede a corrente na gama de mA e depois na gama de A; anota também o que a fonte mostra. Calcula a resistência em série do aparelho em cada gama: R = 1,00/I − 10. Exemplo: se leres 91 mA na gama de mA, o aparelho e as pontas somam cerca de 1,0 Ω.",
   "Pontas no sítio errado, em segurança: fonte a 5 V com limite de 50 mA (abaixo do fusível de mA). Ponta vermelha na entrada mA, função em V DC, toca nos terminais da fonte. Esperado: a fonte passa a CC, mostra 50 mA e a tensão cai para perto de zero. Escreve no diário o que teria acontecido com uma bateria de automóvel.",
   "PWM e true RMS: módulo gerador PWM a 12 V, 1 kHz, 50 %, com uma carga de 1 kΩ. Mede primeiro a amplitude a 100 % em DC. Depois mede em DC (esperado 6,0 V), em AC (6,0 V se o aparelho for acoplado em AC; 8,5 V se medir AC+DC), em Hz e em %. Repete a 25 % (esperado 3,0 V em DC e 5,2 V em AC).",
   "Largura de banda: mantém 50 % e sobe a frequência para 5, 10, 20 e 50 kHz. Regista em que frequência a leitura AC se afasta mais de 2 % do valor a 1 kHz, enquanto a leitura DC se mantém. Esse é o limite prático do teu aparelho em AC.",
   "Resolução contra exatidão: mede a fonte a 5,00 V e a 12,00 V, calcula a banda de incerteza com a especificação do manual e compara com o que a fonte mostra. Regista se a diferença cabe nas duas especificações somadas."
  ],
  resultado:"Uma página do diário com a impedância de entrada medida (perto de 10 MΩ), os dois divisores previstos e medidos com erro inferior a 2 % depois de corrigida a tolerância, a resistência em série do aparelho nas gamas de mA e de A, os fusíveis verificados, as leituras de PWM coerentes com as fórmulas e a frequência a partir da qual o AC deixa de ser de confiança.",
  material:[
   "Resistências de filme metálico a 1 %: duas de 10 MΩ, duas de 1 MΩ e uma de 10 Ω. Um kit sortido de 600 peças custa cerca de 5 € no AliExpress ou na Amazon.es.",
   "Placa de ensaio (breadboard) pequena e fios de ligação, cerca de 3 €.",
   "Módulo gerador PWM ajustável (do tipo XY-LPWM, com ecrã de frequência e ciclo), cerca de 3 € no AliExpress. A saída de sinal só fornece algumas dezenas de mA; confirma o valor na descrição. Alternativa: um kit de 555 em modo astável.",
   "Fusíveis sobresselentes do tipo exato do teu multímetro (HRC, mesma corrente, 1000 V, mesmas dimensões), de marca reputada como Bussmann, Littelfuse ou Siba. Desconfia de fusíveis «iguais» muito baratos: há muitos falsificados."
  ],
  pares:[
   ["Ler 2,4 V num divisor de realimentação de um regulador e concluir que o regulador está avariado.","Estimar a resistência de Thévenin do nó; se for comparável a 10 MΩ, corrigir a leitura ou medir a saída do regulador, que tem impedância baixa."],
   ["Medir o consumo de uma placa com microcontrolador na gama de mA e concluir que ela «reinicia sozinha».","Contar com a tensão de carga: usar a gama de A, ler o consumo na fonte ou medir a queda numa resistência shunt conhecida."],
   ["Deixar a ponta vermelha na entrada A depois de medir corrente.","Voltar a pôr a ponta em VΩ logo após cada medição de corrente e olhar para as entradas antes de cada medição."],
   ["Substituir o fusível do multímetro por um fusível de vidro de 10 A.","Usar o fusível HRC exato indicado no manual: corrente, tensão de 1000 V e dimensões."],
   ["Medir um sinal PWM em AC e confiar no número.","Medir em DC (valor médio) e em % de ciclo; a forma de onda fica para o osciloscópio."]
  ],
  seg:"Mesmo que o multímetro seja CAT III 1000 V, neste módulo só medes baixa tensão: pilhas, USB, fonte de bancada, transformadores externos. As pontas finas e os ganchos não têm proteção para 230 V. Nunca meças corrente diretamente numa bateria de automóvel ou de lítio sem saber a corrente esperada e com a ponta na entrada certa; é um curto com centenas de amperes disponíveis. A resistência de 10 Ω aquece se subires a tensão: a 5 V dissipa 2,5 W.",
  verif:[
   ["Um nó tem 2,500 V reais e resistência de Thévenin de 470 kΩ. Quanto lês com um multímetro de 10 MΩ?","2,5 × 10/(10 + 0,47) ≈ 2,39 V, um erro de cerca de 4,5 %."],
   ["Uma placa com ESP32 a 3,3 V tem picos de 250 mA. Mede-la na gama de mA de um aparelho com 1,8 mV/mA e pontas de 0,1 Ω. O que acontece?","A queda é cerca de 250 × 1,8 mV + 0,25 A × 0,1 Ω ≈ 0,45 + 0,025 = 0,48 V. A placa fica com cerca de 2,8 V, abaixo do mínimo de 3,0 V do ESP32, e pode reiniciar. O problema é o instrumento, não a placa."],
   ["Como verificas o fusível de corrente de um multímetro sem o abrir?","Em Ω, com a ponta vermelha em VΩ, encostas a ponta à entrada A (ou mA). Leitura baixa e finita: fusível bom. OL: fusível aberto. O valor de referência está no manual."],
   ["Um sinal quadrado de 0–10 V, 50 %, a 1 kHz. O que lês em DC, num true RMS acoplado em AC e num aparelho de resposta média em AC?","DC: 5,00 V. True RMS acoplado em AC: 5,00 V (componente AC de ±5 V). Resposta média: 5,55 V, porque multiplica a média retificada de 5 V por 1,11. O valor eficaz total é 7,07 V."],
   ["Especificação ±(0,05 % + 5 dígitos) na gama de 22 V (resolução de 1 mV). Lês 12,000 V. Qual é o intervalo de confiança?","0,05 % de 12 V são 6 mV, mais 5 mV: ±11 mV, ou seja, entre 11,989 V e 12,011 V."],
   ["Porque é que um fio partido ligado a uma entrada com pull-up mostra 5 V ao multímetro?","O multímetro puxa só cerca de 0,5 µA a 5 V; a pull-up fornece isso com queda desprezável. A tensão está lá, mas o fio não consegue alimentar carga nenhuma. Só se vê o defeito medindo com carga."],
   ["As categorias CAT importam para medir num carro de 12 V?","Não diretamente: descrevem transitórios da rede elétrica. Mas um aparelho com CAT III verdadeiro tem fusíveis HRC, isolamento e proteções internas que também te protegem de erros e de transitórios do automóvel, como a descarga de bobinas."]
  ],
  dominas:[
   "Antes de medir num nó, dizes em voz alta se a impedância do multímetro importa ali.",
   "Olhas para as entradas antes de cada medição, sem pensar.",
   "Escreves a banda de incerteza ao lado de cada valor absoluto que registas."
  ],
  desafios:[
   "Constrói um shunt de bancada com uma resistência de 0,1 Ω a 1 % e 3 W entre duas fichas banana. Mede o consumo de uma placa como queda de tensão (0,1 mV por mA) e compara com a gama de mA. Qual perturba menos a placa?",
   "Se o teu multímetro tiver saída USB, escreve um script em Python que registe a tensão da fonte durante 30 minutos num CSV e faça o gráfico com matplotlib. Que deriva vês? Se não tiver, faz o mesmo com leituras à mão de 5 em 5 minutos.",
   "Mede com o PWM a 5 % e a 10 % e compara a leitura AC com a fórmula. A partir de que ciclo deixa de bater certo? Liga o resultado ao fator de crista."
  ],
  rev:"Lição 0.1: a corrente de curto de uma bateria explica porque a ponta na entrada A é perigosa. Lição 0.3: escreve o valor esperado antes de cada medição; é o centro desta lição. Lição 1.1.4: os teus cabos de bancada têm resistência própria, que vais medir na 1.2.4."
 },
 {id:"1.2.2", t:"Medir em circuito",
  tempo:"7 h", risco:"Baixo",
  obj:"Medir resistências, díodos e continuidade em placas montadas e sem alimentação, sabendo distinguir uma leitura conclusiva de uma que só mede o resto do circuito.",
  resumo:[
   "Em circuito mede-se sempre sem alimentação e com os condensadores descarregados, e o aparelho mede a rede toda entre as pontas, não o componente.",
   "Em circuito, uma resistência que lê acima do valor nominal está avariada; uma que lê abaixo é inconclusiva até levantares um terminal.",
   "O modo díodo com a ponta vermelha à massa dá uma assinatura de cada linha; o valor só tem significado comparado com uma placa ou um canal bons."
  ],
  conceito:[
   "Regra zero: sem alimentação e com os condensadores descarregados. O ohmímetro injeta uma corrente pequena (de microamperes a cerca de 1 mA, conforme a gama) e mede a tensão resultante; qualquer tensão externa falseia a leitura. A rotina é sempre a mesma: desligar, medir a tensão DC nos barramentos e nos condensadores maiores, descarregar com uma resistência se houver mais do que algumas dezenas de mV, e só depois mudar para Ω ou díodo. Descarregar com uma resistência de 100 Ω a 1 kΩ, nunca com uma chave de fendas: mesmo a 12 V, um eletrolítico de baixo ESR dá picos de centenas de amperes que picam a ilha e podem danificar o condensador.",
   "Caminhos paralelos. Entre as duas pontas, o aparelho vê o componente em paralelo com tudo o resto. Daí uma assimetria útil: os caminhos paralelos só baixam a leitura. Uma resistência marcada 103 que lê 12 kΩ em circuito está avariada (aberta ou derivada), desde que nenhum condensador esteja ainda a carregar. Uma que lê 4,9 kΩ é inconclusiva. Inverte as pontas: se a leitura muda, há junções de semicondutores no caminho. Para uma resposta definitiva, levanta um terminal (dessoldas um lado, técnica da lição 1.1.3) e mede o componente isolado.",
   "Modo díodo. O aparelho força uma corrente de cerca de 1 mA e mostra a tensão, até um máximo de 2 a 3,5 V conforme o modelo. Uma junção de silício dá 0,5 a 0,7 V, um Schottky 0,15 a 0,4 V, um LED vermelho cerca de 1,6 a 2,0 V (e pode acender fraco), um curto menos de 0,05 V e um circuito aberto OL. Em circuito, a técnica de «díodo à massa» é: ponta vermelha à massa, ponta preta no ponto a testar. Assim polarizas diretamente os díodos de proteção ESD e os díodos de corpo dos integrados ligados a esse nó, todos em paralelo. Linhas de sinal costumam dar 0,3 a 0,7 V; barramentos de alimentação dão valores mais baixos e muitas vezes começam baixo e sobem enquanto os condensadores carregam.",
   "Comparação com bom conhecido. Um valor de 0,512 V isolado não diz nada; diz muito se a mesma linha na placa boa, ou no canal gémeo da mesma placa, der 0,515 V, e a linha suspeita der 0,050 V ou OL. Por isso a assinatura em modo díodo é uma tabela: ponto, leitura, convenção de pontas, data. Um barramento que dá 0,000 a 0,010 V está em curto; uma linha de saída que dá OL onde a gémea dá 0,5 V perdeu o driver ou tem uma pista aberta.",
   "Continuidade e condensadores. O apito tem um limiar (tipicamente entre 10 e 50 Ω, mede o teu) e um atraso. Um barramento com 2 Ω de carga legítima e um curto de 0,05 Ω apitam igual, e um condensador grande descarregado apita por instantes. A continuidade serve para cablagem e conectores (pino a pino de uma ficha), não para decidir se um barramento está em curto. Quanto a condensadores: com 1 mA a carregar 1000 µF, a tensão sobe a 1 V/s; ver a leitura a subir devagar até OL é o sinal de capacidade, não de curto. Um curto fica parado em baixo. Abaixo de 1 Ω, o ohmímetro de duas pontas deixa de ser de confiança: passas à injeção de corrente (1.2.3) e à queda de tensão (1.2.4).",
   "No automóvel, este é o primeiro exame de uma ECU que chega à bancada: medir em modo díodo cada pino do conector em relação à massa da ECU e comparar com uma unidade boa ou com pinos gémeos (por exemplo as saídas de injetores ou as entradas de sensores iguais). Um driver de saída queimado, uma entrada com o díodo de proteção em curto ou um pino sem ligação aparecem logo na tabela. Ganha agora o hábito de guardar estas tabelas em CSV: daqui a um ano são a tua base de dados de assinaturas."
  ],
  mais:[
   "Tensão de teste do ohmímetro. Se a tensão em aberto do ohmímetro passar de cerca de 0,5 V, as junções de silício conduzem e as resistências em circuito leem abaixo do real. Alguns aparelhos têm gamas de «baixa potência» que ficam abaixo desse valor. Teste rápido: mede um 1N4148 em Ω nos dois sentidos; se der um valor finito em direto, o teu ohmímetro liga junções.",
   "Corrente do modo díodo. Mede uma resistência de 1 kΩ em modo díodo: como o aparelho é uma fonte de corrente, a leitura em volts é numericamente a corrente em mA (1,000 V corresponde a 1,00 mA). Com uma de 10 kΩ, se a leitura ficar abaixo de 10 V × I, chegaste à tensão máxima da fonte interna. Assim caracterizas o aparelho sem precisares de um segundo multímetro.",
   "MOSFETs com a porta carregada. Ao medir um MOSFET em modo díodo podes carregar a capacidade da porta com o próprio aparelho; o canal fica a conduzir e D–S passa a ler perto de zero nos dois sentidos, o que parece um curto. Curto-circuita G e S com uma pinça e mede de novo. Em placas reais, a porta normalmente tem uma resistência que a descarrega, mas nem sempre.",
   "Porque o modo díodo não distingue um MLCC em curto de um integrado em curto: os dois aparecem como barramento a 0,00 V. A distinção faz-se pela localização física do ponto de dissipação, com injeção de corrente (1.2.3) ou com o mapa de tensões em mV (1.2.4). Também por isso não se dessolda ao acaso: num barramento de 3,3 V podem estar quarenta condensadores.",
   "Energia guardada em placas de baixa tensão: E = ½CV². Um eletrolítico de 4700 µF a 16 V guarda cerca de 0,6 J. Não é perigoso para ti, mas é suficiente para picar uma ponta, fazer saltar uma faísca e falsear medições. Uma resistência de 100 Ω descarrega-o com constante de tempo de 0,47 s e pico de 0,16 A."
  ],
  ref:[
   ["Junção de silício em modo díodo (≈ 1 mA)","0,5–0,7 V"],
   ["Schottky (ex.: 1N5819)","0,15–0,40 V"],
   ["LED vermelho / azul ou branco","1,6–2,0 V / 2,6–3,2 V (pode passar a tensão máxima do aparelho)"],
   ["Corrente típica do modo díodo","0,5–1,5 mA (mede a do teu)"],
   ["Barramento em curto em modo díodo","< 0,05 V, parado"],
   ["Limiar típico de continuidade","10–50 Ω (mede o do teu)"],
   ["1 mA a carregar 1000 µF","sobe 1 V/s"],
   ["Descarga de 1000 µF por 100 Ω","τ = 0,1 s; 5τ = 0,5 s"]
  ],
  como:"Primeiro caracterizas o instrumento em componentes soltos, onde sabes a resposta; depois passas para a placa montada, onde a leitura já não é o componente. O exercício central é construir uma tabela de assinaturas de uma placa e depois estragá-la de propósito para veres o que muda. Aprender por contraste fixa os valores melhor do que decorá-los.",
  onde:[
   "YouTube, canal Louis Rossmann: vídeos de reparação de placas MacBook em que mede em modo díodo com a ponta vermelha à massa e compara com placas boas. Pesquisa «Rossmann diode mode». São longos; vê os primeiros 15 minutos de dois ou três.",
   "YouTube, canal Learn Electronics Repair: diagnóstico de placas de baixa tensão com multímetro, incluindo medições em circuito e caminhos paralelos.",
   "Livro: Michael Jay Geier, «How to Diagnose and Fix Everything Electronic» (McGraw-Hill), capítulos sobre ferramentas e sobre testar componentes. Está orientado para reparação e lê-se depressa. Não confirmo a numeração dos capítulos entre edições.",
   "Livro: Scherz e Monk, «Practical Electronics for Inventors», secção sobre multímetros e testes de componentes; confirma o capítulo na edição que tiveres.",
   "Datasheets do 1N4148, do 1N5819 e do 2N7000: curva de tensão direta em função da corrente, para comparares com a leitura do modo díodo a cerca de 1 mA."
  ],
  passos:[
   "Caracteriza o aparelho: modo díodo numa resistência de 1 kΩ (a leitura em V é a corrente em mA); continuidade com resistências de 10, 22, 47 e 100 Ω para encontrar o limiar; um 1N4148 em Ω nos dois sentidos para saberes se o ohmímetro liga junções. Escreve os três valores na primeira página do diário deste módulo.",
   "Componentes soltos em modo díodo: 1N4148 (esperado cerca de 0,6 V), 1N5819 (0,2 a 0,3 V), LED vermelho (cerca de 1,8 V), BC547 (B–E e B–C cerca de 0,65 V, C–E OL nos dois sentidos), 2N7000 (díodo de corpo com a vermelha em S e a preta em D, cerca de 0,5 a 0,8 V). No 2N7000, toca na porta com a ponta vermelha e mede D–S de novo; depois curto-circuita G–S e repete.",
   "Placa de sucata (router ou box de TV), desligada do transformador: mede a tensão DC nos eletrolíticos maiores. Esperado: menos de 50 mV. Se houver mais, descarrega com a resistência de 100 Ω com crocodilos e confirma.",
   "Identifica a massa (negativo da ficha de alimentação, blindagens, furos de fixação) e faz «díodo à massa» na entrada de alimentação, nas saídas dos reguladores (procura os indutores dos conversores e os barramentos de 5 V, 3,3 V e 1,x V) e em dez pinos de um integrado SOIC, por exemplo uma memória flash SPI. Regista tudo numa tabela e anota quais leituras sobem devagar.",
   "Escolhe cinco resistências SMD, lê o código e mede-as em circuito nos dois sentidos. Para a que mais se afastar do nominal por baixo, prevê o que vai dar isolada, levanta um terminal com o ferro e mede. Volta a soldar e confirma que a leitura em circuito regressou ao valor anterior.",
   "Bom conhecido: se tiveres duas placas iguais, compara dez pontos. Se não, usa canais gémeos: as portas Ethernet do router, ou as saídas de altifalante esquerda e direita do autorrádio. Diferenças acima de 10 % entre gémeos são suspeitas e merecem uma entrada no diário.",
   "Avaria provocada: solda uma resistência SMD de 1 Ω em paralelo com um MLCC do barramento de 3,3 V, simulando um condensador rachado com fuga baixa. Repete as medições: o barramento passa a cerca de 0,001 V em modo díodo (1 mA × 1 Ω), a continuidade apita, as linhas de sinal ficam iguais. Deixa a resistência montada: é o alvo da lição 1.2.3.",
   "Guarda a tabela num CSV (ponto, leitura antes, leitura depois, notas) e escreve um script Python de 20 linhas que compare dois CSV e assinale diferenças acima de 10 % ou de 0,05 V."
  ],
  resultado:"Uma tabela com pelo menos 30 leituras «díodo à massa» da placa, com a convenção de pontas escrita; a corrente do modo díodo e o limiar de continuidade do teu aparelho; uma resistência medida em circuito e isolada com a diferença explicada; a avaria provocada visível na tabela e assinalada pelo script de comparação.",
  material:[
   "Componentes soltos para referência: 1N4148, 1N4007, 1N5819, LEDs, BC547, 2N7000. Um kit sortido de díodos e transístores custa 3 a 6 € no AliExpress, ou poucos euros em lojas como a Mauser ou a PTRobotics.",
   "Resistência de 100 Ω de 2 W com dois fios e crocodilos: a tua ponta de descarga. Custa menos de 1 €.",
   "Resistências SMD de baixo valor (0,1 Ω, 0,5 Ω e 1 Ω, 0805 ou 1206): um livro sortido de valores baixos custa poucos euros no AliExpress. Vais usá-las também na 1.2.3.",
   "Placas de sucata do módulo 1.1 e o autorrádio de sucata."
  ],
  pares:[
   ["Medir resistência com a placa ainda ligada «só um bocadinho».","Desligar, medir a tensão nos condensadores maiores, descarregar com resistência e só depois mudar para Ω ou díodo."],
   ["Concluir que uma resistência montada está boa porque lê abaixo do nominal.","Abaixo do nominal é inconclusivo em circuito; acima do nominal é avaria. Para ter a certeza, levantar um terminal."],
   ["Usar o apito de continuidade para decidir se um barramento está em curto.","Usar Ω na gama mais baixa com REL e comparar com uma placa boa; abaixo de 1 Ω, passar à injeção de corrente e à queda de tensão."],
   ["Tirar conclusões de uma leitura isolada em modo díodo.","Comparar com a mesma linha numa placa boa ou num canal gémeo, sempre com a mesma convenção de pontas."],
   ["Descarregar condensadores com uma chave de fendas.","Resistência de 100 Ω a 1 kΩ com crocodilos e confirmação com o voltímetro."]
  ],
  seg:"Só placas de aparelhos com transformador externo de baixa tensão; nada com fonte de 230 V incorporada. Os eletrolíticos de um autorrádio guardam pouca energia, mas fazem faísca: descarrega sempre com resistência. Os integrados das placas são sensíveis a ESD, e no modo díodo tocas diretamente nos pinos: pulseira ligada. Ao levantar terminais, aplica as regras da 1.1.3 para não arrancar ilhas.",
  verif:[
   ["Uma resistência marcada 103 lê 12,1 kΩ em circuito, com a placa desligada e descarregada. O que concluis?","Está avariada: em circuito os caminhos paralelos só podem baixar a leitura. Está aberta ou derivada para cima. Confirma levantando um terminal."],
   ["Uma resistência de 10 kΩ lê 4,95 kΩ em circuito. Está boa?","Não sabes. Pode haver outra rede de cerca de 10 kΩ em paralelo. Inverte as pontas para ver se há semicondutores e levanta um terminal para medir isolada."],
   ["Em modo díodo, um barramento começa a 0,1 V e sobe até OL em cerca de 3 s. É um curto? Que capacidade estimas?","Não é curto: é capacidade a carregar. Com cerca de 1 mA e uma subida de cerca de 1 V/s até perto de 3 V, a capacidade total é da ordem de 1000 µF (C = I × Δt/ΔV)."],
   ["Porque se põe a ponta vermelha à massa e a preta no ponto no método «díodo à massa»?","Os díodos de proteção ESD dos integrados têm o ânodo na massa e o cátodo no pino. Com a vermelha (positiva) na massa ficam polarizados diretamente e a leitura reflete o estado das estruturas ligadas ao nó. O importante é usar sempre a mesma convenção para poder comparar."],
   ["Depois de medires um MOSFET, D–S lê 0,02 V nos dois sentidos. Está em curto?","Talvez não: o aparelho pode ter carregado a porta e posto o canal a conduzir. Curto-circuita G e S para descarregar a porta e mede de novo antes de concluir."],
   ["Que energia guarda um eletrolítico de 4700 µF a 16 V e porque o descarregas com uma resistência?","E = ½ × 0,0047 × 16² ≈ 0,6 J. Com uma chave de fendas, o pico de corrente limitado só pelo ESR chega a centenas de amperes e pica a ilha e a ponta. Com 100 Ω o pico é 0,16 A e τ = 0,47 s."]
  ],
  dominas:[
   "Antes de pegares nas pontas, confirmas sem pensar que a placa está desligada e descarregada.",
   "Quando lês um valor em circuito, dizes logo se é conclusivo ou não, e porquê.",
   "Tens uma tabela de assinaturas de pelo menos uma placa guardada em CSV e um script que a compara."
  ],
  desafios:[
   "Faz a tabela de assinaturas do conector de alimentação e altifalantes do autorrádio de sucata (pinos ISO à massa). Compara os canais esquerdo e direito e explica qualquer diferença.",
   "Encontra numa placa um transístor ou MOSFET montado e testa-o em circuito sem o dessoldar. Escreve que leituras seriam conclusivas e quais não.",
   "Caracteriza a tensão em aberto do teu ohmímetro em cada gama com a ajuda de um segundo multímetro barato, se arranjares um emprestado. Que gamas ligam junções de silício?"
  ],
  rev:"Lição 1.1.3: levantar um terminal sem arrancar a ilha é o que torna uma medição em circuito conclusiva. Lição 0.2: manuseamento ESD, porque no modo díodo tocas diretamente nos pinos. Lição 0.3: na comparação com bom conhecido, o valor esperado é a leitura da placa boa."
 },
 {id:"1.2.3", t:"Fonte com limite de corrente",
  tempo:"7 h", risco:"Baixo a médio (componentes quentes durante a injeção)",
  obj:"Ligar placas desconhecidas pela primeira vez sem as queimar, ler o consumo como sintoma e usar a injeção de corrente para localizar curtos que dissipam calor.",
  resumo:[
   "A fonte é uma fonte de tensão até a carga pedir mais corrente do que o limite; a partir daí passa a fonte de corrente e a tensão cai até V = I × R.",
   "Uma placa desconhecida liga-se com limite baixo e tensão a subir por degraus, e o consumo em cada degrau é o primeiro diagnóstico.",
   "Um curto num barramento encontra-se injetando corrente com tensão não superior à nominal e procurando o ponto que aquece."
  ],
  conceito:[
   "CV e CC. A fonte regula a tensão (CV) enquanto a corrente pedida pela carga for menor do que o limite; quando a carga pede mais, regula a corrente (CC) e a tensão desce para o valor que a carga impõe, V = I_lim × R_carga. É a carga que decide o modo. Num curto, a fonte fica em CC e a tensão mostrada diz-te a resistência do curto, cabos incluídos. Atenção a um pormenor: o limite atua sobre a regulação, mas o condensador de saída da fonte descarrega-se na carga no instante em que ligas os cabos com a saída ligada. Por isso defines tensão e limite com a saída desligada, ligas os cabos e só então ligas a saída.",
   "Protocolo para a primeira ligação de uma placa desconhecida. Primeiro, tensão e polaridade: etiqueta do transformador original (por exemplo 12 V, 1 A, centro positivo) e serigrafia. Segundo, modo díodo ou Ω na entrada para excluir um curto. Terceiro, limite de corrente baixo: 50 a 100 mA, ou 10 a 20 % acima do consumo esperado em repouso. Quarto, tensão a subir por degraus (por exemplo de 1 V em 1 V, a partir de 2 ou 3 V), a ler a corrente em cada degrau. Só no fim sobes o limite para perto do valor do transformador original.",
   "Ler o consumo. Zero mA à tensão nominal: circuito aberto (fusível, ficha, díodo de proteção em série, interruptor, cabo). CC logo abaixo de 1 V: curto franco. Corrente que cresce como numa resistência e depois salta a uma certa tensão: é o arranque (UVLO) dos conversores comutados. Corrente estável e depois uma sequência de patamares: arranque normal (processador, memória, Wi-Fi). Corrente que oscila de forma periódica: ciclo de reinício ou proteção em modo hiccup. Corrente que sobe devagar ao longo de minutos: algo está a aquecer e a consumir mais com a temperatura. Escreve a assinatura de cada placa boa: é o teu «bom conhecido» de consumo.",
   "Potência, não corrente. Os conversores comutados consomem potência quase constante: acima do UVLO, se subires a entrada de 9 para 12 V, a corrente desce. Compara P = V × I entre degraus. Isto também explica porque baixar demasiado a tensão nem sempre é mais seguro: abaixo do nominal, um conversor pede mais corrente e pode ficar a oscilar à volta do UVLO com uma fonte limitada.",
   "Injeção de corrente para encontrar curtos. Com um barramento em curto (por exemplo um MLCC rachado no 3,3 V), ligas a fonte diretamente ao barramento e à massa, nos terminais de um condensador do barramento. Tensão definida no máximo igual à nominal do barramento (começa em 1 V), limite de 0,5 a 1 A. A fonte entra em CC e quase toda a potência dissipa-se no curto: com 0,1 Ω a 1 A são 0,1 W, o suficiente para aquecer um 0603 de forma percetível. Procura o ponto quente com o dedo (toque breve; é baixa tensão), com álcool isopropílico que evapora primeiro no sítio quente, com spray de frio cuja geada derrete primeiro no curto, ou mais tarde com uma câmara térmica. Como a tensão nunca passa da nominal, nenhum componente do barramento é sobrecarregado. Se o curto tiver poucos miliohms, a potência é tão pequena que não aquece: aí entra a lição 1.2.4.",
   "No automóvel vais usar a fonte da mesma forma: alimentar uma ECU ou um quadrante na bancada a 12–13,8 V com limite, ler o consumo com terminal 30 (positivo permanente) e com terminal 15 (ignição), e comparar com uma unidade boa. E no carro o equivalente é o consumo em repouso: com a rede adormecida, um carro moderno consome tipicamente algumas dezenas de mA, depois de um tempo de adormecimento que pode ser de vários minutos. O valor e o tempo exatos estão no manual de oficina. Os fusíveis do carro protegem a cablagem, não a eletrónica; o limite de corrente da tua fonte protege a eletrónica."
  ],
  mais:[
   "Linear contra comutada. A Korad KA3005D é linear: transformador e regulação linear, ruído baixo, aquece com correntes altas a tensões baixas. A Riden RD6006 é um conversor buck que precisa de uma fonte DC à entrada; tem mais ondulação, mas é eficiente. Nos dois casos a resolução de corrente no ecrã é de 1 mA; abaixo de 10 mA mede com o multímetro em série (aqui a tensão de carga é aceitável, porque a corrente é pequena).",
   "Sem sensor remoto, a fonte regula nos seus terminais. Com 3 A, um metro de fio de 1,5 mm² (ida e volta) perde cerca de 36 mV no cobre, mais os contactos das bananas e dos crocodilos. A placa recebe menos do que o ecrã mostra. Mede sempre a tensão na própria placa.",
   "Resistência incremental negativa. Um conversor de potência constante tem dI/dV negativo à entrada: com uma fonte limitada em corrente, perto do UVLO, pode entrar em oscilação lenta (a placa arranca, a tensão cai, desliga, a tensão sobe, arranca de novo). Reconheces isto como corrente a saltar periodicamente; não é necessariamente avaria da placa. Sobe o limite ou a tensão e vê se desaparece.",
   "Lâmpada como carga e como limitador. O tungsténio tem resistência a frio cerca de 10 a 15 vezes menor do que a quente. Uma P21W (21 W a 12 V) tem cerca de 6,9 Ω quente e cerca de 0,5 a 0,7 Ω fria. Com limite abaixo de 1,75 A, a lâmpada fica em CC, acende fraca e estabiliza onde V/I corresponde à sua temperatura: é a forma mais visível de ver a transição CC–CV. A lâmpada em série é também o limitador de corrente mais antigo da oficina.",
   "Automatizar em Python. As fontes Korad com interface (versão KA3005P; a KA3005D não tem, confirma o teu modelo) aceitam comandos de texto por porta série virtual, como VSET1:5.00, ISET1:0.100, VOUT1? e IOUT1?; confirma no protocolo do teu modelo. A RD6006 fala Modbus RTU por USB e há bibliotecas Python no GitHub. Um script que varre a tensão de 0 V até ao nominal em passos de 0,1 V e regista a corrente dá-te a curva I–V da placa, uma assinatura que podes guardar e comparar com a mesma placa avariada."
  ],
  ref:[
   ["Limite inicial para placa desconhecida","50–100 mA, ou 10–20 % acima do consumo esperado"],
   ["Consumo de router ou box de TV a 12 V","tipicamente 0,2–0,8 A (confirma com uma placa boa)"],
   ["Lâmpada P21W a 12 V, quente","≈ 6,9 Ω, 1,75 A"],
   ["Lâmpada P21W, fria","≈ 0,5–0,7 Ω"],
   ["Tensão de injeção num barramento","≤ nominal do barramento; começar em 1 V"],
   ["Corrente de injeção típica","0,5–2 A (começar em 0,5 A)"],
   ["Potência num curto de 0,1 Ω a 1 A","0,1 W (aquece um 0603 de forma percetível)"],
   ["Consumo em repouso de um carro com a rede adormecida","tipicamente < 50 mA (confirma no manual do modelo)"]
  ],
  como:"Fazer com assinaturas. Para cada placa e cada carga registas a curva de consumo, porque o objetivo é saber reconhecer o normal antes de o anormal aparecer. Começas com cargas cujo comportamento conheces (resistência, lâmpada), passas a uma placa boa e terminas na avaria provocada da 1.2.2. A lâmpada vale a pena: vês a física acontecer com os olhos.",
  onde:[
   "Manual da tua fonte (Korad KA3005D ou Riden RD6006): modos CV e CC, proteções OVP e OCP, como definir valores com a saída desligada e se há memórias de valores pré-definidos.",
   "YouTube, EEVblog: análise e desmontagem do Korad KA3005P e vídeos sobre fontes de bancada e o comportamento CV/CC. Pesquisa «EEVblog Korad KA3005P»; não confirmo os números de episódio.",
   "YouTube, canal Louis Rossmann: vídeos de injeção de tensão («voltage injection») para encontrar condensadores em curto em barramentos, com álcool isopropílico ou câmara térmica.",
   "Datasheet de um conversor buck comum, por exemplo o LM2596 (Texas Instruments) ou o MP1584 (MPS): secções de UVLO e de proteção contra sobrecorrente. Confirma se o modelo que escolheres tem modo hiccup.",
   "Python: biblioteca pyserial para as fontes Korad com interface; para a RD6006, projetos no GitHub com Modbus (por exemplo «rd6006», do utilizador Baldanos). Não confirmo o nome exato nem se o projeto continua mantido."
  ],
  passos:[
   "Conhece a fonte: com a saída desligada, define 5,00 V e 0,100 A. Liga a resistência de 10 Ω a 5 W e liga a saída. Esperado: CC, 0,100 A e cerca de 1,00 V. Sobe o limite para 1,000 A: CV, 5,00 V, 0,50 A, 2,5 W (a resistência aquece). Confirma V = I × R nos dois casos com o multímetro aos terminais da resistência.",
   "Lâmpada P21W: mede-a fria com REL (esperado cerca de 0,5 a 0,7 Ω). Fonte a 12,0 V e limite de 0,5 A. Liga: CC, lâmpada quase apagada. Sobe o limite em passos de 0,25 A e regista V, I e R = V/I em cada passo. A partir de cerca de 1,75 A passa a CV. Faz o gráfico de R em função de P: é o termómetro do filamento.",
   "Placa desconhecida (router ou box de TV) com o protocolo: lê a etiqueta do transformador original e confirma a polaridade da ficha com o multímetro. Mede a entrada em modo díodo (não deve dar 0,00 V parado). Cabos com a saída desligada, 3,0 V e limite de 100 mA.",
   "Sobe de 1 V em 1 V até ao nominal. Em cada degrau espera 5 segundos e regista V, I e P. Identifica o UVLO (o salto de corrente) e confirma que acima dele a potência fica aproximadamente constante.",
   "À tensão nominal, sobe o limite para o valor do transformador original e regista a corrente de 5 em 5 segundos durante dois minutos de arranque. Esta é a assinatura de consumo da placa boa: guarda-a.",
   "Mede a tensão na ficha da placa com o multímetro e compara com o ecrã da fonte. Calcula a queda nos cabos e nos crocodilos.",
   "Avaria provocada da 1.2.2 (resistência de 1 Ω sobre um MLCC do 3,3 V): liga primeiro pela entrada principal com o protocolo e regista a nova assinatura (o conversor de 3,3 V vai a limite ou entra em hiccup). Escreve no diário a hipótese antes de olhar para a placa.",
   "Injeção: liga a fonte aos terminais de outro condensador do barramento de 3,3 V, com a saída desligada, 1,0 V e limite de 0,5 A. Esperado: CC, cerca de 0,5 V (1 Ω × 0,5 A) e 0,25 W no curto. Encontra o ponto quente com o dedo ou com uma gota de álcool isopropílico. Cronometra. Confirma o valor do curto medindo a tensão no barramento com o multímetro: R = V/I.",
   "Substitui a resistência de 1 Ω por uma de 0,1 Ω e repete com 1 A (esperado cerca de 0,1 V e 0,1 W). Ainda encontras pelo calor? Deixa um filamento de cobre (poucos mΩ) sobre o mesmo MLCC e tenta de novo: vais falhar, e é por isso que existe a lição 1.2.4."
  ],
  resultado:"Tabelas de V, I e P da resistência, da lâmpada e da placa, com o UVLO identificado e a assinatura de arranque guardada; o curto de 1 Ω encontrado pelo calor em menos de 10 minutos com o valor confirmado por V/I; e uma nota no diário a explicar porque o curto de miliohms não aquece o suficiente.",
  material:[
   "Lâmpadas automóveis P21W (21 W) e R5W (5 W) com casquilho ou com fios soldados à base: 1 a 2 € cada numa loja de peças, ou de graça num desmantelador.",
   "Fichas DC de 5,5 × 2,1 mm macho com fio, para alimentar placas pela entrada original em vez de crocodilos na ficha: cerca de 1 € cada.",
   "A resistência de 10 Ω a 5 W da 1.2.1 e as resistências SMD de baixo valor da 1.2.2.",
   "Álcool isopropílico (já tens) e um pincel fino. Spray de frio opcional, cerca de 8 a 12 € em lojas de eletrónica."
  ],
  pares:[
   ["Ligar a placa com a saída já ligada e o limite no máximo.","Definir tensão e limite com a saída desligada, ligar os cabos, confirmar a polaridade e só então ligar a saída."],
   ["Interpretar «menos corrente a tensão mais alta» como avaria.","Os conversores comutados consomem potência quase constante: comparar potências, não correntes."],
   ["Injetar 5 V num barramento de 3,3 V para aquecer mais depressa.","Nunca passar da tensão nominal do barramento; para mais calor, sobe a corrente."],
   ["Confiar na tensão mostrada pela fonte com 3 A a passar.","Medir a tensão na placa com o multímetro; cabos e crocodilos têm dezenas de mV de queda."],
   ["Subir a corrente de injeção até o curto «desaparecer» numa placa que interessa.","Localizar e substituir o componente; queimar o curto pode levar uma pista ou uma camada interna com ele."]
  ],
  seg:"Se a tua fonte for uma RD6006 alimentada por uma fonte de 230 V de estrutura aberta, essa fonte tem de estar numa caixa fechada e ligada à terra; nunca trabalhes nela ligada. A resistência de potência e a lâmpada P21W ficam muito quentes (o vidro passa bem dos 100 °C): pousa-as num suporte e não lhes toques durante uns minutos depois de desligar. Durante a injeção o ponto do curto aquece: toques breves. O álcool isopropílico é inflamável: pouco, e longe do ferro e da lâmpada. Fios finos a 5 A ficam incandescentes: ajusta o limite à secção mais fina do circuito. Não deixes uma injeção a correr sem vigilância.",
  verif:[
   ["Fonte a 12 V com limite de 0,5 A ligada a uma carga de 4 Ω. Em que modo fica, com que tensão e que potência?","CC: a carga pediria 3 A. A tensão fica em 0,5 × 4 = 2,0 V e a potência em 1 W."],
   ["Uma placa consome 0,30 A a 12 V. Que corrente esperas a 9 V, se for alimentada por conversores comutados? E se fosse uma resistência?","Com potência constante de 3,6 W, cerca de 0,40 A a 9 V. Se fosse uma resistência de 40 Ω, 0,225 A. A diferença entre as duas respostas diz-te que tipo de carga tens."],
   ["Injetas 1 A num barramento de 3,3 V e a fonte mostra 0,12 V em CC. Quanto vale o curto e onde medes para tirar os cabos da conta?","Cerca de 0,12 Ω com cabos e contactos incluídos. Para o valor do curto, medes a tensão com o multímetro diretamente nos terminais do condensador onde injetas, por exemplo 0,09 V, que dá cerca de 90 mΩ e 0,09 W no curto."],
   ["Porque é que a tensão de injeção não deve passar da nominal do barramento?","Porque todos os componentes ligados ao barramento estão dimensionados para essa tensão. Abaixo dela nada é sobrecarregado, e quem dissipa é o curto. Acima, podes danificar integrados bons e transformar uma reparação simples numa placa morta."],
   ["Ligas uma placa a 12 V e a corrente é 0 mA. Dá quatro hipóteses.","Fusível de entrada aberto, ficha ou cabo sem contacto, díodo de proteção em série aberto ou polaridade invertida com díodo de proteção, interruptor desligado, ou placa que só arranca com um sinal de ativação."],
   ["Porque é que o limite de corrente não protege a placa do condensador de saída da fonte?","O limite atua na malha de regulação, mas a energia já armazenada no condensador de saída descarrega-se na carga no instante da ligação, antes de a regulação reagir. Por isso liga-se com a saída desligada."],
   ["O consumo de uma placa sobe lentamente de 300 para 420 mA em cinco minutos. O que suspeitas e como confirmas?","Um componente que consome mais à medida que aquece: um condensador com fuga, um regulador ou um integrado com defeito. Confirmo procurando o ponto quente com o dedo, álcool isopropílico ou spray de frio, e vendo se arrefecê-lo baixa o consumo."]
  ],
  dominas:[
   "Ligas uma placa desconhecida seguindo o protocolo sem consultares notas.",
   "Olhando para a corrente durante 30 segundos, dizes se é um arranque normal, um curto, um ciclo de reinício ou um circuito aberto.",
   "Encontras pelo calor um curto de 0,1 a 1 Ω num barramento em menos de 10 minutos."
  ],
  desafios:[
   "Escreve um script Python que, com leituras introduzidas à mão (ou pela interface da fonte, se a tiveres), faça o gráfico da curva I–V e da potência de uma placa e marque automaticamente o UVLO.",
   "Inversão de polaridade controlada numa placa de sucata que aceites perder: 3 V, limite de 20 mA, polaridade invertida durante 1 segundo. Tem díodo ou MOSFET de proteção (corrente perto de zero) ou não tem (vai a CC com a tensão em 0,6 a 1 V)? Explica o que viste.",
   "Compara a assinatura de arranque de duas placas iguais, se as tiveres, ou da mesma placa a 10 °C e a 30 °C (frigorífico e secador, sem condensação)."
  ],
  rev:"Lição 0.1: aquecimento e queimaduras, agora com componentes a dissipar watts. Lição 1.1.4: os teus cabos de bancada têm resistência e contactos; aqui começas a ver a queda que provocam. Lição 1.2.2: a avaria provocada continua montada e é o alvo desta lição. Lição 0.3: escreve a hipótese antes de ligares a placa avariada."
 },
 {id:"1.2.4", t:"Queda de tensão",
  tempo:"7 h", risco:"Baixo",
  obj:"Localizar curtos e más ligações medindo quedas de tensão de milivolts e microvolts com corrente conhecida, usando a lei de Ohm sobre pistas, planos e fios.",
  resumo:[
   "Com corrente conhecida a passar, o próprio cobre é o sensor: 1 A numa pista de cobre de 35 µm dá cerca de 0,5 mV por cada quadrado de pista.",
   "Só há queda onde há corrente; seguir o gradiente de tensão leva-te ao curto, e um ramo sem queda é um ramo sem curto.",
   "Uma má ligação vê-se como queda concentrada num ponto sob carga, e é assim que se testam massas e positivos no carro."
  ],
  conceito:[
   "O cobre como sensor. A resistência de uma pista é R = R□ × L/W, em que R□ = ρ/t é a resistência por quadrado. Com ρ = 1,72 × 10⁻⁸ Ω·m (cobre recozido a 20 °C; o cobre puro tem 1,68) e t = 35 µm (1 oz), R□ ≈ 0,49 mΩ; com 70 µm cerca de 0,25 mΩ, com 18 µm cerca de 1 mΩ. Nas camadas exteriores a metalização acrescenta espessura e baixa um pouco o valor. Uma pista de 0,3 mm × 30 mm tem 100 quadrados, cerca de 49 mΩ: com 1 A cai 49 mV, cerca de 1,6 mV por milímetro. O UT61E+ na gama de 220 mV resolve 0,01 mV (confirma no teu): vês deslocamentos da ponta inferiores a um décimo de milímetro nessa pista. Lembra-te que o cobre muda +0,39 %/K com a temperatura.",
   "Seguir a corrente. Injetas corrente com a fonte em CC entre o barramento e a massa, como na 1.2.3. A corrente percorre só o caminho até ao curto; os ramos que não levam ao curto não têm corrente e, portanto, não têm queda. Mede a tensão entre dois pontos do mesmo condutor: o sinal da leitura diz-te o sentido da corrente (a ponta vermelha está no lado por onde a corrente entra se a leitura for positiva). Em cada bifurcação, o ramo com queda é o que vai para o curto. É a estratégia de dividir ao meio do módulo 0, aplicada ao cobre.",
   "Planos. Num plano a corrente espalha-se e converge para o curto como um campo radial: a queda entre os raios r1 e r2 é V = (I × R□/2π) × ln(r2/r1). Com 1 A e 35 µm são apenas cerca de 0,18 mV por década de distância, e é por isso que nos planos precisas de 1 a 2 A, de resolução de 10 µV e de pontos próximos. A estratégia prática é o mapa de tensões: mede a tensão entre o barramento e a massa nos terminais de cada condensador do barramento. As quedas do plano de alimentação e do plano de massa somam-se, e o condensador com a tensão mais baixa é o mais próximo do curto. Depois refinas com quedas ao longo do cobre à volta dele.",
   "Rigor com microvolts. Antes de ligar a corrente, mede com as pontas nos mesmos pontos e corrente zero: vais ver alguns µV de offset (forças eletromotrizes térmicas nas junções de metais diferentes, contactos). Usa REL nessa leitura ou subtrai-a. Usa pontas afiadas, que furam óxido e verniz, sempre nos mesmos pontos e com pressão firme. Nunca ponhas as pontas de medida onde a corrente entra (nos crocodilos): mede dentro do troço, afastado dos pontos de injeção. Medir com pontas separadas da corrente é o princípio Kelvin, ou medição a quatro fios: a queda nos fios que levam a corrente deixa de contar, porque nos fios de medida não passa corrente.",
   "Más ligações. Uma junta fissurada, uma cravação oxidada ou um parafuso de massa com corrosão são resistências de miliohms a ohms em série. O ohmímetro não as vê de forma fiável: injeta 1 mA, tem 0,1 a 0,3 Ω só nas pontas e um único filamento intacto chega para dar «zero». Sob a corrente real, esse filamento único aquece e a queda aparece. Por isso, com o circuito a funcionar e carregado, mede a queda em cada troço e em cada ligação: o cobre deve dar o que a conta prevê (por exemplo 35 mΩ/m em 0,5 mm²) e cada ligação boa deve dar quase nada. Onde a queda se concentra, está o defeito.",
   "No carro (Nível 4) é exatamente o teste de queda de tensão: circuito ligado e com carga (farol aceso, ventilador a trabalhar, motor de arranque a rodar), multímetro em paralelo com o troço. Positivo: do polo positivo da bateria (no próprio polo, não no terminal) até ao pino positivo do consumidor. Massa: do pino de massa do consumidor ao polo negativo. Regras de oficina, não especificações VW: praticamente nada em cada ligação, até cerca de 0,2 V no lado da massa de um circuito, e no arranque até cerca de 0,5 V no positivo e 0,2 a 0,3 V na massa. No Golf VI isto aplica-se às tranças de massa da bateria à carroçaria e do motor e caixa à carroçaria, que são suspeitos habituais em carros com anos. Também aqui medes milivolts nos fusíveis da caixa de fusíveis para encontrar consumos parasitas sem tirar fusíveis: um mini-fusível de 10 A tem resistência da ordem dos 5 a 10 mΩ, por isso 50 mA dão algumas centenas de µV. Retomas tudo isto no módulo 4.2."
  ],
  mais:[
   "Localizar um curto num cabo. Dois condutores com curto à distância x da ponta A, comprimento total L. Injetas a corrente I_A entre os dois condutores na ponta A: além do curto não passa corrente. Medes a queda ao longo do condutor 1 da ponta A à ponta B com um fio de medida que não leva corrente (Kelvin): ΔV_A = I_A × r × x. Repetes injetando I_B na ponta B: ΔV_B = I_B × r × (L − x). Então x = L × (ΔV_A/I_A) / (ΔV_A/I_A + ΔV_B/I_B). O resultado não depende de r nem da resistência do curto. Um bónus: a tensão entre os condutores na ponta sem injeção é igual à tensão no curto, I × R_curto, porque além dele não há queda.",
   "Miliohmímetro de bancada. Fonte em CC a 1,000 A mais o multímetro em mV é um miliohmímetro a quatro fios: 1 mV corresponde a 1 mΩ. A exatidão depende da corrente; confirma-a com uma resistência shunt de 0,1 Ω a 1 % (100 mV a 1 A) ou com o multímetro em série na gama de A. A tensão de carga aqui não importa, porque está na malha da corrente, não na de medida.",
   "Quanto aguenta uma pista. Pela fórmula do IPC-2221 (I = k × ΔT^0,44 × A^0,725, com A em mil² e k = 0,048 para camadas exteriores), uma pista exterior de 0,3 mm com 35 µm leva cerca de 1 A com 10 °C de aquecimento. As camadas interiores aguentam menos. Para localizar curtos não precisas de mais: escolhe a corrente pela pista mais fina do caminho. A norma mais recente é a IPC-2152; o Saturn PCB Toolkit faz as contas.",
   "Erros de temperatura. O cobre aumenta 0,39 % de resistência por kelvin. Uma pista que aquece 20 °C durante a medição sobe 7,8 %. Mede depressa, com a corrente mínima que te dá resolução, e alterna os pontos em vez de os medires em sequência longa enquanto tudo aquece.",
   "Ferramentas em Python. Um script localiza_curto.py recebe L, ΔV_A, I_A, ΔV_B e I_B, calcula x e propaga a incerteza a partir da especificação ±(% + dígitos) do multímetro, por exemplo derivando x em ordem a cada leitura. Um script mapa.py lê um CSV com referência do condensador, coordenadas x e y (tiradas de uma fotografia da placa) e tensão em mV, ordena os pontos e faz um gráfico de dispersão colorido com matplotlib: o mínimo salta à vista. Se o teu multímetro tiver saída USB, podes registar as leituras automaticamente; nem todos têm."
  ],
  ref:[
   ["Resistividade do cobre a 20 °C","1,68–1,72 × 10⁻⁸ Ω·m"],
   ["Resistência por quadrado: 18 / 35 / 70 µm","≈ 1,0 / 0,49 / 0,25 mΩ"],
   ["Coeficiente de temperatura do cobre","+0,39 %/K"],
   ["Pista de 0,3 mm × 30 mm, 35 µm","≈ 49 mΩ (49 mV a 1 A)"],
   ["Queda radial num plano de 35 µm a 1 A","≈ 0,18 mV por década de distância"],
   ["Fio de 1,5 mm² / 0,5 mm²","≈ 12 / 35 mΩ por metro"],
   ["Condutor de cabo Ethernet (24 AWG)","≈ 84 mΩ por metro"],
   ["Queda sob carga no carro (regra de oficina)","massa de um circuito < 0,2 V; arranque: positivo < 0,5 V, massa < 0,2–0,3 V"]
  ],
  como:"Medir onde a resposta é conhecida e depois onde não é. Começas pelos teus próprios cabos e por uma pista de geometria conhecida, onde a conta te diz o valor esperado ao milivolt; isso calibra a tua confiança nas pontas e nos offsets. Depois passas para uma avaria provocada em cobre, para um cabo e, por fim, para uma placa real. Cada passo tem um valor esperado calculado antes, como no diário do módulo 0.",
  onde:[
   "Keithley (Tektronix), «Low Level Measurements Handbook», PDF gratuito: secções sobre medições de baixa tensão e baixa resistência, forças eletromotrizes térmicas e medição a quatro fios. Confirma a numeração das secções na edição que descarregares.",
   "Saturn PCB Toolkit, programa gratuito para Windows: calculadora de resistência de pistas e de capacidade de corrente (IPC-2152), para validares as tuas contas.",
   "YouTube, canal ScannerDanner (Paul Danner): aulas de testes de queda de tensão em circuitos automóveis. Ponte direta para o Nível 4.",
   "YouTube, canal South Main Auto Repair: diagnósticos reais com testes de queda de tensão e de consumo parasita.",
   "EEVblog Forum e r/AskElectronics: vários tópicos sobre localizar curtos em placas com fonte em corrente constante e multímetro em mV. Pesquisa «find short PCB voltage drop milliohm».",
   "Tabelas de queda de tensão em fusíveis automóveis por calibre, publicadas por fabricantes de ferramentas de diagnóstico (há uma conhecida da Power Probe). Não confirmo a fonte exata nem os valores; cruza com a folha de dados do fabricante do fusível, que indica a resistência a frio.",
   "Livro: Bosch, «Automotive Electrics and Automotive Electronics», capítulos sobre a rede de bordo e cablagens. Confirma a edição e os capítulos."
  ],
  passos:[
   "Mede os teus cabos de bancada (o desafio da 1.1.4): une os dois crocodilos, fonte em CC a 3,00 A. Com o multímetro em mV, mede de banana a crocodilo em cada cabo e depois em cada contacto (banana–ficha da fonte, mordente–mordente). Esperado no cobre: 0,5 m × 12 mΩ/m × 3 A ≈ 18 mV por cabo; o resto são contactos. Compara com a conta da 1.1.4 (60 mV a 5 A num metro).",
   "Offsets: com as pontas num ponto sem corrente, lê o valor na gama de mV (alguns µV) e regista-o. Aperta e solta as pontas e vê quanto varia. Esta é a tua incerteza de base.",
   "Pista conhecida: numa placa de cobre virgem corta com um x-ato uma pista de 2 mm × 100 mm (ou usa uma tira de uma stripboard e mede-lhe a largura). Esperado: 50 quadrados, cerca de 24,5 mΩ. Injeta 1,00 A nas pontas e mede a tensão a cada 10 mm a partir de uma ponta. Esperado: reta com cerca de 2,45 mV por centímetro. Da inclinação calcula a espessura real: t = ρ × I/(W × dV/dx).",
   "Avaria provocada em cobre: duas pistas paralelas de 100 mm. Cobre-as com fita kapton e solda um filamento de cobre a fazer ponte entre elas num ponto que não marques (melhor ainda, pede a alguém). Injeta 1 A entre as duas pistas numa ponta e mede a queda ao longo da pista 1 até à outra ponta; repete injetando na outra ponta. Calcula x com a fórmula e levanta a fita. Objetivo: erro inferior a 3 mm.",
   "Cabo: 10 m de cabo Ethernet com um par em curto num ponto desconhecido (descarna e torce dois fios do mesmo par a meio do cabo, ou pede a alguém), estendido em U para as duas pontas chegarem à bancada. Usa um condutor de outro par como fio de medida: liga-o ao condutor 1 na ponta oposta à injeção. Injeta 0,50 A (esperado cerca de 42 mV por metro até ao curto), mede ΔV_A, repete a partir da ponta B e calcula x. Objetivo: erro inferior a 2 %.",
   "Escreve localiza_curto.py: entradas L, ΔV_A, I_A, ΔV_B, I_B; saída x e a incerteza de x a partir da especificação do multímetro. Testa com os números do passo 5.",
   "Placa real: na placa da 1.2.3, deixa o filamento de cobre sobre um MLCC do barramento de 3,3 V e confirma que pelo calor não o encontras. Injeta 1 a 2 A, com tensão não superior a 3,3 V, nos terminais do condensador de saída do regulador. Mede a tensão barramento–massa nos terminais de cada condensador do barramento e regista num CSV com as coordenadas tiradas de uma fotografia. Faz o mapa com mapa.py (ou à mão), escolhe o mínimo e refina medindo a queda ao longo do cobre à volta dele. Só depois retiras o filamento.",
   "Simulação do carro na bancada: fonte a 12,0 V, 1,5 m de fio de 0,5 mm², um porta-fusíveis com mini-fusível de 10 A, a lâmpada P21W e o retorno por uma «massa» com terminal de olhal aparafusado. Com a lâmpada acesa (1,75 A), mede a queda em cada troço: esperado cerca de 92 mV no fio (52 mΩ), cerca de 10 a 20 mV no fusível e quase nada no parafuso. Introduz uma má massa (anilha oxidada ou só um filamento a fazer contacto) e repete: a queda concentra-se ali. Mede essa ligação com o ohmímetro e com o circuito desligado e compara."
  ],
  resultado:"Os cabos de bancada medidos com a resistência dos contactos separada da do cobre; a reta V(x) da pista conhecida com R□ dentro de ±20 % de 0,49 mΩ; o curto na pista dupla localizado a menos de 3 mm e o do cabo a menos de 2 %; o curto de miliohms da placa encontrado pelo mapa de tensões; e a tabela de quedas do circuito simulado do carro, com a má massa evidente sob carga e invisível ao ohmímetro.",
  material:[
   "Placa de cobre virgem FR4 de uma face (35 µm) ou stripboard: cerca de 2 € numa loja de eletrónica ou no AliExpress.",
   "10 m de cabo Ethernet ou telefónico: sobras de obras ou de empresas, normalmente de graça.",
   "Fio de cobre para os curtos: um filamento de um cabo multifilar serve; em alternativa, fio de cobre esmaltado de 0,2 mm de um transformador ou motor de sucata (raspa o verniz nas pontas).",
   "Porta-fusíveis automóvel e mini-fusíveis sortidos, terminais de olhal e um parafuso M6 com porca: 3 a 5 € no total numa loja de peças ou no AliExpress.",
   "Resistência shunt de 0,1 Ω a 1 % e 3 W para verificar a corrente da fonte: cerca de 1 €.",
   "Fita kapton (cerca de 2 €) e uma fita métrica."
  ],
  pares:[
   ["Medir 30 mΩ com o ohmímetro de duas pontas.","Injetar uma corrente conhecida e medir a queda com pontas separadas (Kelvin): a 1 A, 1 mV corresponde a 1 mΩ."],
   ["Pôr as pontas de medida nos crocodilos da fonte.","Pôr as pontas de medida no cobre, dentro do troço a medir e afastadas dos pontos onde a corrente entra."],
   ["Ignorar o offset e interpretar 40 µV como sinal.","Ler primeiro com corrente zero, usar REL, e repetir com a corrente ligada nos mesmos pontos."],
   ["Testar uma massa do carro com o ohmímetro e o motor parado.","Teste de queda de tensão com o circuito ligado e carregado, pontas nos polos e nos pinos, não nos parafusos dos terminais."],
   ["Procurar pelo calor um curto de poucos miliohms num plano.","Fazer o mapa de tensões barramento–massa nos condensadores; o mínimo aponta para o curto, e a queda ao longo do cobre refina a posição."]
  ],
  seg:"Correntes de 1 a 3 A em pistas finas e em filamentos aquecem: escolhe a corrente pela secção mais fina do caminho (uma pista exterior de 0,3 mm aguenta cerca de 1 A com 10 °C de aquecimento). Um filamento de cobre isolado a 3 A pode ficar incandescente e queimar a fita kapton ou a placa. Na injeção, a tensão nunca passa da nominal do barramento. No carro, os testes de queda de tensão sob carga, sobretudo durante o arranque, ficam para o Nível 4: os cabos da bateria levam centenas de amperes, há partes móveis no motor e a bateria liberta hidrogénio durante a carga.",
  verif:[
   ["Qual é a resistência de uma pista de 0,2 mm × 40 mm em cobre de 35 µm, e quanto cai a 0,5 A?","200 quadrados × 0,49 mΩ ≈ 98 mΩ; a 0,5 A caem cerca de 49 mV."],
   ["Injetas 1 A num barramento. Ao longo de 10 mm do ramo A lês 0,80 mV e ao longo de 10 mm do ramo B lês 0,002 mV. Onde está o curto?","Para o lado do ramo A: é por ele que passa a corrente. O ramo B não leva corrente; os 2 µV são offset."],
   ["Cabo de 10 m: ΔV_A = 168 mV com 0,50 A injetados em A, e ΔV_B = 252 mV com 0,50 A injetados em B. Onde está o curto e que resistência por metro tem o condutor?","x = 10 × 168/(168 + 252) = 4,0 m a partir de A. r = 0,168/0,5/4 = 84 mΩ/m, coerente com 24 AWG."],
   ["Porque é que o ohmímetro não deteta uma massa onde só resta um filamento?","Com 1 mA de teste, um filamento chega para dar uma leitura de poucos miliohms, escondida dentro dos 0,1 a 0,3 Ω das pontas. Sob 10 ou 100 A, esse filamento tem queda grande e aquece. Só a medição com corrente real mostra o defeito."],
   ["Porque é que num plano de cobre a queda perto do curto é tão pequena, e que estratégia usas?","A corrente espalha-se radialmente e a queda é V = (I × R□/2π) × ln(r2/r1), cerca de 0,18 mV por década a 1 A em 35 µm. Uso 1 a 2 A, resolução de 10 µV e um mapa de tensões barramento–massa nos condensadores; o mínimo está mais perto do curto."],
   ["Durante o arranque medes 0,6 V entre o polo negativo da bateria e o bloco do motor. O que concluis e o que fazes a seguir?","É demais (a regra de oficina é cerca de 0,2 a 0,3 V). Divido o caminho: polo–terminal, terminal–trança, trança–carroçaria, carroçaria–motor, sempre durante o arranque. O troço com a queda é o defeituoso: limpo, aperto ou substituo, e repito o teste."],
   ["Uma pista aquece 20 °C durante a medição. Quanto muda a resistência e o que fazes?","Cerca de 0,39 % × 20 = 7,8 % a mais. Reduzo a corrente ao mínimo que dá resolução, meço depressa e alterno os pontos para o aquecimento não se confundir com a posição."]
  ],
  dominas:[
   "Antes de medir uma pista, dizes de cabeça quantos milivolts esperas a 1 A.",
   "Num cruzamento de pistas, escolhes o ramo certo pela leitura sem hesitar.",
   "Encontras um curto de miliohms num barramento sem dessoldar nenhum componente às cegas."
  ],
  desafios:[
   "Pede a alguém que esconda dois curtos no mesmo barramento, um de 1 Ω e outro de poucos mΩ. Encontra os dois e explica no diário como o primeiro escondeu ou não o segundo.",
   "Faz o mapa de tensões de um barramento com mapa.py e ajusta um modelo radial (V em função de ln r) para estimar a posição do curto entre dois condensadores.",
   "Mede a queda de tensão em cada fusível de um porta-fusíveis da bancada com a lâmpada R5W acesa e calcula a resistência de cada fusível. Compara com a folha de dados do fabricante e prepara a tua própria tabela para o Nível 4."
  ],
  rev:"Lição 1.1.4: a conta da queda de tensão nos fios e a qualidade das cravações, agora medidas. Lição 1.1.1: as fissuras em anel e as juntas frias aparecem como queda concentrada sob carga. Lição 0.3: dividir ao meio, agora feito com o sinal de uma leitura em mV. Lição 0.1: a corrente de uma bateria de automóvel, que é a razão pela qual os testes no carro só chegam no Nível 4."
 }
 ]
};
