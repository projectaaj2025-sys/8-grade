/* =====================================================================
   Боевая механика «Физика-Квеста» для урока §26 (копия механик оригинала):
   корабль (WASD/стрелки/сенсор), астероиды, город под куполом, энергия,
   HUD (очки/щит/город/таймер), пауза, мини-карта, уведомления.
   Вопросы открывает урок (quizRun переезжает в окно задания на время боя).
   ===================================================================== */
(function(){
"use strict";
function $(id){ return document.getElementById(id); }
function clamp(v,a,b){ return v<a?a:(v>b?b:v); }
function rand(a,b){ return a + Math.random()*(b-a); }
var QUEST_URL = "https://projectaaj2025-sys.github.io/physics-quest/play.html?grade=8";

/* ---------- уведомления (как в игре) ---------- */
var notifTimer = null;
function showNotification(text, type){
  var n = $("notification"); if(!n) return;
  n.textContent = text;
  n.className = "notification show " + (type || "");
  if(notifTimer) clearTimeout(notifTimer);
  notifTimer = setTimeout(function(){ n.classList.remove("show"); }, 2600);
}

/* ---------- загрузка → меню ---------- */
var loadingDone = false;
function lockScroll(on){ document.body.style.overflow = on ? "hidden" : ""; }
function showMenu(withContinue){
  var m = $("menu-screen"); if(!m) return;
  m.classList.add("active");
  lockScroll(true);
  if(withContinue){ var c = $("pqBtnContinue"); if(c) c.style.display = ""; }
}
function hideMenu(){
  var m = $("menu-screen"); if(m) m.classList.remove("active");
  lockScroll(false);
}
function finishLoading(){
  if(loadingDone) return; loadingDone = true;
  var l = $("loading-screen"); if(l) l.classList.remove("active");
  var h = (window.location.hash || "").toLowerCase();
  var skipMenu = (h === "#teacher" || h === "#quiz" || h === "#qr") || /[?&]teacher=/.test(window.location.search);
  if(skipMenu){ lockScroll(false); return; }
  showMenu(false);
}
function initLoading(){
  var fill = $("loading-fill"), scr = $("loading-screen");
  if(!fill || !scr){ return; }
  var p = 0;
  var reduced = false;
  try{ reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches; }catch(e){}
  var step = reduced ? 34 : 9;
  var iv = setInterval(function(){
    p += step + Math.random()*8;
    if(p >= 100){ p = 100; clearInterval(iv); setTimeout(finishLoading, 250); }
    fill.style.width = p + "%";
  }, 110);
  scr.addEventListener("click", function(){ clearInterval(iv); finishLoading(); });
}

/* ---------- инфо-окно главного меню ---------- */
function openInfo(title, html){
  var t = $("pq-info-title"), b = $("pq-info-body"), m = $("pq-info-modal");
  if(!m) return;
  if(t) t.textContent = title;
  if(b) b.innerHTML = html;
  m.classList.add("active");
}
function closeInfo(){ var m = $("pq-info-modal"); if(m) m.classList.remove("active"); }
function recordsHtml(){
  var rows = [];
  try{ rows = JSON.parse(localStorage.getItem("p26_results_local_v1") || "[]"); }catch(e){ rows = []; }
  if(!rows.length) return "<p>Пока нет результатов на этом устройстве. Пройдите миссию §26 — и ваш рекорд появится здесь.</p>";
  var html = "<div class=\"victory-stats\" style=\"margin:0\">";
  rows.slice(-10).reverse().forEach(function(r){
    var d = ""; try{ d = new Date(r.date).toLocaleString("ru-RU"); }catch(e){}
    html += "<div class=\"stat-line\"><span>" + String(r.name || "") + "</span><span>" + (r.score) + " / " + (r.total || 10) + " · " + d + "</span></div>";
  });
  return html + "</div>";
}
function initMenu(){
  var start = $("pqBtnStart");
  if(start) start.addEventListener("click", function(){
    hideMenu();
    var el = $("theory") || $("top");
    if(el) el.scrollIntoView({behavior:"smooth"});
  });
  var cont = $("pqBtnContinue");
  if(cont) cont.addEventListener("click", function(){
    hideMenu();
    var el = $("quizStart") && !$("quizStart").classList.contains("hidden") ? $("quizStart")
           : ($("quizFinal") && !$("quizFinal").classList.contains("hidden") ? $("quizFinal") : $("quiz"));
    if(el) el.scrollIntoView({behavior:"smooth"});
  });
  var teach = $("pqBtnTeacher");
  if(teach) teach.addEventListener("click", function(){
    hideMenu();
    var tl = $("teacherNavLink") || $("teacherHeroLink");
    if(tl){ try{ tl.click(); }catch(e){} }
    setTimeout(function(){ var el = $("teacher"); if(el) el.scrollIntoView({behavior:"smooth"}); }, 60);
  });
  var rec = $("pqBtnRecords");
  if(rec) rec.addEventListener("click", function(){ openInfo("🏆 Рекорды", recordsHtml()); });
  var how = $("pqBtnHowto");
  if(how) how.addEventListener("click", function(){
    openInfo("? Как играть", "<p><b>Миссия §26:</b> 10 вопросов — 10 астероидов.</p>" +
      "<p>🛸 Корабль летит на <b>WASD</b>, стрелках, кнопках на экране или пальцем по полю. Собирайте ⚡ энергию — она даёт очки и щит.</p>" +
      "<p>☄️ Астероид с вопросом подсвечен знаком <b>?</b> — дайте верный ответ, и корабль взорвёт его (+очки, +щит, город +5%). Ошибка — астероид бьёт по городу (−10%).</p>" +
      "<p>💡 Подсказка — всего <b>1 на всю миссию</b>; формула к заданию открывается только по подсказке.</p>" +
      "<p>⏸ <b>P</b> или кнопка «Пауза» — пауза. Итог «баллов из 10» сразу уходит учителю в таблицу.</p>");
  });
  var about = $("pqBtnAbout");
  if(about) about.addEventListener("click", function(){
    openInfo("ℹ О проекте",
      "<p><b>«Физика-Квест»</b> — образовательная RPG по физике для 7–9 классов: защити город от астероидов знаниями физики.</p>" +
      "<p>Этот урок — миссия <b>§26 «Последовательное и параллельное соединение проводников»</b> (8 класс): теория, схемы, мини-лаборатория и 10 случайных вопросов из базы темы.</p>" +
      "<p>Полная игра: <a href=\"" + QUEST_URL + "\" target=\"_blank\" rel=\"noopener\">physics-quest — играть ↗</a></p>");
  });
  var prof = $("pqBtnProfile");
  if(prof) prof.addEventListener("click", function(){
    hideMenu();
    var q = $("quiz"); if(q) q.scrollIntoView({behavior:"smooth"});
    setTimeout(function(){ var n = $("studentName"); if(n) n.focus(); }, 450);
  });
  document.querySelectorAll(".lang-btn").forEach(function(b){
    b.addEventListener("click", function(){
      if(b.getAttribute("data-lang") === "ru") return;
      showNotification("В этом уроке пока доступен только русский язык", "error");
    });
  });
  var x = $("pq-info-close");
  if(x) x.addEventListener("click", closeInfo);
  var im = $("pq-info-modal");
  if(im) im.addEventListener("click", function(e){ if(e.target === im) closeInfo(); });
}

/* =====================================================================
   БОЕВАЯ МЕХАНИКА
   ===================================================================== */
var CITY_HEAL = 5, MAX_ASTEROIDS = 5, HINT_LIMIT_UI = 1;
var B = {
  running:false, paused:false, modalOpen:false, finished:false,
  canvas:null, ctx:null, W:0, H:0, raf:0, lastTs:0,
  ship:null, asteroids:[], orbs:[], particles:[], beams:[], stars:[],
  keys:{}, pointer:null, usePointer:false,
  score:0, shield:0, cityHP:100, cityMax:100,
  elapsed:0, nextAstroidAt:0, nextOrbAt:0, breakTimer:0, notifyAt:0,
  target:null, shieldFx:0, shock:0, shakeT:0,
  destroyed:0, cityHits:0, orbsCollected:0,
  quizHome:null, battleOpen:false
};
window.PQ_BATTLE = B;

function fmtTime(ms){
  var s = Math.floor(ms/1000), m = Math.floor(s/60); s = s%60;
  return (m<10?"0":"")+m+":"+(s<10?"0":"")+s;
}
function cityRadius(){ return Math.min(B.W*0.35, 280); }
function groundY(){ return B.H - 30; }

function updateHUD(){
  var sv = $("score-value"); if(sv) sv.textContent = B.score;
  var sh = $("shield-value"); if(sh) sh.textContent = Math.round(B.shield);
  var tv = $("time-value"); if(tv) tv.textContent = fmtTime(B.elapsed);
  var fill = $("city-health-fill"), val = $("city-health-value");
  var pct = Math.max(0, Math.round(B.cityHP/B.cityMax*100));
  if(fill){
    fill.style.width = pct + "%";
    if(pct <= 25) fill.style.background = "linear-gradient(90deg, var(--danger), #ff6600)";
    else if(pct <= 50) fill.style.background = "linear-gradient(90deg, var(--warning), var(--accent))";
    else fill.style.background = "linear-gradient(90deg, var(--success), var(--accent))";
  }
  if(val) val.textContent = pct + "%";
}

function resize(){
  var c = B.canvas; if(!c) return;
  var r = c.getBoundingClientRect();
  if(r.width < 10 || r.height < 10) return;
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  B.W = r.width; B.H = r.height;
  c.width = Math.round(r.width*dpr); c.height = Math.round(r.height*dpr);
  var ctx = B.ctx; if(ctx) ctx.setTransform(dpr,0,0,dpr,0,0);
}

function makeStars(){
  B.stars = [];
  for(var i=0;i<130;i++) B.stars.push({x:Math.random(), y:Math.random(), r:rand(.6,2), p:rand(.3,1)});
}
function spawnAsteroid(target){
  if(target){ if(B.asteroids.length >= MAX_ASTEROIDS + 3) return null; }
  else if(B.asteroids.length >= MAX_ASTEROIDS) return null;
  var a = {
    x: rand(30, Math.max(60, B.W-30)), y:-40,
    vx: rand(-.5,.5), vy: target ? rand(.35,.5) : rand(.7,1.25),
    r: target ? 34 : rand(20,36),
    rot:0, vr:rand(-.03,.03), target:!!target, handled:false, diving:false,
    hue: target ? 4 : rand(20,40), seed: Math.random()*1000
  };
  B.asteroids.push(a);
  return a;
}
function spawnOrb(){
  if(B.orbs.length >= 4) return;
  var types = ["⚡","🔥","💧"];
  B.orbs.push({ x:rand(40,Math.max(80,B.W-40)), y:rand(90,Math.max(140,B.H-220)),
                r:13, icon:types[Math.floor(Math.random()*types.length)], ph:rand(0,6.28) });
}
function explode(x,y,color,n,speed){
  for(var i=0;i<(n||26);i++){
    var ang = rand(0,6.283), sp = rand(.4, (speed||3.2));
    B.particles.push({x:x,y:y,vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp-0.4,
      life:rand(28,60), max:60, r:rand(1.5,4), color:color});
  }
}
function shakeScreen(){
  B.shakeT = 300;
  var s = $("battle-screen");
  if(s){ s.classList.remove("pq-shake"); void s.offsetWidth; s.classList.add("pq-shake"); }
}

function drawCity(ctx){
  var gy = groundY(), baseX = B.W/2, R = cityRadius(), cy = gy-50;
  var hpPct = B.cityHP/B.cityMax;
  var dome = hpPct > .6 ? "#00d9ff" : (hpPct > .3 ? "#ffaa00" : "#ff3366");
  var glow = ctx.createRadialGradient(baseX,cy,0,baseX,cy,R);
  glow.addColorStop(0, dome+"22"); glow.addColorStop(.7, dome+"0d"); glow.addColorStop(1,"transparent");
  ctx.fillStyle = glow; ctx.fillRect(baseX-R, cy-R, R*2, R*2);
  ctx.save();
  ctx.beginPath(); ctx.arc(baseX,cy,R,Math.PI,0,false); ctx.closePath(); ctx.clip();
  var ig = ctx.createLinearGradient(baseX,cy-R,baseX,cy);
  ig.addColorStop(0,"rgba(10,18,53,0.88)"); ig.addColorStop(1,"rgba(20,30,60,0.96)");
  ctx.fillStyle = ig; ctx.fillRect(baseX-R,cy-R,R*2,R);
  var buildings = [{ox:-120,w:50,h:90},{ox:-60,w:45,h:130},{ox:-5,w:55,h:150},{ox:55,w:50,h:110},{ox:110,w:45,h:95}];
  var t = Date.now()/1000;
  buildings.forEach(function(b,bi){
    var bx = baseX+b.ox, by = gy-10;
    ctx.fillStyle = "rgba(22,32,64,1)"; ctx.fillRect(bx, by-b.h, b.w, b.h);
    ctx.fillStyle = dome;
    for(var row=0; row<Math.floor((b.h-14)/12); row++){
      for(var col=0; col<Math.floor((b.w-7)/10); col++){
        var on = (((bi*31)+(row*17)+(col*13)) % 7) !== 0;
        if(B.cityHP <= 30 && Math.sin(t*3 + bi*7 + row*3 + col) > 0.75) on = !on;
        if(on) ctx.fillRect(bx+4+col*10, by-b.h+8+row*12, 5, 7);
      }
    }
  });
  ctx.restore();
  ctx.beginPath(); ctx.arc(baseX,cy,R,Math.PI,0,false);
  ctx.lineWidth = 3; ctx.strokeStyle = dome;
  try{ ctx.shadowColor = dome; ctx.shadowBlur = 15; }catch(e){}
  ctx.stroke();
  try{ ctx.shadowBlur = 0; }catch(e){}
  for(var i=0;i<8;i++){
    var ang = Math.PI + (i/7)*Math.PI;
    ctx.fillStyle = dome;
    ctx.beginPath(); ctx.arc(baseX+Math.cos(ang)*R, cy+Math.sin(ang)*R, 4, 0, 6.283); ctx.fill();
  }
  ctx.fillStyle = "rgba(16,24,48,0.95)"; ctx.fillRect(0, gy, B.W, B.H-gy);
  ctx.fillStyle = dome; ctx.fillRect(0, gy, B.W, 2);
}

function drawShip(ctx){
  var p = B.ship; if(!p) return;
  var moving = p.moving;
  if(B.shieldFx > 0){
    ctx.save();
    ctx.globalAlpha = Math.min(.85, B.shieldFx);
    ctx.strokeStyle = "#00d9ff"; ctx.lineWidth = 2;
    try{ ctx.shadowColor = "#00d9ff"; ctx.shadowBlur = 18; }catch(e){}
    ctx.beginPath(); ctx.arc(p.x,p.y,42,0,6.283); ctx.stroke();
    ctx.globalAlpha *= .35;
    for(var i=0;i<6;i++){
      var a1 = (i/6)*6.283, a2 = ((i+1)/6)*6.283;
      ctx.beginPath();
      ctx.moveTo(p.x+Math.cos(a1)*42, p.y+Math.sin(a1)*42);
      ctx.lineTo(p.x+Math.cos(a2)*42, p.y+Math.sin(a2)*42);
      ctx.stroke();
    }
    ctx.restore();
  }
  ctx.save();
  ctx.translate(p.x,p.y);
  ctx.rotate(clamp(p.vx*0.012,-0.3,0.3));
  var s = p.size;
  if(moving){
    var fl = 15 + Math.random()*9;
    var fg = ctx.createLinearGradient(0,s*0.5,0,s*0.5+fl+14);
    fg.addColorStop(0,"#ffd54f"); fg.addColorStop(.55,"#ff8a00"); fg.addColorStop(1,"#ff4081");
    ctx.fillStyle = fg;
    try{ ctx.shadowColor = "#ff8a00"; ctx.shadowBlur = 15; }catch(e){}
    ctx.beginPath(); ctx.moveTo(-8,s*0.5); ctx.lineTo(0,s*0.5+fl); ctx.lineTo(8,s*0.5); ctx.closePath(); ctx.fill();
    try{ ctx.shadowBlur = 0; }catch(e){}
  }
  var body = ctx.createLinearGradient(-s*.6,-s,s*.6,s*.8);
  body.addColorStop(0,"#ffffff"); body.addColorStop(.55,"#e3f2fd"); body.addColorStop(1,"#90caf9");
  ctx.fillStyle = "#d81b60";
  ctx.beginPath(); ctx.moveTo(-s*.45,s*.15); ctx.lineTo(-s*.95,s*.75); ctx.lineTo(-s*.3,s*.55); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(s*.45,s*.15); ctx.lineTo(s*.95,s*.75); ctx.lineTo(s*.3,s*.55); ctx.closePath(); ctx.fill();
  try{ ctx.shadowColor = "#00b8d4"; ctx.shadowBlur = 14; }catch(e){}
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.moveTo(0,-s*1.2);
  ctx.quadraticCurveTo(s*.62,-s*.4,s*.55,s*.5);
  ctx.lineTo(-s*.55,s*.5);
  ctx.quadraticCurveTo(-s*.62,-s*.4,0,-s*1.2);
  ctx.closePath(); ctx.fill();
  try{ ctx.shadowBlur = 0; }catch(e){}
  var nose = ctx.createLinearGradient(0,-s*1.2,0,-s*.45);
  nose.addColorStop(0,"#00e5ff"); nose.addColorStop(1,"#1565c0");
  ctx.fillStyle = nose;
  ctx.beginPath(); ctx.moveTo(0,-s*1.2); ctx.quadraticCurveTo(s*.4,-s*.72,s*.48,-s*.45);
  ctx.lineTo(-s*.48,-s*.45); ctx.quadraticCurveTo(-s*.4,-s*.72,0,-s*1.2); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.arc(0,-s*.08,s*.3,0,6.283);
  var win = ctx.createRadialGradient(-s*.1,-s*.2,.5,0,-s*.08,s*.32);
  win.addColorStop(0,"#b3e5fc"); win.addColorStop(.6,"#29b6f6"); win.addColorStop(1,"#0277bd");
  ctx.fillStyle = win; ctx.fill();
  ctx.lineWidth = 2.5; ctx.strokeStyle = "#008ba3"; ctx.stroke();
  ctx.fillStyle = "#ff8a00"; ctx.fillRect(-s*.35,s*.28,s*.7,s*.14);
  ctx.restore();
}

function drawAsteroid(ctx,a){
  ctx.save();
  ctx.translate(a.x,a.y); ctx.rotate(a.rot);
  var g = ctx.createRadialGradient(-a.r*.3,-a.r*.3,a.r*.15,0,0,a.r);
  if(a.target){ g.addColorStop(0,"#ff8a65"); g.addColorStop(.6,"#e64a19"); g.addColorStop(1,"#bf360c"); }
  else{ g.addColorStop(0,"#ffb74d"); g.addColorStop(.65,"#f57c00"); g.addColorStop(1,"#e65100"); }
  ctx.fillStyle = g;
  try{ ctx.shadowColor = a.target ? "#ff5722" : "rgba(255,138,0,.7)"; ctx.shadowBlur = a.target?22:10; }catch(e){}
  ctx.beginPath();
  for(var i=0;i<8;i++){
    var ang = i/8*6.283, rr = a.r*(0.82 + 0.18*Math.abs(Math.sin(a.seed+i*2.7)));
    var px = Math.cos(ang)*rr, py = Math.sin(ang)*rr;
    if(i===0) ctx.moveTo(px,py); else ctx.lineTo(px,py);
  }
  ctx.closePath(); ctx.fill();
  try{ ctx.shadowBlur = 0; }catch(e){}
  ctx.fillStyle = "rgba(62,39,35,.45)";
  [[-.3,-.15,.22],[.25,.3,.17],[.05,-.45,.13]].forEach(function(c){
    ctx.beginPath(); ctx.arc(c[0]*a.r,c[1]*a.r,c[2]*a.r,0,6.283); ctx.fill();
  });
  ctx.restore();
  if(a.target){
    ctx.save();
    ctx.fillStyle = "#fff"; ctx.font = "900 " + Math.round(a.r*1.1) + "px 'Segoe UI',sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    try{ ctx.shadowColor = "#ff5722"; ctx.shadowBlur = 16; }catch(e){}
    ctx.fillText("?", a.x, a.y+1);
    ctx.restore();
  }
}

function render(){
  var ctx = B.ctx; if(!ctx || !B.W) return;
  ctx.clearRect(0,0,B.W,B.H);
  var bg = ctx.createRadialGradient(B.W/2,B.H/2,50,B.W/2,B.H/2,Math.max(B.W,B.H)*.75);
  bg.addColorStop(0,"#0d183f"); bg.addColorStop(.6,"#070d29"); bg.addColorStop(1,"#02040f");
  ctx.fillStyle = bg; ctx.fillRect(0,0,B.W,B.H);
  B.stars.forEach(function(s){
    ctx.globalAlpha = .35 + .6*s.p*(0.6+0.4*Math.sin(Date.now()/700 + s.x*40));
    ctx.fillStyle = "#cfeaff";
    ctx.beginPath(); ctx.arc(s.x*B.W, (s.y*B.H + B.elapsed*0.004*s.p) % B.H, s.r, 0, 6.283); ctx.fill();
  });
  ctx.globalAlpha = 1;
  B.orbs.forEach(function(o){
    var pulse = 1 + Math.sin(Date.now()/300 + o.ph)*0.12;
    ctx.save();
    try{ ctx.shadowColor = "#00e5ff"; ctx.shadowBlur = 18; }catch(e){}
    var g = ctx.createRadialGradient(o.x-4,o.y-4,2,o.x,o.y,o.r*pulse);
    g.addColorStop(0,"#e0ffff"); g.addColorStop(.55,"#00b8d4"); g.addColorStop(1,"#00695c");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(o.x,o.y,o.r*pulse,0,6.283); ctx.fill();
    ctx.restore();
    ctx.font = (o.r+2)+"px sans-serif"; ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.fillText(o.icon, o.x, o.y+1);
  });
  B.asteroids.forEach(function(a){ drawAsteroid(ctx,a); });
  drawCity(ctx);
  if(B.shock > 0){
    ctx.save();
    ctx.globalAlpha = Math.min(.8, B.shock);
    ctx.strokeStyle = "#00d9ff"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(B.W/2, groundY()-50, cityRadius()*(1.15 - B.shock*0.3), Math.PI, 0, false); ctx.stroke();
    ctx.restore();
  }
  B.beams.forEach(function(bm){
    ctx.save();
    ctx.globalAlpha = Math.min(1, bm.life/10);
    ctx.strokeStyle = "#7df9ff"; ctx.lineWidth = 3;
    try{ ctx.shadowColor = "#00e5ff"; ctx.shadowBlur = 12; }catch(e){}
    ctx.beginPath(); ctx.moveTo(bm.x1,bm.y1); ctx.lineTo(bm.x2,bm.y2); ctx.stroke();
    ctx.restore();
  });
  drawShip(ctx);
  B.particles.forEach(function(p){
    ctx.globalAlpha = Math.max(0, p.life/p.max);
    ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,6.283); ctx.fill();
  });
  ctx.globalAlpha = 1;
  drawMinimap();
}

function drawMinimap(){
  var c = $("minimap-canvas"); if(!c) return;
  var ctx = c.getContext && c.getContext("2d"); if(!ctx) return;
  ctx.clearRect(0,0,c.width,c.height);
  ctx.fillStyle = "#05081d"; ctx.fillRect(0,0,c.width,c.height);
  function dot(x,y,color,r){
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(x/B.W*c.width, y/B.H*c.height, r, 0, 6.283); ctx.fill();
  }
  B.orbs.forEach(function(o){ dot(o.x,o.y,"#00e5ff",2); });
  B.asteroids.forEach(function(a){ dot(a.x,a.y, a.target?"#ff5722":"#ff9800", a.target?4:2.5); });
  if(B.ship) dot(B.ship.x,B.ship.y,"#ffffff",3.5);
}

function throttledNotify(text,type){
  var now = Date.now();
  if(now - B.notifyAt < 1600) return;
  B.notifyAt = now; showNotification(text,type);
}

function update(dt){
  var f = Math.min(2.5, dt*60);
  if(!B.paused && !B.modalOpen && !B.finished){
    B.elapsed += dt*1000;
    var p = B.ship;
    var ax = 0, ay = 0;
    if(B.keys.left) ax -= 1; if(B.keys.right) ax += 1;
    if(B.keys.up) ay -= 1; if(B.keys.down) ay += 1;
    p.moving = (ax!==0 || ay!==0 || B.usePointer);
    if(B.usePointer && B.pointer){
      var dx = B.pointer.x - p.x, dy = B.pointer.y - p.y;
      var d = Math.hypot(dx,dy);
      if(d > 6){ var sp = Math.min(d*0.12, 7); p.vx = dx/d*sp; p.vy = dy/d*sp; }
      else { p.vx *= .8; p.vy *= .8; }
    } else {
      p.vx = ax * 4.2; p.vy = ay * 4.2;
    }
    p.x = clamp(p.x + p.vx*f*.9, 24, B.W-24);
    p.y = clamp(p.y + p.vy*f*.9, 70, B.H-70);
    var now = performance.now();
    if(now >= B.nextAstroidAt && B.asteroids.filter(function(a){return !a.target;}).length < MAX_ASTEROIDS){
      spawnAsteroid(false);
      B.nextAstroidAt = now + rand(3800, 5600);
    }
    if(now >= B.nextOrbAt){ spawnOrb(); B.nextOrbAt = now + rand(5000, 8000); }
    for(var i=B.orbs.length-1;i>=0;i--){
      var o = B.orbs[i];
      if(Math.hypot(o.x-p.x,o.y-p.y) < o.r + p.size*.8){
        B.orbs.splice(i,1); B.orbsCollected++;
        B.score += 10; B.shield = Math.min(100, B.shield+5);
        explode(o.x,o.y,"#00e5ff",16,2.4);
        showNotification("⚡ Энергия! +10 очков · Щит +5","success");
        updateHUD();
      }
    }
  }
  for(var j=B.asteroids.length-1;j>=0;j--){
    var a = B.asteroids[j];
    if(!B.paused && !B.modalOpen && !B.finished){
      a.x += a.vx*f;
      var spd = a.diving ? Math.max(a.vy*3.2, (groundY()-a.y)/70) : a.vy;
      a.y += spd*f; a.rot += a.vr*f;
      if(a.x < a.r){ a.x = a.r; a.vx = Math.abs(a.vx); }
      if(a.x > B.W-a.r){ a.x = B.W-a.r; a.vx = -Math.abs(a.vx); }
    }
    var hitGround = a.y + a.r >= groundY();
    if(hitGround && (a.diving || (!B.modalOpen && !B.finished))){
      B.asteroids.splice(j,1);
      explode(a.x, groundY()-4, a.target ? "#ff7043" : "#ffb74d", 30, 3.6);
      if(a.target){ B.target = null; }
      else if(Math.abs(a.x - B.W/2) <= cityRadius() && !B.finished){
        B.cityHP = Math.max(0, B.cityHP-3); B.cityHits++;
        throttledNotify("☄ Астероид ударил по городу! −3%","error");
        updateHUD();
      }
      continue;
    }
    if(!B.modalOpen && !B.paused && !B.finished && B.ship){
      var p2 = B.ship;
      if(Math.hypot(a.x-p2.x,a.y-p2.y) < a.r + p2.size*.75){
        B.asteroids.splice(j,1);
        explode(a.x,a.y,"#ffab91",24,3);
        if(a.target) B.target = null;
        B.shield = Math.max(0, B.shield-10);
        throttledNotify("💥 Столкновение! Щит −10","error");
        updateHUD();
      }
    }
  }
  for(var k=B.particles.length-1;k>=0;k--){
    var pt = B.particles[k];
    pt.x += pt.vx*f*.9; pt.y += pt.vy*f*.9; pt.vy += .03*f; pt.life -= f;
    if(pt.life <= 0) B.particles.splice(k,1);
  }
  for(var b2=B.beams.length-1;b2>=0;b2--){ B.beams[b2].life -= f; if(B.beams[b2].life<=0) B.beams.splice(b2,1); }
  if(B.shieldFx > 0) B.shieldFx = Math.max(0, B.shieldFx - dt*1.4);
  if(B.shock > 0) B.shock = Math.max(0, B.shock - dt*1.2);
  updateHUD();
}

function loop(ts){
  if(!B.running) return;
  var dt = B.lastTs ? (ts - B.lastTs)/1000 : 0.016;
  B.lastTs = ts;
  if(dt > .1) dt = .1;
  update(dt);
  render();
  B.raf = requestAnimationFrame(loop);
}

/* ---------- ввод ---------- */
function setKey(k,down){
  var map = {KeyW:"up",ArrowUp:"up",KeyS:"down",ArrowDown:"down",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right"};
  var dir = map[k]; if(dir) B.keys[dir] = down;
}
document.addEventListener("keydown", function(e){
  if(!B.running) return;
  if(e.code === "KeyP"){ togglePause(); return; }
  setKey(e.code, true);
  if(!B.modalOpen && ["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].indexOf(e.code) >= 0) e.preventDefault();
});
document.addEventListener("keyup", function(e){ setKey(e.code, false); });
document.addEventListener("visibilitychange", function(){
  if(document.hidden && B.running && !B.paused && !B.modalOpen) setPause(true);
});

/* ---------- пауза ---------- */
function setPause(on){
  if(!B.running) return;
  B.paused = !!on;
  var ov = $("pause-overlay"); if(ov) ov.classList.toggle("active", B.paused);
  B.lastTs = 0;
}
function togglePause(){ if(B.running && !B.finished) setPause(!B.paused); }

function showTaskModal(on){
  B.modalOpen = !!on;
  var m = $("task-modal"); if(m) m.classList.toggle("active", !!on);
}

/* ---------- дом: перенос quizRun в окно задания ---------- */
function moveQuizIntoModal(){
  var qr = $("quizRun"), host = $("task-modal-body");
  if(!qr || !host) return;
  if(!B.quizHome) B.quizHome = { parent: qr.parentNode, next: qr.nextSibling };
  if(qr.parentNode !== host) host.appendChild(qr);
}
function moveQuizHome(){
  var qr = $("quizRun");
  if(!qr || !B.quizHome || !B.quizHome.parent) return;
  if(qr.parentNode !== B.quizHome.parent){
    if(B.quizHome.next && B.quizHome.next.parentNode === B.quizHome.parent)
      B.quizHome.parent.insertBefore(qr, B.quizHome.next);
    else B.quizHome.parent.appendChild(qr);
  }
}

function stopBattle(){
  B.running = false;
  if(B.raf) cancelAnimationFrame(B.raf);
  if(B.breakTimer){ clearTimeout(B.breakTimer); B.breakTimer = 0; }
  B.keys = {}; B.usePointer = false; B.pointer = null;
}
function closeBattleSurfaces(){
  var bs = $("battle-screen"); if(bs) bs.classList.remove("active");
  var vs = $("victory-screen"); if(vs) vs.classList.remove("active");
  var po = $("pause-overlay"); if(po) po.classList.remove("active");
  showTaskModal(false);
}
function setView(name){
  var views = {start:"quizStart", run:"quizRun", final:"quizFinal"};
  Object.keys(views).forEach(function(k){
    var el = $(views[k]); if(el) el.classList.toggle("hidden", k !== name);
  });
}
function scrollToId(id){
  var el = $(id); if(el) el.scrollIntoView({behavior:"smooth"});
}

window.PQBattle = {
  notify: showNotification,
  startMission: function(){
    stopBattle();
    B.finished = false; B.paused = false; B.modalOpen = false;
    B.score = 0; B.shield = 0; B.cityHP = 100; B.cityMax = 100;
    B.elapsed = 0; B.asteroids = []; B.orbs = []; B.particles = []; B.beams = [];
    B.target = null; B.shieldFx = 0; B.shock = 0;
    B.destroyed = 0; B.cityHits = 0; B.orbsCollected = 0; B.notifyAt = 0;
    B.nextAstroidAt = performance.now() + 4200;
    B.nextOrbAt = performance.now() + 2500;
    B.canvas = $("battle-canvas");
    B.ctx = B.canvas ? B.canvas.getContext("2d") : null;
    var bs = $("battle-screen");
    if(bs) bs.classList.add("active");
    lockScroll(true);
    moveQuizIntoModal();
    var vs = $("victory-screen"); if(vs) vs.classList.remove("active");
    var po = $("pause-overlay"); if(po) po.classList.remove("active");
    var cont = $("pqBtnContinue"); if(cont) cont.style.display = "";
    resize();
    makeStars();
    B.ship = { x: B.W/2, y: Math.max(120, B.H-170), vx:0, vy:0, size:26, moving:false };
    for(var i=0;i<3;i++){
      var a = spawnAsteroid(false);
      if(a) a.y = -40 - i*90;
    }
    spawnOrb();
    updateHUD();
    B.running = true; B.battleOpen = true; B.lastTs = 0;
    if(B.raf) cancelAnimationFrame(B.raf);
    B.raf = requestAnimationFrame(loop);
  },
  onQuestion: function(item){
    if(!B.running) return;
    if(B.target && B.target.handled){ B.target.diving = true; }
    else if(B.target){
      var old = B.target;
      B.asteroids = B.asteroids.filter(function(x){ return x !== old; });
    }
    B.target = spawnAsteroid(true);
    showTaskModal(true);
  },
  onAnswer: function(item, ok){
    if(!B.running || !B.target) { if(ok){ B.score += 50 + ((item&&item.difficulty)||1)*30; B.cityHP = Math.min(B.cityMax, B.cityHP+CITY_HEAL); B.shield = Math.min(100,B.shield+30); updateHUD(); } return; }
    var a = B.target;
    a.handled = true;
    if(ok){
      var reward = 50 + ((item && item.difficulty) || 1)*30;
      B.score += reward;
      B.shield = Math.min(100, B.shield+30);
      B.cityHP = Math.min(B.cityMax, B.cityHP+CITY_HEAL);
      B.shieldFx = 1; B.shock = 1;
      if(B.ship) B.beams.push({x1:B.ship.x, y1:B.ship.y-20, x2:a.x, y2:a.y, life:11});
      explode(a.x, a.y, "#ffab91", 34, 3.8);
      explode(a.x, a.y, "#ffd54f", 18, 2.2);
      B.destroyed++;
      B.asteroids = B.asteroids.filter(function(x){ return x !== a; });
      B.target = null;
      showNotification("✓ Астероид уничтожен! +" + reward + " · Щит +30 · Город +" + CITY_HEAL + "%", "success");
    } else {
      a.diving = true;
      B.cityHP = Math.max(0, B.cityHP-10);
      shakeScreen();
      showNotification("✗ Мимо! Астероид идёт к городу −10%", "error");
    }
    updateHUD();
  },
  betweenQuestions: function(cb){
    showTaskModal(false);
    if(B.breakTimer) clearTimeout(B.breakTimer);
    B.breakTimer = setTimeout(function(){
      B.breakTimer = 0;
      if(!B.running || B.finished) return;
      cb();
    }, 3200);
  },
  missionComplete: function(stats){
    B.finished = true;
    showTaskModal(false);
    var title = $("victory-title");
    var good = stats && stats.total ? (stats.score/stats.total >= .5) : true;
    if(title) title.textContent = good ? "🌟 Город спасён! 🌟" : "Миссия §26 завершена";
    var vs = $("victory-stats");
    if(vs){
      vs.innerHTML =
        "<div class=\"stat-line\"><span>Баллов из 10</span><span><b>" + (stats?stats.score:0) + " / " + (stats?stats.total:10) + "</b></span></div>" +
        "<div class=\"stat-line\"><span>Астероидов уничтожено</span><span>" + B.destroyed + " / " + (stats?stats.total:10) + "</span></div>" +
        "<div class=\"stat-line\"><span>Очки миссии</span><span>" + B.score + "</span></div>" +
        "<div class=\"stat-line\"><span>Подсказка</span><span>" + (stats && stats.hints ? "использована (1)" : "не использована") + "</span></div>" +
        "<div class=\"stat-line\"><span>Время миссии</span><span>" + fmtTime(B.elapsed) + "</span></div>";
    }
    var story = $("victory-story");
    if(story) story.textContent = good
      ? "Город уцелел благодаря вашим знаниям! Результат уже отправлен учителю в таблицу."
      : "Город выдержал удар, но несколько астероидов прорвались. Повторите тему по разбору ниже — и в следующий раз щит будет крепче.";
    var scr = $("victory-screen");
    if(scr) scr.classList.add("active");
  },
  exitToMenu: function(){
    stopBattle();
    B.battleOpen = false; B.finished = false;
    closeBattleSurfaces();
    moveQuizHome();
    setView("start");
    lockScroll(false);
    showMenu(true);
    window.scrollTo(0,0);
  },
  closeToFinal: function(){
    stopBattle();
    B.battleOpen = false; B.finished = false;
    closeBattleSurfaces();
    moveQuizHome();
    lockScroll(false);
    scrollToId("quizFinal");
  }
};
window.PQ_BATTLE_STATE = B;

/* ---------- инициализация боя ---------- */
function initBattle(){
  var pauseBtn = $("btnBattlePause");
  if(pauseBtn) pauseBtn.addEventListener("click", function(){ togglePause(); });
  var resumeBtn = $("btn-resume");
  if(resumeBtn) resumeBtn.addEventListener("click", function(){ setPause(false); });
  var exitBtn = $("btnBattleExit");
  if(exitBtn) exitBtn.addEventListener("click", function(){ window.PQBattle.exitToMenu(); });

  var reviewBtn = $("btn-victory-review");
  if(reviewBtn) reviewBtn.addEventListener("click", function(){ window.PQBattle.closeToFinal(); });
  var nextBtn = $("btn-next-level");
  if(nextBtn) nextBtn.addEventListener("click", function(){
    stopBattle(); B.battleOpen = false;
    closeBattleSurfaces(); moveQuizHome(); lockScroll(false);
    var nb = $("newVariantBtn"); if(nb) nb.click();
  });
  var menuBtn = $("btn-victory-menu");
  if(menuBtn) menuBtn.addEventListener("click", function(){ window.PQBattle.exitToMenu(); });

  var canvas = $("battle-canvas");
  if(canvas){
    canvas.addEventListener("pointerdown", function(e){
      if(B.modalOpen || B.paused) return;
      B.usePointer = true;
      var r = canvas.getBoundingClientRect();
      B.pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
      try{ canvas.setPointerCapture(e.pointerId); }catch(err){}
    });
    canvas.addEventListener("pointermove", function(e){
      if(!B.usePointer) return;
      var r = canvas.getBoundingClientRect();
      B.pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
    });
    ["pointerup","pointercancel"].forEach(function(ev){
      canvas.addEventListener(ev, function(){ B.usePointer = false; B.pointer = null; });
    });
  }
  document.querySelectorAll("[data-mobile-key]").forEach(function(btn){
    var key = btn.getAttribute("data-mobile-key");
    function dn(e){ e.preventDefault(); setKey(key, true); }
    function up(e){ e.preventDefault(); setKey(key, false); }
    btn.addEventListener("pointerdown", dn);
    btn.addEventListener("pointerup", up);
    btn.addEventListener("pointerleave", up);
    btn.addEventListener("pointercancel", up);
    btn.addEventListener("contextmenu", function(e){ e.preventDefault(); });
  });
  window.addEventListener("resize", function(){ if(B.running) resize(); });
}

function init(){
  initLoading();
  initMenu();
  initBattle();
}
if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
else init();
})();
