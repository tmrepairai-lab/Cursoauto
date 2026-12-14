var M13 = {
 id:"1.3", t:"Ler placas reais", sem:3, full:true,
 objetivo:"No fim identificas os componentes de uma placa desconhecida e chegas ao datasheet certo, extrais de qualquer datasheet em 10 minutos o que interessa ao diagnóstico, levantas o esquema de um bloco de circuito para KiCad com cada ligação confirmada por medição, e mapeias a árvore de alimentação completa de um aparelho de 12 V, com valor esperado e valor medido em cada ramo.",
 prereq:"Módulo 1.2 concluído (multímetro em circuito, modo díodo, fonte com limite de corrente, queda de tensão em milivolts). Módulo 1.1 para levantar e voltar a soldar terminais sem estragar ilhas. Python instalado no Windows e KiCad instalado (gratuito, kicad.org).",
 duracao:"3 semanas (cerca de 45 h). Semana 1: lição 1.3.1 (10 h) e início da 1.3.2. Semana 2: fim da 1.3.2 (7 h no total) e lição 1.3.3 (12 h). Semana 3: lição 1.3.4 (10 h), fecho do projeto e teste (6 h). O capstone do Nível 1 vem a seguir, em separado.",
 projeto:"Esquema parcial do autorrádio de sucata, desenhado em KiCad a partir da placa: entrada de 12 V com as proteções, todos os reguladores com os respetivos enables, a deteção de ACC e o comando de standby do amplificador. Acompanham-no a BOM gerada pelo teu script, a árvore de alimentação em Graphviz com tensões esperadas e medidas, e as fotografias de frente e verso sobrepostas e anotadas. É a base do capstone do Nível 1.",
 teste:"Cronometrado, 2 horas, numa placa de baixa tensão que nunca abriste, escolhida por outra pessoa entre sucatas com transformador externo ou USB (router, box de TV, disco externo, hub USB). Parte A (30 min): a outra pessoa marca 10 componentes com autocolantes numerados; identificas cada um (função, referência, fabricante, datasheet). Parte B (30 min): fazes a ficha de diagnóstico de uma página do integrado principal de alimentação. Parte C (60 min): levantas o esquema do bloco desde a ficha de entrada até à primeira tensão regulada e mapeias a árvore de alimentação da placa, com tensões medidas e corrente total.",
 criterios:[
  "Pelo menos 8 dos 10 componentes identificados com o datasheet certo. O avaliador confirma abrindo o PDF e comparando marcação, encapsulamento e pinout com a peça.",
  "Nenhum erro de polaridade nem de pino 1 nos componentes identificados.",
  "Esquema em KiCad que passa o ERC sem erros por justificar. O avaliador escolhe 5 ligações do esquema ao acaso e tu prova-las com o modo de continuidade à frente dele ou num vídeo sem cortes.",
  "Árvore de alimentação com todas as tensões reguladas da placa, cada uma com valor esperado (do datasheet ou do divisor de realimentação) e valor medido, com desvio inferior a 5 % ou explicado.",
  "Ficha de datasheet com pinout, máximos absolutos, condições de funcionamento e tensão esperada por pino, sem valores tirados da tabela errada.",
  "Placa a funcionar no fim, exatamente como estava no início.",
  "Fotografias e medições enviadas ao mentor e criticadas.",
  "Pelo menos 80 % das perguntas de verificação respondidas de memória."
 ],
 reprova:"Uma tensão de alimentação esquecida na árvore, uma ligação do esquema que não se confirma com continuidade, ou a placa danificada, reprovam. Repete a lição correspondente com outra placa de sucata (outra, não a mesma, para treinares método e não memória) e volta a fazer o teste uma semana depois, noutra placa ainda.",
 lessons:[
 {id:"1.3.1", t:"Identificar componentes",
  tempo:"10 h", risco:"Baixo",
  obj:"Identificar qualquer componente de uma placa de baixa tensão pela marcação, pelo encapsulamento e pelo contexto, e chegar ao datasheet certo em poucos minutos.",
  resumo:[
   "A marcação SMD sozinha raramente chega: identifica-se com três pistas, a marcação, o encapsulamento e o que está ligado à volta.",
   "As resistências seguem três sistemas (3 dígitos, 4 dígitos e EIA-96); transístores e díodos pequenos usam códigos de 2 ou 3 caracteres que só uma base de dados resolve, e a confirmação faz-se com o modo díodo.",
   "Nos módulos automóveis repetem-se as mesmas famílias: transceivers CAN e LIN, reguladores, EEPROMs, MOSFETs e drivers de potência."
  ],
  conceito:[
   "Método das três pistas. A marcação diz-te pouco sozinha: o código «1F» é um BC847B num SOT-23, mas pode ser outra coisa num SOD-323 ou noutro fabricante. Juntas-lhe o encapsulamento (quantos pinos, que dimensões) e o contexto (uma resistência na base vinda de um pino do microcontrolador e o coletor a um relé dizem «transístor de comando»). Só depois de as três pistas concordarem pesquisas, e só depois de pesquisares confirmas com uma medição. É o diário do módulo 0 aplicado à identificação: hipótese primeiro, prova depois. Na prática: uma linha por componente numa tabela, preenchida no momento, com referência da serigrafia, marcação exata, encapsulamento, hipótese, como confirmaste e ligação ao datasheet. Pesquisa marcação mais encapsulamento nas bases de códigos SMD; para integrados, a referência no site do fabricante ou no Octopart. Desconfia de agregadores de datasheets: muitas vezes têm revisões antigas ou o documento de um clone.",
   "Resistências. Código de 3 dígitos (série E24, tipicamente 5 %): dois algarismos e o número de zeros, 103 = 10 kΩ, 472 = 4,7 kΩ, 4R7 = 4,7 Ω, 000 ou 0 = ponte de 0 Ω. Código de 4 dígitos (1 %, normalmente 0805 ou maior): 1002 = 10,0 kΩ, 1001 = 1,00 kΩ, R010 = 10 mΩ (shunt de medição de corrente, que vais usar na lição 1.3.4). Código EIA-96 (1 % em 0603, onde não cabem 4 dígitos): dois algarismos que são o índice na série E96, de 01 = 100 a 96 = 976, seguidos de uma letra multiplicadora: Z ×0,001; Y ou R ×0,01; X ou S ×0,1; A ×1; B ou H ×10; C ×100; D ×1000; E ×10 000; F ×100 000. Assim 01C = 10,0 kΩ, 68X = 49,9 Ω, 85B = 7,50 kΩ. Regra rápida: se acaba em letra, é EIA-96 e precisas da tabela E96. As bobinas SMD usam o mesmo código de 3 dígitos mas em µH (100 = 10 µH, 4R7 = 4,7 µH). Os condensadores cerâmicos não têm marcação nenhuma.",
   "Polaridades que enganam. No condensador de tântalo a risca marca o positivo; no eletrolítico de alumínio marca o negativo. Nos díodos a risca marca o cátodo. Num SOT-23 de transístor bipolar ou MOSFET pequeno, o padrão mais comum é pino 1 base ou gate, pino 2 emissor ou source, pino 3 (o que está sozinho num dos lados) coletor ou dreno, mas confirma sempre no datasheet: há exceções. Encapsulamentos que não podes confundir: SOT-23 (3 pinos), SOT-23-5 e SOT-23-6, SOT-223 (3 pinos e aba), SOT-89, SOD-123 e SOD-323 (díodos de 2 terminais), SMA, SMB e SMC (díodos e TVS de potência, DO-214AC, AA e AB), MiniMELF (cilindro de vidro com risca no cátodo), SO8, TSSOP, QFP, QFN, DPAK (TO-252) e D2PAK (TO-263). O amplificador de um autorrádio vem muitas vezes em Flexiwatt25 (o TDA7388, por exemplo), aparafusado ao dissipador traseiro.",
   "Semicondutores pequenos: códigos que vais ver muitas vezes em SOT-23 são 1AM (MMBT3904, NPN), 2A (MMBT3906, PNP), 1P (MMBT2222A), 1F (BC847B), 3F (BC857B), 702 (2N7002, MOSFET de canal N), A6 (BAS16), A7 (BAV99, dois díodos em série), A4 (BAV70, cátodo comum) e A1 (BAW56, ânodo comum). Em díodos: T4 é o 1N4148W em SOD-123, M7 é o equivalente SMD do 1N4007 (1 A, 1000 V) em SMA, SS14 e SS34 são Schottky de 1 A e 3 A. Muitas vezes há um carácter extra, minúsculo ou a seguir ao código, que indica a fábrica ou a data e não faz parte da identificação. Reguladores em SOT-223, SOT-89 ou DPAK trazem quase sempre a referência legível (AMS1117-3.3, LM1117, 78M05); em SOT-23-5 aparecem códigos abreviados de 3 ou 4 caracteres que se procuram por código, encapsulamento e número de pinos. A prova de que é um regulador é elétrica: um pino com tensão mais alta, outro com tensão estável e outro à massa.",
   "Integrados e prefixos. A primeira linha é a referência, a segunda é lote e data. O prefixo diz-te o fabricante e muitas vezes a família: TJA (NXP, transceivers CAN e LIN), TLE e TLF (Infineon, automóvel), BTS e BSP (Infineon, interruptores PROFET), L9 (ST, automóvel), VN e VNQ (ST VIPower, interruptores high-side), TDA (amplificadores de áudio, por exemplo os ST dos autorrádios), SN65HVD (TI, transceivers CAN), MCP (Microchip), NCV (versões automóvel da ON Semiconductor), IRFR e IRLR (MOSFETs em DPAK, o L indica gate de nível lógico). Os sufixos contam: o T de TJA1050T é o encapsulamento SO8, o -Q1 da TI indica qualificação automóvel. Nas ECUs Bosch vais encontrar ASICs próprios, marcados com códigos do tipo CJxxx (por exemplo o CJ125, de controlo da sonda lambda), sem datasheet público oficial: trabalha-se pela função e pelo contexto.",
   "Famílias típicas de módulos automóveis. Transceiver CAN de alta velocidade: TJA1050 (SO8: 1 TXD, 2 GND, 3 VCC, 4 RXD, 5 Vref, 6 CANL, 7 CANH, 8 S), o TJA1040 (pino 5 SPLIT, pino 8 STB) e equivalentes como MCP2551 ou TLE6250; reconhece-se pelos pinos 6 e 7 a irem ao conector, quase sempre através de uma bobina de modo comum. EEPROMs: 24Cxx é I2C (pinos 1 a 3 endereço, 4 massa, 5 SDA, 6 SCL, 7 proteção de escrita, 8 VCC, com resistências de pull-up em SDA e SCL), 95xxx é SPI (M95xxx da ST: 1 seleção, 2 saída de dados, 3 proteção de escrita, 4 massa, 5 entrada de dados, 6 relógio, 7 HOLD, 8 VCC), 93Cxx é Microwire. O número indica kbit: 24C02 = 2 kbit = 256 bytes, 95320 = 32 kbit = 4 KB. São estas memórias que guardam quilometragem, imobilizador e codificação em quadrantes e centralinas, e vais lê-las nos Níveis 5 e 6. Completam o quadro os MOSFETs em DPAK e D2PAK, os drivers high-side (PROFET) e low-side multicanal, as pontes H para motores (borboleta, EGR) e os reguladores de 5 V com reset e watchdog (a família TLE4271 da Infineon é um exemplo)."
  ],
  mais:[
   "Conflitos de código. O mesmo código existe em fabricantes diferentes para peças diferentes, e o mesmo componente tem códigos diferentes conforme o fabricante. Resolve por esta ordem: encapsulamento, número de pinos, contexto no circuito e medição com o modo díodo. Quando duas candidatas sobrevivem a tudo isto, normalmente são funcionalmente equivalentes para efeitos de diagnóstico.",
   "Códigos de data. Muitos integrados trazem a data em formato AASS (ano e semana): 0915 é a semana 15 de 2009, compatível com um Golf VI de 2008 a 2013. Um componente com data muito diferente dos vizinhos, ou com solda de aspeto diferente e restos de fluxo, é sinal de reparação anterior. Em módulos de clientes isso muda o diagnóstico: alguém já lá esteve, e a avaria pode ser a reparação.",
   "Peças falsificadas e remarcadas. Integrados comprados a preço demasiado baixo podem ser remarcados (marcação lixada e reimpressa, com superfície baça ou arranhada). Ao comprar peças de substituição para módulos, usa distribuidores autorizados (Mouser, Digi-Key, Farnell, TME) e compara a marcação com a de origem.",
   "Componentes sem marcação. Condensadores cerâmicos não se medem com confiança em circuito; compara com a posição equivalente noutro canal ou na outra metade de um circuito simétrico, ou retira e mede fora. Ferrites, bobinas pequenas e resistências de 0 Ω parecem todas iguais (pretas ou cinzentas): uma ferrite tem resistência DC baixíssima (miliohms a menos de 1 Ω), uma bobina de potência tem enrolamento visível ou corpo maior. Na árvore de alimentação (lição 1.3.4) são precisamente estes elementos série que vais usar para medir correntes de ramo.",
   "Fusíveis rearmáveis (PTC) aparecem muitas vezes em SMD, amarelos ou verdes, com uma letra ou dois caracteres. Em frio medem uma resistência baixa mas não nula (décimas de ohm a alguns ohms, consoante a corrente nominal). Um PTC que disparou volta a conduzir depois de arrefecer, o que explica avarias que desaparecem quando o aparelho fica uma hora desligado."
  ],
  ref:[
   ["Resistência 103 / 4R7 / 000","10 kΩ / 4,7 Ω / 0 Ω (ponte)"],
   ["Resistência 1002 / R010","10,0 kΩ / 10 mΩ (shunt)"],
   ["EIA-96: 01C / 68X / 85B","10,0 kΩ / 49,9 Ω / 7,50 kΩ"],
   ["Letras EIA-96","Z ×0,001; Y ou R ×0,01; X ou S ×0,1; A ×1; B ou H ×10; C ×100; D ×1000; E ×10⁴; F ×10⁵"],
   ["SOT-23: 1AM / 2A / 1P","MMBT3904 / MMBT3906 / MMBT2222A"],
   ["SOT-23: 1F / 3F / 702","BC847B / BC857B / 2N7002"],
   ["SOT-23: A6 / A7 / A4 / A1","BAS16 / BAV99 / BAV70 / BAW56"],
   ["TJA1050 (SO8)","1 TXD, 2 GND, 3 VCC, 4 RXD, 5 Vref, 6 CANL, 7 CANH, 8 S"]
  ],
  como:"A identificação é reconhecimento de padrões: aprende-se por volume com retorno imediato. Fazes o inventário completo de uma placa real com a hipótese escrita antes de pesquisar, e só depois confirmas. Cada hipótese errada vira um cartão Anki com fotografia. A tabela que constróis é dados, e por isso automatizas o que é repetitivo com um script: a mesma BOM serve as lições 1.3.3 e 1.3.4 e o capstone.",
  onde:[
   "s-manuals.com, secção SMD codes: pesquisa por marcação, com encapsulamento e ligação ao datasheet.",
   "alltransistors.com, pesquisa de códigos SMD e equivalências de transístores (confirma o endereço exato da página de pesquisa SMD).",
   "SMD Codebook (marsport.org.uk/smd), a base clássica de códigos de marcação. É antiga e pode estar desatualizada ou fora do ar; usa-a como segunda opinião.",
   "Nexperia: as tabelas de marcação no fim de cada datasheet de discreto e o documento geral de códigos de marcação (pesquisa «marking codes» no site da Nexperia; não confirmei o título exato do documento).",
   "Octopart (octopart.com) para chegares ao fabricante e ao datasheet oficial a partir da referência. Prefere sempre o PDF do site do fabricante ao de agregadores como o alldatasheet.",
   "Datasheets NXP TJA1050 e TJA1040, Microchip 24LC02B e ST M95320: descarrega-os já para a pasta datasheets do repositório, vais voltar a eles muitas vezes.",
   "Livro: Charles Platt, Encyclopedia of Electronic Components, volumes 1 e 2, para fotografias e funções de famílias de componentes.",
   "YouTube, canal Learn Electronics Repair: tem vídeos sobre identificação de componentes em placas reais (pesquisa no canal; não tenho a certeza do título exato)."
  ],
  passos:[
   "Escolhe uma placa de sucata de baixa tensão com pelo menos 60 componentes (router ou box de TV). Fotografa frente e verso com o telemóvel paralelo à placa e luz difusa. Guarda as fotografias no repositório.",
   "Cria bom.csv com as colunas ref, marcacao, encapsulamento, hipotese, confirmacao, datasheet, notas. Uma linha por componente, a começar pelos ativos: integrados, transístores, díodos, reguladores.",
   "Para cada semicondutor, à lupa: copia a marcação exata, conta os pinos, identifica o encapsulamento e escreve a hipótese antes de pesquisar, com base no contexto (a que está ligado cada pino).",
   "Pesquisa marcação mais encapsulamento nas bases de códigos. Se houver várias candidatas, decide pelo contexto e confirma com o modo díodo, placa desligada. Valores esperados: num BC847B, cerca de 0,6 a 0,7 V de base para emissor e de base para coletor, e aberto no sentido inverso; num 2N7002, só o díodo interno, cerca de 0,5 a 0,8 V com a ponta vermelha no source e a preta no dreno. Em circuito, um caminho em paralelo pode baixar estas leituras: se não baterem certo, levanta um terminal.",
   "Resistências: decifra dez marcações (pelo menos três EIA-96, se a placa tiver 0603 a 1 %) e mede cinco com o ohmímetro. Valor esperado: igual ao código dentro da tolerância, ou abaixo se houver caminhos em paralelo; nunca acima, depois de a leitura estabilizar.",
   "Integrados: lê a referência e o logótipo, descarrega o datasheet do site do fabricante e confirma o pino de massa com continuidade à massa da placa (por exemplo à malha do conector de alimentação). Se o pino que o datasheet diz ser GND não tiver continuidade à massa, a identificação está errada.",
   "Escreve bom.py: lê o CSV com csv.DictReader, agrupa por (marcacao, encapsulamento, hipotese) com collections.defaultdict, ordena as referências de forma natural (R2 antes de R10, partindo o texto em letras e números com re.split) e escreve uma tabela Markdown com quantidade, referências e ligação ao datasheet. O script assinala as linhas sem confirmação.",
   "Repete, mais curto, no autorrádio: só semicondutores e integrados. Procura o amplificador de áudio (aparafusado ao dissipador traseiro), os reguladores, o microcontrolador e qualquer EEPROM. Guarda num bom_radio.csv.",
   "Para cada identificação em que a primeira hipótese estava errada, cria um cartão Anki com a fotografia de um lado e a resposta e o motivo do erro do outro."
  ],
  resultado:"bom.csv com pelo menos 60 linhas da placa de sucata, das quais pelo menos 90 % confirmadas por datasheet ou por medição; a tabela Markdown gerada pelo script; bom_radio.csv com todos os semicondutores e integrados do autorrádio e os respetivos datasheets descarregados.",
  material:[
   "A lupa de 10× que já tens. Para marcações difíceis, o telemóvel em modo macro com luz rasante de lado (a marcação a laser só se lê com a luz num ângulo baixo).",
   "Lanterna LED forte, de 500 lúmen ou mais, que serve também para ver pistas na lição 1.3.3. Lojas como Action, Lidl ou Decathlon têm-nas por 5 a 15 €.",
   "Cotonetes e álcool isopropílico para limpar fluxo e pó de cima das marcações.",
   "Python com os módulos csv, collections e re (biblioteca padrão, nada a instalar).",
   "A placa de sucata e o autorrádio de sucata que já tens."
  ],
  pares:[
   ["Pesquisar «1F» e aceitar o primeiro resultado.","Pesquisar marcação mais encapsulamento, decidir pelo contexto e confirmar com o modo díodo."],
   ["Ler 68X como 68 × 0,1 = 6,8 Ω.","Um código que acaba em letra é EIA-96: 68 é o índice da série E96, que vale 499, logo 49,9 Ω."],
   ["Assumir que a risca de um tântalo marca o negativo, como no eletrolítico.","No tântalo a risca marca o positivo; no eletrolítico de alumínio marca o negativo."],
   ["Usar o datasheet do primeiro agregador que aparece na pesquisa.","Ir ao site do fabricante e usar a revisão atual, confirmando que o sufixo e a marcação são os da peça."],
   ["Medir uma resistência na placa, ler menos do que o código e dá-la como avariada.","Em circuito leres menos é normal por causa dos caminhos em paralelo; leres mais é que indica avaria. Para confirmar, levanta um terminal."]
  ],
  seg:"Risco baixo: trabalhas com a placa desligada. Descarrega os eletrolíticos grandes antes de medir; no autorrádio há condensadores de milhares de µF na alimentação do amplificador e, embora a 12 V a energia seja pequena, um curto com a ponta de prova faz faísca e pode marcar pistas. Pulseira ESD ao manusear integrados soltos. Álcool isopropílico fechado e longe do ferro.",
  verif:[
   ["Que valor tem uma resistência 0603 marcada 01C? E uma marcada 1001?","01C é EIA-96: índice 01 vale 100, multiplicador C é ×100, logo 10,0 kΩ a 1 %. 1001 é o código de 4 dígitos: 100 seguido de um zero, 1,00 kΩ."],
   ["Encontras um SOT-23 marcado 702, com o pino 1 ligado por uma resistência a um pino do microcontrolador e o pino 3 a um LED. O que é e como confirmas?","Muito provavelmente um MOSFET de canal N 2N7002 a comutar o LED: pino 1 gate, pino 2 source à massa, pino 3 dreno. Confirmo com continuidade do pino 2 à massa e com o modo díodo a mostrar o díodo interno, ponta vermelha no source e preta no dreno, cerca de 0,5 a 0,8 V."],
   ["Como distingues um TJA1050 de um TJA1040 se a marcação estiver ilegível?","Pelos pinos 5 e 8. No TJA1050 o pino 5 é Vref (muitas vezes sem ligação ou só com um condensador) e o pino 8 é S, modo silencioso. No TJA1040 o pino 5 é SPLIT, ligado ao ponto médio de uma terminação dividida (duas resistências em série com um condensador à massa), e o pino 8 é STB, standby. Nos dois os pinos 6 e 7 vão ao conector, normalmente através de uma bobina de modo comum."],
   ["Que diferença prática há entre um 24C32 e um 95320?","Guardam os dois 32 kbit (4 KB), mas o 24C32 é I2C (dois fios, SDA no pino 5 e SCL no 6, endereço definido pelos pinos 1 a 3) e o 95320 é SPI (seleção, relógio, entrada e saída de dados separadas). O pinout não é compatível e a leitura exige outro modo do programador."],
   ["Porque é que uma resistência medida em circuito nunca deve dar mais do que o valor marcado?","Porque o resto do circuito só pode acrescentar caminhos em paralelo, que baixam a resistência vista. Uma leitura estável acima do valor marcado, descontada a tolerância, indica resistência aberta ou degradada, ou uma junta com mau contacto."],
   ["Num módulo automóvel encontras um integrado com um código Bosch sem datasheet público. Como avanças?","Identifico a função pelo contexto: ligações ao conector, componentes à volta (shunts, bobinas, MOSFETs), pinos de alimentação e de massa. Procuro o código e a função em fóruns de reparação de ECUs. No diagnóstico trato-o como um bloco: confirmo as alimentações, as entradas e as saídas, sem precisar do interior."],
   ["Num díodo em SMA lês M7. O que é e onde esperas encontrá-lo num autorrádio?","É o equivalente SMD do 1N4007, retificador de 1 A e 1000 V. Num autorrádio aparece tipicamente na entrada de 12 V, como proteção contra inversão de polaridade ou a separar a alimentação da memória da restante."]
  ],
  dominas:[
   "Decifras qualquer código de resistência em segundos, só com a tabela E96 ao lado para os códigos EIA-96.",
   "Perante um SOT-23 desconhecido, dizes em menos de 3 minutos se é transístor, MOSFET ou díodo duplo, com prova por medição.",
   "Numa fotografia de um módulo automóvel apontas, sem hesitar, o transceiver CAN, a EEPROM, os reguladores e os MOSFETs de potência."
  ],
  desafios:[
   "Procura em fóruns de reparação fotografias de placas de ECUs EDC17 e de quadrantes de instrumentos do Golf VI e identifica, só pela fotografia, o transceiver CAN, a EEPROM e os reguladores.",
   "Encontra na placa de sucata um componente com código de data muito diferente dos vizinhos e decide, pela solda e pelos resíduos à volta, se houve reparação anterior.",
   "Estende o bom.py para ir buscar automaticamente fabricante e datasheet a partir da referência, usando a API do Octopart (Nexar). Exige registo; confirma as condições de uso gratuito antes."
  ],
  rev:"Lição 1.2.2: modo díodo em circuito, o teu meio de confirmar transístores, MOSFETs e díodos. Lição 1.1.2: encapsulamentos e códigos de resistências. Lição 0.2: ESD ao manusear integrados. Lição 0.3: escrever a hipótese antes de pesquisar é o mesmo hábito do diário."
 },
 {id:"1.3.2", t:"Ler um datasheet em 10 minutos",
  tempo:"7 h", risco:"Baixo",
  obj:"Extrair de qualquer datasheet, em 10 minutos, uma ficha de diagnóstico de uma página com pinout, limites, condições de funcionamento e tensão esperada por pino.",
  resumo:[
   "Para diagnosticar não lês o datasheet inteiro: procuras a tensão que deves medir em cada pino, o que liga o componente e o que o destrói.",
   "A ordem é fixa: primeira página, pinout, máximos absolutos, condições recomendadas, características elétricas, diagrama de blocos, circuito de aplicação e marcação.",
   "Os valores típicos servem para prever; os mínimos e máximos servem para decidir se há avaria."
  ],
  conceito:[
   "Um datasheet é escrito para quem projeta. Tu usas-lo para diagnosticar, e isso muda as perguntas: que tensão devo medir em cada pino com o circuito a funcionar, que sinal externo liga ou desliga o componente, em que condições ele se desliga sozinho (sobretemperatura, subtensão, sobrecorrente) e que tensão o pode ter destruído. Quase tudo o resto pode ficar para depois.",
   "A ordem dos 10 minutos. Primeira página, 1 minuto: função, gama de tensão de entrada, encapsulamentos, qualificação automóvel (AEC-Q100). Pinout e descrição dos pinos, 2 minutos: copia para a ficha e classifica cada pino como alimentação, massa, entrada, saída, enable ou estado (PG, RESET, ERR), anotando se as saídas de estado são open-drain. Máximos absolutos, 1 minuto: o que destrói. Condições recomendadas e características elétricas, 2 minutos: tensões típicas, limiares de enable e de subtensão, corrente de repouso, dropout. Diagrama de blocos, 2 minutos: o que acontece entre os pinos e que proteções internas existem. Circuito de aplicação, 2 minutos: os componentes externos, que vais reconhecer na placa e cuja função passa a ser óbvia.",
   "Máximos absolutos não são condições de funcionamento. Os máximos absolutos (a NXP chama-lhes Limiting values) dizem a partir de onde há dano, sem garantia de funcionamento mesmo abaixo deles. As condições recomendadas dizem onde as características da tabela são garantidas. Exemplo: o TJA1050 funciona com VCC entre 4,75 e 5,25 V; os máximos absolutos estão acima disso e servem apenas para perguntar se uma sobretensão o pode ter matado. Outro exemplo útil: o AMS1117 aceita no máximo 15 V na entrada. Num aparelho para automóvel, desconfia de um regulador destes ligado diretamente à bateria, porque o sistema de carga chega a 14,5 V e os transitórios passam muito disso.",
   "Tensões esperadas por pino. Da tabela tiras a coluna mais importante da ficha. No TJA1050 com o barramento parado: VCC a 5 V, Vref a cerca de metade de VCC (2,5 V), CANH e CANL a cerca de 2,5 V, TXD e RXD em nível alto, S em nível baixo para modo normal. Numa EEPROM 24Cxx: SDA e SCL em VCC quando não há comunicação (por causa das pull-ups), WP à massa se a escrita estiver permitida. Num regulador ajustável: o pino de realimentação está à tensão de referência. No LM317 e no AMS1117-ADJ, Vref = 1,25 V entre a saída e o pino ADJ, e Vout = 1,25 × (1 + R2/R1), com R1 entre a saída e ADJ e R2 entre ADJ e a massa. Nos reguladores com pino FB referido à massa (a maioria dos buck), Vout = VFB × (1 + Rsup/Rinf). Escrever estes valores antes de ligar a placa é o valor esperado do diário.",
   "Típico contra mínimo e máximo. O típico serve para prever; o mínimo e o máximo servem para decidir. Se o típico é 2,5 V e a tabela admite 2 a 3 V, medir 2,8 V não é avaria. Lê também a coluna de condições de teste: a temperatura, a tensão de alimentação e a carga a que o valor foi medido. Um dropout de 1,1 V a 800 mA não é o dropout a 100 mA.",
   "O que ignorar na primeira leitura: os gráficos de caracterização (exceto o dropout em função da corrente e a redução de potência com a temperatura, quando o problema é aquecimento), os diagramas temporais detalhados (voltam no Nível 3), as recomendações de layout, os mapas de registos dos integrados complexos e a informação de encomenda, exceto para decifrares sufixos e a secção de marcação. Do desenho do encapsulamento só te interessa o pino 1 e se há almofada térmica por baixo."
  ],
  mais:[
   "Contas térmicas. Num regulador linear, P = (Vin − Vout) × I e a subida de temperatura é ΔT = P × RθJA. Um regulador de 5 V alimentado a 13,8 V com 100 mA dissipa 0,88 W; num SOT-223 sem dissipador (RθJA da ordem de 60 a 90 °C/W, conforme o cobre da placa) sobe 50 a 80 °C acima do ambiente. Antes de dizeres que um regulador está demasiado quente, faz a conta: pode ser o normal. É também por isto que nos autorrádios os reguladores lineares vão aparafusados ao dissipador.",
   "Pinos que ligam módulos inteiros. Alguns transceivers CAN, como o TJA1041 e o TJA1043, têm um pino INH que liga e desliga o regulador externo do módulo: é assim que um módulo adormecido acorda quando há tráfego na rede. Nos módulos mais recentes isto está num SBC (system basis chip), que junta regulador, watchdog e transceiver, como as famílias NXP UJA10xx ou Infineon TLE926x. Na árvore de alimentação (lição 1.3.4) estes pinos são arestas de controlo.",
   "Versões automóvel. AEC-Q100 é a qualificação de integrados para automóvel; o grau 1 cobre −40 a +125 °C e o grau 0 cobre −40 a +150 °C. Na substituição de um componente de um módulo não montes uma versão comercial (0 a 70 °C) no lugar de uma automóvel, mesmo que o pinout seja igual: falha no primeiro inverno ou no primeiro verão no compartimento do motor.",
   "Revisões e clones. Os datasheets têm revisões, e por vezes erratas que corrigem valores. Há clones chineses compatíveis no pinout com transceivers e reguladores conhecidos, com marcações próprias e datasheets traduzidos. Para diagnóstico servem; para substituição num módulo, prefere a peça original ou um equivalente de fabricante conhecido.",
   "Guarda cada ficha em Markdown no repositório, com o nome da peça. Daqui a um ano, ao abrir uma ECU com um TJA1050, a ficha já está feita e validada por medição. É uma biblioteca que cresce com cada reparação."
  ],
  ref:[
   ["TJA1050: VCC de funcionamento","4,75–5,25 V"],
   ["CAN em repouso (recessivo)","CANH ≈ CANL ≈ 2,5 V, diferencial ≈ 0 V"],
   ["CAN dominante","CANH ≈ 3,5 V, CANL ≈ 1,5 V, diferencial ≈ 2 V"],
   ["CAN com tráfego, lido com multímetro","CANH ≈ 2,6–2,7 V, CANL ≈ 2,3–2,4 V (média)"],
   ["24Cxx (SO8)","1–3 A0–A2, 4 GND, 5 SDA, 6 SCL, 7 WP, 8 VCC"],
   ["M95xxx (SO8)","1 S̄, 2 Q, 3 W̄, 4 VSS, 5 D, 6 C, 7 HOLD̄, 8 VCC"],
   ["LM317 e AMS1117-ADJ","Vout = 1,25 V × (1 + R2/R1), R1 entre OUT e ADJ"],
   ["Regulador com FB referido à massa","Vout = VFB × (1 + Rsup/Rinf)"]
  ],
  como:"Leitura cronometrada com um produto fixo: cada datasheet termina numa ficha de uma página, sempre no mesmo modelo, e cada valor da ficha é confrontado com uma medição na placa. O cronómetro obriga-te a saltar o que não interessa; a medição mostra se extraíste a coisa certa. As duas primeiras fichas fazem-se sem cronómetro, para aprenderes o modelo; a partir da terceira, 10 minutos.",
  onde:[
   "Datasheets NXP TJA1050 e TJA1040: secções Pinning information, Limiting values, Static characteristics e Application information.",
   "Datasheet do amplificador do teu autorrádio (por exemplo ST TDA7388 ou TDA7386): procura os pinos de standby, mute e SVR e os limiares de cada um.",
   "Datasheets do AMS1117 (Advanced Monolithic Systems) e do LM1117 (Texas Instruments): compara duas versões do mesmo regulador e repara nas diferenças de dropout e de máximos.",
   "Notas de aplicação da Texas Instruments e da Analog Devices sobre como ler datasheets e sobre máximos absolutos. Pesquisa «understanding data sheet» e «absolute maximum ratings» no site de cada uma; não tenho a certeza dos títulos exatos.",
   "Livro: Paul Scherz e Simon Monk, Practical Electronics for Inventors, capítulos de reguladores e de circuitos integrados, para refrescar blocos que não usas desde a licenciatura.",
   "YouTube, EEVblog: há pelo menos um episódio sobre como ler datasheets (pesquisa «EEVblog how to read a datasheet»; não confirmei o número)."
  ],
  passos:[
   "Cria o modelo da ficha em Markdown no repositório: identificação (referência, fabricante, função, encapsulamento, marcação); tabela de pinos (número, nome, tipo, tensão esperada a funcionar, tensão esperada desligado); máximos absolutos relevantes; condições de funcionamento; limiares (enable, subtensão, standby); proteções internas; componentes externos do circuito de aplicação; e uma linha final «o que medir primeiro».",
   "Ficha 1, sem cronómetro: TJA1050. Preenche a tensão esperada em cada pino com o barramento parado: VCC 5 V, Vref ≈ 2,5 V, CANH e CANL ≈ 2,5 V, TXD e RXD altos, S baixo para modo normal.",
   "Ficha 2, sem cronómetro: o regulador principal do autorrádio (identificado em 1.3.1). Inclui entrada máxima, dropout e a dissipação calculada com a tua estimativa de corrente.",
   "Fichas 3 a 6, com cronómetro de 10 minutos cada: o amplificador de áudio do autorrádio (standby, mute, SVR, tensão de repouso das saídas), uma EEPROM 24Cxx ou 95xxx, um MOSFET de potência (VGS(th), RDS(on), díodo interno, máximo de VDS) e um integrado à tua escolha da placa de sucata.",
   "Valida no autorrádio: fonte a 12,0 V com limite de 0,5 A, permanente e ACC ligados. Mede cada pino de alimentação, de enable e de referência dos integrados com ficha e compara com a coluna «esperado». Regista as diferenças no diário.",
   "Para cada diferença decide: está dentro do mínimo e do máximo da tabela? Se não está, há três hipóteses: ficha errada, condições diferentes das do datasheet, ou avaria. Escreve qual é e porquê.",
   "Calcula a temperatura esperada do regulador principal com o RθJA do datasheet e compara com um termómetro de contacto ou de infravermelhos. Ao toque, cuidado: acima de 55 a 60 °C já não consegues manter o dedo.",
   "Mede as saídas do amplificador em relação à massa com o rádio ligado e sem altifalantes. Valor esperado num amplificador em ponte: as duas saídas de cada canal perto de metade da alimentação e a diferença entre elas próxima de 0 V (algumas dezenas de mV no máximo). Confirma no teu datasheet.",
   "Põe as fichas no repositório e cria cinco cartões Anki com os valores que mais vais reutilizar: CAN em repouso e com tráfego, pinout 24Cxx, pinout TJA1050, fórmula do LM317, dropout de um LDO contra o de um regulador clássico."
  ],
  resultado:"Seis fichas de diagnóstico de uma página, as quatro últimas feitas em 10 minutos ou menos, cada uma com pelo menos três valores confirmados por medição real e as diferenças explicadas no diário.",
  material:[
   "Os PDFs, guardados na pasta datasheets do repositório com a revisão no nome do ficheiro.",
   "Um segundo ecrã ou o datasheet impresso, para leres e medires ao mesmo tempo (opcional, mas poupa tempo).",
   "Ganchos de teste do módulo 1.2, para prenderes a massa e teres uma mão livre.",
   "Termómetro de infravermelhos ou de contacto (opcional, 10 a 15 € em lojas de bricolage ou no AliExpress). Atenção: o infravermelho lê mal superfícies metálicas brilhantes; aponta ao corpo plástico do integrado."
  ],
  pares:[
   ["Usar os máximos absolutos como valores de funcionamento.","Usar a tabela de condições recomendadas para prever; os máximos absolutos só dizem o que destrói."],
   ["Concluir avaria por medir 2,8 V onde o típico é 2,5 V.","Comparar com o mínimo e o máximo da tabela, nas mesmas condições de teste; só fora desses limites há suspeita."],
   ["Ler o datasheet do princípio ao fim.","Seguir a ordem fixa e parar quando a ficha está preenchida."],
   ["Copiar o pinout de outra versão (AMS1117-ADJ em vez de AMS1117-3.3, ou outro encapsulamento).","Confirmar sufixo, encapsulamento e marcação nas secções de encomenda e de marcação antes de copiar o pinout."],
   ["Medir 0 V num pino PG ou ERR e concluir que o integrado está avariado.","Ver no datasheet se a saída é open-drain, procurar a pull-up na placa e confirmar se o nível baixo não é o comportamento correto para o estado atual."]
  ],
  seg:"Na validação ligas o autorrádio à fonte: 12 V, limite de 0,5 A na primeira vez, nunca a uma bateria, que não tem limite de corrente. O amplificador e os reguladores só funcionam aparafusados ao dissipador: se a placa saiu do chassis, volta a montá-la antes de ligar. Nunca ligues uma saída de altifalante à massa: num amplificador em ponte as duas saídas estão a cerca de metade da alimentação e um curto à massa ativa a proteção ou destrói o integrado. Em pinos de passo fino, um escorregar da ponta entre dois pinos de um regulador pode matar o que está a jusante: prende com ganchos ou apoia a mão na bancada.",
  verif:[
   ["Qual é a diferença entre máximos absolutos e condições recomendadas de funcionamento?","Os máximos absolutos são os limites acima dos quais pode haver dano, sem garantia de funcionamento mesmo abaixo deles. As condições recomendadas são o intervalo onde o fabricante garante as características elétricas. Para prever tensões uso as segundas; para avaliar se uma sobretensão pode ter destruído o componente uso os primeiros."],
   ["Que tensões esperas medir com o multímetro em CANH e CANL com o barramento parado, e com tráfego?","Parado (recessivo): as duas perto de 2,5 V, com diferencial quase nulo. Com tráfego o multímetro mostra a média: CANH um pouco acima de 2,5 V (cerca de 2,6 a 2,7 V) e CANL um pouco abaixo (cerca de 2,3 a 2,4 V)."],
   ["Um AMS1117-3.3 tem 4,0 V na entrada e 3,0 V na saída, com 600 mA de carga. Está avariado?","Provavelmente não. O dropout ronda 1 a 1,1 V a estas correntes, por isso precisa de cerca de 4,3 a 4,4 V na entrada para regular 3,3 V. A causa está a montante: a entrada está baixa. A próxima medição é a origem dos 4,0 V."],
   ["Num LM317 com R1 = 240 Ω entre a saída e ADJ e R2 = 720 Ω entre ADJ e a massa, que tensão esperas na saída?","Vout = 1,25 × (1 + 720/240) = 1,25 × 4 = 5,0 V, desprezando a pequena corrente do pino ADJ."],
   ["Porque é que um pino PG ou RESET a 0 V não prova que o regulador está avariado?","Porque normalmente é uma saída open-drain, que só sobe se houver pull-up, e que fica em baixo de propósito quando a saída do regulador está fora da janela. Primeiro confirmo a pull-up e a tensão de saída: o PG em baixo pode ser o sintoma correto de uma saída baixa provocada por um curto a jusante."],
   ["Que partes de um datasheet ignoras na primeira leitura para diagnóstico?","Os gráficos de caracterização (exceto dropout e redução térmica, se o problema for aquecimento), os diagramas temporais detalhados, as recomendações de layout, os mapas de registos e a informação de encomenda, exceto para decifrar sufixos e marcações."],
   ["Calcula a dissipação de um regulador linear de 5 V alimentado a 13,8 V com 150 mA e diz se é normal estar quente.","P = (13,8 − 5) × 0,15 ≈ 1,3 W. Com um RθJA de 50 a 60 °C/W sem dissipador, sobe 65 a 80 °C acima do ambiente. É normal estar muito quente, e por isso estes reguladores vão aparafusados a um dissipador."]
  ],
  dominas:[
   "Fazes a ficha de um integrado que nunca viste em 10 minutos.",
   "Antes de ligar uma placa, escreves a tensão esperada em cada pino de alimentação e de enable.",
   "Distingues sem hesitar um valor fora de especificação de um valor apenas diferente do típico."
  ],
  desafios:[
   "Faz a ficha de um transceiver com pino INH (TJA1041 ou TJA1043) e explica por escrito como esse pino liga e desliga o regulador de um módulo inteiro.",
   "Faz a ficha de um interruptor high-side PROFET da Infineon (família BTS) e identifica o pino de diagnóstico de corrente (IS): o que mostra com carga normal, com carga aberta e com curto.",
   "Escreve um script que extraia a tabela de pinos do PDF com a biblioteca pdfplumber para pré-preencher a ficha. Avalia com honestidade se poupa tempo ou só o desloca para a correção."
  ],
  rev:"Lição 1.2.1: impedância de entrada do multímetro ao medir pinos de referência e nós de alta impedância. Lição 1.2.3: fonte com limite de corrente na validação. Lição 0.3: valor esperado antes da medição, que é exatamente a coluna «esperado» da ficha."
 },
 {id:"1.3.3", t:"Da placa ao esquema",
  tempo:"12 h", risco:"Baixo",
  obj:"Levantar o esquema elétrico de um bloco de circuito de uma placa real e desenhá-lo em KiCad, com cada ligação confirmada por medição.",
  resumo:[
   "Não se levanta uma placa inteira: escolhe-se um bloco com fronteiras claras e começa-se pelo integrado, cujo pinout dá significado a cada pista.",
   "Fotografias de frente e verso sobrepostas e luz por trás mostram as pistas; a continuidade confirma-as.",
   "O esquema desenha-se em KiCad à medida que se confirma, e uma lista de nós em CSV verificada por script apanha os erros."
  ],
  conceito:[
   "Escolha do bloco. Um bloco tem fronteiras que consegues nomear: do conector até à saída de um regulador, do conector CAN até aos pinos TXD e RXD do transceiver, do pino de ACC até ao microcontrolador. Começa pelo integrado com datasheet: o circuito de aplicação é a tua hipótese de esquema e o pinout diz-te que pistas importam. O trabalho deixa de ser descobrir do zero e passa a ser confirmar ou refutar.",
   "Camadas. Numa placa de 2 camadas vês todas as pistas, umas na frente e outras no verso, ligadas por vias. Numa de 4 ou mais camadas há planos internos de massa e de alimentação e pistas que não vês. Como distinguir: com luz forte por trás, uma placa de 2 camadas deixa passar luz em tudo o que não é cobre, enquanto uma de 4 ou mais mostra zonas opacas largas (os planos); vias sem pista visível em nenhuma face só podem ir para uma camada interna. Os módulos automóveis são quase sempre multicamada, e aí a continuidade passa a ser o método principal e a fotografia um auxiliar.",
   "Fotografar e sobrepor. Telemóvel paralelo à placa e à mesma distância nas duas faces (tripé ou pilha de livros), luz difusa para ver pistas sem reflexos, luz rasante para relevo. Espelha a fotografia do verso na horizontal, porque é vista do outro lado. No GIMP ou no Photopea, põe-na numa camada por cima da frente, com 50 % de opacidade, e alinha-a por três furos afastados com a transformação unificada (escala, rotação e deslocação). Numa terceira camada desenhas os nós a cores. Para ver pistas por transparência: sala escura e lanterna forte encostada ao verso, ou a placa pousada num ecrã de tablet branco no brilho máximo.",
   "Continuidade com critério. Placa desligada e condensadores descarregados. O besouro apita abaixo de um limiar (tipicamente algumas dezenas de ohms, depende do modelo), por isso apita também através de bobinas, ferrites, resistências baixas e, por instantes, de condensadores a carregar. Para cada apito lê o valor em ohms: uma pista dá bem menos de 1 Ω. Técnica de varrimento: gancho preso a um pino do integrado, ponta fina a percorrer as ilhas e vias candidatas. Quando caminhos em paralelo te confundem, levanta um terminal de um componente (lição 1.1.3) e mede de novo.",
   "Registo e desenho. Cada nó confirmado vai para um CSV com as colunas no, ref, pino, com nomes que dizem o que o nó é (VIN_PROT, +5V_MICRO, ACC_SENSE). Em KiCad desenhas com os designadores da serigrafia e os valores da tua BOM, usando etiquetas de rede com os mesmos nomes do CSV e símbolos de alimentação. Para um integrado sem símbolo na biblioteca, crias um no editor de símbolos a partir do pinout do datasheet: são 5 minutos. Convenções de legibilidade: sinais da esquerda para a direita, tensões mais altas em cima, massa em baixo. O ERC aponta erros de ligação; os avisos de alimentação sem origem resolvem-se com PWR_FLAG, mas cada aviso tem de ser percebido antes de ser silenciado.",
   "Validação. Compara o teu esquema com o circuito de aplicação: cada diferença é uma escolha do projetista ou um erro teu. Um script sobre o CSV encontra nós com uma única ligação (quase sempre uma ligação que falhaste ou um nome mal escrito) e pinos que não estão em nenhum nó. O teste mais forte é prever: a partir do esquema calculas uma tensão, ou o que muda se levantares um componente, e medes. Se a previsão falha, o esquema tem um erro."
  ],
  mais:[
   "Designadores. R resistência, C condensador, L bobina, FB ferrite, D díodo, ZD zener, Q transístor, U ou IC integrado, J, CN ou X conector (X é a convenção alemã, comum em equipamento Bosch e VW), F fusível, TP ponto de teste, Y ou X cristal. Os pontos de teste de produção (TP12, por exemplo) são presentes: foram postos lá para medir exatamente o que te interessa. Muitas ECUs não têm designadores na serigrafia; nesse caso crias o teu mapa (por exemplo U_A, U_B) sobre a fotografia e guardas a correspondência no repositório.",
   "Antes de levantar um esquema, procura se já existe. Para autorrádios há muitas vezes manuais de serviço com esquema completo em sites de manuais (por exemplo elektrotanya.com; confirma a disponibilidade do teu modelo). A melhor forma de aprender é fazer o teu primeiro e só depois abrir o oficial como solução, contando os erros.",
   "Massa e planos. Tudo o que está ligado à massa é um só nó: confirmas uma vez e usas o símbolo. O mesmo para o plano de alimentação principal. Só isto poupa uma parte grande do tempo, que vai para os nós que distinguem o circuito: realimentação, enables, sinais.",
   "Pistas internas. Em multicamada não há atalho barato: continuidade entre vias e pinos. Em sucata sem valor podes lixar uma zona a molhado, camada a camada, para ver os planos internos; é destrutivo e serve só para aprender como as placas são construídas.",
   "Documentação como código. O projeto KiCad, as fotografias sobrepostas, o CSV de nós e os scripts vão para o mesmo repositório Git, com um README que liga cada designador à sua posição na fotografia. Quando voltares a esta placa daqui a seis meses, retomas em minutos."
  ],
  ref:[
   ["Limiar do besouro de continuidade","algumas dezenas de Ω, depende do modelo (vê o manual)"],
   ["Pista de cobre de 35 µm (1 oz)","≈ 0,5 mΩ por quadrado; 0,25 mm × 25 mm ≈ 50 mΩ"],
   ["Espessura típica de placa","1,6 mm"],
   ["Passo dos pinos: SO8 / TSSOP / QFP fino","1,27 / 0,65 / 0,5 mm"],
   ["Placa de 2 camadas contra a luz","translúcida; só o cobre faz sombra"],
   ["Placa de 4 ou mais camadas contra a luz","zonas opacas largas (planos) e vias sem pista visível"],
   ["Designadores","R, C, L, FB, D, ZD, Q, U/IC, J/CN/X, F, TP, Y"]
  ],
  como:"Começas por um bloco que podes verificar contra um datasheet (um regulador com a aplicação típica) e só depois passas a um sem circuito de referência. É engenharia inversa como em software: a documentação dá a hipótese (o circuito de aplicação faz de especificação), a continuidade faz de teste, e um verificador automático apanha o que os olhos falham. Validas pelo critério mais forte, a previsão: um esquema que prevê corretamente as tensões medidas está certo nas partes que importam.",
  onde:[
   "Documentação oficial do KiCad (docs.kicad.org), capítulo do Schematic Editor: símbolos, etiquetas de rede, símbolos de alimentação, anotação, ERC e editor de símbolos.",
   "Livro: Peter Dalmaris, KiCad Like a Pro. Confirma que a edição corresponde à tua versão do KiCad; a interface muda bastante entre versões.",
   "YouTube, canal Contextual Electronics (Chris Gammell): série Getting To Blinky, introdução ao KiCad. Foi feita para versões antigas; os conceitos mantêm-se, os menus mudaram.",
   "GIMP (gimp.org) ou Photopea (photopea.com, no browser, gratuito) para sobrepor fotografias com camadas, opacidade e transformação.",
   "YouTube, canal bigclivedotcom: o Big Clive desmonta aparelhos e desenha o esquema a partir da placa em muitos vídeos. É a melhor demonstração do processo mental; pesquisa os vídeos em que desenha esquemas (os títulos variam).",
   "Sites de manuais de serviço, como o elektrotanya.com, para encontrares o esquema oficial do teu autorrádio e o usares como solução depois de fazeres o teu (nem todos os modelos estão disponíveis)."
  ],
  passos:[
   "Na placa de sucata de 1.3.1, escolhe o bloco do regulador principal: da ficha de entrada até à saída do primeiro regulador, com proteções, condensadores e divisor de realimentação. Marca a fronteira na fotografia.",
   "Fotografa frente e verso com o telemóvel num tripé ou numa pilha de livros, à mesma altura, com luz difusa. No GIMP ou no Photopea, espelha o verso na horizontal, põe-no numa camada com 50 % de opacidade e alinha-o por três furos afastados.",
   "Numa sala escura, encosta a lanterna ao verso e observa a frente à lupa. Decide se a placa tem 2 ou mais camadas e escreve no diário o critério que usaste.",
   "Desenha numa camada nova as pistas que vês. Depois confirma cada ligação com continuidade: gancho preso no pino do integrado, ponta fina a varrer as ilhas candidatas. Para cada apito, lê o valor em ohms; uma pista dá bem menos de 1 Ω.",
   "Regista os nós em nos.csv (no, ref, pino; por exemplo VIN_PROT, D1, K). Escreve netcheck.py: lê o CSV, lista os nós com uma só ligação e, com a BOM de 1.3.1 e o número de pinos de cada componente, lista os pinos que não aparecem em nenhum nó.",
   "Desenha o bloco em KiCad, com os designadores da serigrafia, os valores da BOM e etiquetas de rede com os nomes do CSV. Corre o ERC e resolve ou justifica cada aviso por escrito.",
   "Compara com o circuito de aplicação do datasheet. Lista as diferenças e classifica cada uma como escolha do projetista ou erro teu; os erros voltam ao passo 4.",
   "Avaria provocada, com previsão: placa desligada, levanta um terminal do elemento série de entrada do bloco (díodo de proteção, fusível SMD ou ferrite) e isola-o com fita Kapton. Antes de ligar, escreve no diário, a partir do esquema, a tensão esperada em cada nó, incluindo os dois lados do elemento aberto, e a corrente na fonte. Liga com limite de corrente, mede, compara. Volta a soldar o terminal, confirma que a ilha está intacta e que a placa funciona.",
   "Repete os passos 2 a 7 num bloco sem circuito de aplicação pronto: a deteção de ACC do autorrádio, do pino A7 da ficha ISO até ao pino do microcontrolador. Conta com 2 a 3 horas."
  ],
  resultado:"Dois esquemas em KiCad (regulador da placa de sucata e deteção de ACC do autorrádio) com ERC limpo ou justificado, nos.csv sem nós isolados nem pinos órfãos segundo o netcheck.py, a fotografia sobreposta e anotada, e a avaria provocada com todas as tensões previstas corretamente antes de medir.",
  material:[
   "Lanterna LED forte (a de 1.3.1) ou um tablet ou telemóvel com ecrã branco no brilho máximo a servir de mesa de luz, que não custa nada.",
   "Tripé de telemóvel com pinça (5 a 10 € em lojas de eletrónica ou no AliExpress) ou uma pilha de livros.",
   "Pontas de prova finas e ganchos de teste, do módulo 1.2.",
   "Fita Kapton para isolar o terminal levantado (2 a 5 € no AliExpress; também serve para o capstone).",
   "KiCad, GIMP ou Photopea e Python, todos gratuitos."
  ],
  pares:[
   ["Começar a levantar a placa toda a partir do conector.","Escolher um bloco fechado e começar pelo integrado, usando o pinout e o circuito de aplicação."],
   ["Confiar no apito do modo de continuidade.","Ler o valor em ohms: o besouro também apita através de bobinas, resistências baixas e condensadores a carregar."],
   ["Seguir todas as ligações de massa uma a uma.","Confirmar uma vez que é massa e usar o símbolo; o tempo vai para os nós que distinguem o circuito."],
   ["Desenhar o esquema no fim, de memória.","Desenhar à medida que confirmas, com o mesmo nome de nó no CSV, na fotografia e no KiCad."],
   ["Medir continuidade com a placa alimentada ou com os condensadores carregados.","Placa desligada, condensadores descarregados, e só depois continuidade e resistência."]
  ],
  seg:"Risco baixo: quase tudo se faz com a placa desligada. Antes de medir continuidade, desliga a alimentação e descarrega os condensadores de entrada. Na avaria provocada, liga sempre pela fonte com limite de corrente e volta a soldar o terminal com as técnicas de 1.1.3, sem forçar a ilha. A lanterna forte encandeia: não a apontes aos olhos. Este método aplica-se só a placas de baixa tensão; nada de placas com primário de 230 V, mesmo desligadas, até ao módulo 2.5.",
  verif:[
   ["Como decides se uma placa tem duas ou mais camadas?","Com luz forte por trás: numa placa de 2 camadas tudo o que não é cobre deixa passar luz; numa de 4 ou mais aparecem zonas opacas largas, que são os planos internos. Também há vias sem pista visível em nenhuma face, que só podem ligar a camadas internas."],
   ["O besouro apita entre dois pontos. Que explicações existem além de uma pista?","Uma bobina ou ferrite com resistência DC muito baixa, uma resistência abaixo do limiar do besouro, ou um condensador descarregado a carregar através das pontas (apito curto). Distingo lendo o valor em ohms e vendo se estabiliza."],
   ["Porque se parte do circuito de aplicação do datasheet?","Porque a maioria dos projetistas o segue de perto. Dá a hipótese do esquema e a função de cada componente externo; o trabalho passa a ser confirmar ou refutar, em vez de descobrir do zero."],
   ["O teu script indica um nó com uma única ligação. O que significa e o que fazes?","Uma ligação isolada não tem sentido elétrico, salvo num ponto de teste ou num pino deliberadamente sem ligação. Quase sempre é uma ligação que falhei ou um nome mal escrito. Volto à placa e procuro com continuidade o resto do nó."],
   ["Como validas um esquema levantado quando não há esquema oficial?","Prevendo a partir dele tensões ou comportamentos, por exemplo a saída de um divisor ou o que muda ao levantar um componente, e medindo. Se as previsões falham, há um erro no esquema."],
   ["Porque se espelha a fotografia do verso antes de a sobrepor?","Porque o verso é visto do lado oposto. Sem espelhar, os furos não coincidem; espelhada, cada furo e cada via fica por cima do seu correspondente na frente."]
  ],
  dominas:[
   "Levantas o esquema de um regulador com a sua aplicação em menos de uma hora.",
   "Decides de imediato o que confirmar com continuidade e o que dar como sabido (massa, planos).",
   "O esquema que desenhas prevê corretamente as tensões que depois medes."
  ],
  desafios:[
   "Encontra o manual de serviço do teu autorrádio e compara o esquema oficial com o teu. Conta os erros e classifica-os por causa.",
   "Numa placa de sucata de 4 camadas sem valor, lixa a molhado uma zona pequena, camada a camada, e fotografa as camadas internas. Usa máscara, óculos e lixa sempre molhada: o pó de fibra de vidro irrita a pele e não se deve inalar.",
   "Exporta a netlist do KiCad e escreve um script que a compare com o teu nos.csv e mostre as diferenças."
  ],
  rev:"Lição 1.2.2: medir em circuito, modo díodo e caminhos em paralelo. Lição 1.1.3: levantar e voltar a soldar um terminal sem danificar a ilha. Lição 1.3.1: a BOM dá os valores do esquema. Lição 1.3.2: o circuito de aplicação como hipótese de partida."
 },
 {id:"1.3.4", t:"Árvore de alimentação",
  tempo:"10 h", risco:"Baixo a médio: aparelho aberto e ligado, mas a 12 V com limite de corrente",
  obj:"Mapear todas as tensões de uma placa a partir da entrada, com proteções, reguladores, enables, sequência de arranque e consumo por ramo, e representar tudo num gráfico gerado a partir de uma tabela.",
  resumo:[
   "Num aparelho morto a primeira pergunta é que alimentações existem e quais faltam: a árvore de alimentação responde-lhe em minutos.",
   "Cada ramo tem uma origem, um elemento (proteção, regulador ou interruptor), uma condição que o liga (enable) e um consumo esperado.",
   "Sem osciloscópio, a sequência de arranque deduz-se das dependências, de uma rampa lenta na fonte e dos degraus de corrente."
  ],
  conceito:[
   "Porquê uma árvore. «Morto», «não comunica» e «reinicia sozinho» começam quase sempre numa alimentação em falta, baixa ou em curto. A árvore é o mapa da energia desde a ficha até às cargas, e o diagnóstico percorre-a da raiz para as folhas: a primeira tensão fora do esperado diz-te onde procurar. É a estratégia «seguir a energia» do módulo 0, com valores esperados escritos para cada nó.",
   "A entrada. No autorrádio, a ficha ISO 10487 traz o permanente no A4 (equivalente ao borne 30 do carro), o ACC no A7 (pós-chave, equivalente ao 15), a massa no A8 (31), a iluminação no A6 e a saída de comando da antena ou do amplificador externo no A5. Depois da ficha vêm as proteções: fusível (muitas vezes na traseira do rádio), díodo série (queda de cerca de 0,7 V, ou 0,3 a 0,5 V se for Schottky) ou díodo em paralelo inverso, que faz queimar o fusível se a polaridade estiver trocada, TVS contra transitórios e um filtro LC. Em módulos mais recentes a proteção contra inversão é um MOSFET, quase sem queda. Mede sempre os dois lados de cada proteção: a queda que lá encontras diz-te o tipo e se está a conduzir.",
   "Ramos e controlo. Há ramos permanentes (memória, relógio, microcontrolador em repouso, com consumos de microampères a poucos miliamperes) e ramos comutados, ligados pelo ACC ou pelo microcontrolador através de um transístor ou do enable de um regulador. Os enables podem estar ligados à entrada por uma resistência (o ramo liga sempre), vir de um pino do microcontrolador (o firmware decide) ou vir do PG de outro regulador (cascata). Por isso a árvore é um grafo com dois tipos de ligação: energia (de onde vem) e controlo (quem decide). Uma tensão em falta tanto pode ser falta de energia como falta de comando, e a próxima medição é diferente em cada caso.",
   "Reguladores sem osciloscópio. Linear: entrada, saída, enable e queda entre entrada e saída; aquece em proporção a (Vin − Vout) × I. Comutado (buck): tem bobina e díodo ou segundo MOSFET; o multímetro em DC no nó de comutação lê a média, que num buck a funcionar fica perto da tensão de saída. Se lês a tensão de entrada, o interruptor está preso ligado; se lês 0 V, não está a comutar. É uma verificação grosseira, mas resolve muitos casos antes do Nível 2.",
   "Sequência de arranque sem osciloscópio. Três fontes de informação. Dependências: um ramo cujo enable vem do microcontrolador só pode aparecer depois do micro estar alimentado e a correr. Rampa lenta: sobes a tensão da fonte de 0 V em passos de 0,5 V e registas a que tensão de entrada aparece cada ramo e a corrente em cada passo; aparecem os limiares de subtensão (UVLO) e os dropouts. Degraus de corrente: depois de aplicar o ACC, o mostrador da fonte mostra a sequência (memória em mA, depois micro e ecrã em dezenas a centenas de mA, depois o amplificador a sair de standby). A ordem fina, em milissegundos, fica para o osciloscópio no módulo 2.1.",
   "Consumo por ramo. Quatro métodos, por ordem de preferência. Queda de tensão num elemento série conhecido, em mV como na lição 1.2.4: shunt (I = V/R), ferrite (resistência DC do datasheet), fusível ou pista (cobre de 35 µm, cerca de 0,5 mΩ por quadrado). Diferença: corrente total com o ramo ligado e desligado. Amperímetro intercalado levantando uma resistência de 0 Ω, tendo em conta a queda do multímetro (lição 1.2.1), que pode baixar o ramo o suficiente para o micro reiniciar. Num regulador linear, a corrente de entrada é a de saída mais a de repouso; num comutado, compara potências, não correntes. A tabela com tudo isto é a fonte de verdade, e o gráfico gera-se dela por script."
  ],
  mais:[
   "No carro. Os bornes do DIN 72552 são 30 (permanente), 15 (ignição), 31 (massa) e 50 (arranque). Os módulos acordam pelo 15 ou pela rede CAN (transceiver com pino INH ou SBC, lição 1.3.2). Com o carro trancado, o consumo total tem de ficar na ordem das dezenas de mA; o valor exato para o Golf VI está na documentação de oficina da VW. Um módulo que não adormece descarrega a bateria em poucos dias, e encontrá-lo é medir, ramo a ramo, o que devia estar desligado: exatamente o que fazes nesta lição.",
   "Numa ECU EDC17, a árvore tem o permanente, o 15 como sinal de acordar e um relé principal comandado pela própria ECU, que se mantém ligado depois de desligar a ignição para guardar dados. Por dentro: 5 V, 3,3 V e a tensão de núcleo do microcontrolador (tipicamente 1,2 a 1,5 V) a partir de um integrado de alimentação multi-saída (o TLE7368 da Infineon é um exemplo desta família; nas Bosch é frequentemente um ASIC próprio), e várias alimentações de 5 V para sensores, protegidas contra curto. Avaria clássica: um sensor ou a sua cablagem em curto deita abaixo uma dessas alimentações, e todos os sensores que a partilham perdem o sinal ao mesmo tempo.",
   "Corrente de arranque e limite da fonte. Ao ligar, os condensadores carregam e há um pico de corrente. Se o limite estiver demasiado baixo, a tensão cai, o micro reinicia e o aparelho entra num ciclo de arranques. Sintoma na fonte: a corrente oscila e o modo CC acende e apaga. Sobe o limite por passos, nunca de uma vez para o máximo.",
   "Transitórios automóveis. Durante o arranque do motor a tensão pode descer a 6 a 8 V durante centenas de milissegundos, e um load dump não suprimido (desligar a bateria com o alternador a carregar) pode passar dos 80 V em sistemas de 12 V, segundo a ISO 16750-2. Por isso os módulos automóveis têm TVS, pré-reguladores e reguladores com entrada de 40 V ou mais. Ao mapear a árvore de um módulo, a proteção de entrada é o primeiro suspeito depois de uma avaria elétrica no carro.",
   "Escala. Uma árvore bem feita de um aparelho bom é o «bom conhecido» de todas as reparações futuras desse modelo. Quando tiveres um segundo autorrádio igual avariado, ou um segundo módulo igual, comparas tabela com tabela, e o script mostra-te a diferença."
  ],
  ref:[
   ["Bateria em repouso, carregada","≈ 12,6 V"],
   ["Motor a trabalhar (alternador a carregar)","≈ 13,8–14,7 V"],
   ["Arranque do motor","pode descer a 6–8 V"],
   ["Ficha ISO 10487, bloco A","A4 permanente, A5 antena/remote, A6 iluminação, A7 ACC, A8 massa"],
   ["Bornes DIN 72552","30 permanente, 15 ignição, 31 massa, 50 arranque"],
   ["Queda num díodo de proteção","≈ 0,7 V (silício), 0,3–0,5 V (Schottky)"],
   ["Autorrádio: só memória / ligado sem som","ordem de 1–10 mA / ordem de 0,3–1 A"],
   ["Nó de comutação de um buck, média em DC","≈ Vout; Vin: interruptor preso; 0 V: não comuta"]
  ],
  como:"Mapeias antes de diagnosticar, num aparelho a funcionar. A árvore de um aparelho bom é o «bom conhecido» com que vais comparar quando ele estiver avariado: no capstone e mais tarde em cada módulo automóvel. A tabela é a fonte de verdade e o gráfico gera-se dela por script, para a documentação nunca divergir das medições, tal como num projeto de software gerarias a documentação a partir do código.",
  onde:[
   "Datasheets de todos os reguladores identificados no autorrádio (lição 1.3.1) e do amplificador (pinos de standby e mute), com as fichas da lição 1.3.2.",
   "Graphviz (graphviz.org): instalador para Windows e documentação da linguagem DOT (atributos style, color, rankdir). Pacote Python graphviz (pip install graphviz), que precisa do Graphviz instalado no sistema e no PATH.",
   "Norma ISO 10487 para a ficha do autorrádio: o pinout aparece em muitos sites de cablagens. Confirma sempre na etiqueta do rádio, porque há fabricantes que trocam A4 e A7.",
   "Programas de autoestudo (SSP) da Volkswagen sobre a rede de bordo e a gestão de energia do Golf VI e da plataforma PQ35. Circulam em PDF em fóruns; não tenho a certeza do número exato do SSP, confirma antes de procurar.",
   "Livro: Tom Denton, Automobile Electrical and Electronic Systems, capítulos sobre a rede de bordo e a alimentação de unidades de comando."
  ],
  passos:[
   "Prepara a bancada: fonte a 12,0 V com limite de 0,3 A, cabos com crocodilo ou uma ficha ISO fêmea para A4 (permanente), A7 (ACC) e A8 (massa), confirmados na etiqueta do rádio. Placa montada no chassis, com amplificador e reguladores aparafusados ao dissipador. Sem altifalantes.",
   "Liga só o permanente e a massa. Regista a corrente na fonte (esperado: poucos mA) e mede todas as tensões presentes. Estes são os ramos permanentes.",
   "Liga também o ACC e sobe o limite para 1 A. Anota os degraus de corrente na fonte nos primeiros segundos e o valor estável. Mede de novo todas as tensões. Se o rádio pedir código (por exemplo «SAFE» ou «CODE»), não faz mal: as alimentações principais ligam na mesma.",
   "Para cada regulador mede entrada, saída e enable e, se for comutado, a média no nó de comutação. Para cada enable, segue a origem com o método de 1.3.3 (entrada, outro regulador ou pino do microcontrolador). Preenche arvore.csv com as colunas no, v_esperada, v_medida, origem, elemento, controlo, i_ma, notas.",
   "Consumo por ramo: escolhe pelo menos três ramos e mede a corrente por queda de tensão num elemento série (shunt, ferrite com a resistência DC do datasheet, ou pista a 0,5 mΩ por quadrado) ou por diferença com o ramo ligado e desligado. Verifica a coerência com o total da fonte: nos ramos lineares as correntes somam-se; nos comutados compara potências.",
   "Rampa lenta: liga o ACC ao permanente, põe a fonte a 0 V e sobe em passos de 0,5 V até 13,8 V. Em cada passo regista a corrente e se o ramo de memória e o do microcontrolador já estão presentes (repete a rampa para cada ramo que queiras observar). Esperado: as tensões aparecem por ordem de dependência e há um limiar abaixo do qual o micro não arranca.",
   "Escreve arvore.py: lê arvore.csv, cria com o pacote graphviz um nó por tensão (rótulo com nome, esperado e medido), arestas contínuas para energia com o elemento como rótulo, arestas tracejadas (style='dashed') para controlo, e pinta a vermelho os nós com desvio superior a 5 %. Gera um SVG e põe-no no repositório ao lado do CSV.",
   "Avaria provocada: rádio desligado, levanta um terminal do elemento série de um ramo comutado (ferrite, resistência de 0 Ω ou díodo de alimentação do tuner, do ecrã ou do leitor de CD), ou da resistência que leva o comando do microcontrolador ao enable de um regulador. Nunca entre a saída de um regulador e o seu condensador de saída. Antes de ligar, escreve o que a árvore prevê: que nós caem, quais ficam, que corrente esperas na fonte. Liga, mede, compara. Volta a soldar e confirma que tudo regressa aos valores de arvore.csv.",
   "Ensaio geral do capstone: alguém de casa levanta um de dois ou três terminais que tu preparaste antes (todos em ramos de baixa corrente) sem te dizer qual, e tu encontras o ramo só com a árvore e o multímetro, com o diário completo."
  ],
  resultado:"arvore.csv com todas as tensões do autorrádio (esperado, medido, origem, elemento, controlo e o consumo de pelo menos três ramos), o SVG gerado pelo arvore.py, a sequência de arranque deduzida com a corrente em cada degrau e o limiar de arranque, e as duas avarias provocadas previstas e encontradas.",
  material:[
   "Autorrádio de sucata de 12 V (5 a 15 € na Feira da Ladra, no OLX ou em desmanteladores; prefere um com leitor de CD, que tem mais ramos de alimentação).",
   "Ficha ISO fêmea com fios (2 a 5 € no AliExpress ou em lojas de acessórios auto), para não andares com crocodilos nos pinos do rádio. Opcional.",
   "Fonte com limite de corrente, multímetro e ganchos de teste (já os tens).",
   "Fita Kapton para isolar terminais levantados.",
   "Graphviz e o pacote Python graphviz, gratuitos."
  ],
  pares:[
   ["Medir tensões ao acaso até aparecer algo estranho.","Partir da entrada e seguir a árvore ramo a ramo; a primeira tensão em falta indica onde procurar."],
   ["Ligar o autorrádio a uma bateria ou a uma fonte sem limite.","Fonte com limite de corrente, a começar em 0,3 A, e só subir depois de ver o consumo em memória."],
   ["Dar um regulador como avariado porque a saída está a 0 V.","Verificar primeiro a entrada e o enable: um regulador sem enable está desligado de propósito."],
   ["Intercalar o amperímetro num ramo de 3,3 V sem pensar na queda do multímetro.","Contar com a queda do multímetro, que pode baixar o ramo e fazer o micro reiniciar; preferir a queda de tensão num elemento série."],
   ["Desenhar a árvore à mão e atualizá-la de memória.","Manter a tabela como fonte de verdade e gerar o gráfico por script sempre que as medições mudam."]
  ],
  seg:"Aqui o aparelho está aberto e ligado, embora a 12 V. Fonte sempre com limite de corrente, nunca bateria. O amplificador e os reguladores lineares só funcionam aparafusados ao dissipador, e este pode passar dos 60 °C: toca-lhe com cuidado. Nunca ligues saídas de altifalante à massa nem entre canais. Os condensadores da alimentação do amplificador (milhares de µF) fazem faísca num curto com a ponta de prova: prende com ganchos e não deixes a ponta deslizar entre pinos. Se o rádio tiver leitor de CD, não olhes para a lente com o mecanismo a funcionar: o laser é infravermelho e não o vês. Nada de 230 V: a fonte de bancada é o único aparelho ligado à rede, e está fechada.",
  verif:[
   ["Num autorrádio, que diferença há entre os pinos A4 e A7 da ficha ISO?","A4 é o permanente (+12 V da bateria, equivalente ao borne 30), que mantém memória e relógio e muitas vezes alimenta o próprio amplificador. A7 é o ACC (pós-chave, equivalente ao 15), que funciona sobretudo como sinal de ligar. Há fabricantes que os trocam, por isso confirma-se na etiqueta."],
   ["Como deduzes a sequência de arranque sem osciloscópio?","Pelas dependências no esquema (um ramo cujo enable vem do microcontrolador só aparece depois de o micro arrancar), por uma rampa lenta da tensão de entrada a registar a ordem a que as tensões aparecem, e pelos degraus de corrente na fonte depois de aplicar o ACC."],
   ["Um regulador linear de 5 V tem 13,6 V na entrada, 0 V na saída e o enable a 0 V. Qual é a próxima medição?","A origem do enable. Se vem do microcontrolador, verifico se o micro está alimentado e a arrancar; se vem da entrada por uma resistência, a resistência ou a pista estão abertas, ou algo o puxa para baixo. O regulador ainda não é suspeito."],
   ["Mediste 12 mV numa ferrite com resistência DC de 0,05 Ω. Que corrente passa nesse ramo?","I = 0,012 / 0,05 = 0,24 A. É uma estimativa: a resistência DC das ferrites vem muitas vezes só como valor máximo e varia com a temperatura."],
   ["O multímetro em DC lê 13,5 V no nó de comutação de um buck que devia dar 5 V. O que indica?","Que o interruptor está permanentemente ligado (MOSFET em curto ou controlo preso), e a saída deve estar perto da entrada. É perigoso para tudo o que está a jusante: desligo e confirmo a tensão de saída antes de mais nada."],
   ["Porque tem o gráfico da árvore dois tipos de aresta?","Porque há duas relações diferentes: energia (de onde vem a alimentação) e controlo (quem decide se o ramo liga). Uma tensão em falta pode ser falha de energia ou falha de comando, e o gráfico tem de mostrar as duas para indicar a próxima medição."],
   ["Numa ECU, vários sensores perdem o sinal ao mesmo tempo. O que sugere a árvore de alimentação?","Que partilham a mesma alimentação de 5 V de sensores e que ela caiu, muitas vezes por curto num só sensor ou na sua cablagem. Mede-se essa alimentação e desligam-se os sensores um a um até ela voltar."]
  ],
  dominas:[
   "Num aparelho de 12 V que nunca viste, listas todas as tensões e as respetivas origens em menos de uma hora.",
   "Perante uma tensão em falta, dizes de imediato se a próxima medição é a entrada, o enable ou a carga.",
   "A tua tabela e o gráfico gerado batem certo com as medições à primeira."
  ],
  desafios:[
   "Mede com precisão o consumo em memória do autorrádio e calcula quantos Ah gastaria num carro parado três semanas (504 h). Com 5 mA seriam cerca de 2,5 Ah: compara com a capacidade de uma bateria de 60 Ah.",
   "Faz a árvore de alimentação de uma segunda placa (router ou box de TV) e compara a estrutura: o que é comum e o que é específico do automóvel.",
   "Acrescenta ao arvore.py a comparação entre duas tabelas (bom conhecido e aparelho avariado) e pinta os nós que diferem mais de 5 %."
  ],
  rev:"Lição 0.3: a estratégia «seguir a energia» e o valor esperado. Lição 1.2.1: queda do multímetro em série. Lição 1.2.3: limite de corrente e leitura do consumo na fonte. Lição 1.2.4: queda de tensão em mV, agora para medir correntes de ramo. Lição 1.3.3: seguir um enable até à origem."
 }
 ]
};

var CAP1 = {
 objetivo:"Provar num aparelho real as fundações de bancada do Nível 1: documentas a árvore de alimentação completa de um autorrádio de 12 V e depois encontras, só com medições e por escrito antes de veres a resposta, avarias que outra pessoa (ou o acaso) introduziu sem saberes qual. Sabes que a avaria é uma de cinco, mais a hipótese «sem avaria»; o desafio não é adivinhar, é provar qual é com uma cadeia curta de medições, cada uma com valor esperado. Conta com 12 a 15 h numa semana: 6 a 8 h de preparação e pelo menos cinco rondas de 60 minutos no máximo.",
 preparacao:[
  "Segurança primeiro: só a fonte de bancada a 12 V com limite de corrente, nunca bateria. O rádio fica montado no chassis, com amplificador e reguladores aparafusados ao dissipador. Sem altifalantes (ou com um altifalante velho ligado só entre as duas saídas do mesmo canal, nunca à massa). Nenhum ponto de avaria em linhas de alta corrente: entrada principal de 12 V, alimentação de potência e saídas do amplificador ficam de fora.",
  "Parte do trabalho do módulo 1.3: arvore.csv e o SVG completos, o esquema parcial em KiCad e a BOM. Se ainda há ramos com «?» na tabela, fecha-os antes de continuar: não consegues diagnosticar pela árvore com buracos na árvore.",
  "Escolhe na tua placa um ponto para cada uma das cinco avarias da tabela. Cada ponto tem de estar num caminho de menos de 0,5 A, num componente série que possas levantar de um lado (resistência, resistência de 0 Ω, ferrite ou díodo), e nunca entre a saída de um regulador e o seu condensador de saída: os fios acrescentados podem pô-lo a oscilar.",
  "Para cada ponto, com o rádio desligado: levanta um terminal do componente (lição 1.1.3), solda um fio à ilha e outro ao terminal levantado, e isola o terminal com Kapton. Fio de 0,25 mm² para alimentações e fio fino para sinais, em pares entrançados com 30 cm no máximo. Fixa os fios à placa com fita ou cola quente junto à solda, para que nenhum puxão chegue à ilha.",
  "Constrói o banco de pontes numa placa perfurada fora do rádio, com seis posições numeradas de 1 a 6. Cada posição tem dois pares de pinos macho ligados em paralelo: num encaixa o conector de um laço, no outro fica um jumper. Com o jumper posto o laço está fechado; sem ele, aberto. Cada laço termina num conector Dupont fêmea de 2 pinos. Um sexto conector é falso: um par de fios curtos que não vai a lado nenhum, para a hipótese «sem avaria».",
  "Etiqueta cada conector com a letra da avaria (A a E, F para o falso) e esconde a etiqueta debaixo de manga termorretrátil opaca ou de fita preta, de modo que os seis conectores fiquem iguais por fora. A letra só se lê cortando ou levantando a fita, o que deixa marca: é o selo de que não espreitaste.",
  "Na avaria E (resistiva), solda a resistência em paralelo com o laço, do lado da placa, para que ao tirar o jumper ela fique em série em vez de abrir o circuito. Calcula a dissipação com P = I²R e escolhe uma resistência com o dobro da potência calculada.",
  "Valida cada avaria uma vez, sabendo qual é: tira o jumper, liga, confirma que o sintoma aparece, que nenhuma tensão sobe acima do valor normal do ramo e que nada aquece de forma anormal; desliga e repõe. Regista só o sintoma geral, não a lista completa de medições: o objetivo é diagnosticar pela árvore, não consultar uma tabela de sintomas.",
  "Com todos os jumpers postos, confirma que todas as tensões regressam aos valores de arvore.csv com desvio inferior a 5 % e regista o consumo de referência na fonte com permanente e ACC ligados. Escreve a folha de instruções para o ajudante: desligar a fonte, tirar o jumper da posição escolhida, tapar o banco com uma caixa, anotar posição e hora num papel dobrado, e não dizer nada até tu entregares a conclusão escrita."
 ],
 avarias:[
  ["A. O ACC não chega ao microcontrolador. Sintoma esperado: com A4 e A7 ligados o rádio não liga; a fonte mostra só o consumo de memória; as tensões permanentes estão normais.","Laço na resistência série (ou no díodo) entre o pino A7 da ficha e a entrada de deteção de ACC do microcontrolador, que normalmente passa por um divisor ou por um transístor. Levanta-se um terminal dessa resistência e os dois fios vão ao banco. A corrente é de microampères: fio fino serve."],
  ["B. Alimentação do microcontrolador interrompida a jusante do regulador. Sintoma: rádio morto, ecrã apagado, consumo baixo, regulador com entrada, enable e saída normais no seu condensador.","Laço no elemento série entre o condensador de saída do regulador do micro e o resto do ramo (ferrite, 0 Ω ou díodo). Se a tua placa não tiver esse elemento, põe o laço na entrada do regulador (no díodo ou ferrite que o alimenta): a avaria passa a ser «regulador sem entrada», igualmente válida."],
  ["C. Um ramo comutado nunca liga por falta de comando. Sintoma: micro e ecrã normais, mas um sub-bloco morto (tuner sem receção, CD que não roda, ou iluminação apagada, conforme o ramo escolhido).","Laço na resistência de base ou de gate que leva o comando do microcontrolador ao transístor ou ao enable do regulador desse ramo. Confirma no datasheet que o enable desligado fica num estado definido (pull-down interno ou externo); se ficar a flutuar, acrescenta do lado do integrado uma resistência de 100 kΩ à massa, para a avaria ser sempre igual e segura."],
  ["D. Amplificador preso em standby. Sintoma: tudo funciona menos o som; a corrente total fica abaixo da de referência por um valor próximo da corrente de repouso do amplificador, que tiraste do datasheet.","Laço na resistência entre o pino de comando do microcontrolador (ou o circuito de comando) e o pino de standby do amplificador. Confirma no datasheet que o pino em aberto deixa o amplificador em standby; se não houver pull-down na placa, acrescenta um de 10 a 100 kΩ do lado do amplificador. Não mexas nos pinos de saída nem na alimentação de potência do amplificador."],
  ["E. Resistência série num ramo (avaria parcial). Sintoma: um ramo baixo sob carga, por exemplo iluminação fraca, ecrã com contraste errado ou tuner instável; sem carga a tensão parece quase normal.","Num ramo de 50 a 300 mA que não seja a alimentação do micro, laço com uma resistência em paralelo, como descrito na preparação. Escolhe-a para uma queda de 15 a 30 % da tensão do ramo: por exemplo, 10 Ω com 150 mA dá 1,5 V de queda e 0,23 W, por isso usa uma de 0,5 W. Nunca num ramo onde uma tensão baixa possa danificar algo, e nunca no divisor de realimentação de um regulador, onde podia subir a saída."]
 ],
 solo:"Sem ninguém em casa, o problema é este: se lançares um dado para escolher a ponte, sabes o número. A solução é separar o que podes saber (a posição) do que tens de descobrir (a avaria). Os seis conectores, cinco avarias e o falso, são iguais por fora, com a letra escondida. Em cada ronda, com a fonte desligada: tira os seis conectores do banco, põe-nos num saco opaco, baralha sem olhar e liga-os às posições 1 a 6 pela ordem em que saem. Lança o dado e tira o jumper da posição que sair; o 6 é uma posição como as outras, e pode calhar-lhe o falso, que é a hipótese «sem avaria». Tapa o banco com uma caixa. Filma com o telemóvel, num só plano e sem cortes, o baralhar, o lançamento e o tapar, sem nunca mostrar as etiquetas: é a prova para o mentor de que o processo foi cego. Depois diagnosticas, escreves a conclusão com a cadeia de medições, fotografas a folha com a hora visível, e só então destapas e lês a letra do conector dessa posição. Como o dado sorteia com reposição, a mesma avaria pode sair mais do que uma vez; faz pelo menos cinco rondas e continua até teres apanhado cada uma das cinco avarias pelo menos uma vez ou chegares a oito rondas. Há um limite honesto que não desaparece: sabes que é uma de seis. Por isso o critério de aprovação é a cadeia de medições escrita antes de destapar, e não o acerto sozinho.",
 procedimento:[
  "Antes de cada ronda: rádio desligado, todos os jumpers postos, banco tapado. Com ajudante, ele segue a folha de instruções; sozinho, segues o procedimento de sorteio cego e filmas.",
  "Arranca o cronómetro (máximo de 60 minutos por ronda). Abre a entrada no diário: hora, sintoma ainda por observar, e a primeira medição que vais fazer com o valor esperado tirado de arvore.csv.",
  "Liga a fonte: 12,0 V, limite de 1 A, permanente e ACC ligados. Regista o consumo e o comportamento (ecrã, iluminação, som se tiveres altifalante) e compara com o consumo de referência. Escreve pelo menos três hipóteses antes da medição seguinte.",
  "Segue a árvore da raiz para as folhas. Em cada nó: valor esperado, valor medido, conclusão. A primeira tensão fora do esperado delimita a zona; depois decides entre falha de energia (entrada ou elemento série) e falha de comando (enable ou standby) medindo o elemento de controlo dos dois lados.",
  "Proibido: olhar ou mexer no banco, ressoldar, substituir componentes, ligar fios que forcem sinais. Permitido: medir tensões, correntes por queda de tensão, e continuidade e resistência com o rádio desligado e os condensadores descarregados.",
  "Antes de destapar, escreve a conclusão: o nó ou componente concreto (por exemplo «o enable do regulador do tuner, pino 1 de U5, não recebe o comando: 0 V no pino, 3,3 V do lado do micro da resistência R212»), as medições que o provam e pelo menos uma medição que exclua cada uma das outras hipóteses, incluindo «sem avaria». Fotografa a folha com a hora visível.",
  "Destapa, corta a fita do conector da posição usada e lê a letra. Regista acerto ou erro, a duração e o número de medições. Repõe o jumper e confirma que o rádio volta ao consumo e às tensões de referência.",
  "Depois de cada ronda revelada, volta a baralhar os conectores e põe fita nova no que abriste, para que a posição não denuncie a avaria na ronda seguinte.",
  "No fim de todas as rondas, escreve uma análise de uma página: que medições foram desnecessárias, que avaria custou mais e porquê, e como encurtarias a cadeia de medições. Remove os laços, volta a soldar os componentes nos sítios de origem e confirma que o rádio funciona com todas as tensões da árvore."
 ],
 entregaveis:[
  "Diário de bancada com uma entrada por ronda no modelo sintoma, hipótese, valor esperado, medição, conclusão, com hora de início e de fim.",
  "arvore.csv e o SVG gerado pelo arvore.py, com os valores de referência do rádio bom e o consumo de referência.",
  "Esquema parcial em KiCad com os cinco pontos de avaria assinalados e o banco de pontes desenhado como bloco à parte.",
  "BOM gerada pelo bom.py com os componentes dos ramos da árvore.",
  "Fotografias: placa frente e verso; os cinco laços soldados, à lupa, a mostrar as ilhas intactas; o banco de pontes; a folha de conclusão de cada ronda antes de destapar; o conector revelado; o mostrador do multímetro nas medições decisivas de cada ronda; e as ilhas depois de removidos os laços.",
  "Vídeo sem cortes do sorteio de cada ronda (se fizeste sozinho) ou os papéis do ajudante com posição e hora.",
  "Análise final de uma página."
 ],
 criterios:[
  "Pelo menos cinco rondas cegas registadas, com a avaria certa (letra do conector) identificada em pelo menos quatro, incluindo a ronda «sem avaria» se tiver saído.",
  "Cada conclusão escrita e fotografada antes de destapar, com o nó concreto (componente e pino) e não só o sintoma. Verificável pela hora nas fotografias e pelo vídeo ou papel do sorteio.",
  "Cada conclusão sustentada por medições com valor esperado escrito antes de medir, e pelo menos uma medição a excluir cada hipótese alternativa. Nenhuma conclusão por exclusão de partes sem medição.",
  "Cada ronda feita em 60 minutos ou menos e, em média, com 12 medições ou menos.",
  "Nenhuma intervenção proibida (ressoldar, forçar sinais, tocar no banco) registada no diário ou visível nas fotografias e no vídeo.",
  "Rádio a funcionar no fim, com todas as tensões dentro de 5 % de arvore.csv, e as ilhas dos cinco pontos intactas nas fotografias finais.",
  "Árvore de alimentação completa: quando o mentor compara o SVG com a placa e pede a medição de um nó à escolha dele, o valor bate certo e nenhuma tensão da placa ficou por mapear.",
  "Fotografias e medições enviadas ao mentor e criticadas."
 ],
 reprova:"Reprovas com menos de quatro rondas certas, com uma conclusão sem medições que a sustentem (mesmo que esteja certa), com qualquer dano à placa ou com uma ronda em que mexeste no banco. Se falhaste no diagnóstico, refaz a árvore nos ramos onde erraste, repete a lição 1.3.4 a partir do passo 4, muda os pontos de pelo menos duas avarias (para não treinares memória) e faz cinco rondas novas uma semana depois. Se falhaste por dano, repete em sucata as técnicas de 1.1.3, com dez terminais levantados e ressoldados sem nenhuma ilha levantada, antes de voltar. Se falhaste só por falta de rigor no diário, repete as rondas com o diário completo. Não avances para o Nível 2 sem passar: o osciloscópio não substitui este método, acrescenta-se a ele."
};
