"use strict";
/* ============ UTILITÁRIOS ============ */
function esc(v){return String(v==null?"":v).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function $(id){return document.getElementById(id);}
function hId(id){return id.replace(/\./g,"-");}
function ymd(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function today(){return ymd(new Date());}
function pd(s){return new Date(s+"T12:00:00");}
function addDays(s,n){var d=pd(s); d.setDate(d.getDate()+n); return ymd(d);}
function monday(s){var d=pd(s); d.setDate(d.getDate()-((d.getDay()+6)%7)); return ymd(d);}
function daysBetween(a,b){return Math.round((pd(b)-pd(a))/864e5);}
function dm(s){return s?s.slice(8,10)+"/"+s.slice(5,7):"";}
function eur(a,b){ if(a==null) return "a consultar"; if(a===0&&b===0) return "0 €"; return a+"–"+b+" €"; }
function list(arr,ord){ return '<'+(ord?'ol':'ul')+' class="plain">'+arr.map(function(x){return '<li>'+esc(x)+'</li>';}).join("")+'</'+(ord?'ol':'ul')+'>'; }
function paras(arr){ return arr.map(function(x){return '<p>'+esc(x)+'</p>';}).join(""); }
function sec(title,body){ return '<section class="sec"><h2>'+esc(title)+'</h2>'+body+'</section>'; }
function clone(o){return JSON.parse(JSON.stringify(o==null?{}:o));}
function okUrl(u){ return typeof u==="string" && (u.indexOf("/_blob/")===0 || u.indexOf("https://")===0); }

/* ============ ESTADO ============ */
var S = {done:{}, steps:{}, have:{}, tests:{}, sessions:{}, hours:{}, start:null, review:{}, casos:{}, diary:[],
         loaded:{}, ready:false, readyRev:false, mode:"loading", editing:null, tab:0, lastLesson:null,
         bench:null, fotos:[], fotosDel:[], revTouched:false, first:true, caso:null, importData:null};
var store = {db:null, assets:null, downloads:null, chains:{}, wake:null, timers:{}};
var LS_V2 = "cea-v2", LS_D = "cea-diary";
var SLOTS = [["Noite 1","Lição nova"],["Noite 2","Exercício"],["Noite 3","Exercício"],["Noite 4","Verificação e diário"],["Sábado","Projeto e plano"]];
var COLS = ["lessons","material","tests","weeks","review","casos"];
var BUDGET = {inicial:800, mensal:150};

function setStatus(txt,err){var s=$("status"); if(s){ s.textContent=txt; s.className=err?"err":""; }}
function lsGet(k,def){try{var v=localStorage.getItem(k); return v?JSON.parse(v):def;}catch(e){return def;}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function sortDiary(){S.diary.sort(function(a,b){return String(b.created||"").localeCompare(String(a.created||""));});}
function docId(k){return k.replace(/#/g,"~");}
function keyOf(id){return id.replace(/~/g,"#");}

/* ============ ARMAZENAMENTO (um documento por item) ============ */
function onCol(col,q){
  var d, i;
  if(col==="lessons"){ S.done={}; S.steps={}; for(i=0;i<q.docs.length;i++){ d=q.docs[i].data()||{}; if(d.done) S.done[q.docs[i].id]=true; S.steps[q.docs[i].id]=clone(d.steps); } }
  else if(col==="material"){ S.have={}; for(i=0;i<q.docs.length;i++){ d=q.docs[i].data()||{}; var lv=q.docs[i].id.replace(/^n/,""); for(var k in d){ if(d[k]===true) S.have[lv+":"+k]=true; } } }
  else if(col==="tests"){ S.tests={}; for(i=0;i<q.docs.length;i++){ S.tests[q.docs[i].id]=clone(q.docs[i].data()); } }
  else if(col==="weeks"){ S.sessions={}; S.hours={}; for(i=0;i<q.docs.length;i++){ d=q.docs[i].data()||{}; S.sessions[q.docs[i].id]=clone(d.s); if(typeof d.h==="number") S.hours[q.docs[i].id]=d.h; } }
  else if(col==="review"){ S.review={}; for(i=0;i<q.docs.length;i++){ S.review[keyOf(q.docs[i].id)]=clone(q.docs[i].data()); } }
  else if(col==="casos"){ S.casos={}; for(i=0;i<q.docs.length;i++){ S.casos[q.docs[i].id]=clone(q.docs[i].data()); } }
}
function markLoaded(col,fresh){
  if(fresh) S.loaded[col]=true;
  var was=S.ready;
  S.ready = !!(S.loaded.lessons && S.loaded.material && S.loaded.tests && S.loaded.weeks && S.loaded.meta);
  S.readyRev = !!S.loaded.review;
  if(S.ready && !was){ setStatus("Progresso guardado na tua conta"); }
}
function afterData(col){
  if(S.ready && S.first){ S.first=false; var v=currentView(); if(v!=="diario" && v!=="revisao" && !/^caso-/.test(v) && v!=="dados"){ render(true); return; } }
  if(col==="review"){ afterReview(); return; }
  if(col==="casos"){ if(currentView()==="casos") $("main").innerHTML=viewCasos(); return; }
  applyProgress();
}
function initStore(){
  var p = null;
  try{ if(window.claude && typeof window.claude.use==="function") p = window.claude.use("db"); }catch(e){ p=null; }
  if(!p){ startLocal(); return; }
  var slow = setTimeout(function(){ if(S.mode==="loading") setStatus("Ainda a ligar ao armazenamento. O conteúdo já pode ser lido."); }, 10000);
  p.then(function(db){
    clearTimeout(slow);
    if(!db){ startLocal(); return; }
    store.db = db; S.mode = "db";
    var t = setTimeout(function(){ if(!S.ready) setStatus("Não foi possível confirmar os dados guardados. Tenta mais tarde.", true); }, 10000);
    COLS.forEach(function(col){
      db.collection(col).onSnapshot(function(q){
        onCol(col,q); var fresh=!q.metadata || !q.metadata.fromCache;
        markLoaded(col,fresh); if(S.ready) clearTimeout(t); afterData(col);
      }, function(){ clearTimeout(t); setStatus("Sem ligação ao armazenamento. As alterações não ficam guardadas.", true); });
    });
    db.doc("state/meta").onSnapshot(function(snap){
      var d=snap.exists?(snap.data()||{}):{}; S.start=d.start||null;
      markLoaded("meta", !snap.metadata || !snap.metadata.fromCache); if(S.ready) clearTimeout(t); afterData("meta");
    }, function(){ clearTimeout(t); setStatus("Sem ligação ao armazenamento.", true); });
    db.collection("diary").onSnapshot(function(q){
      S.diary = q.docs.map(function(d){ var o = clone(d.data()); o.id = d.id; return o; });
      sortDiary(); renderDiaryList();
    }, function(){ setStatus("Sem ligação ao diário guardado.", true); });
    try{ window.claude.use("assets").then(function(a){ store.assets=a||null; renderPhotoField(); }, function(){}); }catch(e){}
    try{ window.claude.use("downloads").then(function(d){ store.downloads=d||null; if(currentView()==="dados") $("main").innerHTML=viewDados(); }, function(){}); }catch(e){}
  }, function(){ clearTimeout(slow); startLocal(); });
}
function startLocal(){
  S.mode = "local";
  var d = lsGet(LS_V2,null);
  if(!d){ var old=lsGet("cea-progress",{}); d={done:old.done,steps:old.steps,have:old.have,tests:old.tests,sessions:old.sessions,start:old.start,review:lsGet("cea-review",{})}; }
  applyImport(d,true);
  S.diary = lsGet(LS_D,[]); sortDiary();
  S.ready = true; S.readyRev = true; S.first=false;
  setStatus("Progresso guardado só neste browser");
  render(true);
}
function snapshotAll(){
  return {versao:2, exportado:new Date().toISOString(), start:S.start||null, done:clone(S.done), steps:clone(S.steps), have:clone(S.have),
          tests:clone(S.tests), sessions:clone(S.sessions), hours:clone(S.hours), review:clone(S.review), casos:clone(S.casos)};
}
function saveLocal(){ lsSet(LS_V2, snapshotAll()); }
function put(col,id,data){
  if(S.mode==="local"){ saveLocal(); return true; }
  var gate = col==="state" ? S.loaded.meta : S.loaded[col];
  if(S.mode!=="db" || !gate){ setStatus("Ainda a carregar os dados guardados. Tenta de novo daqui a pouco.", true); return false; }
  var key=col+"/"+id, ref = store.db.doc(col+"/"+id), prev=store.chains[key]||Promise.resolve();
  store.chains[key]=prev.then(function(){ return ref.set(data); }).catch(function(){ setStatus("Não foi possível guardar a última alteração.", true); });
  return true;
}
function saveLesson(id){ put("lessons",id,{done:!!S.done[id], steps:clone(S.steps[id])}); }
function saveMaterial(lv){ var o={}; Object.keys(S.have).forEach(function(k){ var p=k.split(":"); if(p[0]===String(lv) && S.have[k]) o[p[1]]=true; }); put("material","n"+lv,o); }
function saveTest(mid){ put("tests",mid,clone(S.tests[mid])); }
function saveWeek(wk){ put("weeks",wk,{s:clone(S.sessions[wk]), h:(typeof S.hours[wk]==="number"?S.hours[wk]:null)}); }
function saveRev(key){ if(S.mode==="db" && !S.readyRev) return; put("review",docId(key),clone(S.review[key])); }
function saveCaso(id){ put("casos",id,clone(S.casos[id])); }
function saveMeta(){ put("state","meta",{start:S.start||null}); }

/* ============ CÓPIA DE SEGURANÇA ============ */
function applyImport(d,silent){
  d=d||{};
  S.start=d.start||null; S.done=clone(d.done); S.steps=clone(d.steps); S.have=clone(d.have); S.tests=clone(d.tests);
  S.sessions=clone(d.sessions); S.hours=clone(d.hours); S.review=clone(d.review); S.casos=clone(d.casos);
  Object.keys(S.done).forEach(function(k){ if(!S.done[k]) delete S.done[k]; });
  Object.keys(S.have).forEach(function(k){ if(!S.have[k]) delete S.have[k]; });
}
function exportText(){ var o=snapshotAll(); o.diario=S.diary.map(function(e){ return clone(e); }); return JSON.stringify(o,null,1); }
function writeAllFromState(diary,done){
  if(S.mode==="local"){ saveLocal(); if(diary){ S.diary=diary; sortDiary(); lsSet(LS_D,S.diary); } done(); return; }
  var jobs=[], ids={};
  allLessons().forEach(function(x){ ids[x.l.id]=1; });
  Object.keys(S.done).concat(Object.keys(S.steps)).forEach(function(k){ ids[k]=1; });
  Object.keys(ids).forEach(function(id){ if(S.done[id] || (S.steps[id]&&Object.keys(S.steps[id]).length)) jobs.push(function(){ saveLesson(id); }); });
  COURSE.forEach(function(lv){ jobs.push(function(){ saveMaterial(lv.n); }); });
  Object.keys(S.tests).forEach(function(k){ jobs.push(function(){ saveTest(k); }); });
  Object.keys(S.sessions).forEach(function(k){ jobs.push(function(){ saveWeek(k); }); });
  Object.keys(S.review).forEach(function(k){ jobs.push(function(){ saveRev(k); }); });
  Object.keys(S.casos).forEach(function(k){ jobs.push(function(){ saveCaso(k); }); });
  jobs.push(function(){ saveMeta(); });
  (diary||[]).forEach(function(e){ jobs.push(function(){ var o=clone(e), id=o.id; delete o.id; if(id && /^[A-Za-z0-9_\-.~:@+]+$/.test(id)) store.db.doc("diary/"+id).set(o); else store.db.collection("diary").add(o); }); });
  var i=0; (function step(){ if(i>=jobs.length){ done(); return; } try{ jobs[i](); }catch(e){} i++; setTimeout(step,120); })();
}

/* ============ ÍNDICES E CÁLCULOS ============ */
function allLessons(){
  var out=[]; COURSE.forEach(function(lv){ lv.modules.forEach(function(m){ m.lessons.forEach(function(l){ out.push({l:l,m:m,lv:lv}); }); }); });
  return out;
}
function fullLessons(){ return allLessons().filter(function(x){return x.m.full;}); }
function findLesson(id){ var r=null; allLessons().forEach(function(x){ if(x.l.id===id) r=x; }); return r; }
function findModule(id){ var r=null; COURSE.forEach(function(lv){ lv.modules.forEach(function(m){ if(m.id===id) r={m:m,lv:lv}; }); }); return r; }
function nextLesson(){ var f=fullLessons(); for(var i=0;i<f.length;i++){ if(!S.done[f[i].l.id]) return f[i]; } return null; }
function stepsDone(l){ var s=S.steps[l.id]||{}, n=0; for(var i=0;i<l.passos.length;i++){ if(s[i]) n++; } return n; }
function slotCount(wk){ var s=S.sessions[wk]||{}, n=0; for(var i=0;i<5;i++){ if(s[i]) n++; } return n; }
function weekEst(wk){ var s=S.sessions[wk]||{}, h=0; for(var i=0;i<4;i++){ if(s[i]) h+=2; } if(s[4]) h+=7; return h; }
function weekHours(wk){ return typeof S.hours[wk]==="number" ? S.hours[wk] : weekEst(wk); }
function streak(){ var wk=monday(today()), n=0; if(slotCount(wk)>=4) n++; for(var k=0;k<200;k++){ wk=addDays(wk,-7); if(slotCount(wk)>=4) n++; else break; } return n; }
function courseWeek(){ return S.start ? Math.floor(daysBetween(monday(S.start),monday(today()))/7)+1 : null; }
function totalWeeks(){ return COURSE.reduce(function(a,l){return a+l.sem;},0); }
function totalFolga(){ return COURSE.reduce(function(a,l){return a+(l.folga||0);},0); }
function qOf(key){
  var pr = key.indexOf("p:")===0, k = pr?key.slice(2):key, p=k.split("#"), r=findLesson(p[0]);
  if(!r||!r.m.full) return null;
  if(pr){ var it=(r.l.dominas||[])[+p[1]]; return it?{l:r.l,q:it,a:null,pr:true}:null; }
  var qa=r.l.verif[+p[1]]; return qa?{l:r.l,q:qa[0],a:qa[1],pr:false}:null;
}
function dueKeys(){ var t=today(); return Object.keys(S.review).filter(function(k){ return S.review[k] && S.review[k].due && S.review[k].due<=t && qOf(k); }).sort(); }

/* ============ NAVEGAÇÃO ============ */
function currentView(){ var h=(location.hash||"").replace(/^#/,""); return h||"inicio"; }
function levelOfView(v){ var m; if((m=/^n(\d)$/.exec(v))) return +m[1]; if((m=/^[ml](\d)/.exec(v))) return +m[1]; return null; }
function renderNav(){
  var v=currentView(), cur=levelOfView(v), top=/^caso-/.test(v)?"casos":v;
  $("levels").innerHTML=COURSE.map(function(lv){
    return '<a href="#n'+lv.n+'"'+(lv.n===cur?' aria-current="page"':'')+'><span class="lvl-n">N'+lv.n+'</span>'+esc(lv.t)+'</a>';
  }).join("");
  var tops=document.querySelectorAll("[data-top]");
  for(var i=0;i<tops.length;i++){ if(tops[i].getAttribute("data-top")===top) tops[i].setAttribute("aria-current","page"); else tops[i].removeAttribute("aria-current"); }
  refreshBadge();
}
function refreshBadge(){ var b=$("rev-badge"), n=dueKeys().length; if(!b) return; if(n){ b.textContent=n; b.removeAttribute("hidden"); } else b.setAttribute("hidden",""); }

/* ============ INÍCIO ============ */
function viewHome(){
  var f=fullLessons(), d=f.filter(function(x){return S.done[x.l.id];}).length, wk=monday(today()), cw=courseWeek(), nx=nextLesson();
  var due=dueKeys().length, hrs=weekHours(wk), ss=S.sessions[wk]||{}, firstFree=-1, tw=totalWeeks(), tf=totalFolga();
  for(var i=0;i<5;i++){ if(!ss[i]){ firstFree=i; break; } }
  var tiles='<div class="tiles">'
   +'<div class="tile"><span class="v">'+(cw?cw:"—")+'<small> de '+(tw+tf)+'</small></span><span class="k">Semana do curso ('+tw+' de trabalho e '+tf+' de folga)</span></div>'
   +'<div class="tile"><span class="v">'+hrs+'<small> de 15 h</small></span><span class="k">Horas esta semana'+(typeof S.hours[wk]==="number"?' (reais)':' (estimadas)')+'</span></div>'
   +'<div class="tile"><span class="v">'+streak()+'</span><span class="k">Semanas seguidas cumpridas</span></div>'
   +'<div class="tile"><span class="v">'+d+'<small> de '+f.length+'</small></span><span class="k">Lições disponíveis concluídas</span></div>'
   +'<a class="tile'+(due?' attn':'')+'" href="#revisao" style="text-decoration:none;color:inherit"><span class="v">'+due+'</span><span class="k">Para rever hoje</span></a>'
   +'</div>';
  var slots='<div class="slots">'+SLOTS.map(function(s,i){
     return '<button type="button" data-act="slot" data-i="'+i+'" aria-pressed="'+(ss[i]?'true':'false')+'"'+(i===firstFree?' class="next"':'')+(S.ready?'':' disabled')+'><span class="s1">'+esc(s[0])+(ss[i]?' · feita':'')+'</span><span>'+esc(s[1])+'</span></button>';
   }).join("")+'</div>'
   +'<div class="row"><label for="hrs-real" class="muted" style="font-size:.88rem">Horas reais desta semana (opcional)</label><input type="number" id="hrs-real" min="0" max="80" step="0.5" style="width:90px" value="'+(typeof S.hours[wk]==="number"?S.hours[wk]:"")+'"'+(S.ready?'':' disabled')+'></div>';
  var next;
  if(nx){ var sd=stepsDone(nx.l), st=nx.l.passos.length;
    next='<div class="card"><span class="eyebrow">Próximo passo</span><h2>'+esc(nx.l.id)+' · '+esc(nx.l.t)+'</h2><p>'+esc(nx.l.obj)+'</p>'
     +'<div class="row"><a class="btn" href="#l'+hId(nx.l.id)+'">'+(sd?'Continuar a lição':'Abrir a lição')+'</a><span class="muted">'+sd+' de '+st+' passos do exercício</span><span class="bar" style="flex:1 1 120px"><i style="width:'+Math.round(100*sd/st)+'%"></i></span></div></div>';
  } else next='<div class="card"><span class="eyebrow">Próximo passo</span><h2>Módulos disponíveis concluídos</h2><p>Faz o teste prático do último módulo, regista o resultado na página do módulo e diz «próximo módulo» ao mentor.</p></div>';
  var curLv = nx ? nx.lv.n : -1;
  var path='<ol class="path">'+COURSE.map(function(lv){
     var ls=[], fl=0, dn=0; lv.modules.forEach(function(m){ m.lessons.forEach(function(l){ ls.push(l); if(m.full){ fl++; if(S.done[l.id]) dn++; } }); });
     var fin = fl===ls.length && dn===fl;
     return '<li class="'+(fin?'fin':(lv.n===curLv?'cur':''))+'"><a href="#n'+lv.n+'"><span class="pn">NÍVEL '+lv.n+' · '+lv.sem+(lv.folga?'+'+lv.folga:'')+' SEM</span><span class="pt">'+esc(lv.t)+'</span><span class="pw">'+(fl?dn+' de '+ls.length+' lições':ls.length+' lições, em breve')+'</span></a></li>';
   }).join("")+'</ol>';
  return '<div class="col wide">'
   +'<div class="hero"><span class="eyebrow">Do zero à reparação de ECUs e módulos · referência VAG PQ35</span><h1>Curso de eletrónica automóvel</h1>'
   +'<p class="lead">Sete níveis, do primeiro ponto de solda até reparares um módulo automóvel comprado como avariado. Só passas de nível com o capstone aprovado.</p>'
   +(S.start?'<span class="muted">Começaste a '+dm(S.start)+'/'+S.start.slice(0,4)+'.</span>':'<div><button type="button" data-act="start"'+(S.ready?'':' disabled')+'>Começar o curso hoje</button></div>')+'</div>'
   +tiles
   +'<section class="sec"><h2>Esta semana</h2><p class="muted">Carrega em cada sessão quando a terminares. Quatro das cinco contam como semana cumprida. Se souberes as horas reais, escreve-as: substituem a estimativa.</p>'+slots+'</section>'
   +next
   +'<section class="sec"><h2>Percurso</h2><p class="muted">A duração inclui semanas de folga por nível para férias, encomendas atrasadas e módulos repetidos. Cerca de '+Math.round((tw+tf)/4.33)+' meses no total.</p>'+path+'</section>'
   +'<div class="box crit" style="max-width:68ch"><span class="lab">Regra em vigor até ao módulo 2.5</span><p>Nada que ligue aos 230 V é aberto na tua bancada. Só equipamento a pilhas, USB, 12 V ou com transformador externo.</p></div>'
   +'<section class="sec" style="max-width:68ch"><h2>Como usar esta página</h2>'+list([
     "Cada lição tem quatro separadores: Conceito, Aprender, Exercício e Verificação. O Conceito abre com um resumo de 30 segundos; o aprofundamento é opcional.",
     "No Exercício marcas os passos à medida que os fazes. O «Modo bancada» mostra um passo de cada vez em letras grandes e mantém o ecrã ligado quando o browser deixa.",
     "Na Verificação escreves a resposta (fica guardada), revelas a correta e classificas. As competências práticas também se classificam. Tudo volta à página Revisão na data certa.",
     "Em Casos treinas diagnóstico: escolhes que medições fazer, cada uma custa tempo, e no fim indicas a causa.",
     "O teste de cada módulo exige que mandes fotografias e medições ao mentor. A avaliação não é só tua.",
     "Faz uma cópia de segurança em Dados uma vez por mês."
   ],true)+'</section></div>';
}

/* ============ MATERIAL, ORÇAMENTO E NÍVEIS ============ */
function lvCost(lv){ var a=0,b=0; lv.material.forEach(function(it){ if(it.a!=null && !it.opt){ a+=it.a; b+=it.b; } }); return [a,b]; }
function budgetTable(){
  var wk=0, ca=0, cb=0, rows=COURSE.map(function(lv){
    var c=lvCost(lv), avail=BUDGET.inicial+BUDGET.mensal*Math.floor(wk/4.33);
    ca+=c[0]; cb+=c[1];
    var diff=avail-cb, cls=diff>=0?'pill on':(avail-ca>=0?'pill due':'pill');
    var r='<tr><td>Nível '+lv.n+'</td><td class="num">'+eur(c[0],c[1])+'</td><td class="num">'+eur(ca,cb)+'</td><td class="num">'+avail+' €</td><td><span class="'+cls+'">'+(diff>=0?'chega':(avail-ca>=0?'só na gama baixa':'falta '+(ca-avail)+'–'+(cb-avail)+' €'))+'</span></td></tr>';
    wk+=lv.sem+(lv.folga||0); return r;
  }).join("");
  return '<div class="tw"><table><thead><tr><th>Nível</th><th class="num">Custo do nível</th><th class="num">Acumulado</th><th class="num">Disponível no início</th><th>Situação</th></tr></thead><tbody>'+rows+'</tbody></table></div>'
   +'<p class="muted">Disponível = '+BUDGET.inicial+' € iniciais + '+BUDGET.mensal+' € por mês completo desde o início do curso, contando as semanas de folga. Exclui opcionais e itens «a consultar» (curso presencial, ferramenta de leitura de ECUs, formação de alta tensão), que podem somar centenas a milhares de euros.</p>';
}
function materialTable(lv){
  var a=0,b=0,ra=0,rb=0;
  var rows=lv.material.map(function(it){
    var key=lv.n+":"+it.k, has=!!S.have[key];
    if(it.a!=null && !it.opt){ a+=it.a; b+=it.b; if(!has){ ra+=it.a; rb+=it.b; } }
    return '<tr><td><label class="chk" for="hv-'+lv.n+'-'+it.k+'"><input type="checkbox" id="hv-'+lv.n+'-'+it.k+'" data-have="'+esc(key)+'"'+(has?' checked':'')+(S.ready?'':' disabled')+'><span class="muted" style="font-weight:400;font-size:.8rem">tenho</span></label></td><td>'+esc(it.t)+(it.opt?' <span class="pill">opcional</span>':'')+'</td><td class="muted">'+esc(it.q)+'</td><td class="num">'+eur(it.a,it.b)+'</td></tr>';
  }).join("");
  return '<div class="tw"><table><thead><tr><th>Estado</th><th>Material</th><th>Quando entra</th><th class="num">Preço estimado</th></tr></thead><tbody>'+rows
   +'<tr class="tot"><td></td><td>Total do nível, sem opcionais</td><td class="muted" data-rest="'+lv.n+'">Falta comprar: '+eur(ra,rb)+'</td><td class="num">'+eur(a,b)+'</td></tr></tbody></table></div>';
}
function viewMaterial(){
  var h='<div class="col wide"><div class="hero"><span class="eyebrow">Material</span><h1>Material por nível</h1><p class="lead">Compra só o material do nível em que estás. A coluna «Quando entra» diz a lição em que cada item passa a ser preciso. Marca o que já tens para veres o que falta.</p></div>'
   +'<div class="box warn" style="max-width:68ch"><span class="lab">Preços</span><p>'+esc(typeof PRECOS_NOTA!=="undefined"?PRECOS_NOTA:"São estimativas para compras online com envio para Portugal. Verifica antes de comprar. Os modelos são exemplos de gama, podes escolher equivalentes.")+'</p></div>'
   +'<section class="sec"><h2>Orçamento contra o plano</h2>'+budgetTable()+'</section>';
  COURSE.forEach(function(lv){ h+='<section class="sec"><h2>Nível '+lv.n+' · '+esc(lv.t)+'</h2>'+materialTable(lv)+'</section>'; });
  return h+'</div>';
}
function capHtml(c){
  if(!c) return "";
  return '<section class="sec"><h2>Capstone em detalhe</h2><div class="card"><p>'+esc(c.objetivo)+'</p>'
   +(c.preparacao?'<h3>Preparação</h3>'+list(c.preparacao,true):'')
   +(c.avarias?'<h3>As cinco avarias</h3><div class="tw"><table><thead><tr><th>Avaria</th><th>Como introduzir, de forma reversível</th></tr></thead><tbody>'+c.avarias.map(function(a){return '<tr><td>'+esc(a[0])+'</td><td>'+esc(a[1])+'</td></tr>';}).join("")+'</tbody></table></div>':'')
   +(c.solo?'<div class="box"><span class="lab">Sem ninguém em casa</span><p>'+esc(c.solo)+'</p></div>':'')
   +(c.procedimento?'<h3>Procedimento</h3>'+list(c.procedimento,true):'')
   +(c.entregaveis?'<h3>Entregáveis</h3>'+list(c.entregaveis):'')
   +(c.criterios?'<h3>Aprovado se</h3>'+list(c.criterios):'')
   +(c.reprova?'<h3>Reprovado</h3><p>'+esc(c.reprova)+'</p>':'')+'</div></section>';
}
function viewLevel(n){
  var lv=COURSE[n]; if(!lv) return viewHome();
  var c=lvCost(lv);
  var h='<div class="col wide"><div class="hero"><span class="eyebrow">Nível '+lv.n+' · '+lv.sem+(lv.sem===1?' semana':' semanas')+(lv.folga?' + '+lv.folga+' de folga':'')+' · material '+eur(c[0],c[1])+'</span><h1>'+esc(lv.t)+'</h1>'
   +'<p class="lead"><strong>Capstone.</strong> '+esc(lv.capstone)+'</p></div>';
  if(lv.externa) h+='<div class="box warn" style="max-width:68ch"><span class="lab">Formação externa neste nível</span><p>'+esc(lv.externa)+'</p></div>';
  h+='<section class="sec"><h2>Módulos e lições</h2>';
  lv.modules.forEach(function(m){
    var t=S.tests[m.id];
    h+='<div class="card"><div class="row"><h3><a href="#m'+hId(m.id)+'">'+esc(m.id)+' · '+esc(m.t)+'</a></h3><span class="pill">'+m.sem+(m.sem===1?' semana':' semanas')+'</span>'+(m.full?'':'<span class="pill">em breve</span>')+(t&&t.res==="aprovado"?'<span class="pill on">teste aprovado</span>':'')+'</div>'
      +'<p class="muted">Projeto: '+esc(m.projeto)+'</p><ul class="plain">'
      +m.lessons.map(function(l){ return '<li>'+(m.full?'<a href="#l'+hId(l.id)+'">':'')+'<strong>'+esc(l.id)+' '+esc(l.t)+'</strong>'+(m.full?'</a>':'')+'. '+esc(l.obj)+(S.done[l.id]?' <span class="pill on">concluída</span>':'')+'</li>'; }).join("")
      +'</ul></div>';
  });
  h+='</section>'+capHtml(lv.capDetail)+'<section class="sec"><h2>Material necessário para este nível</h2>'+materialTable(lv)+'<p class="muted">Preços estimados, por confirmar. A lista completa e o orçamento estão em <a href="#material">Material por nível</a>.</p></section></div>';
  return h;
}

/* ============ MÓDULO ============ */
function testCard(m){
  var t=S.tests[m.id]||{}, c=t.c||{};
  return '<form class="card" id="tform" data-mid="'+esc(m.id)+'" autocomplete="off"><h3>Registo do teste prático</h3><p>'+esc(m.teste)+'</p>'
   +'<div class="stack">'+m.criterios.map(function(x,i){ return '<label class="chk" for="tc-'+i+'" style="font-weight:400;align-items:flex-start"><input type="checkbox" id="tc-'+i+'" data-tc="'+i+'"'+(c[i]?' checked':'')+'><span>'+esc(x)+'</span></label>'; }).join("")+'</div>'
   +'<div class="grid2"><div class="field"><label for="t-date">Data do teste</label><input type="date" id="t-date" value="'+esc(t.date||today())+'"></div>'
   +'<div class="field"><label for="t-res">Resultado</label><select id="t-res"><option value="">Por fazer</option><option value="aprovado"'+(t.res==="aprovado"?' selected':'')+'>Aprovado</option><option value="reprovado"'+(t.res==="reprovado"?' selected':'')+'>Reprovado</option></select></div></div>'
   +'<div class="field"><label for="t-nota">Notas</label><span class="hint">O que falhou, tempos, o que repetir, o que o mentor apontou.</span><textarea id="t-nota">'+esc(t.nota||"")+'</textarea></div>'
   +'<p class="muted"><strong>Reprovado:</strong> '+esc(m.reprova)+'</p>'
   +'<div class="row"><button type="submit"'+(S.ready?'':' disabled')+'>Guardar registo</button><span class="muted" id="tmsg" role="status"></span></div></form>';
}
function viewModule(id){
  var r=findModule(id); if(!r) return viewHome();
  var m=r.m, lv=r.lv;
  var h='<div class="col"><div class="hero"><span class="eyebrow"><a href="#n'+lv.n+'">Nível '+lv.n+'</a> · Módulo '+esc(m.id)+' · '+m.sem+(m.sem===1?' semana':' semanas')+'</span><h1>'+esc(m.t)+'</h1>'+(m.full?'<p>'+esc(m.objetivo)+'</p>':'')+'</div>';
  if(!m.full){
    h+='<div class="box warn"><span class="lab">Em breve</span><p>Este módulo é desenvolvido quando concluíres o anterior. Diz «próximo módulo» ao mentor com o resultado do teste prático.</p></div>'
     +sec("Projeto final",'<p>'+esc(m.projeto)+'</p>')
     +sec("Lições previstas",'<ul class="plain">'+m.lessons.map(function(l){return '<li><strong>'+esc(l.id)+' '+esc(l.t)+'</strong>. '+esc(l.obj)+'</li>';}).join("")+'</ul>')+'</div>';
    return h;
  }
  h+=sec("Pré-requisitos e duração",'<p>'+esc(m.prereq)+' '+esc(m.duracao)+'</p>')
   +sec("Lições",'<ul class="plain">'+m.lessons.map(function(l){return '<li><a href="#l'+hId(l.id)+'"><strong>'+esc(l.id)+' '+esc(l.t)+'</strong></a>. '+esc(l.obj)+'</li>';}).join("")+'</ul>')
   +sec("Projeto final do módulo",'<p>'+esc(m.projeto)+'</p>')
   +sec("Avaliação",'<div class="box"><span class="lab">Validação externa</span><p>Antes de marcares «Aprovado», manda ao mentor as fotografias das juntas ou das medições e a entrada do diário. Para soldadura, podes também pedir crítica no fórum EEVblog (secção Beginners) ou em r/soldering.</p></div>'+testCard(m))
   +'<section class="sec"><h2>Respostas às verificações</h2><p class="muted">Abre cada resposta só depois de teres escrito a tua.</p>';
  m.lessons.forEach(function(l){
    h+='<h3>'+esc(l.id)+' '+esc(l.t)+'</h3><div class="stack">'+l.verif.map(function(qa,i){
      return '<details class="ans"><summary>'+(i+1)+'. '+esc(qa[0])+'</summary><p>'+esc(qa[1])+'</p></details>';
    }).join("")+'</div>';
  });
  return h+'</section></div>';
}

/* ============ VERIFICAÇÃO ATIVA E REVISÃO ============ */
function qStat(key){
  var r=S.review[key];
  if(!r || !r.due) return ["por classificar","pill"];
  if(r.due<=today()) return ["para rever hoje","pill due"];
  return ["próxima revisão: "+dm(r.due),"pill on"];
}
function qaHtml(key,q,a,tag){
  var sid=key.replace(/[^A-Za-z0-9]/g,"-"), st=qStat(key), txt=(S.review[key]&&S.review[key].txt)||"";
  return '<div class="qa" data-q="'+esc(key)+'">'+(tag?'<span class="eyebrow">'+esc(tag)+'</span>':'')+'<span class="qq">'+esc(q)+'</span>'
   +'<div class="field"><label for="qa-'+sid+'">A tua resposta <span class="muted" style="font-weight:400">(fica guardada)</span></label><textarea id="qa-'+sid+'" data-qtxt="'+esc(key)+'">'+esc(txt)+'</textarea></div>'
   +'<div class="row"><button type="button" class="ghost" data-act="q-reveal">Revelar resposta</button><span class="'+st[1]+'" data-qstat="'+esc(key)+'">'+esc(st[0])+'</span></div>'
   +'<div class="ans" hidden><p>'+esc(a)+'</p><div class="row" style="margin-top:10px"><span class="muted">Como correu?</span>'
   +'<button type="button" data-act="q-rate" data-r="2">Sabia</button><button type="button" class="ghost" data-act="q-rate" data-r="1">Mais ou menos</button><button type="button" class="ghost" data-act="q-rate" data-r="0">Não sabia</button></div></div></div>';
}
function prHtml(key,item,tag){
  var st=qStat(key);
  return '<div class="qa" data-q="'+esc(key)+'">'+(tag?'<span class="eyebrow">'+esc(tag)+'</span>':'')+'<span class="qq">'+esc(item)+'</span>'
   +'<p class="muted">Faz isto agora na bancada, sem consultar a lição, e classifica com honestidade.</p>'
   +'<div class="row"><button type="button" data-act="q-rate" data-r="2">Consegui</button><button type="button" class="ghost" data-act="q-rate" data-r="1">Com dificuldade</button><button type="button" class="ghost" data-act="q-rate" data-r="0">Não consegui</button><span class="'+st[1]+'" data-qstat="'+esc(key)+'">'+esc(st[0])+'</span></div></div>';
}
function rate(key,r){
  var rec=clone(S.review[key]), days;
  if(r===2){ rec.n=(rec.n||0)+1; days=[7,14,30,60,120][Math.min(rec.n-1,4)]; }
  else if(r===1){ rec.n=rec.n||0; days=3; }
  else { rec.n=0; days=1; }
  rec.r=r; rec.last=today(); rec.due=addDays(today(),days);
  S.review[key]=rec; saveRev(key); refreshQa();
}
function saveDraft(key,txt){
  clearTimeout(store.timers[key]);
  store.timers[key]=setTimeout(function(){ var rec=clone(S.review[key]); if((rec.txt||"")===txt) return; rec.txt=txt; S.review[key]=rec; saveRev(key); }, 1200);
}
function refreshQa(){
  var els=document.querySelectorAll("[data-qstat]");
  for(var i=0;i<els.length;i++){ var st=qStat(els[i].getAttribute("data-qstat")); els[i].textContent=st[0]; els[i].className=st[1]; }
  refreshBadge();
}
function afterReview(){
  var v=currentView();
  if(v==="revisao" && !S.revTouched) $("main").innerHTML=viewReview();
  else if(v==="inicio") $("main").innerHTML=viewHome();
  refreshQa();
}
function viewReview(){
  var keys=dueKeys(), tot=Object.keys(S.review).filter(function(k){return S.review[k]&&S.review[k].due;}).length;
  var h='<div class="col lesson"><div class="hero"><span class="eyebrow">Repetição espaçada</span><h1>Revisão</h1><p class="lead">As perguntas e as competências práticas que já classificaste voltam aqui na data certa. Se correu bem, o intervalo cresce (7, 14, 30, 60, 120 dias). Se não, voltam no dia seguinte.</p>'
   +'<div class="meta"><span><b>'+keys.length+'</b> para hoje</span><span><b>'+tot+'</b> em acompanhamento</span></div></div>';
  if(!keys.length) h+='<div class="box"><span class="lab">Em dia</span><p>'+(tot?'Não há nada para rever hoje.':'Ainda não classificaste nada. Começa pelo separador Verificação de uma lição.')+'</p></div>';
  keys.forEach(function(k){ var x=qOf(k); h+= x.pr ? prHtml(k,x.q,"Prática · lição "+x.l.id) : qaHtml(k,x.q,x.a,"Lição "+x.l.id+" · "+x.l.t); });
  return h+'</div>';
}

/* ============ LIÇÃO ============ */
var TABS=["Conceito","Aprender","Exercício","Verificação"];
function setTab(i,focus){
  S.tab=i;
  for(var k=0;k<TABS.length;k++){
    var b=$("tab-"+k), p=$("panel-"+k); if(!b||!p) return;
    b.setAttribute("aria-selected",k===i?"true":"false"); b.setAttribute("tabindex",k===i?"0":"-1");
    if(k===i) p.removeAttribute("hidden"); else p.setAttribute("hidden","");
  }
  if(focus) $("tab-"+i).focus();
  var tl=document.querySelector(".tabs"); if(tl && tl.scrollIntoView) tl.scrollIntoView();
}
function linksHtml(id){
  var ls=(typeof LINKS!=="undefined" && LINKS[id])||[];
  ls=ls.filter(function(x){return okUrl(x[1]);});
  if(!ls.length) return "";
  return sec("Ligações diretas",'<ul class="plain">'+ls.map(function(x){return '<li><a href="'+esc(x[1])+'" target="_blank" rel="noopener">'+esc(x[0])+'</a>'+(x[2]?' <span class="muted">'+esc(x[2])+'</span>':'')+'</li>';}).join("")+'</ul><p class="muted">Abrem fora da página. Verificadas em dezembro de 2026.</p>');
}
function viewLesson(id){
  var r=findLesson(id); if(!r || !r.m.full) return viewHome();
  var l=r.l, m=r.m, lv=r.lv, f=fullLessons(), idx=-1;
  f.forEach(function(x,i){ if(x.l.id===id) idx=i; });
  var prev=idx>0?f[idx-1].l:null, next=idx<f.length-1?f[idx+1].l:null;
  var conceito=paras(l.conceito);
  if(l.lista) conceito+='<div class="box crit"><span class="lab">Lista de nunca</span>'+list(l.lista,true)+'</div>';
  if(l.modelo) conceito+='<div class="box"><span class="lab">Modelo de registo</span>'+list(l.modelo,true)+'<p><a href="#diario">Abrir o Diário de bancada</a></p></div>';
  if(l.rotina) conceito+='<div class="box"><span class="lab">Rotina semanal proposta</span>'+list(l.rotina)+'</div>';
  var sd=stepsDone(l), st=l.passos.length, ss=S.steps[l.id]||{};
  var steps='<ol class="steps">'+l.passos.map(function(p,i){
     return '<li><label for="st-'+i+'"><input type="checkbox" id="st-'+i+'" data-step="'+esc(l.id)+':'+i+'"'+(ss[i]?' checked':'')+(S.ready?'':' disabled')+'><span class="sn">'+(i+1)+'</span><span class="stx">'+esc(p)+'</span></label></li>';
   }).join("")+'</ol>';
  var panels=[
    sec("Objetivo",'<p class="lead">'+esc(l.obj)+'</p>')
     +(l.resumo?'<div class="box"><span class="lab">Em 30 segundos</span>'+list(l.resumo)+'</div>':'')
     +figure(l.id)
     +sec("Conceito essencial",conceito)
     +(l.ref?sec("Valores de referência",'<div class="refgrid">'+l.ref.map(function(x){return '<div><span class="rv">'+esc(x[1])+'</span><span class="rk">'+esc(x[0])+'</span></div>';}).join("")+'</div>'):"")
     +(l.mais&&l.mais.length?'<details class="deep"><summary>Aprofundar (opcional, '+l.mais.length+' tópicos)</summary><div class="stack" style="margin-top:10px">'+paras(l.mais)+'</div></details>':''),
    sec("Como aprender isto",'<p>'+esc(l.como)+'</p>')
     +sec("Onde aprender",list(l.onde))
     +linksHtml(l.id)
     +sec("Revisão espaçada",'<p>'+esc(l.rev)+'</p>'),
    '<div class="box warn"><span class="lab">Segurança nesta lição</span><p>'+esc(l.seg)+'</p></div>'
     +sec("Material necessário para esta lição",list(l.material))
     +sec("Exercício prático na bancada",'<div class="row"><button type="button" data-act="bench" data-id="'+esc(l.id)+'">Modo bancada</button><span class="muted">Um passo de cada vez, em letras grandes.</span></div>'+steps+'<div class="box"><span class="lab">Resultado esperado</span><p>'+esc(l.resultado)+'</p></div>')
     +(l.desafios?sec("Para ir mais fundo",'<p class="muted">Opcional. Faz depois de cumprires o resultado esperado.</p>'+list(l.desafios)):"")
     +sec("Erros comuns",l.pares?'<div class="pairs">'+l.pares.map(function(p){return '<div class="pair"><div class="no"><span class="pl">Errado</span><span>'+esc(p[0])+'</span></div><div class="yes"><span class="pl">Certo</span><span>'+esc(p[1])+'</span></div></div>';}).join("")+'</div>':list(l.erros||[])),
    sec("Verificação",'<p class="muted">Escreve a resposta de memória, revela a correta e classifica. A pergunta volta à página <a href="#revisao">Revisão</a> na data certa.</p><div class="stack">'+l.verif.map(function(x,i){return qaHtml(l.id+"#"+i,x[0],x[1],"Pergunta "+(i+1));}).join("")+'</div>')
     +(l.dominas?sec("Competências práticas",'<p class="muted">Sinais de que dominas a lição. Testa cada um na bancada; também voltam à Revisão.</p><div class="stack">'+l.dominas.map(function(x,i){return prHtml("p:"+l.id+"#"+i,x,"Prática "+(i+1));}).join("")+'</div>'):"")
     +'<div class="card"><label class="chk" for="done-'+hId(l.id)+'"><input type="checkbox" id="done-'+hId(l.id)+'" data-done="'+esc(l.id)+'"'+(S.done[l.id]?' checked':'')+(S.ready?'':' disabled')+'>Lição concluída: cumpri o resultado esperado do exercício</label></div>'
     +'<div class="pager">'+(prev?'<a class="btn ghost" href="#l'+hId(prev.id)+'">Lição anterior: '+esc(prev.id)+'</a>':'<span></span>')
     +(next?'<a class="btn" href="#l'+hId(next.id)+'">Lição seguinte: '+esc(next.id)+' '+esc(next.t)+'</a>':'<a class="btn" href="#m'+hId(m.id)+'">Avaliação do módulo</a>')+'</div>'
  ];
  return '<div class="col lesson"><div class="hero"><span class="eyebrow"><a href="#n'+lv.n+'">Nível '+lv.n+'</a> · <a href="#m'+hId(m.id)+'">Módulo '+esc(m.id)+' '+esc(m.t)+'</a></span><h1>'+esc(l.id)+' · '+esc(l.t)+'</h1>'
   +'<div class="meta"><span>Tempo <b>'+esc(l.tempo||"—")+'</b></span><span>Risco <b>'+esc(l.risco||"—")+'</b></span><span>Passos <b data-stepn="'+esc(l.id)+'">'+sd+'/'+st+'</b></span><span class="bar" style="flex:1 1 120px"><i data-stepbar="'+esc(l.id)+'" style="width:'+Math.round(100*sd/st)+'%"></i></span></div></div>'
   +'<div class="chips" aria-label="Lições do módulo">'+m.lessons.map(function(x){
      return '<a href="#l'+hId(x.id)+'" data-les="'+esc(x.id)+'" class="'+(S.done[x.id]?'done':'')+'"'+(x.id===l.id?' aria-current="page"':'')+'>'+esc(x.id)+' '+esc(x.t)+'</a>';
    }).join("")+'</div>'
   +'<div class="tabs" role="tablist" aria-label="Partes da lição">'+TABS.map(function(t,i){
      return '<button type="button" role="tab" id="tab-'+i+'" data-tab="'+i+'" aria-controls="panel-'+i+'" aria-selected="'+(i===S.tab?'true':'false')+'" tabindex="'+(i===S.tab?'0':'-1')+'"><span class="tn">'+(i+1)+'</span>'+esc(t)+'</button>';
    }).join("")+'</div>'
   +panels.map(function(p,i){
      return '<div class="panel" role="tabpanel" id="panel-'+i+'" aria-labelledby="tab-'+i+'"'+(i===S.tab?'':' hidden')+'>'+p
       +(i<TABS.length-1?'<div class="pager"><span></span><button type="button" data-tab="'+(i+1)+'">Continuar para '+esc(TABS[i+1])+'</button></div>':'')+'</div>';
    }).join("")+'</div>';
}

/* ============ MODO BANCADA ============ */
function toggleStep(id,i,on){
  var s=clone(S.steps[id]); if(on) s[i]=true; else delete s[i]; S.steps[id]=s; saveLesson(id); applyProgress();
}
function requestWake(){
  store.wakeMsg="";
  try{
    if(navigator.wakeLock && navigator.wakeLock.request){
      navigator.wakeLock.request("screen").then(function(w){ store.wake=w; store.wakeMsg="Ecrã mantido ligado."; renderBench(); },
        function(){ store.wakeMsg="O browser não deixou manter o ecrã ligado. Aumenta o tempo de bloqueio do telemóvel enquanto trabalhas."; renderBench(); });
    } else store.wakeMsg="Este browser não consegue manter o ecrã ligado. Aumenta o tempo de bloqueio do telemóvel enquanto trabalhas.";
  }catch(e){ store.wakeMsg="Não foi possível manter o ecrã ligado."; }
}
function openBench(id){
  var r=findLesson(id); if(!r) return;
  var s=S.steps[id]||{}, i=0; while(i<r.l.passos.length && s[i]) i++;
  if(i>=r.l.passos.length) i=0;
  S.bench={id:id,i:i,fig:false}; requestWake(); renderBench(); $("bench").removeAttribute("hidden");
  var b=$("bench").querySelector("[data-act=b-done]"); if(b) b.focus();
}
function closeBench(){ S.bench=null; $("bench").setAttribute("hidden",""); try{ if(store.wake){ store.wake.release(); store.wake=null; } }catch(e){} }
function renderBench(){
  var b=S.bench; if(!b) return;
  var l=findLesson(b.id).l, n=l.passos.length, hasFig=typeof FIGS!=="undefined" && FIGS[l.id];
  var h='<div class="row" style="justify-content:space-between"><span class="eyebrow">Lição '+esc(l.id)+' · '+esc(l.t)+'</span><div class="row">'+(hasFig?'<button type="button" class="ghost" data-act="b-fig">'+(b.fig?'Esconder diagrama':'Ver diagrama')+'</button>':'')+'<button type="button" class="ghost" data-act="b-close">Fechar</button></div></div>'
   +(store.wakeMsg?'<p class="muted">'+esc(store.wakeMsg)+'</p>':'')
   +(b.fig&&hasFig?figure(l.id):'')
   +'<div class="box warn"><span class="lab">Segurança</span><p>'+esc(l.seg)+'</p></div>';
  if(b.i>=n){
    h+='<span class="bn">Exercício terminado</span><p class="bstep">Confirma o resultado esperado.</p><p class="lead">'+esc(l.resultado)+'</p><div class="bbtns"><button type="button" class="ghost" data-act="b-prev">Anterior</button><button type="button" data-act="b-close">Fechar</button></div>';
  } else {
    var done=(S.steps[l.id]||{})[b.i];
    h+='<span class="bn">Passo '+(b.i+1)+' de '+n+(done?' · feito':'')+'</span><p class="bstep">'+esc(l.passos[b.i])+'</p>'
     +'<div class="bbtns"><button type="button" class="ghost" data-act="b-prev"'+(b.i===0?' disabled':'')+'>Anterior</button><button type="button" data-act="b-done"'+(S.ready?'':' disabled')+'>Feito, seguinte</button></div>';
  }
  $("bench").innerHTML=h;
}
document.addEventListener("visibilitychange",function(){ if(document.visibilityState==="visible" && S.bench && !store.wake) requestWake(); });

/* ============ CASOS DE DIAGNÓSTICO ============ */
function casoList(){ return typeof CASOS!=="undefined" ? CASOS : []; }
function findCaso(id){ var r=null; casoList().forEach(function(c){ if(c.id===id) r=c; }); return r; }
function viewCasos(){
  var cs=casoList();
  var h='<div class="col wide"><div class="hero"><span class="eyebrow">Simulador de diagnóstico</span><h1>Casos</h1><p class="lead">Avarias que não podes provocar sozinho sem saber a resposta. Lês o sintoma, escolhes as medições, cada uma custa tempo, e no fim indicas a causa. O objetivo é acertar com o mínimo de medições, como numa reparação paga.</p></div>'
   +'<div class="box"><span class="lab">Como jogar</span><p>Antes de cada medição, escreve no papel o valor que esperas. Compara com o que aparece. Só depois escolhes a próxima.</p></div><div class="stack">';
  cs.forEach(function(c){
    var r=S.casos[c.id], st=r?(r.ok?'<span class="pill on">resolvido · melhor '+r.melhor+' min</span>':'<span class="pill due">'+r.tent+(r.tent===1?' tentativa':' tentativas')+', por resolver</span>'):'<span class="pill">por fazer</span>';
    h+='<div class="card"><div class="row"><span class="pill">depois da lição '+esc(c.depois)+'</span>'+st+'</div><h3><a href="#caso-'+esc(c.id)+'">'+esc(c.t)+'</a></h3><p class="muted">'+esc(c.sintoma)+'</p></div>';
  });
  return h+'</div></div>';
}
function viewCaso(id){
  var c=findCaso(id); if(!c) return viewCasos();
  if(!S.caso || S.caso.id!==id) S.caso={id:id, seen:[], pick:null, done:false};
  var k=S.caso, min=k.seen.reduce(function(a,mid){ var m=c.medicoes.filter(function(x){return x.id===mid;})[0]; return a+(m?m.custo:0); },0);
  var h='<div class="col lesson"><div class="hero"><span class="eyebrow"><a href="#casos">Casos</a> · depois da lição '+esc(c.depois)+'</span><h1>'+esc(c.t)+'</h1>'
   +'<p><strong>Equipamento.</strong> '+esc(c.equip)+'</p><p><strong>Sintoma.</strong> '+esc(c.sintoma)+'</p>'+(c.contexto?'<p class="muted">'+esc(c.contexto)+'</p>':'')
   +'<div class="meta"><span>Tempo gasto <b>'+min+' min</b></span><span>Medições <b>'+k.seen.length+'</b></span><span>Ideal <b>'+c.ideal+' min</b></span></div></div>';
  h+=sec("Medições disponíveis",'<div class="stack">'+c.medicoes.map(function(m){
      var seen=k.seen.indexOf(m.id)>=0;
      return '<div class="card"><div class="row" style="justify-content:space-between"><strong>'+esc(m.t)+'</strong><span class="pill">'+m.custo+' min</span></div>'
        +(seen?'<p class="lead" style="font-family:var(--font-mono)">'+esc(m.v)+'</p>':'<div><button type="button" class="ghost" data-act="c-med" data-m="'+esc(m.id)+'"'+(k.done?' disabled':'')+'>Medir</button></div>')+'</div>';
    }).join("")+'</div>');
  if(!k.done){
    h+='<form id="cform" class="card"><h3>Qual é a causa?</h3><div class="stack">'+c.causas.map(function(x,i){
       return '<label class="chk" for="cz-'+i+'" style="font-weight:400;align-items:flex-start"><input type="radio" name="cz" id="cz-'+i+'" value="'+i+'" style="width:18px;height:18px;flex:none;margin-top:3px;accent-color:var(--accent)"><span>'+esc(x)+'</span></label>';
     }).join("")+'</div><div class="row"><button type="submit"'+(S.mode==="loading"?' disabled':'')+'>Confirmar diagnóstico</button><span class="muted" id="cmsg" role="status"></span></div></form>';
  } else {
    var ok=k.pick===c.certa;
    h+='<div class="box '+(ok?'':'crit')+'"><span class="lab">'+(ok?'Certo':'Errado')+'</span><p>'+(ok?'':'Escolheste: '+esc(c.causas[k.pick])+'. ')+'A causa é: '+esc(c.causas[c.certa])+'.</p><p>'+esc(c.explic)+'</p>'
      +'<p><strong>Sequência eficiente:</strong> '+esc(c.sequencia)+'</p><p class="muted">Gastaste '+min+' min; o caminho ideal leva '+c.ideal+' min.</p></div>'
      +'<div class="row"><button type="button" class="ghost" data-act="c-again">Tentar de novo</button><a class="btn" href="#casos">Outros casos</a></div>';
  }
  return h+'</div>';
}

/* ============ DIÁRIO ============ */
var F = [
 ["equip","Equipamento","Marca, modelo, origem e custo.","text"],
 ["sintoma","Sintoma","O que faz, o que não faz, em que condições, desde quando.","area"],
 ["inspecao","Inspeção inicial","Visual, cheiro, consumo em repouso.","area"],
 ["hipoteses","Hipóteses","Ordenadas por probabilidade e facilidade de teste. Uma por linha.","area"]
];
var F2 = [
 ["causa","Causa raiz","","area"],
 ["reparacao","Reparação feita","","area"],
 ["validacao","Validação","Como provaste que ficou bom.","area"],
 ["aprendi","O que aprendi","E o que farias de outra forma.","area"]
];
var MF = [["h","Hipótese testada"],["onde","Onde medi"],["esp","Esperava"],["med","Medi"],["conc","Conclusão"]];
var measCount = 0;
function fieldHtml(f,val){
  var id="d-"+f[0];
  return '<div class="field"><label for="'+id+'">'+esc(f[1])+'</label>'+(f[2]?'<span class="hint">'+esc(f[2])+'</span>':'')
   +(f[3]==="area"?'<textarea id="'+id+'">'+esc(val||"")+'</textarea>':'<input type="text" id="'+id+'" value="'+esc(val||"")+'">')+'</div>';
}
function measHtml(m){
  var n=measCount++;
  return '<div class="meas" data-meas="'+n+'">'+MF.map(function(f){
    return '<div class="field"><label for="m-'+n+'-'+f[0]+'">'+esc(f[1])+'</label><input type="text" id="m-'+n+'-'+f[0]+'" data-mf="'+f[0]+'" value="'+esc(m?m[f[0]]:"")+'"></div>';
  }).join("")+'<div class="field" style="justify-content:flex-end"><button type="button" class="ghost" data-act="meas-del">Remover</button></div></div>';
}
function formHtml(e){
  e=e||{}; measCount=0; S.fotos=(e.fotos||[]).filter(function(x){return x&&okUrl(x.url);}).map(function(x){ return {id:x.id,url:x.url,saved:true}; }); S.fotosDel=[];
  var ms=(e.medicoes&&e.medicoes.length)?e.medicoes:[null];
  return '<form id="dform" class="card" autocomplete="off"><h2>'+(S.editing?'Editar entrada':'Nova entrada')+'</h2>'
   +'<div class="grid2"><div class="field"><label for="d-date">Data</label><input type="date" id="d-date" value="'+esc(e.date||today())+'"></div>'
   +'<div class="field"><label for="d-licao">Lição, caso ou projeto</label><input type="text" id="d-licao" value="'+esc(e.licao||"")+'"></div></div>'
   +F.map(function(f){return fieldHtml(f,e[f[0]]);}).join("")
   +'<div class="field"><span class="flab">Medições</span><span class="hint">Escreve o que esperas antes de medir.</span><div class="stack" id="meas">'+ms.map(measHtml).join("")+'</div><div><button type="button" class="ghost" data-act="meas-add">Adicionar medição</button></div></div>'
   +F2.map(function(f){return fieldHtml(f,e[f[0]]);}).join("")
   +'<div id="photofield"></div>'
   +'<div class="row"><button type="submit"'+(S.ready||S.mode==="local"?'':' disabled')+'>Guardar entrada</button>'+(S.editing?'<button type="button" class="ghost" data-act="d-cancel">Cancelar edição</button>':'')+'<span class="muted" id="dmsg" role="status"></span></div></form>';
}
function renderPhotoField(){
  var el=$("photofield"); if(!el) return;
  if(!store.assets){ el.innerHTML=S.mode==="db"?'<p class="muted">Fotografias: só disponíveis para o dono da página, depois de ligado o armazenamento.</p>':''; return; }
  el.innerHTML='<div class="field"><label for="d-fotos">Fotografias</label><span class="hint">Juntas, medições no ecrã, a placa antes e depois. São reduzidas antes de serem guardadas.</span>'
   +'<input type="file" id="d-fotos" accept="image/*" multiple><div class="photos" id="fthumbs"></div><span class="muted" id="fmsg" role="status"></span></div>';
  renderThumbs();
}
function renderThumbs(){
  var el=$("fthumbs"); if(!el) return;
  el.innerHTML=S.fotos.map(function(x,i){ return '<div class="ph"><img src="'+esc(x.url)+'" alt="Fotografia '+(i+1)+' da entrada"><button type="button" class="ghost" data-act="f-del" data-i="'+i+'">Retirar e apagar</button></div>'; }).join("");
}
function shrink(file){ return new Promise(function(res){
  if(!window.createImageBitmap){ res(file); return; }
  createImageBitmap(file).then(function(bm){
    var k=Math.min(1,1600/Math.max(bm.width,bm.height)), c=document.createElement("canvas");
    c.width=Math.round(bm.width*k); c.height=Math.round(bm.height*k);
    c.getContext("2d").drawImage(bm,0,0,c.width,c.height);
    c.toBlob(function(b){ res(b||file); },"image/jpeg",0.85);
  }, function(){ res(file); });
}); }
function addPhotos(files){
  var msg=$("fmsg"), arr=[].slice.call(files), i=0;
  if(!store.assets || !arr.length) return;
  var nextOne=function(){
    if(i>=arr.length){ if(msg) msg.textContent="Fotografias carregadas. Guarda a entrada para as associar."; return; }
    if(msg) msg.textContent="A carregar "+(i+1)+" de "+arr.length+"…";
    shrink(arr[i]).then(function(b){ return store.assets.upload(b); }).then(function(r){
      if(r && okUrl(r.url)) S.fotos.push({id:r.id,url:r.url,saved:false});
      renderThumbs(); i++; nextOne();
    }, function(e){ if(msg) msg.textContent="Não foi possível carregar a fotografia"+(e&&e.message?": "+e.message:"."); });
  };
  nextOne();
}
function delAsset(id){ if(store.assets && id){ try{ store.assets.delete(id).catch(function(){}); }catch(e){} } }
function readForm(){
  var e={date:$("d-date").value||today(), licao:$("d-licao").value.trim()};
  F.concat(F2).forEach(function(f){ e[f[0]]=$("d-"+f[0]).value.trim(); });
  e.medicoes=[];
  var rows=document.querySelectorAll("#meas .meas");
  for(var i=0;i<rows.length;i++){
    var o={}, any=false, ins=rows[i].querySelectorAll("[data-mf]");
    for(var j=0;j<ins.length;j++){ o[ins[j].getAttribute("data-mf")]=ins[j].value.trim(); if(ins[j].value.trim()) any=true; }
    if(any) e.medicoes.push(o);
  }
  e.fotos=S.fotos.map(function(x){ return {id:x.id,url:x.url}; });
  return e;
}
function entryMd(e){
  var t="## Diário de bancada · "+(e.date||"")+(e.licao?" · "+e.licao:"")+"\n\n";
  F.forEach(function(f){ t+="**"+f[1]+":** "+(e[f[0]]||"—")+"\n\n"; });
  t+="**Medições:**\n\n";
  if(e.medicoes&&e.medicoes.length){
    t+="| Hipótese | Onde | Esperava | Medi | Conclusão |\n|---|---|---|---|---|\n";
    e.medicoes.forEach(function(m){ t+="| "+MF.map(function(f){return String(m[f[0]]||"").replace(/\|/g,"/").replace(/\n/g," ");}).join(" | ")+" |\n"; });
    t+="\n";
  } else t+="—\n\n";
  F2.forEach(function(f){ t+="**"+f[1]+":** "+(e[f[0]]||"—")+"\n\n"; });
  if(e.fotos&&e.fotos.length) t+="**Fotografias guardadas na entrada:** "+e.fotos.length+" (envia-as em anexo na conversa)\n";
  return t;
}
function viewDiary(){
  return '<div class="col wide"><div class="hero"><span class="eyebrow">Sintoma → hipótese → medição → conclusão</span><h1>Diário de bancada</h1><p class="lead">Uma entrada por reparação, caso ou exercício de diagnóstico. Escreve à medida que trabalhas, e nunca no fim de memória. O botão «Copiar para a conversa» dá-te a entrada em texto para colares ao mentor.</p></div>'
   +'<div id="dformwrap">'+formHtml(null)+'</div>'
   +'<section class="sec"><h2>Entradas guardadas</h2><div class="stack" id="dlist"></div></section></div>';
}
function renderDiaryList(){
  var el=$("dlist"); if(!el) return;
  if(!S.diary.length){ el.innerHTML='<p class="muted">'+(S.mode==="loading"?'A carregar…':'Ainda não há entradas. A primeira é o exercício da lição 0.3.')+'</p>'; return; }
  el.innerHTML=S.diary.map(function(e){
    var n=(e.medicoes||[]).length, ph=(e.fotos||[]).filter(function(x){return x&&okUrl(x.url);});
    return '<div class="card" data-entry="'+esc(e.id)+'"><div class="row"><strong>'+esc(e.date||"")+'</strong><span>'+esc(e.equip||"Sem equipamento indicado")+'</span>'+(e.licao?'<span class="pill">'+esc(e.licao)+'</span>':'')+'<span class="pill">'+n+(n===1?' medição':' medições')+'</span>'+(e.causa?'<span class="pill on">causa encontrada</span>':'<span class="pill">em aberto</span>')+'</div>'
     +'<p>'+esc(e.sintoma||"")+'</p>'
     +(ph.length?'<div class="photos">'+ph.map(function(x,i){return '<a href="'+esc(x.url)+'" target="_blank" rel="noopener"><img src="'+esc(x.url)+'" alt="Fotografia '+(i+1)+'" loading="lazy"></a>';}).join("")+'</div>':'')
     +'<div class="row"><button type="button" class="ghost" data-act="d-edit">Editar</button><button type="button" class="ghost" data-act="d-copy">Copiar para a conversa</button><button type="button" class="danger" data-act="d-del">Apagar</button></div><div data-out></div></div>';
  }).join("");
}
function findEntry(id){ for(var i=0;i<S.diary.length;i++){ if(S.diary[i].id===id) return S.diary[i]; } return null; }
function resetForm(e){ var w=$("dformwrap"); if(w){ w.innerHTML=formHtml(e||null); renderPhotoField(); } }
function saveEntry(e){
  var msg=$("dmsg"), dels=S.fotosDel.slice();
  if(!e.sintoma && !e.equip){ msg.textContent="Preenche pelo menos o equipamento ou o sintoma."; return; }
  if(S.mode==="local"){
    if(S.editing){ var old=findEntry(S.editing); e.id=S.editing; e.created=old?old.created:new Date().toISOString(); S.diary=S.diary.map(function(x){return x.id===e.id?e:x;}); }
    else { e.id="e"+Date.now(); e.created=new Date().toISOString(); S.diary.push(e); }
    sortDiary(); lsSet(LS_D,S.diary); afterSave();
    return;
  }
  if(S.mode!=="db"||!S.ready){ msg.textContent="O armazenamento ainda não está disponível."; return; }
  var old2=S.editing?findEntry(S.editing):null;
  var ref = S.editing ? store.db.doc("diary/"+S.editing) : store.db.collection("diary").doc();
  e.created = old2&&old2.created ? old2.created : new Date().toISOString();
  msg.textContent="A guardar…";
  ref.set(e).then(function(){ dels.forEach(delAsset); afterSave(); }, function(){ msg.textContent="Não foi possível guardar. Tenta de novo."; });
}
function afterSave(){
  S.editing=null; resetForm(null);
  var m=$("dmsg"); if(m) m.textContent="Entrada guardada.";
  renderDiaryList();
}
function deleteEntry(id){
  var e=findEntry(id);
  if(S.mode==="local"){ S.diary=S.diary.filter(function(x){return x.id!==id;}); lsSet(LS_D,S.diary); renderDiaryList(); return; }
  if(S.mode==="db"&&S.ready){ store.db.doc("diary/"+id).delete().then(function(){ ((e&&e.fotos)||[]).forEach(function(x){ delAsset(x.id); }); }, function(){ setStatus("Não foi possível apagar a entrada.", true); }); }
}

/* ============ DADOS ============ */
function viewDados(){
  var cnt={l:Object.keys(S.done).length, r:Object.keys(S.review).length, d:S.diary.length, w:Object.keys(S.sessions).length};
  return '<div class="col"><div class="hero"><span class="eyebrow">Cópia de segurança</span><h1>Dados</h1><p class="lead">O teu progresso, revisões, casos e diário estão guardados '+(S.mode==="db"?'na tua conta, associados a esta página':(S.mode==="local"?'só neste browser':'… a ligar'))+'. Faz uma cópia de segurança uma vez por mês e guarda-a no teu repositório Git.</p>'
   +'<div class="meta"><span><b>'+cnt.l+'</b> lições concluídas</span><span><b>'+cnt.r+'</b> itens de revisão</span><span><b>'+cnt.d+'</b> entradas no diário</span><span><b>'+cnt.w+'</b> semanas registadas</span></div></div>'
   +sec("Exportar",'<p>O ficheiro inclui tudo exceto as fotografias em si (ficam as ligações). As fotografias continuam guardadas na página.</p><div class="row">'+(store.downloads?'<button type="button" data-act="x-save">Descarregar cópia (.json)</button>':'')+'<button type="button" class="ghost" data-act="x-show">Mostrar o texto para copiar</button></div><div id="xout"></div>')
   +sec("Importar",'<p>Repõe uma cópia exportada. Substitui o progresso, as revisões e os casos atuais; as entradas do diário da cópia são acrescentadas ou atualizadas.</p>'
     +'<div class="field"><label for="imp-file">Ficheiro de cópia</label><input type="file" id="imp-file" accept="application/json,.json"></div>'
     +'<div class="field"><label for="imp-txt">Ou cola o texto</label><textarea id="imp-txt" style="min-height:120px"></textarea></div>'
     +'<div class="row"><button type="button" class="ghost" data-act="i-check"'+(S.ready?'':' disabled')+'>Verificar a cópia</button><span class="muted" id="imsg" role="status"></span></div><div id="iconf"></div>')
   +'</div>';
}

/* ============ ATUALIZAÇÕES PARCIAIS ============ */
function applyProgress(){
  var v=currentView();
  if(v==="inicio"){ var a=document.activeElement; if(!(a && a.id==="hrs-real")){ $("main").innerHTML=viewHome(); } refreshBadge(); return; }
  if(v==="dados"){ return; }
  var i, k, p, els=document.querySelectorAll("[data-done]");
  for(i=0;i<els.length;i++){ els[i].checked=!!S.done[els[i].getAttribute("data-done")]; els[i].disabled=!S.ready; }
  els=document.querySelectorAll("[data-have]");
  for(i=0;i<els.length;i++){ els[i].checked=!!S.have[els[i].getAttribute("data-have")]; els[i].disabled=!S.ready; }
  els=document.querySelectorAll("[data-step]");
  for(i=0;i<els.length;i++){ p=els[i].getAttribute("data-step").split(":"); els[i].checked=!!((S.steps[p[0]]||{})[p[1]]); els[i].disabled=!S.ready; }
  els=document.querySelectorAll("[data-stepbar]");
  for(i=0;i<els.length;i++){ k=findLesson(els[i].getAttribute("data-stepbar")); if(k){ els[i].style.width=Math.round(100*stepsDone(k.l)/k.l.passos.length)+"%"; } }
  els=document.querySelectorAll("[data-stepn]");
  for(i=0;i<els.length;i++){ k=findLesson(els[i].getAttribute("data-stepn")); if(k){ els[i].textContent=stepsDone(k.l)+"/"+k.l.passos.length; } }
  els=document.querySelectorAll(".chips a[data-les]");
  for(i=0;i<els.length;i++){ els[i].classList.toggle("done", !!S.done[els[i].getAttribute("data-les")]); }
  els=document.querySelectorAll("[data-rest]");
  for(i=0;i<els.length;i++){
    var lv=COURSE[+els[i].getAttribute("data-rest")], ra=0, rb=0;
    lv.material.forEach(function(it){ if(it.a!=null && !it.opt && !S.have[lv.n+":"+it.k]){ ra+=it.a; rb+=it.b; } });
    els[i].textContent="Falta comprar: "+eur(ra,rb);
  }
  els=document.querySelectorAll("#dform button[type=submit], #tform button[type=submit]");
  for(i=0;i<els.length;i++){ els[i].disabled=!(S.ready||S.mode==="local"); }
  if(S.bench) renderBench();
  refreshQa();
}
function render(keepScroll){
  var v=currentView(), m, html;
  if(v==="material") html=viewMaterial();
  else if(v==="diario"){ S.editing=null; html=viewDiary(); }
  else if(v==="revisao"){ S.revTouched=false; html=viewReview(); }
  else if(v==="casos") html=viewCasos();
  else if(v==="dados") html=viewDados();
  else if((m=/^caso-([A-Za-z0-9-]+)$/.exec(v))) html=viewCaso(m[1]);
  else if((m=/^n(\d)$/.exec(v))) html=viewLevel(+m[1]);
  else if((m=/^m([\d-]+)$/.exec(v))) html=viewModule(m[1].replace(/-/g,"."));
  else if((m=/^l([\d-]+)$/.exec(v))){ if(S.lastLesson!==v){ S.tab=0; S.lastLesson=v; } html=viewLesson(m[1].replace(/-/g,".")); }
  else html=viewHome();
  $("main").innerHTML=html;
  renderNav(); renderDiaryList(); renderPhotoField();
  if(keepScroll!==true) window.scrollTo(0,0);
}

/* ============ EVENTOS ============ */
document.addEventListener("change",function(ev){
  var t=ev.target, k, p, wk;
  if(!t || !t.getAttribute) return;
  if(t.id==="d-fotos"){ addPhotos(t.files); t.value=""; return; }
  if(t.id==="imp-file"){ var fr=new FileReader(); fr.onload=function(){ $("imp-txt").value=String(fr.result||""); $("imsg").textContent="Ficheiro lido. Carrega em «Verificar a cópia»."; }; if(t.files&&t.files[0]) fr.readAsText(t.files[0]); return; }
  if(t.id==="hrs-real"){ wk=monday(today()); var hv=t.value===""?null:Math.max(0,Math.min(80,parseFloat(t.value))); if(hv===null||isNaN(hv)) delete S.hours[wk]; else S.hours[wk]=hv; saveWeek(wk); t.blur(); applyProgress(); return; }
  if((k=t.getAttribute("data-done"))){ if(t.checked) S.done[k]=true; else delete S.done[k]; saveLesson(k); applyProgress(); }
  else if((k=t.getAttribute("data-have"))){ if(t.checked) S.have[k]=true; else delete S.have[k]; saveMaterial(k.split(":")[0]); applyProgress(); }
  else if((k=t.getAttribute("data-step"))){ p=k.split(":"); toggleStep(p[0],+p[1],t.checked); }
});
document.addEventListener("input",function(ev){
  var t=ev.target; if(!t || !t.getAttribute) return;
  var k=t.getAttribute("data-qtxt"); if(k){ S.revTouched=true; saveDraft(k,t.value); }
});
document.addEventListener("submit",function(ev){
  var f=ev.target; if(!f) return;
  if(f.id==="dform"){ ev.preventDefault(); saveEntry(readForm()); }
  else if(f.id==="tform"){
    ev.preventDefault();
    var mid=f.getAttribute("data-mid"), c={}, cs=f.querySelectorAll("[data-tc]");
    for(var i=0;i<cs.length;i++){ if(cs[i].checked) c[cs[i].getAttribute("data-tc")]=true; }
    S.tests[mid]={c:c, date:$("t-date").value||today(), res:$("t-res").value, nota:$("t-nota").value.trim()};
    $("tmsg").textContent = put("tests",mid,clone(S.tests[mid])) ? "Registo guardado." : "O armazenamento ainda não está disponível.";
  }
  else if(f.id==="cform"){
    ev.preventDefault();
    var sel=f.querySelector("input[name=cz]:checked"); if(!sel){ $("cmsg").textContent="Escolhe uma causa."; return; }
    var c2=findCaso(S.caso.id), k=S.caso; k.pick=+sel.value; k.done=true;
    var min=k.seen.reduce(function(a,mid){ var m=c2.medicoes.filter(function(x){return x.id===mid;})[0]; return a+(m?m.custo:0); },0);
    var rec=clone(S.casos[c2.id]); rec.tent=(rec.tent||0)+1; rec.ult=today(); if(k.pick===c2.certa){ rec.ok=true; rec.melhor=rec.melhor?Math.min(rec.melhor,min):min; }
    S.casos[c2.id]=rec; saveCaso(c2.id);
    $("main").innerHTML=viewCaso(c2.id);
  }
});
document.addEventListener("click",function(ev){
  var tb=ev.target.closest?ev.target.closest("[data-tab]"):null;
  if(tb){ setTab(+tb.getAttribute("data-tab"), false); return; }
  var b=ev.target.closest?ev.target.closest("[data-act]"):null;
  if(!b) return;
  var act=b.getAttribute("data-act"), card=b.closest("[data-entry]"), id=card?card.getAttribute("data-entry"):null, e, qa, wk, s, i, x;
  if(act==="start"){ S.start=today(); saveMeta(); applyProgress(); }
  else if(act==="slot"){ wk=monday(today()); s=clone(S.sessions[wk]); i=b.getAttribute("data-i"); if(s[i]) delete s[i]; else s[i]=true; S.sessions[wk]=s; saveWeek(wk); if(!S.start){ S.start=today(); saveMeta(); } applyProgress(); }
  else if(act==="bench"){ openBench(b.getAttribute("data-id")); }
  else if(act==="b-close"){ closeBench(); }
  else if(act==="b-fig"){ if(S.bench){ S.bench.fig=!S.bench.fig; renderBench(); } }
  else if(act==="b-prev"){ if(S.bench && S.bench.i>0){ S.bench.i--; renderBench(); } }
  else if(act==="b-done"){ if(S.bench){ i=S.bench.i; S.bench.i++; toggleStep(S.bench.id,i,true); var nb=$("bench").querySelector("[data-act=b-done],[data-act=b-close]"); if(nb) nb.focus(); } }
  else if(act==="q-reveal"){ qa=b.closest(".qa"); S.revTouched=true; qa.querySelector(".ans").removeAttribute("hidden"); b.setAttribute("disabled",""); }
  else if(act==="q-rate"){ qa=b.closest(".qa"); S.revTouched=true; rate(qa.getAttribute("data-q"), +b.getAttribute("data-r")); }
  else if(act==="c-med"){ if(S.caso && S.caso.seen.indexOf(b.getAttribute("data-m"))<0){ S.caso.seen.push(b.getAttribute("data-m")); $("main").innerHTML=viewCaso(S.caso.id); } }
  else if(act==="c-again"){ var cid=S.caso.id; S.caso=null; $("main").innerHTML=viewCaso(cid); window.scrollTo(0,0); }
  else if(act==="meas-add"){ $("meas").insertAdjacentHTML("beforeend",measHtml(null)); }
  else if(act==="meas-del"){ var r=b.closest(".meas"); if(r) r.remove(); }
  else if(act==="f-del"){ x=S.fotos.splice(+b.getAttribute("data-i"),1)[0]; if(x){ if(x.saved) S.fotosDel.push(x.id); else delAsset(x.id); } renderThumbs(); }
  else if(act==="d-cancel"){ S.fotos.forEach(function(f){ if(!f.saved) delAsset(f.id); }); S.editing=null; resetForm(null); }
  else if(act==="d-edit"){ e=findEntry(id); if(e){ S.editing=id; resetForm(e); $("dformwrap").scrollIntoView(); } }
  else if(act==="d-del"){
    if(b.getAttribute("data-sure")){ deleteEntry(id); }
    else { b.setAttribute("data-sure","1"); b.textContent="Confirmar: apagar de vez, com as fotografias"; }
  }
  else if(act==="d-copy"){
    e=findEntry(id); if(!e) return;
    var md=entryMd(e), out=card.querySelector("[data-out]");
    var fallback=function(){ out.innerHTML='<p class="muted">Não foi possível copiar automaticamente. Seleciona o texto abaixo e copia.</p><pre class="md"></pre>'; out.querySelector("pre").textContent=md; };
    try{ navigator.clipboard.writeText(md).then(function(){ out.innerHTML='<p class="muted">Copiado. Cola na conversa com o mentor.</p>'; }, fallback); }catch(err){ fallback(); }
  }
  else if(act==="x-show"){ $("xout").innerHTML='<pre class="md"></pre><div class="row" style="margin-top:8px"><button type="button" class="ghost" data-act="x-copy">Copiar</button><span class="muted" id="xmsg"></span></div>'; $("xout").querySelector("pre").textContent=exportText(); }
  else if(act==="x-copy"){ try{ navigator.clipboard.writeText(exportText()).then(function(){ $("xmsg").textContent="Copiado."; }, function(){ $("xmsg").textContent="Seleciona o texto acima e copia."; }); }catch(err){ $("xmsg").textContent="Seleciona o texto acima e copia."; } }
  else if(act==="x-save"){
    var fn="curso-eletronica-"+today()+".json";
    try{ store.downloads.save({filename:fn, data:exportText()}).then(function(){ $("xout").innerHTML='<p class="muted">Cópia descarregada: '+esc(fn)+'</p>'; }, function(){ $("xout").innerHTML='<p class="muted">O download não foi feito. Usa «Mostrar o texto para copiar».</p>'; }); }catch(err){ $("xout").innerHTML='<p class="muted">O download não foi feito. Usa «Mostrar o texto para copiar».</p>'; }
  }
  else if(act==="i-check"){
    var d; try{ d=JSON.parse($("imp-txt").value); }catch(err){ $("imsg").textContent="O texto não é uma cópia válida (JSON mal formado)."; return; }
    if(!d || d.versao!==2){ $("imsg").textContent="Esta cópia não foi exportada por esta página."; return; }
    S.importData=d;
    $("iconf").innerHTML='<div class="box warn"><span class="lab">Confirmar importação</span><p>Cópia de '+esc(String(d.exportado||"").slice(0,10))+': '+Object.keys(d.done||{}).length+' lições concluídas, '+Object.keys(d.review||{}).length+' itens de revisão, '+((d.diario||[]).length)+' entradas no diário. O progresso atual é substituído.</p><div class="row"><button type="button" class="danger" data-act="i-apply">Substituir pelo conteúdo da cópia</button><button type="button" class="ghost" data-act="i-cancel">Cancelar</button></div></div>';
  }
  else if(act==="i-cancel"){ S.importData=null; $("iconf").innerHTML=""; }
  else if(act==="i-apply"){
    var dd=S.importData; if(!dd) return; S.importData=null;
    applyImport(dd); $("iconf").innerHTML='<p class="muted">A gravar…</p>';
    writeAllFromState(dd.diario||[], function(){ $("iconf").innerHTML='<p class="muted">Importação concluída.</p>'; });
  }
});
document.addEventListener("keydown",function(ev){
  var t=ev.target;
  if(ev.key==="Escape" && S.bench){ closeBench(); return; }
  if(!t || !t.getAttribute || t.getAttribute("role")!=="tab") return;
  var i=+t.getAttribute("data-tab");
  if(ev.key==="ArrowRight"){ ev.preventDefault(); setTab((i+1)%TABS.length,true); }
  else if(ev.key==="ArrowLeft"){ ev.preventDefault(); setTab((i+TABS.length-1)%TABS.length,true); }
});
window.addEventListener("hashchange",function(){ closeBench(); render(); });
render();
initStore();
