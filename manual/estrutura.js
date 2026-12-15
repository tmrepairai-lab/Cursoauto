"use strict";
/* Estrutura do manual: níveis → módulos → lições [id, título, o que fica a saber]. */
var ESTRUTURA = [
 {n:0, t:"Segurança e método", desc:"Os riscos de uma bancada de eletrónica e de um automóvel, a bancada antiestática e a forma de pensar um diagnóstico.", modulos:[
  {id:"0", t:"Segurança, bancada e método", licoes:[
   ["0.1","Mapa de riscos","O que te pode ferir em eletrónica e no automóvel: rede, condensadores, baterias de lítio, airbags, alta tensão, combustível."],
   ["0.2","ESD e organização da bancada","Descarga eletrostática, a bancada antiestática e a desmontagem documentada."],
   ["0.3","Registar um diagnóstico","Sintoma, hipótese, medição e conclusão: o formato que torna um diagnóstico reproduzível."],
   ["0.4","Como aprender bancada","Prática deliberada, repetição espaçada e porque reler não ensina."]]}]},
 {n:1, t:"Fundações de bancada", desc:"Soldar, dessoldar, medir com multímetro e fonte, e ler placas reais.", modulos:[
  {id:"1.1", t:"Soldadura e retrabalho", licoes:[
   ["1.1.1","A junta through-hole","Física da molhagem, temperatura, massa térmica e o aspeto de uma junta boa e de uma má."],
   ["1.1.2","SMD: passivos e SOIC","Fluxo, tensão superficial, soldadura por arrasto e encapsulamentos comuns."],
   ["1.1.3","Dessoldar sem destruir","Ilhas, vias, malha, bomba, ar quente básico e quando cortar o componente."],
   ["1.1.4","Fios, conectores e terminais","Cravação, soldadura, fadiga por vibração e os terminais automóveis."]]},
  {id:"1.2", t:"Multímetro e fonte como instrumentos de diagnóstico", licoes:[
   ["1.2.1","O que o multímetro mente","Impedância de entrada, tensão de carga, true RMS, resolução contra exatidão, categorias CAT."],
   ["1.2.2","Medir em circuito","Modo díodo, continuidade e resistência com componentes montados e caminhos paralelos."],
   ["1.2.3","Fonte com limite de corrente","Ligar uma placa desconhecida, ler o consumo como sintoma e injetar corrente."],
   ["1.2.4","Queda de tensão","Localizar curtos e más ligações em milivolts: a técnica que mais vais usar no carro."]]},
  {id:"1.3", t:"Ler placas reais", licoes:[
   ["1.3.1","Identificar componentes","Códigos SMD, encapsulamentos, marcações e como chegar ao datasheet certo."],
   ["1.3.2","Ler um datasheet depressa","O que interessa ao diagnóstico: pinout, máximos absolutos, aplicação típica, tensões de pino."],
   ["1.3.3","Da placa ao esquema","Levantar o esquema de um bloco de circuito por inspeção e medição."],
   ["1.3.4","Árvore de alimentação","Mapear tensões, reguladores, enables e sequência de arranque de uma placa."]]}]},
 {n:2, t:"Reparação ao nível do componente", desc:"Osciloscópio, fontes de alimentação lineares e comutadas, método de diagnóstico, retrabalho avançado e 230 V.", modulos:[
  {id:"2.1", t:"Osciloscópio na prática", licoes:[
   ["2.1.1","Pontas, massa e compensação","Medir sem introduzir artefactos: atenuação, largura de banda, laço de massa."],
   ["2.1.2","Trigger a sério","Capturar eventos únicos e intermitentes: flanco, largura, runt, timeout, memória segmentada."],
   ["2.1.3","Medições de alimentação","Ripple, ruído, transitórios e sequência de arranque."],
   ["2.1.4","Analisador lógico ou osciloscópio","Que pergunta responde cada instrumento e como os combinar."]]},
  {id:"2.2", t:"Alimentação em baixa tensão", licoes:[
   ["2.2.1","Reguladores lineares e LDO","Dropout, dissipação, estabilidade e como falham."],
   ["2.2.2","Buck e boost","O nó de comutação, o indutor, o controlador e as falhas típicas."],
   ["2.2.3","Proteções de entrada","Inversão de polaridade, TVS, fusíveis, load dump e ISO 7637/16750."],
   ["2.2.4","Condensadores","ESR, envelhecimento, cerâmicos que racham, escolha de substitutos."]]},
  {id:"2.3", t:"Método de diagnóstico e avarias típicas", licoes:[
   ["2.3.1","Triagem","Inspeção visual, alimentações, clock, reset, sinais: a ordem que poupa horas."],
   ["2.3.2","Curtos","Injeção de tensão, deteção térmica e medição em milivolts."],
   ["2.3.3","Semicondutores discretos","MOSFETs, díodos, transístores e IGBTs dentro e fora do circuito."],
   ["2.3.4","Avarias intermitentes","Frio, calor, vibração e tensão marginal para provocar a falha."],
   ["2.3.5","Quando parar","Custo, risco e peças: decidir que uma reparação já não compensa."]]},
  {id:"2.4", t:"Retrabalho SMD avançado", licoes:[
   ["2.4.1","Ar quente","Perfis de temperatura, bicos, proteção da vizinhança e pré-aquecimento."],
   ["2.4.2","QFN, QFP e pitch fino","Soldar e inspecionar juntas escondidas; noções de BGA e reballing."],
   ["2.4.3","Reparação de pistas e ilhas","Fio fino, máscara UV, ilhas de substituição e vias."],
   ["2.4.4","Corrosão e líquidos","Limpeza, banho de ultrassons, migração eletroquímica: frequente em módulos automóveis."]]},
  {id:"2.5", t:"Tensão de rede e fontes comutadas", licoes:[
   ["2.5.1","Segurança a 230 V","Transformador de isolamento, descarga de condensadores, regra de uma mão."],
   ["2.5.2","Anatomia de uma fonte off-line","Retificação, PFC, controlador, transformador, optoacoplador e secundário."],
   ["2.5.3","Diagnóstico a frio","Encontrar a maioria das avarias sem ligar à rede."],
   ["2.5.4","Diagnóstico a quente","Lâmpada em série, variac, ponta diferencial e onde nunca pôr a massa do osciloscópio."]]}]},
 {n:3, t:"Embebidos e protocolos", desc:"Microcontroladores, barramentos série, memórias e as redes do automóvel: CAN, LIN e K-Line.", modulos:[
  {id:"3.1", t:"Microcontroladores na prática", licoes:[
   ["3.1.1","GPIO, timers e interrupções","Gerar e medir sinais com precisão temporal."],
   ["3.1.2","ADC e condicionamento de sinal","Divisores, filtros e proteção de entradas de sensores."],
   ["3.1.3","PWM e drivers","MOSFET low-side e high-side, díodo de roda livre, drivers inteligentes."],
   ["3.1.4","Depuração","Debugger, analisador lógico e instrumentação sem estragar o timing."]]},
  {id:"3.2", t:"UART, I2C e SPI", licoes:[
   ["3.2.1","UART","Baud rate, níveis lógicos e como identificar uma porta desconhecida."],
   ["3.2.2","I2C","Endereços, ACK, clock stretching e barramentos presos."],
   ["3.2.3","SPI","Modos, chip select, flash série e leitura de capturas."],
   ["3.2.4","Portas de serviço","UARTs de debug, JTAG e SWD em equipamento comercial."]]},
  {id:"3.3", t:"Memórias e dumps", licoes:[
   ["3.3.1","EEPROMs 24Cxx, 93Cxx e 95xxx","Protocolos, organização e leitura dentro e fora do circuito."],
   ["3.3.2","Análise de dumps","Comparar binários, localizar dados, checksums e redundância."],
   ["3.3.3","Clonagem e backup","A regra: nunca tocar num módulo sem cópia verificada."]]},
  {id:"3.4", t:"CAN", licoes:[
   ["3.4.1","Camada física","CAN-H, CAN-L, terminação, níveis, CAN de baixa velocidade tolerante a falhas."],
   ["3.4.2","Tramas e arbitragem","Identificadores, bit stuffing, CRC e ACK na forma de onda."],
   ["3.4.3","Erros e bus-off","Contadores de erro, estados do nó e o que cada falha física provoca."],
   ["3.4.4","python-can e DBC","Registar, filtrar, enviar e descodificar tramas."],
   ["3.4.5","ISO-TP","Mensagens de mais de 8 bytes: a base do diagnóstico moderno."]]},
  {id:"3.5", t:"LIN e K-Line", licoes:[
   ["3.5.1","LIN","Mestre e escravos, tramas, checksum e os atuadores LIN."],
   ["3.5.2","K-Line e KWP2000","Inicialização, temporizações e módulos mais antigos."]]}]},
 {n:4, t:"Eletricidade automóvel", desc:"Segurança no veículo, esquemas, bateria e carga, sensores, atuadores e diagnóstico OBD.", modulos:[
  {id:"4.1", t:"Segurança no carro e esquemas", licoes:[
   ["4.1.1","Riscos no veículo","Bateria, SRS, ventoinhas, combustível, alta pressão e gestão de energia ao desligar a bateria."],
   ["4.1.2","Ler esquemas VAG","Pistas de corrente, códigos de componentes, massas e pontos de ligação."],
   ["4.1.3","Conectores e cablagem","Back-probing, despinagem, reparação ao padrão do fabricante."],
   ["4.1.4","Esquemas PSA, BMW e Renault","Formatos de esquema das outras marcas e onde arranjar documentação."]]},
  {id:"4.2", t:"Bateria, carga, arranque e consumos", licoes:[
   ["4.2.1","Bateria e queda de tensão em carga","Testar baterias, massas e positivos no arranque."],
   ["4.2.2","Alternador e gestão de carga","Regulador, comando LIN/BSS, ripple e sensor de bateria."],
   ["4.2.3","Consumo parasita","Medir sem acordar os módulos e encontrar quem não adormece."]]},
  {id:"4.3", t:"Sensores", licoes:[
   ["4.3.1","Temperatura e pressão","NTC, sensores piezorresistivos de 5 V e a curva esperada."],
   ["4.3.2","Cambota e cames","Hall, indutivo e magnetorresistivo; roda 60-2 e sincronização."],
   ["4.3.3","MAF, MAP e pressão de rail","Princípios, sinais e testes de plausibilidade."],
   ["4.3.4","Sondas lambda e NOx","Banda larga, banda estreita, sensor de NOx e o seu diagnóstico."],
   ["4.3.5","Sensores de motores a gasolina","Detonação, pressão de combustível de baixa e alta, posição do pedal e da borboleta."]]},
  {id:"4.4", t:"Atuadores e etapas de saída", licoes:[
   ["4.4.1","Relés e cargas indutivas","Corrente com pinça, picos de abertura e supressão."],
   ["4.4.2","Válvulas PWM","EGR, N75, reguladores de pressão: comando e resposta."],
   ["4.4.3","Injetores common-rail","Solenoide e piezo, perfis de corrente e segurança com alta pressão."],
   ["4.4.4","Motores e pontes H","Borboletas, atuadores de turbo e válvulas de recirculação."],
   ["4.4.5","Ignição e injeção a gasolina","Primário e secundário de ignição, injetores de gasolina e injeção direta."]]},
  {id:"4.5", t:"OBD e diagnóstico série", licoes:[
   ["4.5.1","Códigos de avaria e freeze frame","O código como hipótese e não como veredicto."],
   ["4.5.2","Dados em tempo real","Blocos de medição, valores esperados e testes de atuadores."],
   ["4.5.3","PIDs em Python","Registar e analisar uma viagem."]]}]},
 {n:5, t:"Diagnóstico avançado e redes", desc:"Arquitetura de rede, módulos em bancada, protocolos de diagnóstico e gestão de motor diesel e gasolina.", modulos:[
  {id:"5.1", t:"Arquitetura de rede", licoes:[
   ["5.1.1","Gateway e barramentos","CAN de motor, conforto e infotainment no PQ35 e nas outras marcas."],
   ["5.1.2","Engenharia inversa de tramas","Isolar sinais por diferença."],
   ["5.1.3","Diagnóstico de rede","Localizar o nó ou o troço que derruba o barramento."]]},
  {id:"5.2", t:"Módulos em bancada", licoes:[
   ["5.2.1","Pinout e alimentação","Ligar um módulo sem documentação oficial."],
   ["5.2.2","Acordar o módulo","Terminal 15, tramas mínimas e wake-up."],
   ["5.2.3","Simular o resto do carro","Rotações, velocidade e avisos por script."]]},
  {id:"5.3", t:"UDS e KWP a fundo", licoes:[
   ["5.3.1","Serviços essenciais","Sessões, DTCs, leitura de dados por identificador e rotinas."],
   ["5.3.2","TP2.0 e ISO-TP","As particularidades VAG e as das outras marcas."],
   ["5.3.3","Security access","O conceito, os limites legais e os éticos."],
   ["5.3.4","Diagnóstico noutras marcas","PSA, BMW e Renault: protocolos, ferramentas de marca e interfaces multimarca."]]},
  {id:"5.4", t:"Gestão de motor diesel common-rail", licoes:[
   ["5.4.1","Estratégia EDC17","Binário, rail, ar, EGR e pós-tratamento."],
   ["5.4.2","Osciloscópio no motor","Cambota contra cames, corrente de injetores, compressão relativa."],
   ["5.4.3","Do sintoma à causa","Casos típicos do 2.0 TDI e de outros diesel."]]},
  {id:"5.5", t:"Gestão de motor a gasolina", licoes:[
   ["5.5.1","Estratégia de injeção direta","Carga, lambda em malha fechada, avanço e detonação num TSI/TFSI."],
   ["5.5.2","Trims e falhas de ignição","Separar ar, combustível e ignição com os dados."],
   ["5.5.3","Diesel e gasolina lado a lado","O mesmo método aplicado a qualquer motor."]]}]},
 {n:6, t:"Reparação de módulos automóveis", desc:"A especialização: abrir, diagnosticar, reparar e validar ECUs, ABS, quadrantes, BCM, mecatrónicas e outros módulos, com os limites legais e o caminho para um negócio.", modulos:[
  {id:"6.1", t:"Anatomia de um módulo automóvel", licoes:[
   ["6.1.1","Abrir sem destruir","Caixas coladas e cravadas, gel, verniz de proteção e como voltar a fechar."],
   ["6.1.2","Blocos funcionais de uma ECU","Alimentação, microcontrolador, ASICs, drivers e condicionamento de entradas."],
   ["6.1.3","Eletrónica de grau automóvel","AEC-Q100/Q200, substratos, cerâmicas, híbridos, fios de ligação e porque falham."],
   ["6.1.4","Bancada de teste para módulos","Alimentar, simular sensores e cargas e comunicar com um módulo fora do carro."],
   ["6.1.5","BGA em módulos: reflow e reballing","Quando um BGA de uma ECU ou quadrante se solta, o que se pode recuperar e o que não compensa."]]},
  {id:"6.2", t:"Reparação de ECUs de motor", licoes:[
   ["6.2.1","Alimentação e reguladores da ECU","Reguladores de sistema (TLE, L9xxx), watchdog, reset e a falha «sem comunicação»."],
   ["6.2.2","Drivers de injetores e etapas de potência","Boost de injeção, drivers de válvulas, falhas de etapa de saída e substituição."],
   ["6.2.3","Alimentações de sensores e entradas","Os 5 V de referência, proteções, entradas de cambota e as avarias em cadeia."],
   ["6.2.4","Água, corrosão e danos térmicos","Diagnóstico e recuperação de ECUs alagadas ou sobreaquecidas."],
   ["6.2.5","Casos Bosch, Siemens/Continental e Delphi","EDC16, EDC17, MED17, SIMOS, SID: avarias conhecidas e onde olhar."],
   ["6.2.6","Casos Siemens SID, Magneti Marelli, Delphi DCM3 e Denso","SID803/SID807, Marelli MJD/IAW, Delphi DCM3.x e Denso: as ECUs mais comuns no mercado português fora da Bosch."],
   ["6.2.7","Recuperar pistas e etapas queimadas","Reconstruir pistas, vias e pads de etapas de potência queimadas, com o antes e o depois."],
   ["6.2.8","Validação pós-reparação","Provar em bancada e no carro que a ECU está boa."]]},
  {id:"6.3", t:"ABS e ESP", licoes:[
   ["6.3.1","Arquitetura do módulo ABS/ESP","Grupo hidráulico, bobinas de válvulas, motor da bomba e eletrónica."],
   ["6.3.2","Avarias de ligação interna","Fios de ligação, juntas das bobinas e do motor, fissuras no substrato."],
   ["6.3.3","Sensores de rotação e de pressão","Sensores ativos, passivos, pressão do travão e as falhas que imitam o módulo."],
   ["6.3.4","Casos Bosch, ATE/Continental e TRW","MK60, MK70, Bosch 8/9: avarias típicas e codificação depois da reparação."]]},
  {id:"6.4", t:"Quadrantes, BCM e módulos de conforto", licoes:[
   ["6.4.1","Quadrantes de instrumentos","Alimentação, ecrãs LCD e TFT, motores de ponteiro, iluminação e EEPROM."],
   ["6.4.2","BCM e módulos de conforto","Drivers de cargas, relés internos, entradas e a perda de configuração."],
   ["6.4.3","Avarias clássicas por marca","VAG, PSA BSI, BMW FRM e Renault UCH: o que se repete na bancada."],
   ["6.4.4","Iluminação: módulos LED e balastros de xénon","Drivers de LED, módulos de faróis e a alta tensão de ignição do xénon."]]},
  {id:"6.5", t:"Mecatrónicas, atuadores e outros módulos", licoes:[
   ["6.5.1","Caixas automáticas e mecatrónica DSG","TCU, sensores internos, a mecatrónica DQ200 e os limites da reparação."],
   ["6.5.2","Borboletas, atuadores de turbo e EGR eletrónicas","Sensores de posição, motores, engrenagens e calibração depois da reparação."],
   ["6.5.3","Controladores de motores BLDC","Ventiladores, bombas de água e de combustível, direção assistida elétrica."],
   ["6.5.4","Airbag e sistemas de segurança","Só teoria: arquitetura, crash data, riscos e o que não se repara."],
   ["6.5.5","Infotainment, rádios e navegação","Alimentação, amplificadores, ecrãs, leitores e códigos de rádio."],
   ["6.5.6","Unidades de comando das velas de incandescência","Relés e módulos de pré-aquecimento dos diesel: diagnóstico, comunicação e reparação."]]},
  {id:"6.6", t:"Leitura, escrita e clonagem", licoes:[
   ["6.6.1","Métodos de acesso","OBD, bench, boot, BDM, JTAG e leitura direta de memória."],
   ["6.6.2","Imobilizador e codificação","Porque um módulo usado não funciona logo noutro carro e o que é legítimo fazer."],
   ["6.6.3","Substituir e clonar módulos","Transferir dados entre módulos iguais com cópias verificadas."],
   ["6.6.4","Limites legais","Conta-quilómetros e sistemas de emissões: o que é crime ou ilegal e fica fora."]]},
  {id:"6.7", t:"Gestão de motor e calibração", licoes:[
   ["6.7.1","Mapas e estratégias","Ler e interpretar uma calibração."],
   ["6.7.2","ECU open-source em bancada","Speeduino e rusEFI: do sensor ao injetor."],
   ["6.7.3","Checksums e integridade","O que acontece quando se altera um binário."]]},
  {id:"6.8", t:"Híbridos e elétricos (só teoria)", licoes:[
   ["6.8.1","Arquitetura de alta tensão","Bateria, inversor, isolamento, interlock e procedimento de desconsignação."],
   ["6.8.2","Certificação","Que formação é exigida antes de qualquer trabalho em alta tensão."]]},
  {id:"6.9", t:"Do hobby ao negócio", licoes:[
   ["6.9.1","Enquadramento legal e fiscal","Abrir atividade, CAE, regime simplificado e isenção do art. 53.º do IVA."],
   ["6.9.2","Receção, orçamento e garantia","Receber um módulo, registar o estado, orçamentar e garantir o trabalho."],
   ["6.9.3","Limites legais e éticos","O que recusar e porquê."],
   ["6.9.4","Preço, tempo e quando recusar","Calcular preços a partir do tempo real e recusar trabalhos fora da competência."],
   ["6.9.5","Portefólio e primeiros clientes","Mostrar competência e começar por oficinas."]]},
  {id:"6.10", t:"Referência de bancada", licoes:[
   ["6.10.1","Integrados de ECU: função, família e substituto","Tabela de ASICs e drivers (Bosch 30xxx, CJ9xx, ST L9xxx, Infineon TLE) com a função, onde aparecem e como se substituem."],
   ["6.10.2","Ferramentas e métodos por família de ECU","Que método de leitura (OBD, bench, boot, BDM) e que ferramentas se usam para cada família de ECU."]]}]}
];
