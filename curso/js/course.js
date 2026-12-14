"use strict";
var COURSE = [
 {n:0, t:"Segurança e arranque", sem:1, folga:0,
  capstone:"Bancada segura e diário a funcionar.",
  modules:[M0],
  material:[
   {k:"oculos",t:"Óculos de proteção",q:"Sempre que soldas ou cortas",a:5,b:10},
   {k:"tapete",t:"Tapete de silicone resistente ao calor ou tapete ESD",q:"Lição 0.2",a:12,b:25},
   {k:"pulseira",t:"Pulseira antiestática com cabo de 1 MΩ",q:"Lição 0.2",a:5,b:8},
   {k:"chaves",t:"Kit de chaves de precisão com palhetas de abertura",q:"Lição 0.2",a:10,b:30},
   {k:"parafusos",t:"Tabuleiro magnético ou caixa de compartimentos",q:"Lição 0.2",a:5,b:10},
   {k:"luz",t:"Candeeiro LED de braço articulado",q:"Se a mesa não tiver boa luz",a:15,b:30,opt:1},
   {k:"sucata0",t:"Um aparelho a pilhas avariado (comando, rato, brinquedo)",q:"Lições 0.2 e 0.3",a:0,b:0}
  ]},
 {n:1, t:"Fundações de bancada", sem:8, folga:2,
  capstone:"Autorrádio de sucata com a árvore de alimentação documentada. Depois, alguém de casa introduz uma de cinco avarias preparadas por ti e tu encontra-la só com medições.",
  modules:[M11,
   {id:"1.2",t:"Multímetro e fonte como instrumentos de diagnóstico",sem:2,projeto:"Localizar um curto por queda de tensão em milivolts.",lessons:[
    L("1.2.1","O que o multímetro mente","Conhecer os limites do aparelho: impedância de entrada, burden voltage, true RMS."),
    L("1.2.2","Medir em circuito","Usar modo díodo, continuidade e resistência com os componentes montados."),
    L("1.2.3","Fonte com limite de corrente","Ligar placas desconhecidas pela primeira vez sem as queimar."),
    L("1.2.4","Queda de tensão","Localizar curtos e más ligações. É a técnica que mais vais reutilizar no carro.")]},
   {id:"1.3",t:"Ler placas reais",sem:3,projeto:"Esquema parcial desenhado a partir de uma placa.",lessons:[
    L("1.3.1","Identificar componentes","Ler marcações SMD e encontrar o datasheet certo."),
    L("1.3.2","Ler um datasheet em 10 minutos","Extrair só o que interessa ao diagnóstico."),
    L("1.3.3","Da placa ao esquema","Levantar o esquema de um bloco de circuito."),
    L("1.3.4","Árvore de alimentação","Mapear todas as tensões de uma placa e a sequência de arranque.")]}
  ],
  material:[
   {k:"estacao",t:"Estação de soldar com controlo de temperatura e ponta de bisel 2,4 mm (tipo KSGER T12 ou C245; ou Pinecil V2 com fonte USB-C de 65 W)",q:"Lição 1.1.1",a:45,b:100},
   {k:"solda",t:"Solda com fluxo, 0,5 mm, 100 g (63/37 se a encontrares; SAC305 caso contrário)",q:"Lição 1.1.1",a:8,b:15},
   {k:"latao",t:"Limpa-pontas de lã de latão e suporte",q:"Lição 1.1.1",a:3,b:6},
   {k:"lupa",t:"Lupa de 10× ou lupa de cabeça",q:"Lição 1.1.1",a:8,b:20},
   {k:"corte",t:"Alicate de corte rente",q:"Lição 1.1.1",a:6,b:15},
   {k:"kitsth",t:"Dois ou três kits de montagem through-hole",q:"Lição 1.1.1",a:10,b:15},
   {k:"extrator",t:"Extrator de fumos com filtro de carvão",q:"Lição 1.1.1",a:20,b:40},
   {k:"fluxo",t:"Fluxo em gel no-clean, em seringa",q:"Lição 1.1.2",a:6,b:15},
   {k:"pincas",t:"Pinças de precisão, reta e curva",q:"Lição 1.1.2",a:6,b:12},
   {k:"malha",t:"Malha dessoldadora de 2 mm",q:"Lição 1.1.2",a:3,b:6},
   {k:"ipa",t:"Álcool isopropílico a 99 % e escova",q:"Lição 1.1.2",a:6,b:10},
   {k:"kitssmd",t:"Duas ou três placas de treino SMD",q:"Lição 1.1.2 e projeto",a:6,b:12},
   {k:"bomba",t:"Bomba de dessoldar",q:"Lição 1.1.3",a:5,b:15},
   {k:"sucata1",t:"Placas de sucata de baixa tensão (router, box de TV)",q:"Lição 1.1.3 em diante",a:0,b:20},
   {k:"cravar",t:"Alicate de cravar open-barrel (tipo SN-28B) e terminais sortidos",q:"Lição 1.1.4",a:18,b:30},
   {k:"descarnador",t:"Descarnador de fios",q:"Lição 1.1.4",a:6,b:15},
   {k:"fio",t:"Fio multifilar 0,5 e 1,5 mm², manga termorretrátil, fichas banana e crocodilos",q:"Lição 1.1.4",a:10,b:18},
   {k:"dmm",t:"Multímetro true RMS com boa resolução em milivolts (ex.: Uni-T UT61E+, com pouca oferta na UE, ou Brymen BM235)",q:"Lição 1.2.1",a:70,b:125},
   {k:"pontas",t:"Pontas de prova finas e ganchos de teste",q:"Lição 1.2.2",a:8,b:15},
   {k:"fonte",t:"Fonte de bancada 30 V / 5 A com limite de corrente (ex.: Korad KA3005DS, ou Riden RD6006 mais a fonte que se compra à parte)",q:"Lição 1.2.3",a:80,b:160},
   {k:"autoradio",t:"Autorrádio de sucata",q:"Módulo 1.3 e capstone",a:5,b:15}
  ]},
 {n:2, t:"Reparação ao nível do componente", sem:13, folga:3,
  capstone:"Cinco reparações reais com diário completo, pelo menos uma de 230 V e uma que exija ar quente. Contam as que falharem, desde que o diagnóstico esteja fundamentado.",
  externa:"Antes do módulo 2.5 (tensão de rede) não trabalhes a 230 V só com o que aprendeste aqui. Procura uma formação presencial com prática em segurança elétrica: não encontrei oferta específica no CEFP de Viseu (Coimbrões), por isso pergunta diretamente (232 093 800) por UFCD de segurança em instalações elétricas. Em alternativa, pede a um eletricista certificado que te acompanhe nas primeiras sessões a 230 V. Opcional no módulo 2.1: o CEPRA tem cursos à distância de Multímetro e de Osciloscópio, úteis como segunda opinião sobre o que fizeste sozinho.",
  modules:[
   {id:"2.1",t:"Osciloscópio na prática",sem:2,projeto:"Caracterizar o ripple e o arranque de um conversor.",lessons:[
    L("2.1.1","Pontas, massa e compensação","Medir sem introduzir artefactos."),
    L("2.1.2","Trigger a sério","Capturar eventos únicos e intermitentes."),
    L("2.1.3","Medições de alimentação","Medir ripple, ruído e sequência de arranque."),
    L("2.1.4","Analisador lógico ou osciloscópio","Escolher o instrumento certo para cada pergunta.")]},
   {id:"2.2",t:"Alimentação em baixa tensão",sem:3,projeto:"Reparar ou reconstruir um conversor buck avariado.",lessons:[
    L("2.2.1","Reguladores lineares e LDO","Diagnosticar pelo sintoma térmico e pelo dropout."),
    L("2.2.2","Buck e boost","Ler as formas de onda no nó de comutação e reconhecer falhas."),
    L("2.2.3","Proteções de entrada","Perceber inversão de polaridade, TVS e fusíveis, antecâmara do load dump automóvel."),
    L("2.2.4","Condensadores","Medir ESR, reconhecer modos de falha e escolher substitutos.")]},
   {id:"2.3",t:"Método de diagnóstico e avarias típicas",sem:3,projeto:"Três equipamentos de 12 V ou USB reparados.",lessons:[
    L("2.3.1","Triagem","Aplicar a sequência inspeção visual, alimentações, clock, reset, sinais."),
    L("2.3.2","Curtos","Localizá-los por injeção de tensão, deteção térmica e medição em milivolts."),
    L("2.3.3","Semicondutores discretos","Testar MOSFETs, díodos e transístores dentro e fora do circuito."),
    L("2.3.4","Avarias intermitentes","Provocá-las com frio, calor, vibração e tensão marginal."),
    L("2.3.5","Quando parar","Decidir que uma reparação já não compensa.")]},
   {id:"2.4",t:"Retrabalho SMD avançado",sem:2,projeto:"Trocar um QFN e reparar uma pista cortada.",lessons:[
    L("2.4.1","Ar quente","Controlar perfis de temperatura, proteger a vizinhança e pré-aquecer."),
    L("2.4.2","QFN e pitch fino","Soldar e inspecionar juntas que não se veem."),
    L("2.4.3","Reparação de pistas e ilhas","Refazer ligações com fio fino e máscara UV."),
    L("2.4.4","Corrosão e líquidos","Limpar e recuperar placas molhadas, frequente em módulos automóveis.")]},
   {id:"2.5",t:"Tensão de rede e fontes comutadas",sem:3,projeto:"Fonte ATX ou de televisor reparada.",lessons:[
    L("2.5.1","Segurança a 230 V","Trabalhar com transformador de isolamento, descarregar condensadores e usar a regra de uma mão."),
    L("2.5.2","Anatomia de uma fonte off-line","Distinguir primário de secundário e saber onde nunca pôr a massa do osciloscópio."),
    L("2.5.3","Diagnóstico a frio","Encontrar a maioria das avarias sem ligar à rede."),
    L("2.5.4","Diagnóstico a quente","Medir com lâmpada em série e saber como se usa uma ponta diferencial.")]}
  ],
  material:[
   {k:"scope",t:"Osciloscópio digital de 4 canais, 70 MHz ou mais (ex.: Rigol DHO804, Siglent SDS1104X-E)",q:"Lição 2.1.1",a:420,b:520},
   {k:"la",t:"Analisador lógico de 8 canais, 24 MHz (usado com PulseView)",q:"Lição 2.1.4",a:8,b:15},
   {k:"carga",t:"Resistências de potência para servir de carga",q:"Módulo 2.2",a:10,b:25},
   {k:"esr",t:"Testador de componentes com medição de ESR",q:"Lição 2.2.4",a:12,b:30},
   {k:"conds",t:"Sortido de condensadores eletrolíticos low-ESR e cerâmicos",q:"Módulos 2.2 e 2.3",a:10,b:20},
   {k:"arquente",t:"Estação de ar quente",q:"Lição 2.4.1",a:45,b:140},
   {k:"kapton",t:"Fita Kapton, fio esmaltado de 0,1 mm, máscara UV e lanterna UV",q:"Módulo 2.4",a:12,b:20},
   {k:"micro",t:"Microscópio digital ou estéreo",q:"Lição 2.4.2",a:40,b:250,opt:1},
   {k:"termica",t:"Câmara térmica para telemóvel",q:"Lição 2.3.2",a:150,b:250,opt:1},
   {k:"isol",t:"Transformador de isolamento 230 V / 230 V, 300 VA (confirma que não é 2×115 V)",q:"Lição 2.5.1. Obrigatório antes de abrir qualquer fonte",a:50,b:160},
   {k:"lampada",t:"Suporte e lâmpadas incandescentes ou de halogéneo para ligar em série",q:"Lição 2.5.4",a:5,b:10},
   {k:"sucata2",t:"Equipamento avariado para reparar (routers, colunas, fontes ATX, monitores)",q:"Módulos 2.3 e 2.5",a:0,b:40}
  ]},
 {n:3, t:"Embebidos e protocolos", sem:12, folga:3,
  capstone:"Um «carro de bancada» com três nós CAN (sensor, atuador e painel), uma caixa de avarias controlada por software que introduz falhas ao acaso e um analisador Python teu. A caixa acompanha-te até ao fim do curso.",
  modules:[
   {id:"3.1",t:"Do Arduino ao C a sério",sem:3,projeto:"Gerador de sinais de sensores (cambota 60-2, PWM, tensão analógica).",lessons:[
    L("3.1.1","GPIO, timers e interrupções","Gerar e medir sinais com precisão temporal."),
    L("3.1.2","ADC e condicionamento de sinal","Ler sensores reais com divisores, filtros e proteção."),
    L("3.1.3","PWM e drivers","Comandar cargas com MOSFET low-side e díodo de roda livre."),
    L("3.1.4","Depuração","Usar debugger, analisador lógico e printf sem estragar o timing.")]},
   {id:"3.2",t:"UART, I2C e SPI",sem:3,projeto:"Sniffer e descodificador em Python.",lessons:[
    L("3.2.1","UART","Identificar baud rate e níveis num dispositivo desconhecido."),
    L("3.2.2","I2C","Capturar, descodificar e diagnosticar um barramento preso."),
    L("3.2.3","SPI","Identificar modos, falar com uma flash e interpretar capturas."),
    L("3.2.4","Portas de serviço","Encontrar UARTs de debug em equipamento comercial.")]},
   {id:"3.3",t:"Memórias e dumps",sem:2,projeto:"Ferramenta Python de leitura, comparação e regravação de EEPROM.",lessons:[
    L("3.3.1","EEPROMs 24Cxx, 93Cxx e 95xxx","Ler e escrever dentro e fora do circuito."),
    L("3.3.2","Análise de dumps","Comparar binários e localizar dados e checksums."),
    L("3.3.3","Clonagem e backup","Nunca tocar num módulo sem cópia verificada.")]},
   {id:"3.4",t:"CAN",sem:3,projeto:"Dois nós e python-can com avarias físicas provocadas.",lessons:[
    L("3.4.1","Camada física","Medir CAN-H e CAN-L, terminação e níveis no osciloscópio."),
    L("3.4.2","Tramas e arbitragem","Descodificar à mão a partir da forma de onda."),
    L("3.4.3","Erros e bus-off","Provocar e reconhecer cada tipo de falha."),
    L("3.4.4","python-can e DBC","Registar, filtrar, enviar e descodificar tramas."),
    L("3.4.5","ISO-TP","Transportar mensagens com mais de 8 bytes, base do diagnóstico.")]},
   {id:"3.5",t:"LIN e K-Line",sem:1,projeto:"Nó LIN mestre a comandar um atuador de sucata.",lessons:[
    L("3.5.1","LIN","Capturar e gerar tramas."),
    L("3.5.2","K-Line e KWP2000","Reconhecer o protocolo em módulos mais antigos.")]}
  ],
  material:[
   {k:"mcu",t:"Placa de microcontrolador (Raspberry Pi Pico e/ou STM32 Nucleo)",q:"Módulo 3.1",a:5,b:20},
   {k:"bread",t:"Breadboards, jumpers e sortido de resistências, condensadores e MOSFETs",q:"Módulo 3.1",a:15,b:25},
   {k:"sensi2c",t:"Sensores I2C e SPI baratos e uma flash W25Qxx",q:"Módulo 3.2",a:5,b:10},
   {k:"usbuart",t:"Adaptador USB–UART de 3,3 V e 5 V",q:"Lição 3.2.1",a:3,b:6},
   {k:"ch341",t:"Programador CH341A com pinça SOIC8",q:"Lição 3.3.1",a:8,b:12},
   {k:"eeproms",t:"EEPROMs 24C02/24C16, 93C56/93C66 e 95040/95160",q:"Lição 3.3.1",a:5,b:10},
   {k:"can",t:"Dois ou três módulos de transceiver CAN",q:"Módulo 3.4",a:6,b:12},
   {k:"canusb",t:"Adaptador USB–CAN com firmware candleLight ou slcan (tipo CANable 2.0)",q:"Lição 3.4.4",a:20,b:45},
   {k:"lin",t:"Transceiver LIN e um atuador LIN de desmantelador",q:"Módulo 3.5",a:10,b:25},
   {k:"reles",t:"Placa de relés de 8 canais para a caixa de avarias",q:"Capstone",a:6,b:12}
  ]},
 {n:4, t:"Eletricidade automóvel", sem:11, folga:2,
  capstone:"Ficha de referência elétrica do teu Golf: formas de onda boas dos sensores principais, quedas de tensão, consumo parasita e logs OBD, tudo num repositório teu.",
  externa:"Curso presencial de diagnóstico automóvel. Entra aqui porque já sabes medir e aproveitas a prática em vários carros com um formador a corrigir-te. O CEPRA não tem polo em Viseu: o mais perto é Pedrouços-Maia (cerca de 130 km), com «Introdução ao Diagnóstico» e redes multiplexadas presenciais; tem também cursos à distância (Eletricidade Básica, Multímetro, Osciloscópio). A ATEC (Matosinhos) tem «Sistemas e Diagnóstico» para ativos. No IEFP existem UFCD de veículos híbridos e elétricos, mas não encontrei oferta de eletricidade automóvel em Viseu. Vê datas e preços em cepra.pt e atec.pt.",
  modules:[
   {id:"4.1",t:"Segurança no carro e esquemas",sem:3,projeto:"Seguir três circuitos do Golf, do esquema até ao fio.",lessons:[
    L("4.1.1","Riscos no veículo","Conhecer os perigos da bateria, do SRS, das ventoinhas e do combustível."),
    L("4.1.2","Ler esquemas VAG","Interpretar o formato de pistas de corrente, os códigos de componentes e as massas."),
    L("4.1.3","Conectores e cablagem","Fazer back-probing, despinagem e reparação de fios ao padrão do fabricante."),
    L("4.1.4","Esquemas PSA, BMW e Renault","Ler os formatos de esquema das outras três marcas e saber onde arranjar a documentação.")]},
   {id:"4.2",t:"Bateria, carga, arranque e consumos",sem:2,projeto:"Medição do consumo parasita do Golf com registo.",lessons:[
    L("4.2.1","Queda de tensão em carga","Testar massas e positivos no arranque."),
    L("4.2.2","Alternador e gestão de carga","Analisar ripple e regulação comandada."),
    L("4.2.3","Consumo parasita","Medir sem acordar os módulos.")]},
   {id:"4.3",t:"Sensores",sem:3,projeto:"Biblioteca de formas de onda de referência do Golf.",lessons:[
    L("4.3.1","Temperatura e pressão","Validar NTCs e sensores de 5 V contra a curva esperada."),
    L("4.3.2","Cambota e cames","Distinguir Hall de indutivo e verificar a sincronização."),
    L("4.3.3","MAF, MAP e pressão de rail","Testar a plausibilidade com dados reais."),
    L("4.3.4","Sondas lambda e NOx","Perceber o princípio e o diagnóstico."),
    L("4.3.5","Sensores de motores a gasolina","Diagnosticar sensor de detonação, sonda lambda de banda estreita e larga, e pressão de combustível de baixa e alta.")]},
   {id:"4.4",t:"Atuadores e etapas de saída",sem:2,projeto:"Testar atuadores de sucata com o teu driver.",lessons:[
    L("4.4.1","Relés e cargas indutivas","Medir e interpretar a corrente com pinça."),
    L("4.4.2","Válvulas PWM (EGR, N75)","Testar o comando e a resposta."),
    L("4.4.3","Injetores common-rail","Perceber o comando. Só teoria e bancada segura: a alta pressão de combustível fere com gravidade."),
    L("4.4.4","Motores e pontes H","Diagnosticar borboletas e atuadores de turbo."),
    L("4.4.5","Ignição e injeção a gasolina","Ler o primário e o secundário de ignição (com a ponta certa) e o comando de injetores de gasolina.")]},
   {id:"4.5",t:"OBD-II e diagnóstico série",sem:1,projeto:"Logger OBD em Python com gráficos.",lessons:[
    L("4.5.1","Códigos de avaria e freeze frame","Usar o código como hipótese e não como veredicto."),
    L("4.5.2","Dados em tempo real","Usar blocos de medição com VCDS ou equivalente."),
    L("4.5.3","PIDs em Python","Registar e analisar uma viagem.")]}
  ],
  material:[
   {k:"backprobe",t:"Kit de agulhas de back-probing",q:"Lição 4.1.3",a:12,b:25},
   {k:"despinar",t:"Kit de despinagem de terminais",q:"Lição 4.1.3",a:10,b:20},
   {k:"esquemas",t:"Acesso a esquemas elétricos. O erWin da VW deixou de vender a particulares; alternativas: base de dados técnica por subscrição de uma oficina parceira, ou o acesso dado num curso presencial",q:"Lição 4.1.2. Preço a consultar",a:null,b:null},
   {k:"pinca",t:"Pinça amperimétrica DC com resolução de miliamperes",q:"Lição 4.2.3",a:40,b:60},
   {k:"atenuador",t:"Pontas e atenuador de osciloscópio adequados a automóvel",q:"Módulo 4.3",a:10,b:30},
   {k:"sens4",t:"Sensores e atuadores de desmantelador (MAP, NTC, sensor de cambota, N75, EGR)",q:"Módulos 4.3 e 4.4",a:20,b:50},
   {k:"pincaosc",t:"Pinça de corrente para osciloscópio, com saída BNC",q:"Lição 4.4.1",a:60,b:150},
   {k:"diag",t:"Interface de diagnóstico VAG (OBDeleven 3, 85–260 € conforme o pacote, ou VCDS HEX-V2, cerca de 290 €)",q:"Lição 4.5.2",a:85,b:300},
   {k:"elm",t:"Adaptador OBD-II fiável para usar com Python",q:"Lição 4.5.3",a:20,b:70},
   {k:"curso4",t:"Curso presencial de eletricidade ou diagnóstico automóvel",q:"Fim do nível. Preço a consultar",a:null,b:null}
  ]},
 {n:5, t:"Diagnóstico avançado e redes", sem:14, folga:3,
  capstone:"Simulador PQ35 com quadrante e mais um módulo real, um nó teu a fazer de ECU de motor e a caixa de avarias a introduzir falhas ao acaso, que diagnosticas contra relógio.",
  modules:[
   {id:"5.1",t:"Arquitetura de rede PQ35",sem:3,projeto:"Mapa de tramas do Golf identificadas por ti.",lessons:[
    L("5.1.1","Gateway e barramentos","Saber o que circula em cada CAN (motor, conforto, infotainment) e onde se acede."),
    L("5.1.2","Engenharia inversa de tramas","Isolar sinais por diferença com scripts."),
    L("5.1.3","Diagnóstico de rede","Localizar o nó ou o troço que derruba o barramento.")]},
   {id:"5.2",t:"Módulos em bancada",sem:3,projeto:"Quadrante de Golf a funcionar na mesa.",lessons:[
    L("5.2.1","Pinout e alimentação","Descobrir como ligar um módulo sem documentação oficial."),
    L("5.2.2","Acordar o módulo","Simular o terminal 15 e as tramas mínimas."),
    L("5.2.3","Simular o resto do carro","Enviar rotações, velocidade e avisos por script.")]},
   {id:"5.3",t:"UDS e KWP a fundo",sem:3,projeto:"Cliente de diagnóstico em Python.",lessons:[
    L("5.3.1","Serviços essenciais","Usar sessões, leitura de DTCs e leitura de dados."),
    L("5.3.2","TP2.0 e ISO-TP","Dominar as particularidades VAG e comparar com PSA, BMW e Renault."),
    L("5.3.3","Security access","Perceber o conceito, os limites legais e os limites éticos."),
    L("5.3.4","Diagnóstico noutras marcas","Ligar a um PSA, BMW e Renault: protocolos, ferramentas próprias de cada marca e o que um interface multimarca consegue fazer.")]},
   {id:"5.4",t:"Gestão de motor diesel common-rail",sem:3,projeto:"Diagnóstico completo de uma avaria simulada.",lessons:[
    L("5.4.1","Estratégia EDC17","Perceber o controlo de binário, rail, ar e pós-tratamento."),
    L("5.4.2","Osciloscópio no motor","Relacionar cambota com cames, corrente de injetores e compressão relativa."),
    L("5.4.3","Do sintoma à causa","Resolver casos de estudo com dados reais.")]},
   {id:"5.5",t:"Gestão de motor a gasolina",sem:2,projeto:"Diagnóstico de uma falha de ignição ou de mistura num motor TSI/TFSI (dados reais ou de um colega).",lessons:[
    L("5.5.1","Estratégia de um motor de injeção direta","Perceber controlo de carga, lambda em malha fechada, avanço e detonação num TSI/TFSI."),
    L("5.5.2","Trims de combustível e falhas de ignição","Usar os trims e os contadores de falhas para separar ar, combustível e ignição."),
    L("5.5.3","Diesel e gasolina lado a lado","Comparar as duas estratégias para aplicares o mesmo método a qualquer motor.")]}
  ],
  material:[
   {k:"canusb2",t:"Segundo adaptador USB–CAN, para dois barramentos em simultâneo",q:"Módulo 5.1",a:15,b:35},
   {k:"quadrante",t:"Quadrante de Golf VI (PQ35) de desmantelador, com a ficha",q:"Módulo 5.2",a:25,b:70},
   {k:"fichas",t:"Fichas ou pontas de cablagem cortadas no desmantelador",q:"Módulo 5.2",a:5,b:15},
   {k:"obdf",t:"Ficha OBD fêmea e cablagem para bancada",q:"Módulo 5.3",a:5,b:15},
   {k:"multimarca",t:"Interface de diagnóstico multimarca (para PSA, BMW e Renault)",q:"Lição 5.3.4. Escolhe só depois de saberes o que precisas",a:100,b:400,opt:1},
   {k:"pontaign",t:"Ponta capacitiva ou de alta tensão para secundário de ignição",q:"Lição 4.4.5",a:30,b:80,opt:1},
   {k:"modulo2",t:"Segundo módulo PQ35 (conforto ou gateway), com as fichas",q:"Capstone",a:20,b:60}
  ]},
 {n:6, t:"Especialização: ECUs e módulos", sem:18, folga:4,
  capstone:"Compras um módulo vendido como avariado (ECU ou ABS de um VAG) e fazes o ciclo completo: receção, diagnóstico, reparação, validação em bancada e relatório técnico ao nível de entregar a um cliente.",
  externa:"HP Academy (online) para gestão de motor: o curso de EFI Tuning começa nos 199 USD, com descontos frequentes; só nesta fase tens base para o aproveitar. Para híbridos e elétricos, formação em alta tensão antes de qualquer contacto: o CEPRA tem «Veículos Híbridos e Elétricos» por níveis (nível 1 à distância, níveis 1+2 e 3 presenciais na Maia) e a ATEC tem um curso para ativos. Não encontrei uma qualificação legal portuguesa específica; na prática segue-se o modelo alemão de níveis (DGUV 209-093) e a norma EN 50110. Pergunta a quem te contratar que nível exige.",
  modules:[
   {id:"6.1",t:"Anatomia de uma ECU",sem:3,projeto:"Desmontagem documentada de uma EDC16 ou EDC17 de desmantelador.",lessons:[
    L("6.1.1","Abrir sem destruir","Lidar com caixas coladas, gel e verniz de proteção."),
    L("6.1.2","Blocos funcionais","Identificar alimentação, microcontrolador, drivers e ASICs."),
    L("6.1.3","Bancada de teste","Alimentar e comunicar com a ECU fora do carro.")]},
   {id:"6.2",t:"Avarias típicas por tipo de módulo",sem:4,projeto:"Dois módulos avariados diagnosticados.",lessons:[
    L("6.2.1","ECUs de motor","Diagnosticar drivers de injetores, alimentação de 5 V dos sensores e danos por água."),
    L("6.2.2","ABS/ESP","Diagnosticar juntas, fios de ligação internos e sensores de pressão."),
    L("6.2.3","Quadrantes e BCM","Diagnosticar alimentação, ecrãs e drivers de cargas."),
    L("6.2.4","Validação pós-reparação","Provar em bancada que o módulo está bom.")]},
   {id:"6.3",t:"Leitura, escrita e clonagem",sem:4,projeto:"Clonar um módulo para outro igual.",lessons:[
    L("6.3.1","Métodos de acesso","Escolher entre OBD, bench, boot, BDM e JTAG."),
    L("6.3.2","Imobilizador e codificação","Perceber porque um módulo usado não funciona logo noutro carro."),
    L("6.3.3","Limites legais","Manipular quilometragem e remover sistemas de emissões é ilegal e fica fora do curso.")]},
   {id:"6.4",t:"Gestão de motor e calibração",sem:4,projeto:"ECU open-source (Speeduino ou rusEFI) a gerir um motor simulado.",lessons:[
    L("6.4.1","Mapas e estratégias","Ler e interpretar uma calibração."),
    L("6.4.2","ECU open-source em bancada","Configurar tudo, do sensor ao injetor."),
    L("6.4.3","Checksums e integridade","Perceber o que acontece quando se altera um binário.")]},
   {id:"6.5",t:"Híbridos e elétricos (só teoria)",sem:1,projeto:"Sem projeto prático. Nunca tocas em alta tensão automóvel sem formação certificada.",lessons:[
    L("6.5.1","Arquitetura de alta tensão","Perceber bateria, inversor, isolamento e interlock."),
    L("6.5.2","Certificação","Saber que formação é exigida antes de qualquer trabalho em alta tensão.")]},
   {id:"6.6",t:"Do hobby ao negócio",sem:2,projeto:"Plano de negócio de uma página, ficha de receção, modelo de orçamento e de relatório, e tabela de preços testada em três casos reais.",lessons:[
    L("6.6.1","Enquadramento legal e fiscal","Abrir atividade nas Finanças (CAE de reparação, regime simplificado, isenção do art. 53.º do IVA até 15 000 €) e perceber o que muda ao passar esse limite."),
    L("6.6.2","Receção, orçamento e garantia","Receber um módulo com registo do estado, fotografias e autorização escrita; dar garantia por escrito sobre o trabalho feito."),
    L("6.6.3","Limites legais e éticos","Recusar manipulação de conta-quilómetros (crime de burla ou falsificação) e remoção de FAP, EGR ou AdBlue (ilegal em via pública e motivo de reprovação na inspeção)."),
    L("6.6.4","Preço, tempo e quando recusar","Calcular o preço a partir do teu tempo real medido no diário, e saber recusar trabalhos fora da tua competência."),
    L("6.6.5","Portefólio e primeiros clientes","Usar o diário e o repositório como prova de competência e começar por oficinas que precisam de reparação de módulos.")]}
  ],
  material:[
   {k:"ecus",t:"Duas ECUs de motor de desmantelador (uma EDC16 e uma EDC17)",q:"Módulo 6.1",a:40,b:120},
   {k:"preaq",t:"Pré-aquecedor de placas",q:"Módulo 6.1",a:40,b:100},
   {k:"abs",t:"Módulo ABS/ESP avariado",q:"Lição 6.2.2",a:20,b:60},
   {k:"micro6",t:"Microscópio estéreo, se ainda não tiveres",q:"Módulo 6.2",a:150,b:350},
   {k:"leitura",t:"Ferramenta de leitura e escrita de ECUs (bench/boot)",q:"Módulo 6.3. De centenas a milhares de euros; decide-se nessa altura",a:null,b:null},
   {k:"speeduino",t:"ECU open-source (Speeduino ou rusEFI)",q:"Lição 6.4.2",a:100,b:250},
   {k:"hpa",t:"Curso online de gestão de motor",q:"Módulo 6.4. Preço a consultar",a:null,b:null},
   {k:"hv",t:"Formação certificada em alta tensão",q:"Só se seguires para híbridos e elétricos. Preço a consultar",a:null,b:null}
  ]}
];


/* Módulos escritos noutros ficheiros substituem os títulos provisórios. */
(function(){
  if(typeof M12!=="undefined") COURSE[1].modules[1]=M12;
  if(typeof M13!=="undefined") COURSE[1].modules[2]=M13;
  if(typeof CAP1!=="undefined") COURSE[1].capDetail=CAP1;
})();
