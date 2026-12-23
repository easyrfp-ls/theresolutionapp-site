// ---------- drawings (engine.js is the same code that drew the video) ----------
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const GY = 590;
function ground(y = GY) { line(-40, y, 1120, y, { w: 20 }); line(-40, y, 1120, y, { w: 8, c: COR }); }
let partyAt = null;

const SCENES = {
  hero: { still: 4, draw() {
    ground();
    at(400, 300, { r: -.02, s: .82 }, () => {
      rr(-420, -330, 840, 640, 26, { f: '#fff', w: 9 });
      for (let i = 0; i < 7; i++) circ(-330 + i * 110, -330, 13, { f: PAPER, w: 6 });
      txt("New Year's resolution", 0, -228, 74, { c: PUR }); line(-300, -196, 300, -200, { c: YEL, w: 12 });
      [['2024', 'get fit'], ['2025', 'get fit (fr)'], ['2026', 'GET FIT!!!']].forEach((r, i) => {
        txt(r[0], -385, -95 + i * 105, 66, { al: 'l', c: COR }); txt(r[1], -165, -95 + i * 105, 70, { al: 'l' }); });
      line(-398, -118, 75, -112, { w: 12 }); line(-398, -12, 195, -20, { w: 12 });
      grp(.35, .4, () => line(-398, 94, 195, 86, { w: 12 }));
      grp(1.1, .45, () => txt('2027', -385, 252, 84, { al: 'l', c: COR }));
      grp(1.7, .75, () => txt('ok but fr fr', -140, 252, 84, { al: 'l' }));
    });
    const p = partyAt !== null && T > partyAt, lk = T > 2.6 && !p;
    person(915, GY + (p ? -Math.abs(Math.sin((T - partyAt) * 7)) * 40 * clamp(4 - (T - partyAt)) : 0), { ...ME, s: 1.15, flip: 1, party: p ? YEL : 0,
      eyes: p ? 'happy' : lk ? 'flat' : 'dot', look: lk ? [-3, 2] : [12, -8], mouth: p ? 'grin' : lk ? 'flat' : 'smile', brow: lk ? 6 : 0,
      pose: p ? { lh: [-80, -270], rh: [80, -270], el: -1, er: 1 } : { lh: [-50, -110], rh: [60, -96] } });
    if (p) { confetti(partyAt, 300, 560, 40, .8); confetti(partyAt + .3, 850, 560, 40, .8); }
  } },
  steps: { still: 5, loop: 8, draw() {
    ground(640);
    at(400, 310, { s: .9 }, () => {
      rr(-385, -290, 770, 590, 40, { f: '#fff', w: 10 });
      path([[-385, -200], [-385, -250], [-345, -290], [345, -290], [385, -250], [385, -200]], { cl: 1, f: PUR, w: 10 });
      txt("this week's steps", 0, -222, 58, { c: '#fff' });
      ['10 min walk', '1 real vegetable', 'bed by 11'].forEach((s, i) => {
        const y = -90 + i * 140, k = 1 + i * 1, p = e(k, .25);
        if (p > 0) line(-245, y + 2, -245 + p * 570, y - 2, { c: YEL, w: 62 });
        rr(-345, y - 36, 72, 72, 16, { f: '#fff', w: 8 }); txt(s, -230, y + 24, 68, { al: 'l' });
        grp(k, .2, () => tick(-308, y + 2, 1.25, GRN, 16), { np: 1 }); });
    });
    const w = T > 3.3; person(915, 640 + (w ? -Math.abs(Math.sin((T - 3.3) * 6)) * 34 : 0), { ...ME, s: 1.2, flip: 1, eyes: w ? 'happy' : 'dot', look: [10, -6], mouth: w ? 'grin' : 'smile',
      pose: w ? { lh: [-80, -270], rh: [80, -270], el: -1, er: 1 } : { lh: [-50, -110], rh: [50, -110] } });
  } },
  miss: { still: 5, loop: 8, draw() {
    const g = 560, a = 390, b = 690, up = e(2.6, .75, back), fix = T > 3.4;
    ground(g); path([[a, g - 14], [b, g - 14], [b, g + 16], [a, g + 16]], { cl: 1, c: null, f: PAPER });
    path([[a, g], [a + 6, 690], [b - 6, 690], [b, g]], { f: '#dcd7ea', w: 9 });
    ['M', 'T', 'W', 'T', 'F'].forEach((d, i) => { const x = 170 + i * 150; rr(x, 82, 130, 118, 22, { f: i == 2 && fix ? '#fff0b8' : '#fff', w: 8 }); txt(d, x + 65, 62, 54, { c: i == 2 ? COR : PUR });
      if (i < 2 || (i == 2 && fix) || (i > 2 && T > 3.6 + i * .3)) tick(x + 62, 143, 1.3, GRN, 15); });
    if (!fix) cross(535, 141, 1.5);
    const y = lerp(690, g, Math.min(1.04, up));
    if (T > 2.6) clipY(690, () => { rr(a + 10, y, b - a - 20, 118, 12, { f: YEL, w: 9 }); txt('make-up step', 540, y + 74, 42); });
    const h = up > .5; clipY(690, () => person(540, lerp(g + 175, g, Math.min(1.04, up)), { ...ME, s: .92, eyes: h ? 'happy' : 'flat', mouth: h ? 'grin' : 'flat', brow: h ? 0 : 5, look: h ? [0, 0] : [-2, 3],
      pose: h ? { lh: [-82, -255], rh: [82, -255], el: -1, er: 1 } : { lh: [-60, -90], rh: [60, -90] } }));
    if (T > .7 && T < 2.6) grp(.7, .4, () => txt('welp.', 830, 440, 92, { c: COR }), { np: 1 });
    if (T > 3.9) grp(3.9, .5, () => txt('back on track', 850, 440, 64, { c: GRN }), { np: 1 });
  } },
  friends: { still: 4, loop: 8, draw() {
    ground(650); rr(150, 30, 780, 210, 40, { f: '#fff', w: 10 }); txt('walk 3x a week', 540, 112, 76); line(320, 134, 760, 130, { c: YEL, w: 11 });
    const hi = T > 2.8, bob = k => -Math.abs(Math.sin(T * (hi ? 6 : 3) + k)) * (hi ? 24 : 7);
    [[FR, 310, .8], [ME, 540, 1.4], [KD, 770, 2]].forEach(([c, x, t]) => { circ(x, 188, 36, { f: '#f1eefb', w: 7 }); pop(t, x, 188, () => { circ(0, 0, 36, { f: c.top, w: 7 }); tick(-2, 2, .85, c.top == YEL ? INK : '#fff', 10); }, .4); });
    const E = { eyes: hi ? 'happy' : 'dot', mouth: hi ? 'grin' : 'smile' };
    person(210, 650 + bob(0), { ...FR, s: 1.08, ...E, pose: { lh: [-56, -105], rh: hi ? [112, -270] : [60, -105], er: 1 } });
    person(870, 650 + bob(2), { ...KD, s: 1, flip: 1, ...E, pose: { lh: [-56, -105], rh: hi ? [118, -285] : [60, -105], er: 1 } });
    person(540, 650 + bob(1), { ...ME, s: 1.12, ...E, pose: hi ? { lh: [-120, -260], rh: [116, -250], el: -1, er: 1 } : {} });
  } },
};
const live = Object.entries(SCENES).map(([id, s]) => { const c = document.getElementById(id); return { ...s, c, g: c.getContext('2d'), on: false, t0: null }; });
function paint(s, t) {
  ctx = s.g; T = t; BF = Math.floor(t * 7); pen = null; M = [1, 0, 0, 1, 0, 0]; AMP = 1.5;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.clearRect(0, 0, 1080, s.c.height);
  s.draw(); if (pen && s.c.id === 'hero') hand(...pen);
}
let last = 0;
function frame(now) {
  requestAnimationFrame(frame);
  if (now - last < 30) return; last = now;
  for (const s of live) if (s.on) { s.t0 ??= now; let t = (now - s.t0) / 1000; if (s.loop) t %= s.loop; s.t = t; paint(s, t); }
}
const drawStill = () => live.forEach(s => paint(s, s.still));
if (still) drawStill();
else {
  const io2 = new IntersectionObserver(es => es.forEach(x => { live.find(s => s.c === x.target).on = x.isIntersecting; }), { threshold: .15 });
  live.forEach(s => io2.observe(s.c)); requestAnimationFrame(frame);
}
document.fonts?.load("700 50px 'Gochi Hand'").then(() => still && drawStill()).catch(() => {});

// ---------- signup ----------
const $ = id => document.getElementById(id);
async function rpc(fn, body) {
  const { url, key } = window.WAITLIST;
  const r = await fetch(`${url}/rest/v1/rpc/${fn}`, { method: 'POST', headers: { apikey: key, 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout?.(12000) });
  if (!r.ok) throw Object.assign(new Error('rpc'), { info: await r.json().catch(() => ({})) });
  return r.status === 204 ? null : r.json();
}
const source = (() => {
  const s = new URLSearchParams(location.search).get('s'); if (s) return s.toLowerCase();
  const from = document.referrer + ' ' + navigator.userAgent;
  for (const [k, re] of Object.entries({ tiktok: /tiktok|musical_ly|bytedance/i, instagram: /instagram/i, youtube: /youtube/i, twitter: /twitter|\/\/t\.co|x\.com/i, facebook: /facebook|FBAN/i, reddit: /reddit/i, google: /google\./i })) if (re.test(from)) return k;
  return 'direct';
})();
const store = { get: k => { try { return sessionStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch {} } };
if (!store.get('seen')) { store.set('seen', '1'); rpc('log_visit', { p_source: source }).catch(() => {}); }

let rowId = null;
$('signup').addEventListener('submit', async ev => {
  ev.preventDefault();
  const f = ev.target, email = f.email.value.trim(), btn = f.querySelector('button');
  $('err').textContent = '';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(email)) { $('err').textContent = "That email doesn't look right. Check it and try again."; f.email.focus(); return; }
  btn.disabled = true; btn.textContent = 'Joining…';
  try {
    if (!f.website.value) rowId = await rpc('join_waitlist', { p_email: email, p_source: source });
    $('ask').hidden = true; $('done').hidden = false; $('again').hidden = true; $('doneh').focus({ preventScroll: true });
    const h = live[0]; if (!still) partyAt = Math.max(h.t || 0, 2.6);
    scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
  } catch (x) {
    $('err').textContent = x.info?.message === 'invalid_email' ? "That email doesn't look right. Check it and try again." : "That didn't go through, so you're not on the list yet. Try again.";
    btn.disabled = false; btn.textContent = 'Join the waitlist';
  }
});
$('reso').addEventListener('submit', async ev => {
  ev.preventDefault();
  const v = $('resolution').value.trim(), btn = ev.target.querySelector('button'); if (!v) return $('resolution').focus();
  btn.disabled = true;
  try { if (rowId) await rpc('add_resolution', { p_id: rowId, p_resolution: v }); $('reso').hidden = true; $('thanks').hidden = false; }
  catch { btn.disabled = false; btn.textContent = "Didn't send. Try again"; }
});
$('share').addEventListener('click', async () => {
  const url = 'https://theresolutionapp.com/?s=friend';
  try { if (navigator.share) await navigator.share({ title: 'The Resolution App', text: '2027 ok but fr fr', url }); else { await navigator.clipboard.writeText(url); $('share').textContent = 'Link copied'; } }
  catch (x) { if (x.name !== 'AbortError') $('share').textContent = 'theresolutionapp.com'; }
});
$('again').addEventListener('click', () => setTimeout(() => $('email').focus({ preventScroll: true }), 50));
