"use strict";
/* ============ DIAGRAMAS ============ */
var AH='<defs><marker id="ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="g-ah"/></marker></defs>';
function R(x,y,w,h,c,rx){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(rx==null?4:rx)+'" class="'+c+'"/>';}
function T(x,y,s,a,c){return '<text x="'+x+'" y="'+y+'" text-anchor="'+(a||"middle")+'" class="'+(c||"g-t")+'">'+esc(s)+'</text>';}
function A(pts,noHead){return '<polyline points="'+pts+'" class="g-l"'+(noHead?'':' marker-end="url(#ah)"')+'/>';}
function SVG(w,h,label,inner){return '<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+esc(label)+'">'+AH+inner+'</svg>';}
var FIGS = {
 "0.1":{cap:"Escala logarítmica de tensões. Acima de 60 V DC entra-se em tensão perigosa; a rede e os condensadores das fontes ficam muito acima.", draw:function(){
   var X=function(v){return Math.round(40+560*Math.log(v)/Math.LN10/3);}, s="";
   s+=R(40,70,X(60)-40,20,"g-ok",0)+R(X(60),70,600-X(60),20,"g-crit",0);
   [[5,"5 V USB"],[48,"48 V híbrido suave"],[325,"325 V condensador"]].forEach(function(p){ s+=A(X(p[0])+",52 "+X(p[0])+",68",1)+T(X(p[0]),44,p[1]); });
   [[12,"12 V carro"],[60,"60 V limiar DC"],[230,"230 V rede"]].forEach(function(p){ s+=A(X(p[0])+",92 "+X(p[0])+",108",1)+T(X(p[0]),122,p[1]); });
   s+=A(X(400)+",92 "+X(400)+",140 "+X(800)+",140 "+X(800)+",92",1)+T((X(400)+X(800))/2,158,"400–800 V tração");
   s+=T(40,20,"BAIXA TENSÃO","start","g-tm")+T(600,20,"TENSÃO PERIGOSA","end","g-tm");
   return SVG(640,170,this.cap,s);
 }},
 "0.2":{cap:"A mesa dividida em três zonas. O tapete e a pulseira ligam ao mesmo ponto de terra, através de 1 MΩ.", draw:function(){
   var s=R(20,20,600,130,"g-f",6);
   s+=R(32,32,180,106,"g-f")+T(122,56,"Desmontagem")+T(122,74,"parafusos e fotos","middle","g-tm");
   s+=R(224,32,192,106,"g-acc")+T(320,56,"Medição e trabalho")+R(250,84,140,40,"g-ok")+T(320,108,"tapete");
   s+=R(428,32,180,106,"g-warn")+T(518,56,"Zona quente")+T(518,74,"ferro e ar quente","middle","g-tm");
   s+=A("320,124 320,176 420,176",1)+R(420,164,60,24,"g-f")+T(450,181,"1 MΩ")+A("480,176 560,176",1);
   s+=A("560,166 560,186",1)+A("566,170 566,182",1)+A("572,173 572,179",1)+T(560,206,"terra")+T(250,181,"pulseira","middle","g-tm");
   return SVG(640,216,this.cap,s);
 }},
 "0.3":{cap:"O ciclo de diagnóstico. O valor esperado escreve-se antes de medir; uma hipótese refutada devolve-te à lista.", draw:function(){
   var L=["Sintoma","Hipóteses","Valor esperado","Medição","Conclusão"], s="";
   L.forEach(function(t,i){ var x=10+i*128; s+=R(x,20,108,44,i===2?"g-acc":"g-f")+T(x+54,47,t); if(i<4) s+=A((x+108)+",42 "+(x+126)+",42"); });
   s+=A("576,64 576,108 192,108 192,66")+T(384,128,"hipótese refutada: passa à seguinte","middle","g-tm");
   return SVG(640,140,this.cap,s);
 }},
 "0.4":{cap:"A semana tipo: quatro noites de duas horas e um bloco longo ao sábado.", draw:function(){
   var B=[["Noite 1","Lição nova",100],["Noite 2","Exercício",100],["Noite 3","Exercício",100],["Noite 4","Verificação",100],["Sábado","Projeto e plano",188]], x=10, s="";
   B.forEach(function(b,i){ s+=R(x,20,b[2],64,i===4?"g-acc":"g-f")+T(x+b[2]/2,44,b[0],"middle","g-tm")+T(x+b[2]/2,66,b[1]); s+=T(x+b[2]/2,104,i===4?"7 h":"2 h","middle","g-tm"); x+=b[2]+8; });
   return SVG(640,116,this.cap,s);
 }},
 "1.1.1":{cap:"Corte de três juntas. A boa tem filete côncavo e deixa ver o terminal; a fria é uma bola pousada na ilha; o excesso esconde se houve molhagem.", draw:function(){
   var s="", P=[[110,"Boa","filete côncavo"],[320,"Fria","bola, não molha"],[530,"Excesso","esconde a molhagem"]];
   P.forEach(function(p,i){ var c=p[0];
     s+=R(c-90,130,180,22,"g-f",2)+R(c-34,124,68,6,"g-metal",0);
     if(i===0) s+='<path d="M'+(c-32)+',124 Q'+(c-8)+',118 '+(c-5)+',72 L'+(c+5)+',72 Q'+(c+8)+',118 '+(c+32)+',124 Z" class="g-ok"/>'+R(c-5,40,10,130,"g-metal",0);
     if(i===1) s+=R(c-5,40,10,130,"g-metal",0)+'<ellipse cx="'+(c+14)+'" cy="108" rx="20" ry="16" class="g-crit"/>';
     if(i===2) s+=R(c-5,40,10,130,"g-metal",0)+'<path d="M'+(c-34)+',124 Q'+(c-44)+',62 '+c+',58 Q'+(c+44)+',62 '+(c+34)+',124 Z" class="g-warn"/>';
     s+=T(c,188,p[1])+T(c,206,p[2],"middle","g-tm");
   });
   s+=T(20,24,"TERMINAL","start","g-tm")+A("78,22 102,40",1)+T(20,170,"PLACA","start","g-tm");
   return SVG(640,216,this.cap,s);
 }},
 "1.1.2":{cap:"Soldar um SOIC em três tempos: prender um canto, prender o canto oposto depois de conferir o alinhamento, e só então fluxo e arrasto.", draw:function(){
   var s="", L=["1. Prende um canto","2. Prende o oposto","3. Fluxo e arrasto"];
   [0,1,2].forEach(function(f){ var ox=20+f*210;
     s+=R(ox+50,30,80,96,"g-f")+'<circle cx="'+(ox+62)+'" cy="42" r="4" class="g-ah"/>';
     for(var i=0;i<4;i++){
       var hl=(f===2)||(i===0), hr=(f===2)||(f===1&&i===3);
       s+=R(ox+28,38+i*22,22,10,hl?"g-accs":"g-f",1)+R(ox+130,38+i*22,22,10,hr?"g-accs":"g-f",1);
     }
     if(f===2) s+=A((ox+166)+",36 "+(ox+166)+",120");
     s+=T(ox+90,152,L[f]);
   });
   s+=T(82,20,"pino 1","middle","g-tm");
   return SVG(640,166,this.cap,s);
 }},
 "1.1.3":{cap:"Escolha da técnica de dessoldadura. A primeira pergunta é sempre se o componente é para aproveitar.", draw:function(){
   var s=R(220,10,200,40,"g-acc")+T(320,35,"Componente para aproveitar?");
   s+=A("260,50 150,98")+T(190,70,"não","middle","g-tm")+A("380,50 490,98")+T(450,70,"sim","middle","g-tm");
   s+=R(30,100,240,48,"g-f")+T(150,120,"Corta os terminais")+T(150,138,"e tira pino a pino");
   s+=R(370,100,240,48,"g-acc")+T(490,120,"Muitos pinos ou")+T(490,138,"muita massa térmica?");
   s+=A("440,148 380,186")+T(396,166,"não","middle","g-tm")+A("540,148 560,186")+T(566,166,"sim","middle","g-tm");
   s+=R(270,188,180,48,"g-f")+T(360,208,"Solda fresca, fluxo,")+T(360,226,"bomba ou malha");
   s+=R(462,188,168,48,"g-f")+T(546,208,"Liga de baixa fusão")+T(546,226,"ou ar quente (2.4)");
   return SVG(640,246,this.cap,s);
 }},
 "1.1.4":{cap:"Anatomia de uma cravação open-barrel vista de lado. O isolamento só entra na cravação traseira; os filamentos veem-se à frente da cravação do condutor.", draw:function(){
   var s=R(20,84,190,36,"g-f",10)+R(200,94,230,16,"g-metal",0);
   s+=R(160,74,64,56,"g-acc")+'<path d="M262,78 L272,82 L272,122 L262,126 Z" class="g-acc"/>'+R(272,82,104,40,"g-acc",2)+R(430,76,190,52,"g-f");
   s+=T(80,40,"isolamento")+A("80,46 80,82",1);
   s+=T(192,24,"cravação do isolamento")+A("192,30 192,72",1);
   s+=T(324,40,"cravação do condutor")+A("324,46 324,80",1);
   s+=T(525,40,"contacto")+A("525,46 525,74",1);
   s+=T(246,170,"boca de sino")+A("260,158 266,128",1);
   s+=T(410,170,"filamentos visíveis")+A("404,158 400,112",1);
   return SVG(640,184,this.cap,s);
 }}
};
function figure(id){ var f=FIGS[id]; return f ? '<figure>'+f.draw()+'<figcaption>'+esc(f.cap)+'</figcaption></figure>' : ""; }
