'use strict';
const $ = s => document.querySelector(s);
const cv = $('#c'), g = cv.getContext('2d');
const LANES = [210, 350, 490];
// per: diyas per lane, gap: seconds between gusts, pow: flame damage per second
const LEVELS = [
  {name:'Courtyard Evening', per:2, time:40, gap:5,   pow:38, covers:2, oil:4, spirit:0,  twin:false, pillars:[[1,300]]},
  {name:'Balcony Breeze',    per:3, time:50, gap:4.2, pow:44, covers:3, oil:6, spirit:11, twin:false, pillars:[[0,520],[2,300]]},
  {name:'Rooftop Gale',      per:4, time:60, gap:3.8, pow:50, covers:4, oil:8, spirit:9,  twin:true,  pillars:[[0,360],[1,600]]},
  {name:'The Great Aandhi',  per:5, time:70, gap:3.2, pow:56, covers:5, oil:10,spirit:7,  twin:true,  pillars:[[1,480]]}
];
let mode='menu', level=0, L, diyas, gusts, spirits, parts=[], left, oil, tool=0, cur=0, score=0, startScore=0, gustT, spiritT, clock=0;
let best=0; try { best = +localStorage.getItem('diyaBest') || 0; } catch(e) {}

let ac, muted=false;
function tone(f, d=.15, type='sine') {
  const v = +$('#vol').value;
  if (muted || !v) return;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ac = ac || new AC(); ac.resume();
  const o=ac.createOscillator(), a=ac.createGain(), t=ac.currentTime;
  o.type=type; o.frequency.value=f;
  a.gain.setValueAtTime(v*.2,t); a.gain.exponentialRampToValueAtTime(.001,t+d);
  o.connect(a).connect(ac.destination); o.start(t); o.stop(t+d);
}

function show(m) {
  mode=m;
  document.querySelectorAll('.screen').forEach(s => s.classList.toggle('on', s.id===m));
  $('#best').textContent = 'Best score: ' + best;
  if (document.activeElement) document.activeElement.blur();
}
function setup(n) {
  level=n; L=LEVELS[n]; diyas=[]; gusts=[]; spirits=[]; parts=[];
  LANES.forEach((y,l) => { for (let i=0;i<L.per;i++)
    diyas.push({x:130+(i+.5)*700/L.per + (l-1)*25, y, lane:l, f:100, oil:100, air:100, cover:false}); });
  left=L.time; oil=L.oil; cur=0; gustT=2.5; spiritT=L.spirit; startScore=score;
  hud();
}
function start(n) { setup(n); show('play'); tone(523,.4); }
const lit = () => diyas.filter(d => d.f>0).length;
const covers = () => L.covers - diyas.filter(d => d.cover).length;
function sheltered(d, dir) {
  return L.pillars.some(([l,x]) => l===d.lane && (d.x-x)*dir>0 && Math.abs(d.x-x)<170);
}
function burst(x,y,color,n=10) {
  for (let i=0;i<n;i++) parts.push({x,y,vx:(Math.random()-.5)*90,vy:-Math.random()*90,life:1,color});
}
function use(d) {
  if (tool===0) {
    if (d.cover) d.cover=false;
    else if (covers()>0) d.cover=true;
    else return tone(110);
    tone(220,.1,'triangle');
  } else if (tool===1) {
    if (!oil || d.cover || d.oil>90) return tone(110);
    oil--; d.oil=100; burst(d.x,d.y,'#e8b923'); tone(330);
  } else {
    const near = diyas.some(o => o!==d && o.f>0 && !o.cover && Math.hypot(o.x-d.x,o.y-d.y)<390);
    if (d.f>0 || d.cover || d.oil<=0 || !near) return tone(110);
    d.f=55; burst(d.x,d.y,'#ffb52e',18); tone(660,.3);
  }
  hud();
}
function update(dt) {
  left-=dt; gustT-=dt;
  if (gustT<=0) {
    gustT=L.gap;
    const lane=Math.random()*3|0, dir=Math.random()<.5?1:-1;
    gusts.push({lane,dir,t:0});
    if (L.twin && Math.random()<.45) gusts.push({lane:(lane+1)%3,dir:-dir,t:0});
    tone(160,.6,'sawtooth');
  }
  gusts.forEach(w => w.t+=dt);
  gusts = gusts.filter(w => w.t<3.8); // 1.6s warning, then 2.2s of wind
  if (L.spirit && (spiritT-=dt)<=0) {
    spiritT=L.spirit;
    const side=Math.random()<.5;
    spirits.push({x:side?-30:990, y:120+Math.random()*350, hp:2});
  }
  for (const s of spirits) {
    let t, m=1e9;
    for (const d of diyas) { const h=Math.hypot(d.x-s.x,d.y-s.y); if (d.f>0 && !d.cover && h<m) { m=h; t=d; } }
    if (!t) continue;
    if (m>20) { s.x+=(t.x-s.x)/m*42*dt; s.y+=(t.y-s.y)/m*42*dt; }
    else t.f-=32*dt;
  }
  for (const d of diyas) {
    d.air = d.cover ? Math.max(0,d.air-11*dt) : Math.min(100,d.air+25*dt);
    if (d.f<=0) continue;
    d.oil=Math.max(0,d.oil-2.4*dt);
    let harm=0;
    for (const w of gusts) if (w.t>1.6 && w.lane===d.lane && !d.cover) harm += L.pow*(sheltered(d,w.dir)?.15:1);
    if (d.air<=0 || d.oil<=0) harm+=25;
    d.f = harm ? d.f-harm*dt : Math.min(100,d.f+7*dt);
    if (d.f<=0) { d.f=0; burst(d.x,d.y-10,'#a79bb5',14); tone(90,.4); }
  }
  score+=lit()*dt*5;
  if (!lit()) finish(false); else if (left<=0) finish(lit()*2>=diyas.length);
  hud();
}
function finish(won) {
  const n=lit(), all=n===diyas.length;
  if (won) score+=n*100+oil*50+(all?1000:0);
  if (score>best) { best=Math.floor(score); try { localStorage.setItem('diyaBest',best); } catch(e) {} }
  if (won) {
    const last=level===LEVELS.length-1;
    show('done');
    $('#dTitle').textContent = last?'The neighbourhood shines again':all?'Every diya saved!':'Aarti time';
    $('#dText').textContent = `${n} of ${diyas.length} diyas lit. ${all?'All-saved bonus: 1000. ':''}Score: ${Math.floor(score)}`;
    $('#nextBtn').hidden=last;
    [523,659,784].forEach((f,i)=>setTimeout(()=>tone(f,.4),i*140));
  } else {
    show('over');
    $('#oText').textContent = `${n} of ${diyas.length} diyas were lit. Score: ${Math.floor(score)}. Best: ${best}.`;
  }
}
function hud() {
  if (!L) return;
  $('#hud').textContent = `Level ${level+1}: ${L.name} | ${Math.max(0,Math.ceil(left))}s | Lit ${lit()}/${diyas.length} | Score ${Math.floor(score)}`;
  $('#nC').textContent=covers(); $('#nO').textContent=oil;
}

function rect(x,y,w,h,c) { g.fillStyle=c; g.fillRect(x,y,w,h); }
function dot(x,y,r,c) { g.fillStyle=c; g.beginPath(); g.arc(x,y,Math.max(0,r),0,7); g.fill(); }
function scene(glow) {
  const sky=g.createLinearGradient(0,0,0,600);
  sky.addColorStop(0,'#160b2e'); sky.addColorStop(1,'#6b2450');
  rect(0,0,960,600,sky);
  for (let i=0;i<60;i++) dot(i*167%960, i*71%130, 1+(i%3)/3, '#fff1d6');
  dot(840,55,24,'#fff1d6'); dot(852,48,22,'#1b0d33');
  for (let i=0;i<7;i++) {
    const x=i*140-10, top=90+(i*53%70);
    rect(x,top,130,600-top,i%2?'#3b1747':'#4a1d4a');
    dot(x+65,top,34,'#7a2f52'); rect(x+63,top-48,4,18,'#d99a2b');
    for (let y=top+35;y<500;y+=105) for (const wx of [x+22,x+78]) {
      const c=`rgba(255,180,60,${.12+glow*.55})`;
      rect(wx,y,30,40,c); dot(wx+15,y,15,c);
    }
  }
  for (const y of LANES) {
    rect(60,y+18,840,12,'#b4532a'); rect(60,y+30,840,5,'#6e2c20');
    for (let x=70;x<900;x+=26) dot(x, y+38+Math.sin((x-70)/104*Math.PI)**2*7, 6, x%52<26?'#ff8c1a':'#ffd23f');
  }
  rect(0,545,960,55,'#2c1130');
  // the rangoli blooms as more diyas stay lit
  const petals=Math.round(glow*16);
  g.save(); g.translate(480,572); g.scale(1,.35);
  for (let i=0;i<16;i++) {
    g.rotate(Math.PI/8);
    g.fillStyle=i<petals?['#ff4f79','#ffd23f','#2ec4b6','#ff8c1a'][i%4]:'#4d2a4f';
    g.beginPath(); g.ellipse(0,45,13,32,0,0,7); g.fill();
  }
  dot(0,0,18,'#fff1d6'); g.restore();
}
function drawDiya(d,i) {
  const {x,y}=d;
  if (d.f>0) {
    const push=gusts.reduce((a,w)=>a+(w.lane===d.lane&&w.t>1.6&&!d.cover?w.dir*(sheltered(d,w.dir)?3:16):0),0);
    const h=10+d.f*.24+Math.sin(clock*11+i)*2;
    const r=g.createRadialGradient(x,y-12,0,x,y-12,30+d.f*.4);
    r.addColorStop(0,'rgba(255,180,50,.6)'); r.addColorStop(1,'rgba(255,120,30,0)');
    dot(x,y-12,30+d.f*.4,r);
    for (const [c,s] of [['#ff8c1a',1],['#fff3a0',.5]]) {
      g.fillStyle=c; g.beginPath(); g.moveTo(x-9*s,y-2);
      g.quadraticCurveTo(x-10*s+push*.3,y-h*s*.6,x+push*s,y-h*s);
      g.quadraticCurveTo(x+10*s+push*.3,y-h*s*.6,x+9*s,y-2); g.fill();
    }
  }
  g.fillStyle='#c8643a'; g.beginPath(); g.ellipse(x,y,26,18,0,0,Math.PI); g.fill();
  rect(x-26,y-2,52,4,'#f2b134');
  rect(x-20,y+21,40,5,'#1b0d33'); rect(x-20,y+21,d.oil*.4,5,'#e8b923');
  if (d.cover) {
    g.fillStyle='rgba(200,100,58,.55)'; g.beginPath(); g.arc(x,y,32,Math.PI,0); g.fill();
    for (let k=-18;k<=18;k+=12) dot(x+k,y-14,3,'#fff3a0');
    rect(x-20,y-42,40,5,'#1b0d33'); rect(x-20,y-42,d.air*.4,5,'#2ec4b6');
  }
  if (i===cur && mode==='play') { g.strokeStyle='#fff'; g.lineWidth=2; g.strokeRect(x-35,y-46,70,76); }
}
function draw(dt) {
  scene(diyas ? lit()/diyas.length : 1);
  if (!diyas) return;
  for (const [l,x] of L.pillars) { rect(x-11,LANES[l]-60,22,78,'#e0b77a'); rect(x-17,LANES[l]-70,34,12,'#f2d29b'); }
  diyas.forEach(drawDiya);
  for (const w of gusts) {
    const y=LANES[w.lane]-25;
    if (w.t<1.6) {
      g.fillStyle='#ffd23f'; g.font='600 30px sans-serif'; g.textAlign='center';
      if (Math.sin(clock*12)>-.4) g.fillText(w.dir>0?'≫ wind':'wind ≪', w.dir>0?60:900, y);
    } else for (let i=0;i<14;i++) {
      let x=(i*137+clock*700)%1100-70; if (w.dir<0) x=960-x;
      rect(x,y-35+i*29%65,55,2,'rgba(210,230,255,.6)');
    }
  }
  for (const s of spirits) for (let k=0;k<4;k++) {
    g.strokeStyle=s.hp>1?'#bfe9ff':'#6f9fb8'; g.lineWidth=3;
    g.beginPath(); g.arc(s.x,s.y+k*7-10,22-k*4,clock*7+k,clock*7+k+4.5); g.stroke();
  }
  for (const p of parts) {
    p.x+=p.vx*dt; p.y+=p.vy*dt; p.life-=dt;
    g.globalAlpha=Math.max(0,p.life); dot(p.x,p.y,3,p.color); g.globalAlpha=1;
  }
  parts=parts.filter(p=>p.life>0);
}
let prev=0;
function loop(t) {
  const dt=Math.min(.05,(t-prev)/1000||0); prev=t;
  if (mode!=='pause') clock+=dt;
  if (mode==='play') update(dt);
  draw(mode==='pause'?0:dt);
  requestAnimationFrame(loop);
}

function pick(i) { tool=i; document.querySelectorAll('[data-tool]').forEach((b,k)=>b.classList.toggle('sel',k===i)); }
function pause() { if (mode==='play') show('pause'); else if (mode==='pause') show('play'); }
function restart() { if (L) { score=startScore; start(level); } }
const acts = {
  start:()=>{ score=0; start(0); }, help:()=>show('help'),
  menu:()=>{ diyas=null; L=null; $('#hud').textContent='Diya Keeper'; show('menu'); },
  pause, restart, next:()=>start(level+1)
};
document.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>acts[b.dataset.act]());
document.querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>{ pick(+b.dataset.tool); b.blur(); });
function toggleMute() { muted=!muted; $('#mute').textContent=muted?'Sound off':'Sound on'; $('#mute').setAttribute('aria-pressed',muted); }
$('#mute').onclick=toggleMute;
cv.onpointerdown = e => {
  if (mode!=='play') return;
  const r=cv.getBoundingClientRect(), x=(e.clientX-r.left)*960/r.width, y=(e.clientY-r.top)*600/r.height;
  const s=spirits.find(s=>Math.hypot(s.x-x,s.y-y)<40);
  if (s) { s.hp--; burst(x,y,'#bfe9ff'); tone(880,.1); spirits=spirits.filter(q=>q.hp>0); return; }
  const i=diyas.findIndex(d=>Math.abs(d.x-x)<45 && Math.abs(d.y-10-y)<55);
  if (i>=0) { cur=i; use(diyas[i]); }
};
addEventListener('keydown', e => {
  const k=e.key.toLowerCase();
  if (k==='m') return toggleMute();
  if (k==='p' || k==='escape') return pause();
  if (k==='r' && mode!=='menu' && mode!=='help') return restart();
  if (mode!=='play') return; // menus keep normal Tab and Enter behaviour
  if ('123'.includes(k)) pick(k-1);
  else if (k.startsWith('arrow') || k===' ') {
    e.preventDefault();
    if (k===' ') { if (!e.repeat) use(diyas[cur]); return; }
    const step={arrowleft:-1,arrowright:1,arrowup:-L.per,arrowdown:L.per}[k];
    cur=(cur+step+diyas.length)%diyas.length;
  }
});
document.addEventListener('visibilitychange',()=>{ if (document.hidden && mode==='play') pause(); });
show('menu');
requestAnimationFrame(loop);
