"use strict";
/* Manual de eletrónica automóvel: leitor de lições, navegação, pesquisa, lidas e material.
   Dados globais: ESTRUTURA, IMAGENS, FOTOS, MATERIAL, FORMACAO e
   - ficheiro único: CONTEUDO e DIAGRAMAS completos;
   - site dividido: LICOES (títulos e resumos) e um ficheiro por nível (js/n<N>.js) que chama MANUAL_NIVEL. */
(function(){
var $ = function(id){ return document.getElementById(id); };
var C = (typeof CONTEUDO!=="undefined") ? CONTEUDO : {};
var D = (typeof DIAGRAMAS!=="undefined") ? DIAGRAMAS : {};
var IMG = (typeof IMAGENS!=="undefined") ? IMAGENS : {};
var FOT = (typeof FOTOS!=="undefined") ? FOTOS : {};
var META = (typeof LICOES!=="undefined") ? LICOES : null;
var NIVEIS = {}, PEND = {}, INDEX = null;
function hasL(id){ return META ? !!META[id] : (id in C); }
function lvOf(id){ return parseInt(String(id).split(".")[0],10); }
function nivelPronto(n){ return !META || !!NIVEIS[n]; }
window.MANUAL_NIVEL=function(n,dados){ var k; for(k in dados.conteudo) C[k]=dados.conteudo[k]; for(k in (dados.diagramas||{})) D[k]=dados.diagramas[k]; NIVEIS[n]=true; INDEX=null; };
function carregarNivel(n,cb){
  if(nivelPronto(n)){ cb(); return; }
  if(PEND[n]){ PEND[n].push(cb); return; }
  PEND[n]=[cb]; var sc=document.createElement("script"); sc.src="js/n"+n+".js";
  sc.onload=function(){ var l=PEND[n]; PEND[n]=null; l.forEach(function(f){ f(); }); };
  sc.onerror=function(){ PEND[n]=null; $("main").innerHTML='<div class="wrap"><p class="muted">Não foi possível carregar o nível '+n+'. Atualiza a página.</p></div>'; };
  document.head.appendChild(sc);
}
function carregarTodos(cb){ var ns=ESTRUTURA.map(function(l){return l.n;}).filter(function(n){return !nivelPronto(n);}), f=ns.length; if(!f){ cb(); return; } ns.forEach(function(n){ carregarNivel(n,function(){ if(--f===0) cb(); }); }); }
var MAT = (typeof MATERIAL!=="undefined") ? MATERIAL : [];
var FORM = (typeof FORMACAO!=="undefined") ? FORMACAO : {};
var LS = "manual-eletronica-v1";
var S = { lidas:{}, have:{}, ultimo:null, mode:"loading", db:null, loaded:{} };

function esc(s){ return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c];}); }
function norm(s){ return String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase(); }
function slug(s){ return norm(s).replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,60)||"s"; }
function hId(id){ return String(id).replace(/\./g,"-"); }
function lsGet(){ try{ return JSON.parse(localStorage.getItem(LS)||"null"); }catch(e){ return null; } }
function lsSet(){ try{ localStorage.setItem(LS, JSON.stringify({lidas:S.lidas, have:S.have, ultimo:S.ultimo})); }catch(e){} }
function setStatus(t,err){ var s=$("status"); if(s){ s.textContent=t; s.className=err?"err":""; } }

/* ---------- índice linear ---------- */
var FLAT=[], BYID={};
ESTRUTURA.forEach(function(lv){ lv.modulos.forEach(function(m){ m.licoes.forEach(function(l){
  var o={id:l[0], t:l[1], obj:l[2], lv:lv, m:m, has:hasL(l[0])}; FLAT.push(o); BYID[l[0]]=o;
}); }); });
function nextOf(id,dir){ var i=FLAT.findIndex(function(x){return x.id===id;}); for(var j=i+dir;j>=0&&j<FLAT.length;j+=dir){ if(FLAT[j].has) return FLAT[j]; } return null; }
function lvCount(lv){ var t=0,h=0,r=0; lv.modulos.forEach(function(m){ m.licoes.forEach(function(l){ t++; if(hasL(l[0])){ h++; if(S.lidas[l[0]]) r++; } }); }); return {t:t,h:h,r:r}; }

/* ---------- armazenamento ---------- */
function initStore(){
  var p=null;
  try{ if(window.claude && typeof window.claude.use==="function") p=window.claude.use("db"); }catch(e){ p=null; }
  if(!p){ startLocal(); return; }
  p.then(function(db){
    if(!db){ startLocal(); return; }
    S.db=db; S.mode="db"; setStatus("A ligar…");
    db.collection("lidas").onSnapshot(function(q){
      S.lidas={}; q.docs.forEach(function(d){ var x=d.data()||{}; if(x.lida) S.lidas[d.id.replace(/-/g,".")]=true; });
      S.loaded.lidas=true; ready(); refresh();
    }, function(){ setStatus("Sem ligação: o progresso não fica guardado.",true); });
    db.collection("material").onSnapshot(function(q){
      S.have={}; q.docs.forEach(function(d){ var x=d.data()||{}, lv=d.id.replace(/^n/,""); for(var k in x){ if(x[k]===true) S.have[lv+":"+k]=true; } });
      S.loaded.material=true; ready(); if(view().name==="material") render();
    }, function(){});
    db.doc("state/leitura").onSnapshot(function(s){ var x=s.exists?(s.data()||{}):{}; S.ultimo=x.ultimo||null; S.loaded.meta=true; ready(); if(view().name==="inicio") render(); }, function(){});
  }, function(){ startLocal(); });
}
function ready(){ if(S.loaded.lidas && S.loaded.material && S.loaded.meta) setStatus("Progresso guardado na tua conta"); }
function startLocal(){ S.mode="local"; var d=lsGet()||{}; S.lidas=d.lidas||{}; S.have=d.have||{}; S.ultimo=d.ultimo||null; setStatus("Progresso guardado neste browser"); refresh(); }
function save(col,id,data){
  if(S.mode==="local"){ lsSet(); return; }
  if(S.mode!=="db"){ return; }
  S.db.doc(col+"/"+id).set(data).catch(function(){ setStatus("Não foi possível guardar.",true); });
}
function setLida(id,on){ if(on) S.lidas[id]=true; else delete S.lidas[id]; save("lidas",hId(id),{lida:!!on, em:new Date().toISOString()}); refresh(); }
function setUltimo(id){ if(S.ultimo===id) return; S.ultimo=id; save("state","leitura",{ultimo:id}); }

/* ---------- Markdown ---------- */
var TAGS={SEGURANCA:["seg","Segurança"],NOCARRO:["car","No automóvel"],DICA:["dica","Dica de bancada"],ERRO:["erro","Erro comum"],NOTA:["nota","Nota"],CASO:["caso","Caso de bancada"],RESOLUCAO:["resol","Resolução"]};
function inline(s){
  var codes=[]; s=esc(s);
  s=s.replace(/`([^`]+)`/g,function(_,c){ codes.push(c); return "\u0000"+(codes.length-1)+"\u0000"; });
  s=s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,function(_,t,u){ return '<a href="'+u+'" target="_blank" rel="noopener noreferrer">'+t+'</a>'; });
  s=s.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>");
  s=s.replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?=[^*\w]|$)/g,"$1<em>$2</em>");
  s=s.replace(/\u0000(\d+)\u0000/g,function(_,i){ return "<code>"+codes[+i]+"</code>"; });
  return s;
}
function figure(alt,src){
  var m;
  if((m=/^svg:(.+)$/.exec(src))){ var svg=D[m[1]]; if(!svg) return ""; return '<figure><div class="svgbox" role="img" aria-label="'+esc(alt)+'">'+svg+'</div><figcaption>'+inline(alt)+'</figcaption></figure>'; }
  if((m=/^commons:(.+)$/.exec(src))){ var im=IMG[m[1]]; if(!im) return "";
    return '<figure><img src="'+esc(im.src)+'" alt="'+esc(alt)+'" loading="lazy"'+(im.w?' width="'+im.w+'" height="'+im.h+'"':'')+'><figcaption>'+inline(alt)+'<span class="cred">Foto: '+esc(im.autor||"autor desconhecido")+' · '+esc(im.licenca||"")+' · <a href="'+esc(im.pagina)+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a></span></figcaption></figure>'; }
  if((m=/^foto:(.+)$/.exec(src))){ var ft=FOT[m[1]]; if(!ft) return "";
    return '<figure><img src="'+esc(ft.src)+'" alt="'+esc(alt)+'" loading="lazy"'+(ft.w?' width="'+ft.w+'" height="'+ft.h+'"':'')+'><figcaption>'+inline(alt)+'<span class="cred">Foto do autor do manual</span></figcaption></figure>'; }
  return "";
}
/* separa em parágrafos as linhas de uma caixa de caso, mantendo as listas juntas */
function linhasCaso(q){ var o=[]; q.forEach(function(l,k){ var lst=/^\s*([-*]|\d+[.)])\s+/.test(l); if(k>0 && !lst && l.trim() && o.length && o[o.length-1].trim()) o.push(""); o.push(l); }); return o.join("\n"); }
function md(src){
  var L=String(src).replace(/\r/g,"").split("\n"), out=[], heads=[], i=0, para=[], ficha=false;
  function flush(){ if(para.length){ out.push("<p>"+inline(para.join(" "))+"</p>"); para=[]; } }
  function isTable(k){ return /^\s*\|/.test(L[k]||"") && /^\s*\|?\s*:?-{2,}/.test(L[k+1]||""); }
  while(i<L.length){
    var ln=L[i], m;
    if(/^```/.test(ln)){ flush(); var code=[]; i++; while(i<L.length && !/^```/.test(L[i])){ code.push(L[i]); i++; } i++; out.push("<pre><code>"+esc(code.join("\n"))+"</code></pre>"); continue; }
    if(!ln.trim()){ flush(); i++; continue; }
    if((m=/^(#{2,4})\s+(.*)$/.exec(ln))){ flush(); var lvl=m[1].length, txt=m[2].trim(), id=slug(txt), n=2; while(heads.some(function(h){return h.id===id;})){ id=slug(txt)+"-"+(n++); }
      if(lvl===2 && ficha){ out.push("</section>"); ficha=false; }
      heads.push({id:id,t:txt,l:lvl});
      if(lvl===2 && /^ficha de bancada/.test(norm(txt))){ ficha=true; out.push('<section class="ficha"><div class="ficha-top"><h2 id="'+id+'">'+inline(txt)+'</h2><button type="button" class="printbtn" data-print>Imprimir ficha</button></div>'); i++; continue; }
      out.push("<h"+lvl+' id="'+id+'">'+inline(txt)+"</h"+lvl+">"); i++;
      if(/^v[ií]deos/i.test(norm(txt)) || /videos para ver/.test(norm(txt))){ var items=[]; while(i<L.length && (!L[i].trim() || /^\s*[-*]\s+/.test(L[i]))){ if(L[i].trim()) items.push(L[i].replace(/^\s*[-*]\s+/,"")); i++; }
        if(items.length){ out.push('<ul class="videos">'+items.map(function(it){ var mm=/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)\s*[—–-]?\s*(.*)$/.exec(it); if(!mm) return "<li><span></span><span>"+inline(it)+"</span></li>";
          return '<li><span class="play" aria-hidden="true">▶</span><span><a href="'+mm[2]+'" target="_blank" rel="noopener noreferrer">'+esc(mm[1])+'</a><br><span class="vd">'+inline(mm[3])+'</span></span></li>'; }).join("")+"</ul>"); }
      }
      continue; }
    if((m=/^!\[([^\]]*)\]\((.+)\)\s*$/.exec(ln.trim()))){ flush(); out.push(figure(m[1],m[2].trim())); i++; continue; }
    if(/^>/.test(ln)){ flush(); var q=[]; while(i<L.length && /^>/.test(L[i])){ q.push(L[i].replace(/^>\s?/,"")); i++; }
      var tm=/^\[!(\w+)\]\s*(.*)$/.exec(q[0]||""), cls=null, lab="";
      if(tm && TAGS[tm[1].toUpperCase()]){ cls=TAGS[tm[1].toUpperCase()][0]; lab=TAGS[tm[1].toUpperCase()][1]; q[0]=tm[2]; }
      if(cls==="caso"||cls==="resol"){ var tit=q[0].trim(), corpo=md(linhasCaso(q.slice(1))).html;
        if(cls==="caso") out.push('<div class="callout caso"><span class="lab">'+lab+'</span>'+(tit?'<p class="ct">'+inline(tit)+'</p>':'')+corpo+'</div>');
        else out.push('<details class="resol"><summary>Mostrar: '+inline(tit||"onde estava a avaria")+'</summary><div class="rb">'+corpo+'</div></details>');
        continue; }
      var inner=md(q.join("\n")).html;
      out.push(cls?'<div class="callout '+cls+'"><span class="lab">'+lab+'</span>'+inner+'</div>':"<blockquote>"+inner+"</blockquote>"); continue; }
    if(isTable(i)){ flush(); var rows=[]; while(i<L.length && /^\s*\|/.test(L[i])){ rows.push(L[i]); i++; }
      var cells=function(r){ return r.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(function(c){return c.trim();}); };
      var hd=cells(rows[0]), body=rows.slice(2);
      out.push('<div class="tw"><table><thead><tr>'+hd.map(function(c){return "<th>"+inline(c)+"</th>";}).join("")+"</tr></thead><tbody>"+body.map(function(r){ return "<tr>"+cells(r).map(function(c){return "<td>"+inline(c)+"</td>";}).join("")+"</tr>"; }).join("")+"</tbody></table></div>"); continue; }
    if(/^\s*([-*]|\d+[.)])\s+/.test(ln)){ flush(); var blk=[], ord0=/^\s*\d/.test(ln), ind0=ln.match(/^\s*/)[0].length;
      while(i<L.length && (/^\s*([-*]|\d+[.)])\s+/.test(L[i]) || (/^\s{2,}\S/.test(L[i]) && blk.length))){
        var indI=L[i].match(/^\s*/)[0].length;
        if(blk.length && indI<=ind0+1 && /^\s*([-*]|\d+[.)])\s+/.test(L[i]) && (/^\s*\d/.test(L[i])!==ord0)) break;
        blk.push(L[i]); i++; }
      out.push(list(blk)); continue; }
    para.push(ln.trim()); i++;
  }
  flush();
  if(ficha) out.push("</section>");
  return {html:out.join("\n"), heads:heads};
}
function list(lines){
  var items=[], ordered=/^\s*\d+[.)]/.test(lines[0]), base=lines[0].match(/^\s*/)[0].length;
  lines.forEach(function(l){ var ind=l.match(/^\s*/)[0].length, mm=/^\s*([-*]|\d+[.)])\s+(.*)$/.exec(l);
    if(mm && ind<=base+1) items.push({t:mm[2],sub:[]}); else if(items.length) items[items.length-1].sub.push(l); });
  var tag=ordered?"ol":"ul";
  return "<"+tag+">"+items.map(function(it){ var subs=it.sub.filter(function(s){return /^\s*([-*]|\d+[.)])\s+/.test(s);}); var cont=it.sub.filter(function(s){return !/^\s*([-*]|\d+[.)])\s+/.test(s);}).map(function(s){return s.trim();}).join(" ");
    return "<li>"+inline(it.t+(cont?" "+cont:""))+(subs.length?list(subs):"")+"</li>"; }).join("")+"</"+tag+">";
}

/* ---------- vistas ---------- */
function view(){ var h=decodeURIComponent((location.hash||"").replace(/^#\/?/,"")); var m;
  if(!h||h==="inicio") return {name:"inicio"};
  if(h==="material") return {name:"material"};
  if((m=/^procurar\/(.*)$/.exec(h))) return {name:"procurar",q:m[1]};
  if((m=/^n(\d)$/.exec(h))) return {name:"nivel",n:+m[1]};
  if((m=/^l\/([\d.]+)(?:\/(.*))?$/.exec(h))) return {name:"licao",id:m[1],sec:m[2]};
  return {name:"inicio"}; }
function lessonUrl(id){ return "#l/"+id; }

function renderSide(){
  var v=view(), cur=v.name==="licao"?v.id:null, curLv=cur&&BYID[cur]?BYID[cur].lv.n:(v.name==="nivel"?v.n:null);
  var h=ESTRUTURA.map(function(lv){ var c=lvCount(lv);
    return '<details class="toc-lvl"'+(lv.n===curLv?" open":"")+'><summary><span class="n">N'+lv.n+'</span><span>'+esc(lv.t)+'</span><span class="c">'+c.r+'/'+c.h+'</span></summary>'
      +lv.modulos.map(function(m){ return '<div class="toc-mod"><div class="mt">'+esc(m.id)+' · '+esc(m.t)+'</div>'
        +m.licoes.map(function(l){ var has=hasL(l[0]); return '<a href="'+(has?lessonUrl(l[0]):"#n"+lv.n)+'" class="'+(S.lidas[l[0]]?"lida":"")+(has?"":" vazia")+'"'+(l[0]===cur?' aria-current="page"':"")+'><span class="i">'+esc(l[0])+'</span><span>'+esc(l[1])+'</span></a>'; }).join("")+'</div>'; }).join("")
      +'</details>'; }).join("");
  $("toc").innerHTML=h;
  var a=$("toc").querySelector('[aria-current="page"]'); if(a && a.scrollIntoView){ var r=a.getBoundingClientRect(), sr=$("side").getBoundingClientRect(); if(r.top<sr.top||r.bottom>sr.bottom) a.scrollIntoView({block:"center"}); }
  var tops=document.querySelectorAll("[data-top]"); for(var i=0;i<tops.length;i++){ if(tops[i].getAttribute("data-top")===v.name) tops[i].setAttribute("aria-current","page"); else tops[i].removeAttribute("aria-current"); }
}

function vInicio(){
  var tot=FLAT.length, has=FLAT.filter(function(x){return x.has;}).length, lidas=FLAT.filter(function(x){return x.has&&S.lidas[x.id];}).length;
  var cont=S.ultimo&&BYID[S.ultimo]&&BYID[S.ultimo].has?BYID[S.ultimo]:FLAT.filter(function(x){return x.has;})[0];
  var h='<div class="wrap"><div class="hero"><span class="eyebrow">Manual · da bancada à reparação de módulos automóveis</span><h1>Eletrónica automóvel</h1>'
   +'<p>Um manual para ler por ordem e voltar a consultar. Sete níveis, do primeiro ponto de solda à reparação de ECUs, ABS, quadrantes e outros módulos. Cada lição termina com uma referência rápida e vídeos escolhidos para ver a seguir.</p>'
   +(cont?'<a class="btn" href="'+lessonUrl(cont.id)+'">'+(S.ultimo?'Continuar: ':'Começar: ')+esc(cont.id)+' '+esc(cont.t)+'</a> ':'')
   +'<span class="muted" style="margin-left:10px">'+lidas+' de '+has+' lições lidas'+(has<tot?' · '+(tot-has)+' por escrever':'')+'</span></div>'
   +'<div class="grid">'+ESTRUTURA.map(function(lv){ var c=lvCount(lv);
      return '<a class="card" href="#n'+lv.n+'"><span class="eyebrow">Nível '+lv.n+'</span><h2>'+esc(lv.t)+'</h2><p>'+esc(lv.desc)+'</p><div class="bar"><i style="width:'+(c.h?Math.round(100*c.r/c.h):0)+'%"></i></div><p style="margin:8px 0 0;font-size:.8rem">'+c.r+' de '+c.h+' lidas'+(c.h<c.t?' · '+(c.t-c.h)+' por escrever':'')+'</p></a>'; }).join("")+'</div>'
   +'<div class="sec card"><h2>Como usar</h2><p>Lê os níveis por ordem: cada um assume o anterior. Usa o índice à esquerda para saltar entre lições e a pesquisa para consultar um tema. Dentro de cada lição, as secções aparecem à direita. Marca a lição como lida no fim; o progresso fica guardado'+(S.mode==="db"?' na tua conta.':' neste browser.')+'</p>'
   +'<p>As caixas vermelhas são de segurança: lê-as sempre. Nunca trabalhes em alta tensão automóvel (híbridos e elétricos) sem formação certificada.</p></div></div>';
  return h;
}
function vNivel(n){
  var lv=ESTRUTURA.filter(function(x){return x.n===n;})[0]; if(!lv) return vInicio();
  var c=lvCount(lv), form=FORM[n];
  return '<div class="wrap" style="max-width:900px"><div class="crumb"><a href="#inicio">Início</a> / Nível '+n+'</div><span class="eyebrow">Nível '+n+' · '+c.t+' lições</span><h1 style="font-size:2.6rem;margin:6px 0 10px">'+esc(lv.t)+'</h1><p class="lede">'+esc(lv.desc)+'</p>'
   +'<ul class="mods">'+lv.modulos.map(function(m){ return '<li><h3>'+esc(m.id)+' · '+esc(m.t)+'</h3><ol>'+m.licoes.map(function(l){ var has=hasL(l[0]);
      return '<li><span class="i">'+esc(l[0])+'</span>'+(has?'<a href="'+lessonUrl(l[0])+'">'+esc(l[1])+'</a>':'<strong>'+esc(l[1])+'</strong> <span class="pill">por escrever</span>')+(S.lidas[l[0]]?' <span class="pill" style="color:var(--ok)">lida</span>':'')+'<br><span class="o">'+esc(l[2])+'</span></li>'; }).join("")+'</ol></li>'; }).join("")+'</ul>'
   +(form?'<div class="sec card"><h2>Formação recomendada</h2><p style="color:var(--ink)">'+esc(form)+'</p></div>':'')
   +(MAT[n]&&MAT[n].length?'<div class="sec"><h2>Material deste nível</h2>'+matTable(n)+'<p class="muted" style="margin-top:8px">A lista completa está em <a href="#material">Material</a>.</p></div>':'')
   +'</div>';
}
function euros(a,b){ if(a==null) return "a consultar"; return a===b?a+" €":a+"–"+b+" €"; }
function matTable(n){
  var items=MAT[n]||[], ta=0, tb=0;
  var rows=items.map(function(it){ if(!it.opt && it.a!=null){ ta+=it.a; tb+=it.b; } var k=n+":"+it.k;
    return '<tr class="'+(it.opt?"opt":"")+'"><td><label><input type="checkbox" data-mat="'+esc(k)+'"'+(S.have[k]?" checked":"")+'> '+esc(it.t)+(it.opt?' <span class="pill">opcional</span>':'')+'</label></td><td>'+esc(it.q)+'</td><td class="num">'+euros(it.a,it.b)+'</td></tr>'; }).join("");
  return '<div class="tw2"><table class="mat"><thead><tr><th>Item</th><th>Quando</th><th>Preço</th></tr></thead><tbody>'+rows+'<tr><td colspan="2"><strong>Total sem opcionais</strong></td><td class="num"><strong>'+ta+'–'+tb+' €</strong></td></tr></tbody></table></div>';
}
function vMaterial(){
  return '<div class="wrap" style="max-width:1000px"><div class="crumb"><a href="#inicio">Início</a> / Material</div><h1 style="font-size:2.6rem;margin-bottom:10px">Material por nível</h1><p class="lede">Compra só o material do nível em que estás. Preços revistos em lojas europeias em dezembro de 2026, com IVA; mudam depressa, confirma antes de comprar. Marca o que já tens.</p>'
   +ESTRUTURA.map(function(lv){ return MAT[lv.n]&&MAT[lv.n].length?'<div class="sec"><h2>Nível '+lv.n+' · '+esc(lv.t)+'</h2>'+matTable(lv.n)+'</div>':''; }).join("")+'</div>';
}
function plain(s){ return String(s).replace(/```[\s\S]*?```/g," ").replace(/!\[([^\]]*)\]\([^)]*\)/g," $1 ").replace(/\[([^\]]+)\]\([^)]*\)/g,"$1").replace(/[#>*`|]/g," ").replace(/\[!\w+\]/g," ").replace(/\s+/g," "); }
function buildIndex(){ INDEX=FLAT.filter(function(x){return x.has;}).map(function(x){ var c=C[x.id], t=plain(c.md); return {x:x, txt:t, n:norm(t), nt:norm(x.t+" "+(c.resumo||""))}; }); }
function vProcurar(q){
  if(!INDEX) buildIndex();
  var terms=norm(q).split(/\s+/).filter(function(t){return t.length>1;});
  var h='<div class="wrap" style="max-width:860px"><div class="crumb"><a href="#inicio">Início</a> / Pesquisa</div><h1 style="font-size:2.3rem;margin-bottom:14px">Pesquisa: «'+esc(q)+'»</h1>';
  if(!terms.length) return h+'<p class="muted">Escreve pelo menos uma palavra com duas letras.</p></div>';
  var res=INDEX.map(function(r){ var sc=0; for(var i=0;i<terms.length;i++){ var c=r.n.split(terms[i]).length-1; if(!c && r.nt.indexOf(terms[i])<0) return null; sc+=c+(r.nt.indexOf(terms[i])>=0?20:0); } return {r:r,sc:sc}; }).filter(Boolean).sort(function(a,b){return b.sc-a.sc;});
  if(!res.length) return h+'<p class="muted">Sem resultados nas lições já escritas.</p></div>';
  return h+'<p class="muted">'+res.length+' lições</p><ul class="res">'+res.slice(0,60).map(function(o){ var r=o.r, p=r.n.indexOf(terms[0]); var a=Math.max(0,p-90), sn=r.txt.substr(a,240);
    var snH=esc(sn); terms.forEach(function(t){ var nn=norm(sn), out="", last=0, k; while((k=nn.indexOf(t,last))>=0){ out+=esc(sn.slice(last,k))+"<mark>"+esc(sn.substr(k,t.length))+"</mark>"; last=k+t.length; } if(last){ out+=esc(sn.slice(last)); snH=out; } });
    return '<li><a href="'+lessonUrl(r.x.id)+'">'+esc(r.x.id)+' · '+esc(r.x.t)+'</a> <span class="muted" style="font-size:.85rem">Nível '+r.x.lv.n+'</span><div class="sn">'+(a>0?"…":"")+snH+'…</div></li>'; }).join("")+'</ul></div>';
}
function vLicao(id){
  var x=BYID[id], c=C[id]; if(!x||!c) return vInicio();
  var r=md(c.md), prev=nextOf(id,-1), next=nextOf(id,1), lida=!!S.lidas[id];
  var toc=r.heads.filter(function(hh){return hh.l===2;});
  return '<div class="wrap"><div class="lesson"><article>'
   +'<div class="crumb"><a href="#n'+x.lv.n+'">Nível '+x.lv.n+' · '+esc(x.lv.t)+'</a> / '+esc(x.m.id)+' '+esc(x.m.t)+'</div>'
   +'<h1>'+esc(c.titulo||x.t)+'</h1>'+(c.resumo?'<p class="lede">'+inline(c.resumo)+'</p>':'')
   +'<div class="meta"><span class="pill">Lição '+esc(id)+'</span>'+(c.leitura?'<span>'+esc(c.leitura)+' de leitura</span>':'')+'<button type="button" class="readbtn'+(lida?" on":"")+'" data-lida="'+esc(id)+'">'+(lida?"✓ Lida":"Marcar como lida")+'</button></div>'
   +'<div class="prose">'+r.html+'</div>'
   +'<div class="pager">'+(prev?'<a href="'+lessonUrl(prev.id)+'"><span class="d">Anterior</span>'+esc(prev.id)+' '+esc(prev.t)+'</a>':'')
   +(next?'<a class="nx" href="'+lessonUrl(next.id)+'" data-next="'+esc(id)+'"><span class="d">Seguinte'+(lida?'':' · marca esta como lida')+'</span>'+esc(next.id)+' '+esc(next.t)+'</a>':'')+'</div>'
   +'</article><nav class="ltoc" aria-label="Secções da lição">'+(toc.length?'<div class="lab">Nesta lição</div>'+toc.map(function(hh){ return '<a href="#l/'+id+'/'+hh.id+'" data-sec="'+hh.id+'">'+inline(hh.t)+'</a>'; }).join(""):'')+'</nav></div></div>';
}

var lastKey=null;
function render(){
  var v=view(), key=v.name+":"+(v.id||v.n||v.q||""), h;
  if(v.name==="licao" && BYID[v.id] && hasL(v.id) && !nivelPronto(lvOf(v.id))){ $("main").innerHTML='<div class="wrap"><p class="muted">A carregar…</p></div>'; lastKey=null; carregarNivel(lvOf(v.id),render); renderSide(); return; }
  if(v.name==="procurar" && META && ESTRUTURA.some(function(l){return !nivelPronto(l.n);})){ $("main").innerHTML='<div class="wrap"><p class="muted">A preparar a pesquisa em todas as lições…</p></div>'; lastKey=null; carregarTodos(render); renderSide(); return; }
  if(v.name==="licao") h=vLicao(v.id);
  else if(v.name==="nivel") h=vNivel(v.n);
  else if(v.name==="material") h=vMaterial();
  else if(v.name==="procurar") h=vProcurar(v.q);
  else h=vInicio();
  var sameLesson = v.name==="licao" && key===lastKey;
  if(!sameLesson){ $("main").innerHTML=h; if(!v.sec) window.scrollTo(0,0); }
  lastKey=key;
  if(v.name==="licao" && BYID[v.id] && C[v.id]){ setUltimo(v.id); document.title=v.id+" "+BYID[v.id].t+" · Eletrónica automóvel"; }
  else document.title="Manual de eletrónica automóvel";
  if(v.sec){ var el=document.getElementById(v.sec); if(el) el.scrollIntoView(); }
  renderSide(); document.body.classList.remove("menu"); spy();
}
function refresh(){ var v=view(); if(v.name==="licao"){ var b=document.querySelector("[data-lida]"); if(b){ var on=!!S.lidas[v.id]; b.className="readbtn"+(on?" on":""); b.textContent=on?"✓ Lida":"Marcar como lida"; } renderSide(); } else render(); }

/* realce da secção visível */
var spyT=null;
function spy(){ clearTimeout(spyT); spyT=setTimeout(function(){ var links=document.querySelectorAll(".ltoc a[data-sec]"); if(!links.length) return; var cur=null;
  for(var i=0;i<links.length;i++){ var el=document.getElementById(links[i].getAttribute("data-sec")); if(el && el.getBoundingClientRect().top<140) cur=links[i]; }
  for(var j=0;j<links.length;j++) links[j].classList.toggle("on", links[j]===cur); },60); }

/* ---------- eventos ---------- */
document.addEventListener("click",function(e){
  var t=e.target;
  var pr=t.closest&&t.closest("[data-print]"); if(pr){ var sec=pr.closest(".ficha"); document.body.classList.add("print-ficha"); sec.classList.add("imprimir");
    var fim=function(){ document.body.classList.remove("print-ficha"); sec.classList.remove("imprimir"); window.removeEventListener("afterprint",fim); }; window.addEventListener("afterprint",fim);
    try{ window.print(); }catch(_){ } setTimeout(fim,60000); return; }
  var b=t.closest&&t.closest("[data-lida]"); if(b){ var id=b.getAttribute("data-lida"); setLida(id,!S.lidas[id]); return; }
  var nx=t.closest&&t.closest("[data-next]"); if(nx){ var cid=nx.getAttribute("data-next"); if(!S.lidas[cid]) setLida(cid,true); }
  if(t.tagName==="IMG" && t.closest(".prose")){ var z=$("zoom"); z.querySelector("img").src=t.src; z.querySelector("img").alt=t.alt; z.classList.add("on"); return; }
  if(t.closest&&t.closest("#zoom")){ $("zoom").classList.remove("on"); return; }
  if(t.closest&&t.closest("#menu-btn")){ document.body.classList.toggle("menu"); return; }
  if(t.closest&&t.closest("#theme-btn")){ var r=document.documentElement, dark=r.getAttribute("data-theme")==="dark"||(!r.getAttribute("data-theme")&&window.matchMedia("(prefers-color-scheme: dark)").matches); r.setAttribute("data-theme",dark?"light":"dark"); try{localStorage.setItem(LS+"-tema",dark?"light":"dark");}catch(_){ } return; }
  var a=t.closest&&t.closest('.ltoc a[data-sec]'); if(a){ e.preventDefault(); var el=document.getElementById(a.getAttribute("data-sec")); if(el) el.scrollIntoView({behavior:"smooth"}); history.replaceState(null,"",a.getAttribute("href")); }
});
document.addEventListener("change",function(e){ var t=e.target; if(t.matches&&t.matches("[data-mat]")){ var k=t.getAttribute("data-mat"); if(t.checked) S.have[k]=true; else delete S.have[k]; var lv=k.split(":")[0], o={}; Object.keys(S.have).forEach(function(kk){ var p=kk.split(":"); if(p[0]===lv) o[p[1]]=true; }); save("material","n"+lv,o); } });
document.addEventListener("keydown",function(e){ if(e.key==="Escape") $("zoom").classList.remove("on");
  if(e.target.tagName==="INPUT"||e.target.tagName==="TEXTAREA") return; var v=view(); if(v.name!=="licao") return;
  if(e.key==="ArrowRight"){ var n=nextOf(v.id,1); if(n) location.hash=lessonUrl(n.id); } else if(e.key==="ArrowLeft"){ var p=nextOf(v.id,-1); if(p) location.hash=lessonUrl(p.id); } });
$("search-form").addEventListener("submit",function(e){ e.preventDefault(); var q=$("q").value.trim(); if(q) location.hash="#procurar/"+encodeURIComponent(q); });
window.addEventListener("hashchange",render);
window.addEventListener("scroll",spy,{passive:true});
try{ var tm=localStorage.getItem(LS+"-tema"); if(tm) document.documentElement.setAttribute("data-theme",tm); }catch(_){ }
render(); initStore();
})();
