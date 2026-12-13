// ===== Midad demo app =====
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const KEY = 'midad-demo-v1';
const DEF = () => ({
  lang: 'ar', langs: ['ar', 'en', 'fr'], defLang: 'ar', onboarded: false, dark: false, offline: false,
  items: JSON.parse(JSON.stringify(ITEMS)), dl: {}, prog: { a1: 0.42 }, fav: {}, last: 'a1', done: 0,
  yt: { connected: true, url: 'youtube.com/@midad-learning', auto: true, hidden: {} }, ytPool: ['OttRV5ykP7A', 'eIho2S0ZahI'],
  notifs: [], custom: {}, newIds: [], subbed: false
});
let S;
try { S = Object.assign(DEF(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = DEF(); }
const save = () => { try { const c = Object.assign({}, S); localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} };

function t(k, vars) {
  let s = (S.custom[S.lang] && S.custom[S.lang][k]) || (I18N[k] && (I18N[k][S.lang] || I18N[k].en)) || k;
  if (vars) for (const v in vars) s = s.replace('{' + v + '}', vars[v]);
  return s;
}
const L = o => (o && (o[S.lang] || o.en || o.ar)) || '';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fmtN = n => n.toLocaleString(S.lang === 'ar' ? 'ar-EG' : S.lang);
const fmtT = s => { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const dir = () => (LANGS_ALL[S.lang] || {}).dir || 'ltr';
const course = id => COURSES.find(c => c.id === id);
const item = id => S.items.find(i => i.id === id);
const live = () => S.items.filter(i => !i.draft && !(i.type === 'yt' && S.yt.hidden[i.id]));
const itemPhoto = (i, w = 600) => i.type === 'yt' ? ytThumb(i.yt) : i.type === 'pdf' ? `media/${i.book}/cover.webp` : (i.photoUrl || img(i.photo, w));

// ---------- icons ----------
const IC = {
  home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
  yt: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9 5 3-5 3z" fill="currentColor"/>',
  book: '<path d="M4 5.5C6.5 4 9.5 4 12 6c2.5-2 5.5-2 8-.5V19c-2.5-1.5-5.5-1.5-8 .5-2.5-2-5.5-2-8-.5z"/><path d="M12 6v13.5"/>',
  user: '<circle cx="12" cy="8.5" r="4"/><path d="M4.5 20c1.2-4 4.2-5.5 7.5-5.5s6.3 1.5 7.5 5.5"/>',
  play: '<path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none"/>',
  pause: '<rect x="6.5" y="5" width="4" height="14" rx="1.2" fill="currentColor" stroke="none"/><rect x="13.5" y="5" width="4" height="14" rx="1.2" fill="currentColor" stroke="none"/>',
  head: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4.5" height="6.5" rx="2"/><rect x="16.5" y="14" width="4.5" height="6.5" rx="2"/>',
  video: '<rect x="3" y="6" width="13" height="12" rx="3"/><path d="m16 10.5 5-3v9l-5-3"/>',
  file: '<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5"/><path d="M9 13h7M9 17h5"/>',
  dl: '<path d="M12 4v11"/><path d="m7 10.5 5 5 5-5"/><path d="M5 20h14"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.3 3 14.7 0 18M12 3c-3 3.3-3 14.7 0 18"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  editp: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  trash: '<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',
  back: '<path d="m15 5-7 7 7 7"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
  share: '<circle cx="6" cy="12" r="2.5"/><circle cx="17.5" cy="6" r="2.5"/><circle cx="17.5" cy="18" r="2.5"/><path d="m8.2 10.8 7-3.6M8.2 13.2l7 3.6"/>',
  moon: '<path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z"/>',
  mark: '<path d="M6.5 3.5h11v17l-5.5-4-5.5 4z"/>',
  zin: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5M8 11h6M11 8v6"/>',
  zout: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5M8 11h6"/>',
  rw: '<path d="M11 5.5 4.5 12l6.5 6.5"/><text x="12.5" y="15.5" font-size="8" fill="currentColor" stroke="none" font-family="sans-serif" font-weight="700">15</text>',
  ff: '<path d="m13 5.5 6.5 6.5-6.5 6.5"/><text x="2" y="15.5" font-size="8" fill="currentColor" stroke="none" font-family="sans-serif" font-weight="700">15</text>',
  timer: '<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.5 2M10 2.5h4"/>',
  upload: '<path d="M12 16V5"/><path d="m7 9.5 5-5 5 5"/><path d="M5 20h14"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  atom: '<circle cx="12" cy="12" r="1.8" fill="currentColor"/><ellipse cx="12" cy="12" rx="9" ry="3.8"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(-60 12 12)"/>',
  star: '<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.8z"/>',
  starF: '<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.8z" fill="currentColor"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',
  wifiOff: '<path d="M3 3l18 18M8.5 16a5 5 0 0 1 7 0M5 12.5a10 10 0 0 1 4-2.3M19 12.5a10 10 0 0 0-3.5-2.2M2 9a15 15 0 0 1 5-3M22 9a15 15 0 0 0-11-3.9"/><circle cx="12" cy="19.5" r="1" fill="currentColor"/>',
  sync: '<path d="M20 11a8 8 0 0 0-14.5-4.5L4 8"/><path d="M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14.5 4.5L20 16"/><path d="M20 20v-4h-4"/>',
  send: '<path d="M21 3 10 14"/><path d="m21 3-7 18-4-7-7-4z"/>',
  users: '<circle cx="9" cy="8.5" r="3.5"/><path d="M2.5 19.5c.8-3.3 3.3-5 6.5-5s5.7 1.7 6.5 5"/><circle cx="17" cy="9.5" r="2.8"/><path d="M17 14.5c2.4 0 4 1.4 4.5 4"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  exit: '<path d="M14 4h5v16h-5"/><path d="M10 8l-4 4 4 4M6 12h10"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
  list: '<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1" fill="currentColor"/><circle cx="4" cy="12" r="1" fill="currentColor"/><circle cx="4" cy="18" r="1" fill="currentColor"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>'
};
const ic = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${IC[n] || ''}</svg>`;
const typeIc = { audio: 'head', video: 'video', yt: 'yt', pdf: 'file' };
const typeName = ty => t({ audio: 'audio', video: 'video', yt: 'youtube', pdf: 'pdf' }[ty]);

// ---------- toast / sheets ----------
function toast(msg, action) {
  const el = $('#toast');
  el.innerHTML = `<span>${esc(msg)}</span>${action ? `<button class="tbtn">${esc(action.label)}</button>` : ''}`;
  el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
  if (action) $('.tbtn', el).onclick = () => { action.fn(); el.classList.remove('show'); };
  clearTimeout(toast.tm); toast.tm = setTimeout(() => el.classList.remove('show'), action ? 5000 : 2600);
}
function sheet(html, cls = '') {
  const ov = document.createElement('div');
  ov.className = 'sheet-wrap';
  ov.innerHTML = `<div class="sheet ${cls}"><div class="grab"></div>${html}</div>`;
  $('#phone').appendChild(ov);
  requestAnimationFrame(() => ov.classList.add('on'));
  ov.addEventListener('click', e => { if (e.target === ov) closeSheet(ov); });
  return ov;
}
function closeSheet(ov) { ov = ov || $$('.sheet-wrap').pop(); if (!ov) return; ov.classList.remove('on'); setTimeout(() => ov.remove(), 380); }

// ---------- global layout ----------
function applyLang() {
  document.documentElement.lang = S.lang; document.documentElement.dir = dir();
  document.body.classList.toggle('dark', !!S.dark && S.view === 'student');
}
function go(view) { S.view = view; save(); render(); }
function render() {
  applyLang();
  const ph = $('#phone');
  ph.className = 'phone ' + (S.view === 'admin' ? 'wide' : '');
  if (S.view === 'student') return Student.render();
  if (S.view === 'admin') return Admin.render();
  return renderEntry();
}

function langChips(cls = '') {
  return `<div class="langchips ${cls}">${S.langs.map(l => `<button data-lang="${l}" class="${l === S.lang ? 'on' : ''}">${LANGS_ALL[l].native}</button>`).join('')}</div>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-lang]');
  if (b && !b.closest('.adm-langs')) { S.lang = b.dataset.lang; save(); render(); const scr = $('.scroll'); }
});

function renderEntry() {
  $('#app').innerHTML = `
  <div class="entry">
    <div class="ink-bg"><i></i><i></i><i></i></div>
    <div class="entry-in">
      <img class="entry-logo" src="img/mark.png" alt="">
      <h1 class="brand">${S.lang === 'ar' ? 'مِداد' : 'Midad'}</h1>
      <p class="brand-sub">${t('tagline')}</p>
      <div class="pill-note">${ic('spark')} ${t('demo')} · ${t('trialName')}</div>
      ${langChips()}
      <button class="entry-card rv" data-go="student" style="--d:.1s">
        <div class="ec-photo" style="background-image:url('${img('curlyHead', 700)}')"></div>
        <div class="ec-body"><b>${t('studentApp')}</b><span>${t('studentAppD')}</span></div>
        <div class="ec-go">${ic('back', 'flip')}</div>
      </button>
      <button class="entry-card rv" data-go="admin" style="--d:.2s">
        <div class="ec-photo" style="background-image:url('${img('studio', 700)}')"></div>
        <div class="ec-body"><b>${t('adminApp')}</b><span>${t('adminAppD')}</span></div>
        <div class="ec-go">${ic('back', 'flip')}</div>
      </button>
    </div>
  </div>`;
  $$('[data-go]').forEach(b => b.onclick = () => { if (b.dataset.go === 'student') Student.boot = true; go(b.dataset.go); });
}

// ---------- download engine (real Cache Storage) ----------
const DL = {
  files(i) {
    if (i.type === 'audio' || i.type === 'video') return [i.src, i.poster].filter(Boolean).filter(u => !u.startsWith('blob:'));
    if (i.type === 'pdf') { const a = [`media/${i.book}.pdf`, `media/${i.book}/cover.webp`]; for (let p = 1; p <= i.pages; p++) a.push(`media/${i.book}/p${p}.webp`); return a; }
    return [];
  },
  async get(i, onp) {
    const files = this.files(i); let done = 0;
    const cache = window.caches ? await caches.open('midad-offline') : null;
    for (const f of files) {
      try {
        const r = await fetch(f, { cache: 'no-store' });
        const total = +r.headers.get('content-length') || 0;
        if (r.body && total) {
          const rd = r.body.getReader(); const chunks = []; let got = 0;
          for (;;) { const { done: d, value } = await rd.read(); if (d) break; chunks.push(value); got += value.length; onp((done + got / total) / files.length); await new Promise(z => setTimeout(z, 18)); }
          if (cache) await cache.put(f, new Response(new Blob(chunks), { headers: { 'Content-Type': r.headers.get('content-type') || '' } }));
        } else if (cache) await cache.put(f, r.clone());
      } catch (e) {}
      done++; onp(done / files.length);
    }
  },
  async remove(i) { if (!window.caches) return; const c = await caches.open('midad-offline'); for (const f of this.files(i)) await c.delete(f); }
};
const dlRing = (p) => `<svg class="ring" viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" class="rt"/><circle cx="18" cy="18" r="15" class="rp" style="stroke-dashoffset:${94.2 * (1 - p)}"/></svg>`;
function dlBtn(i) {
  if (i.type === 'yt' || i.noDl) return '';
  const st = S.dl[i.id];
  if (st === 1) return `<button class="dlb done" data-dl="${i.id}" aria-label="downloaded">${ic('check')}</button>`;
  if (typeof st === 'number') return `<button class="dlb busy" data-dl="${i.id}">${dlRing(st)}</button>`;
  return `<button class="dlb" data-dl="${i.id}" aria-label="download">${ic('dl')}</button>`;
}
async function startDl(id, silent) {
  const i = item(id); if (!i || i.type === 'yt') return toast(t('ytOnline'));
  if (S.dl[id] === 1) { delete S.dl[id]; save(); DL.remove(i); refreshDl(id); return toast(t('dlRemoved')); }
  if (S.offline) return toast(t('offlineLocked'));
  S.dl[id] = 0.01; refreshDl(id);
  await DL.get(i, p => { S.dl[id] = Math.max(0.02, Math.min(.99, p)); refreshDl(id); });
  S.dl[id] = 1; save(); refreshDl(id);
  if (!silent) toast(t('dlDone'));
}
function refreshDl(id) { $$(`[data-dl="${id}"]`).forEach(b => b.outerHTML = dlBtn(item(id))); }
document.addEventListener('click', e => { const b = e.target.closest('[data-dl]'); if (b) { e.stopPropagation(); startDl(b.dataset.dl); } }, true);

// ---------- reveal on scroll ----------
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .08 });
function reveal(root) { $$('.rv', root).forEach((el, k) => { if (!el.style.getPropertyValue('--d')) el.style.setProperty('--d', Math.min(k, 8) * .05 + 's'); io.observe(el); }); }
new MutationObserver(() => reveal(document)).observe(document.getElementById('phone') || document.body, { childList: true, subtree: true });

// ---------- tilt ----------
document.addEventListener('pointermove', e => {
  const c = e.target.closest('.tilt'); if (!c || e.pointerType !== 'mouse') return;
  const r = c.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
  c.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(0)`;
});
document.addEventListener('pointerout', e => { const c = e.target.closest('.tilt'); if (c && !c.contains(e.relatedTarget)) c.style.transform = ''; });

// ---------- confetti ----------
function confetti() {
  const cv = document.createElement('canvas'); cv.className = 'confetti'; $('#phone').appendChild(cv);
  const r = cv.getBoundingClientRect(); cv.width = r.width * 2; cv.height = r.height * 2; const x = cv.getContext('2d');
  const cols = ['#2563eb', '#14b8a6', '#ff7a59', '#facc15', '#7c3aed'];
  const ps = Array.from({ length: 140 }, () => ({ x: cv.width / 2, y: cv.height * .45, vx: (Math.random() - .5) * 26, vy: -Math.random() * 26 - 6, s: Math.random() * 10 + 6, c: cols[Math.random() * 5 | 0], a: Math.random() * 6, va: (Math.random() - .5) * .3 }));
  let f = 0; (function tick() { x.clearRect(0, 0, cv.width, cv.height); ps.forEach(p => { p.vy += .7; p.x += p.vx; p.y += p.vy; p.a += p.va; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); x.restore(); }); if (++f < 120) requestAnimationFrame(tick); else cv.remove(); })();
}

window.addEventListener('DOMContentLoaded', () => {
  if (!S.view) S.view = 'entry';
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
  render();
});
