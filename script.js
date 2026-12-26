const $ = s => document.querySelector(s);
const root = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const rand = (a, b) => a + Math.random() * (b - a);
const store = { get(k){ try { return localStorage.getItem(k) } catch { return null } }, set(k,v){ try { localStorage.setItem(k,v) } catch {} } };

const WORDS = ['Success','Wealth','Good Health','New Opportunities','Happiness','Peace','Discipline','Growth','Love','Adventure','Prosperity','New Beginnings','Financial Freedom','Personal Growth','Bigger Dreams','Courage','Joy','Wisdom','Family','Friendship','Focus','Faith','Purpose','Abundance','Laughter','Patience','Creativity','Gratitude','Open Doors','Fresh Starts','Bold Moves','Rest'];
const WISHES = [
'May 2027 open doors you never imagined existed. May your hard work finally meet the opportunities you have been waiting for.',
'May this year bring you peace of mind, financial growth, unforgettable memories and reasons to smile.',
'May 2027 be the year your plans become achievements and your dreams become reality.',
'May your mornings start with hope and your evenings end with contentment.',
'May every small effort this year add up to something you are proud of.',
'May you find the courage to begin what you have been putting off.',
'May your home be full of laughter and your table never short of good company.',
'May good health carry you through every plan you make.',
'May the work of your hands be rewarded generously.',
'May you keep the friends who matter and meet a few more worth keeping.',
'May 2027 give you patience for the slow days and joy for the bright ones.',
'May your savings grow and your worries shrink.',
'May you learn something this year that changes what you believe you can do.',
'May the doors that closed last year lead you to better ones.',
'May your kindness come back to you when you need it most.',
'May you travel somewhere new and return with stories.',
'May your discipline today buy you freedom tomorrow.',
'May you have time for the people and things you love.',
'May your ideas find the right people to believe in them.',
'May this year treat you gently and reward you boldly.',
'May you walk into every room knowing you belong there.',
'May your setbacks be short and your comebacks be long remembered.',
'May you find calm in busy seasons and energy for new ones.',
'May the goal that felt too big become your next chapter.',
'May your generosity multiply and your needs be met.',
'May you celebrate progress, not only finish lines.',
'May 2027 surprise you with good news on an ordinary day.',
'May your faith in yourself stay steady when results take time.',
'May you build something this year that lasts beyond it.',
'May every month of 2027 give you one reason to say thank you.'];

/* theme and skyline */
function setTheme(t){ root.dataset.theme = t; store.set('theme', t); $('#theme').textContent = t === 'dark' ? 'Light' : 'Dark'; if (still) staticSky(); }

/* fireworks */
const cv = $('#sky'), cx = cv.getContext('2d');
let W, H, parts = [], next = 0, last = 0;
function size(){ const d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W*d; cv.height = H*d; cx.setTransform(d,0,0,d,0,0); if (still) staticSky(); }
const colors = () => root.dataset.theme === 'light' ? ['#9c1525','#a5813a','#c2414d','#6e5630'] : ['#e0303f','#e8c97e','#fff1cc','#a3101f'];
function burst(x = rand(.1,.9)*W, y = rand(.08,.42)*H){
  const c = colors(), col = c[Math.random()*c.length|0], willow = Math.random() < .3, n = W < 600 ? 70 : 130, power = rand(130, W < 600 ? 210 : 310);
  for (let i = 0; i < n && parts.length < 1100; i++){ const a = i/n*6.283 + rand(-.05,.05), v = power*(i%3 ? rand(.82,1) : rand(.35,.6));
    parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:willow ? rand(2,2.9) : rand(1.1,1.9),age:0,col:willow ? c[1] : col,r:1.7,drag:willow ? 2.2 : 1.6,tail:willow ? .22 : .1}); }
  parts.push({x,y,vx:0,vy:0,life:.22,age:0,col:'#fff6dc',r:18,drag:0,tail:.001});
  boom();
}
function launch(){
  const ty = rand(.08,.4)*H, t = rand(.7,1);
  parts.push({x:rand(.08,.92)*W,y:H*.85,vx:rand(-18,18),vy:(ty-H*.85)/t,life:t,age:0,col:colors()[1],r:2.2,drag:0,tail:.09,rocket:true});
}
function frame(t){
  const dt = Math.min((t-last)/1000 || 0, .05); last = t;
  cx.clearRect(0,0,W,H);
  if (t > next){ launch(); next = t + rand(700, 1700); }
  const done = [];
  parts = parts.filter(p => (p.age += dt) < p.life || (p.rocket && done.push(p), false));
  done.forEach(p => burst(p.x, p.y));
  cx.lineCap = 'round';
  for (const p of parts){
    p.vx *= 1 - p.drag*dt; p.vy = p.vy*(1 - p.drag*dt) + (p.rocket ? 0 : 60*dt); p.x += p.vx*dt; p.y += p.vy*dt;
    const k = p.age/p.life;
    cx.globalAlpha = p.rocket ? .9 : (1 - k*k) * (k > .65 && Math.random() < .35 ? .2 : 1);
    cx.strokeStyle = p.col; cx.lineWidth = p.r;
    cx.beginPath(); cx.moveTo(p.x,p.y); cx.lineTo(p.x - p.vx*p.tail, p.y - p.vy*p.tail - .1); cx.stroke();
  }
  cx.globalAlpha = 1; requestAnimationFrame(frame);
}
function staticSky(){
  cx.clearRect(0,0,W,H);
  [[.18,.18],[.82,.28]].forEach(([x,y]) => { for (let i = 0; i < 40; i++){ const a = i/40*6.283; cx.strokeStyle = colors()[i%2]; cx.beginPath(); cx.moveTo(W*x+Math.cos(a)*30, H*y+Math.sin(a)*30); cx.lineTo(W*x+Math.cos(a)*70, H*y+Math.sin(a)*70); cx.stroke(); } });
}
function dissolve(){
  if (still) return;
  const el = $('#old'), box = el.getBoundingClientRect(), off = document.createElement('canvas');
  off.width = box.width; off.height = box.height; const o = off.getContext('2d');
  o.font = `${getComputedStyle(el).fontSize} Display, serif`; o.textAlign = 'center'; o.textBaseline = 'middle'; o.fillText('2026', box.width/2, box.height/2);
  const d = o.getImageData(0,0,off.width,off.height).data, step = W < 600 ? 5 : 9;
  for (let y = 0; y < off.height; y += step) for (let x = 0; x < off.width; x += step)
    if (d[(y*off.width+x)*4+3] > 128) parts.push({x:box.left+x,y:box.top+y,vx:rand(-90,90),vy:rand(-150,40),age:0,life:rand(.8,1.7),col:getComputedStyle(el).color,r:step*.6});
}

/* sound: synthesised, only after a tap */
let ac, on = false, music;
function tone(f, len, vol, at = 0){ const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + at;
  o.frequency.value = f; g.gain.setValueAtTime(vol, s); g.gain.exponentialRampToValueAtTime(.001, s+len); o.connect(g).connect(ac.destination); o.start(s); o.stop(s+len); }
function boom(){ if (!on || document.hidden) return;
  const len = .7, b = ac.createBuffer(1, ac.sampleRate*len, ac.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random()*2-1) * Math.pow(1 - i/d.length, 4);
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; f.type = 'lowpass'; f.frequency.value = rand(400,1400); g.gain.value = .25; s.connect(f).connect(g).connect(ac.destination); s.start(); }
function chime(){ if (on && !document.hidden) [523,659,784,1047,784,659].forEach((n,i) => tone(n, 1.4, .04, i*.45)); }
$('#sound').onclick = () => {
  ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); on = !on;
  $('#sound').textContent = on ? 'Sound on' : 'Sound off'; $('#sound').setAttribute('aria-pressed', on);
  clearInterval(music); if (on){ chime(); music = setInterval(chime, 3200); }
};

/* greeting */
let who = '', busy = false;
const clean = s => [...String(s || '').replace(/[\u0000-\u001f\u007f<>\u202a-\u202e\u2066-\u2069]/g,'').replace(/\s+/g,' ').trim()].slice(0,24).join('');
const url = () => location.origin + location.pathname + '?name=' + encodeURIComponent(who);
const text = () => `Happy New Year, ${who}!\n\n${$('#wish').textContent}`;
function scatter(){
  const box = $('#words'); box.textContent = '';
  const keep = [...$('#greeting').querySelectorAll('.year,h2,#wish,.actions,#again'), $('.tools')].map(e => { const r = document.createRange(); r.selectNodeContents(e); return e.matches('.actions,.tools,#again') ? e.getBoundingClientRect() : r.getBoundingClientRect(); });
  const list = [...WORDS].sort(() => Math.random()-.5), want = W < 600 ? 9 : W < 1100 ? 14 : 20;
  for (let tries = 0; tries < 400 && box.children.length < want && list.length; tries++){
    const s = document.createElement('span'); s.textContent = list[0];
    s.style.cssText = `font-size:${rand(.8, W < 600 ? 1.15 : 2)}rem;--o:${rand(.25,.6)};animation-delay:-${rand(0,12)}s;animation-duration:${rand(10,18)}s;left:${rand(2,98)}%;top:${rand(2,88)}%`;
    box.append(s); const a = s.getBoundingClientRect();
    const hit = [...keep, ...[...box.children].filter(c => c !== s).map(c => c.getBoundingClientRect())].some(b => a.left < b.right+10 && a.right > b.left-10 && a.top < b.bottom+14 && a.bottom > b.top-14);
    if (hit || a.right > W-6) s.remove(); else list.shift();
  }
}
function reveal(){
  let i, prev = Number(store.get('wish') ?? -1);
  do i = Math.random()*WISHES.length|0; while (i === prev);
  store.set('wish', i); prev = i;
  $('#words').textContent = ''; $('#landing').hidden = true; $('#greeting').hidden = false; $('#status').textContent = '';
  $('#who').replaceChildren(...[...who + '!'].map((ch,n) => Object.assign(document.createElement('i'), {textContent:ch, style:`animation-delay:${.8+n*.07}s`})));
  document.body.classList.add('party'); $('#wish').textContent = WISHES[i];
  scrollTo(0,0); setTimeout(scatter, still ? 0 : 2900); $('h2').focus({preventScroll:true});
  if (!still) for (let k = 0; k < 6; k++) setTimeout(launch, k*220);
}
function celebrate(){
  if (busy) return; busy = true;
  $('#veil').classList.add('on');
  setTimeout(() => { dissolve(); $('#old').style.visibility = 'hidden'; $('#veil').classList.remove('on'); }, still ? 0 : 450);
  setTimeout(() => { reveal(); busy = false; }, still ? 0 : 1600);
}
$('#form').onsubmit = e => {
  e.preventDefault(); who = clean($('#name').value);
  if (!who){ $('#error').textContent = 'Enter your name to make a wish.'; $('#name').focus(); return; }
  history.replaceState(null, '', '?name=' + encodeURIComponent(who)); $('#name').blur(); celebrate();
};

/* sharing */
async function copy(value, done){
  try { await navigator.clipboard.writeText(value); $('#status').textContent = done; }
  catch { const t = document.createElement('textarea'); t.value = value; document.body.append(t); t.select();
    const ok = document.execCommand('copy'); t.remove(); $('#status').textContent = ok ? done : 'Copy this: ' + value; }
}
$('#copy').onclick = () => copy(text(), 'Greeting copied');
$('#link').onclick = () => copy(url(), 'Link copied');
$('#whatsapp').onclick = () => open('https://wa.me/?text=' + encodeURIComponent(text() + '\n\nGet your own wish: ' + url()), '_blank', 'noopener');
$('#share').onclick = async () => {
  if (!navigator.share) return copy(url(), 'Sharing is not available here, so the link was copied');
  try { await navigator.share({title:'New Year 2027', text:text(), url:url()}); } catch {}
};
$('#again').onclick = () => { reveal(); };
$('#theme').onclick = () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');

let timer, lastW = innerWidth;
addEventListener('resize', () => { size(); if (innerWidth !== lastW && !$('#greeting').hidden){ lastW = innerWidth; clearTimeout(timer); timer = setTimeout(scatter, 200); } });
size(); setTheme(store.get('theme') === 'light' ? 'light' : 'dark');
if (!still) requestAnimationFrame(frame);
document.fonts.ready.then(() => { who = clean(new URLSearchParams(location.search).get('name')); if (who) celebrate(); });
