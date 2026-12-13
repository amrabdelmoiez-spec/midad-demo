// ===== Student app =====
const Student = {
  tab: 'home', stack: [], filter: 'all', cat: null, boot: false,
  render() {
    if (this.boot) { this.boot = false; return this.splash(); }
    if (!S.onboarded) return this.onboard(0);
    this.shell();
  },
  splash() {
    $('#app').innerHTML = `<div class="splash"><div class="sp-ink"></div><div class="sp-drop"><img src="img/mark.png" alt=""></div>
      <div class="sp-name">${S.lang === 'ar' || S.lang === 'ur' ? 'مِداد' : 'Midad'}</div><div class="sp-tag">${t('tagline')}</div></div>`;
    setTimeout(() => this.render(), 2100);
  },
  onboard(k) {
    const sl = [
      { p: 'curlyHead', h: 'ob1', d: 'ob1d' }, { p: 'whiteboard', h: 'ob2', d: 'ob2d' }, { p: 'bookFloat', h: 'ob3', d: 'ob3d' }];
    const s = sl[k];
    $('#app').innerHTML = `<div class="ob">
      <div class="ob-photo kb" style="background-image:url('${img(s.p, 900)}')"></div>
      <div class="ob-grad"></div>
      <button class="ob-skip" data-a="obdone">${t('skip')}</button>
      <div class="ob-card">
        ${k === 0 ? `<div class="ob-lang"><b>${ic('globe')} ${t('chooseLang')}</b>${langChips()}<small>${t('langNote')}</small></div>` : ''}
        <h2 class="rv">${t(s.h)}</h2><p class="rv">${t(s.d)}</p>
        <div class="ob-foot"><div class="dots">${sl.map((_, j) => `<i class="${j === k ? 'on' : ''}"></i>`).join('')}</div>
        <button class="btn primary" data-a="${k < 2 ? 'obnext' : 'obdone'}">${t(k < 2 ? 'next' : 'start')} ${ic('back', 'flip')}</button></div>
      </div></div>`;
    $('[data-a="obnext"]')?.addEventListener('click', () => this.onboard(k + 1));
    $$('[data-a="obdone"]').forEach(b => b.onclick = () => { S.onboarded = true; save(); this.shell(); });
    $$('.ob-lang [data-lang]').forEach(b => b.addEventListener('click', ev => { ev.stopImmediatePropagation(); S.lang = b.dataset.lang; save(); applyLang(); this.onboard(0); }, true));
  },
  shell() {
    const tabs = [['home', 'home'], ['lessons', 'grid'], ['youtube', 'yt'], ['books', 'book'], ['me', 'user']];
    $('#app').innerHTML = `<div class="st ${S.offline ? 'is-off' : ''}">
      ${S.offline ? `<div class="offbar">${ic('wifiOff')} ${t('offlineOn')}</div>` : ''}
      <div class="scroll" id="scr"></div>
      <div id="mini"></div>
      <nav class="tabbar">${tabs.map(([k, i]) => `<button data-tab="${k}" class="${this.tab === k ? 'on' : ''}">${ic(i)}<span>${t(k)}</span></button>`).join('')}<i class="tab-pill"></i></nav>
      <button class="exit-demo" data-a="exit" title="${t('exitDemo')}">${ic('exit')}</button>
    </div>`;
    $$('.tabbar [data-tab]').forEach(b => b.onclick = () => { this.tab = b.dataset.tab; this.stack = []; this.shell(); });
    $('[data-a="exit"]').onclick = () => go('entry');
    this.page();
    Player.mini();
    this.pill();
    const n = S.notifs.find(x => !x.seen);
    if (n) setTimeout(() => this.banner(n), 700);
  },
  pill() {
    const on = $('.tabbar .on'), p = $('.tab-pill'); if (!on || !p) return;
    p.style.width = on.offsetWidth + 'px'; p.style.transform = `translateX(${on.offsetLeft}px)`;
  },
  banner(n) {
    n.seen = true; save();
    const b = document.createElement('div'); b.className = 'pushban';
    b.innerHTML = `<img src="img/icon.png" alt=""><div><b>${esc(n.title)}</b><span>${esc(n.body)}</span></div><small>${t('now')}</small>`;
    $('#phone').appendChild(b); requestAnimationFrame(() => b.classList.add('on'));
    b.onclick = () => b.remove(); setTimeout(() => { b.classList.remove('on'); setTimeout(() => b.remove(), 500); }, 4200);
  },
  open(page, arg) { this.stack.push([page, arg]); this.page(); },
  back() { this.stack.pop(); this.page(); },
  page() {
    const scr = $('#scr'); if (!scr) return;
    const top = this.stack[this.stack.length - 1];
    let html;
    if (top) html = this['p_' + top[0]](top[1]); else html = this['t_' + this.tab]();
    scr.innerHTML = html; scr.scrollTop = 0;
    scr.classList.remove('enter'); void scr.offsetWidth; scr.classList.add('enter');
    this.bind(scr);
  },
  bind(r) {
    $$('[data-open]', r).forEach(b => b.onclick = e => { const [p, a] = b.dataset.open.split(':'); this.open(p, a); });
    $$('[data-play]', r).forEach(b => b.onclick = e => { e.stopPropagation(); Player.play(b.dataset.play); });
    $$('[data-back]', r).forEach(b => b.onclick = () => this.back());
    $$('[data-filter]', r).forEach(b => b.onclick = () => { this.filter = b.dataset.filter; this.page(); });
    $$('[data-cat]', r).forEach(b => b.onclick = () => { this.cat = this.cat === b.dataset.cat ? null : b.dataset.cat; this.tab = 'lessons'; this.stack = []; this.shell(); });
    $$('[data-a]', r).forEach(b => { const f = this['a_' + b.dataset.a]; if (f) b.onclick = e => f.call(this, b, e); });
    const hero = $('.hero', r);
    if (hero) {
      const upd = () => $$('.hero-card', hero).forEach(c => { const off = (c.offsetLeft - hero.scrollLeft) / hero.clientWidth; c.querySelector('.hc-ph').style.transform = `translateX(${off * -30}%) scale(1.15)`; });
      hero.addEventListener('scroll', upd, { passive: true }); upd();
      clearInterval(this.heroT); let k = 0;
      this.heroT = setInterval(() => { if (!document.body.contains(hero)) return clearInterval(this.heroT); const n = $$('.hero-card', hero).length; k = (k + 1) % n; const c = $$('.hero-card', hero)[k]; hero.scrollTo({ left: c.offsetLeft - hero.offsetLeft - 16 * (dir() === 'rtl' ? -1 : 1) * 0, behavior: 'smooth' }); }, 4500);
    }
    const sc = $('#scr'); const ph = $('.cv-photo', r);
    if (ph) sc.onscroll = () => { ph.style.transform = `translateY(${sc.scrollTop * .4}px) scale(${1 + sc.scrollTop / 1200})`; }; else sc.onscroll = null;
  },
  header(title, sub) {
    return `<header class="top">
      <div><small>${sub || ''}</small><h1>${title}</h1></div>
      <div class="top-act"><button class="icb" data-a="search">${ic('search')}</button>
      <button class="icb" data-a="notifs">${ic('bell')}${S.notifs.length ? '<i class="dot"></i>' : ''}</button></div></header>`;
  },
  locked(i) { return S.offline && (i.type === 'yt' || S.dl[i.id] !== 1); },
  // ----- cards -----
  cAudio(i) {
    const c = course(i.course);
    return `<div class="ac rv ${this.locked(i) ? 'lk' : ''}" data-play="${i.id}">
      <div class="ac-ph tilt" style="background-image:url('${itemPhoto(i, 500)}')"><span class="badge">${ic(typeIc[i.type])} ${fmtT(i.dur)}</span>
      ${S.newIds.includes(i.id) ? `<span class="newb">${t('newBadge')}</span>` : ''}<button class="pbtn">${ic('play')}</button></div>
      <div class="ac-b"><b>${esc(L(i.t))}</b><small>${esc(L(c.t))}</small></div>${dlBtn(i)}</div>`;
  },
  cYT(i) {
    return `<div class="yc rv ${this.locked(i) ? 'lk' : ''}" data-play="${i.id}"><div class="yc-ph" style="background-image:url('${ytThumb(i.yt, 'mqdefault')}')">
      <span class="ytb">${ic('yt')}</span><span class="badge">${fmtT(i.dur)}</span>${S.newIds.includes(i.id) ? `<span class="newb">${t('newBadge')}</span>` : ''}</div>
      <b>${esc(L(i.t))}</b><small>${t('channelName')}</small></div>`;
  },
  cBook(i) {
    return `<div class="bk rv" data-open="book:${i.id}"><div class="bk-3d"><img src="media/${i.book}/cover.webp" alt="" loading="lazy"><i></i></div>
      <b>${esc(L(i.t))}</b><small>${t('pagesN', { n: i.pages })}</small></div>`;
  },
  row(i, n) {
    const now = Player.cur && Player.cur.id === i.id;
    return `<div class="lr rv ${now ? 'now' : ''} ${this.locked(i) ? 'lk' : ''}" ${i.type === 'pdf' ? `data-open="book:${i.id}"` : `data-play="${i.id}"`}>
      <div class="lr-n">${now ? '<span class="eq"><i></i><i></i><i></i></span>' : (n != null ? n : `<span class="tico">${ic(typeIc[i.type])}</span>`)}</div>
      <div class="lr-ph" style="background-image:url('${itemPhoto(i, 200)}')">${this.locked(i) ? ic('lock') : ''}</div>
      <div class="lr-b"><b>${esc(L(i.t))}</b><small>${ic(typeIc[i.type])} ${typeName(i.type)} · ${i.type === 'pdf' ? t('pagesN', { n: i.pages }) : fmtT(i.dur)}${S.prog[i.id] ? ` · <em>${Math.round(S.prog[i.id] * 100)}%</em>` : ''}</small>
      ${S.prog[i.id] ? `<div class="mbar"><i style="width:${S.prog[i.id] * 100}%"></i></div>` : ''}</div>
      ${dlBtn(i)}</div>`;
  },
  // ----- tabs -----
  t_home() {
    const it = live(); const last = item(S.last) || it[0]; const lc = course(last.course);
    const feat = ['c1', 'c2', 'c5'].map(course);
    return `${this.header(t('hello'), t('helloSub'))}
    <div class="ink-bg small"><i></i><i></i></div>
    <div class="cont rv" data-play="${last.id}">
      <div class="cont-ph" style="background-image:url('${itemPhoto(last, 300)}')"><button class="pbtn sm">${ic('play')}</button></div>
      <div class="cont-b"><small>${t('continue')}</small><b>${esc(L(last.t))}</b><span>${esc(L(lc.t))}</span>
      <div class="mbar"><i style="width:${(S.prog[last.id] || 0) * 100}%"></i></div></div></div>
    <h3 class="sh">${t('featured')}</h3>
    <div class="hero">${feat.map(c => `<div class="hero-card" data-open="course:${c.id}"><div class="hc-ph" style="background-image:url('${img(c.photo, 900)}')"></div>
      <div class="hc-b"><span class="chip glass">${ic(CATS.find(x => x.id === c.cat).icon)} ${L(CATS.find(x => x.id === c.cat).t)}</span>
      <h2>${esc(L(c.t))}</h2><p>${esc(L(c.teacher))} · ${t('lessonsN', { n: live().filter(i => i.course === c.id).length })}</p>
      <span class="btn light sm">${t('startCourse')} ${ic('back', 'flip')}</span></div></div>`).join('')}</div>
    <div class="cats">${CATS.map(c => `<button class="cat rv" data-cat="${c.id}" style="--c:${c.c}"><span>${ic(c.icon)}</span>${L(c.t)}</button>`).join('')}</div>
    <div class="shr"><h3 class="sh">${t('newAudio')}</h3><button class="lnk" data-a="gotab" data-t="lessons">${t('seeAll')}</button></div>
    <div class="hs">${it.filter(i => i.type === 'audio' || i.type === 'video').slice(0, 8).sort((a, b) => S.newIds.includes(b.id) - S.newIds.includes(a.id)).map(i => this.cAudio(i)).join('')}</div>
    <div class="shr"><h3 class="sh">${ic('yt', 'red')} ${t('fromYT')}</h3><button class="lnk" data-a="gotab" data-t="youtube">${t('seeAll')}</button></div>
    <div class="hs">${it.filter(i => i.type === 'yt').slice(0, 6).map(i => this.cYT(i)).join('')}</div>
    <div class="shr"><h3 class="sh">${t('library')}</h3><button class="lnk" data-a="gotab" data-t="books">${t('seeAll')}</button></div>
    <div class="hs books">${it.filter(i => i.type === 'pdf').map(i => this.cBook(i)).join('')}</div>
    <h3 class="sh">${t('courses')}</h3>
    <div class="clist">${COURSES.map(c => `<div class="cl rv tilt" data-open="course:${c.id}"><div class="cl-ph" style="background-image:url('${img(c.photo, 400)}')"></div>
      <div class="cl-b"><b>${esc(L(c.t))}</b><small>${esc(L(c.teacher))}</small><span>${ic('starF', 'gold')} ${c.rating} · ${t('lessonsN', { n: live().filter(i => i.course === c.id).length })}</span></div></div>`).join('')}</div>
    <div class="spacer"></div>`;
  },
  t_lessons() {
    let it = live();
    if (this.filter !== 'all') it = it.filter(i => i.type === this.filter);
    if (this.cat) it = it.filter(i => course(i.course).cat === this.cat);
    const f = [['all', 'all'], ['audio', 'audio'], ['video', 'video'], ['yt', 'youtube'], ['pdf', 'books']];
    return `${this.header(t('lessons'), fmtN(it.length) + ' ' + t('content'))}
    <div class="seg">${f.map(([k, l]) => `<button data-filter="${k}" class="${this.filter === k ? 'on' : ''}">${t(l)}</button>`).join('')}</div>
    <div class="cats tight">${CATS.map(c => `<button class="cat ${this.cat === c.id ? 'on' : ''}" data-cat="${c.id}" style="--c:${c.c}"><span>${ic(c.icon)}</span>${L(c.t)}</button>`).join('')}</div>
    <div class="list">${it.map(i => this.row(i)).join('') || `<p class="empty">${t('noResults')}</p>`}</div><div class="spacer"></div>`;
  },
  t_youtube() {
    const v = live().filter(i => i.type === 'yt');
    return `<div class="ych"><div class="ych-ban kb" style="background-image:url('${img('podcast', 900)}')"></div>
      <button class="icb ych-s" data-a="search">${ic('search')}</button>
      <div class="ych-in"><img src="img/icon.png" class="ych-av" alt=""><div><h1>${t('channelName')}</h1><small>@midad-learning · ${t('subsN', { n: fmtN(128000) })} · ${t('videosN', { n: v.length })}</small></div>
      <button class="btn ${S.subbed ? 'ghost' : 'red'} sm" data-a="sub">${S.subbed ? ic('check') + ' ' + t('subscribed') : t('subscribe')}</button></div></div>
      <h3 class="sh">${t('playlists')}</h3>
      <div class="hs">${COURSES.filter(c => v.some(i => i.course === c.id)).map(c => { const f = v.find(i => i.course === c.id); return `<div class="pl rv" data-play="${f.id}"><div class="pl-ph" style="background-image:url('${ytThumb(f.yt, 'mqdefault')}')"><span>${ic('list')} ${v.filter(i => i.course === c.id).length}</span></div><b>${esc(L(c.t))}</b></div>`; }).join('')}</div>
      <h3 class="sh">${t('latestVideos')}</h3>
      <div class="ygrid">${v.map(i => this.cYT(i)).join('')}</div><div class="spacer"></div>`;
  },
  t_books() {
    const b = live().filter(i => i.type === 'pdf');
    return `${this.header(t('library'), t('books'))}
      <div class="shelf-hero rv"><div class="sh-ph kb" style="background-image:url('${img('shelves', 900)}')"></div><div class="sh-in"><b>${t('ob3')}</b><span>${t('ob3d')}</span></div></div>
      <div class="bgrid">${b.map(i => this.cBook(i)).join('')}</div><div class="spacer"></div>`;
  },
  t_me() {
    const dls = S.items.filter(i => S.dl[i.id] === 1);
    const mb = dls.reduce((a, i) => a + (i.size || .5), 0);
    return `<div class="me-top"><div class="ink-bg"><i></i><i></i></div><div class="av">أ</div><h1>${S.lang === 'ar' ? 'أحمد محمود' : 'Ahmed Mahmoud'}</h1><small>ahmed@example.com</small>
      <div class="stats"><div><b class="cnt" data-n="27">0</b><span>${t('hoursL')}</span></div><div><b class="cnt" data-n="${14 + S.done}">0</b><span>${t('doneL')}</span></div><div><b>${dls.length}</b><span>${t('dlL')}</span></div></div></div>
      <div class="menu">
        <button class="mi" data-open="downloads">${ic('dl')}<span>${t('myDownloads')}</span><em>${dls.length}</em>${ic('back', 'flip mi-a')}</button>
        <button class="mi" data-a="langs">${ic('globe')}<span>${t('language')}</span><em>${LANGS_ALL[S.lang].native}</em>${ic('back', 'flip mi-a')}</button>
        <label class="mi">${ic('wifiOff')}<span>${t('offlineMode')}<small>${t('offlineModeD')}</small></span><input type="checkbox" class="sw" data-a="offline" ${S.offline ? 'checked' : ''}></label>
        <label class="mi">${ic('moon')}<span>${t('nightMode')}</span><input type="checkbox" class="sw" data-a="dark" ${S.dark ? 'checked' : ''}></label>
        <button class="mi" data-a="notifs">${ic('bell')}<span>${t('notifications')}</span><em>${S.notifs.length}</em>${ic('back', 'flip mi-a')}</button>
        <button class="mi" data-a="exit2">${ic('exit')}<span>${t('exitDemo')}</span></button>
      </div>
      <div class="storage rv"><div class="st-h"><b>${t('storage')}</b><span>${mb.toFixed(1)} MB</span></div><div class="mbar big"><i style="width:${Math.min(100, mb * 12)}%"></i></div></div>
      <div class="spacer"></div>`;
  },
  // ----- pages -----
  p_course(id) {
    const c = course(id), it = live().filter(i => i.course === id);
    return `<div class="cv"><div class="cv-photo" style="background-image:url('${img(c.photo, 1000)}')"></div><div class="cv-grad"></div>
      <button class="icb glass back" data-back>${ic('back')}</button>
      <div class="cv-in"><span class="chip glass">${L(CATS.find(x => x.id === c.cat).t)}</span><h1>${esc(L(c.t))}</h1><p>${esc(L(c.teacher))}</p>
      <div class="cv-st"><span>${ic('starF', 'gold')} ${c.rating}</span><span>${ic('users')} ${t('studentsN', { n: fmtN(c.students) })}</span><span>${ic('list')} ${t('lessonsN', { n: it.length })}</span></div></div></div>
      <div class="cv-body"><p class="desc rv">${esc(L(c.d))}</p>
      <div class="cv-btns rv"><button class="btn primary" data-play="${(it.find(i => i.type !== 'pdf') || it[0]).id}">${ic('play')} ${t('startCourse')}</button>
      <button class="btn ghost" data-a="dlall" data-c="${id}">${ic('dl')} ${t('downloadAll')}</button></div>
      <div class="list">${it.map((i, k) => this.row(i, k + 1)).join('')}</div></div><div class="spacer"></div>`;
  },
  p_book(id) {
    const i = item(id); const c = course(i.course);
    return `<div class="bv"><div class="bv-bg" style="background-image:url('${img(BOOK_COVERS[i.book], 900)}')"></div>
      <button class="icb glass back" data-back>${ic('back')}</button>
      <div class="bv-3d tilt"><img src="media/${i.book}/cover.webp" alt=""><i></i></div></div>
      <div class="cv-body center"><h1 class="rv">${esc(L(i.t))}</h1><p class="muted rv">${esc(L(c.teacher))} · ${t('pagesN', { n: i.pages })} · PDF ${i.size} MB</p>
      <div class="cv-btns rv"><button class="btn primary" data-a="read" data-id="${id}">${ic('book')} ${t('readNow')}</button>${dlBtn(i)}</div>
      <a class="lnk" href="media/${i.book}.pdf" target="_blank" rel="noopener">${ic('file')} ${t('openPdf')}</a>
      <h3 class="sh">${t('upNext')}</h3><div class="list">${live().filter(x => x.course === i.course && x.id !== id).map(x => this.row(x)).join('')}</div></div><div class="spacer"></div>`;
  },
  p_downloads() {
    const d = S.items.filter(i => S.dl[i.id] === 1);
    return `<header class="top"><button class="icb" data-back>${ic('back')}</button><div><h1>${t('myDownloads')}</h1></div><div></div></header>
      <div class="list">${d.map(i => this.row(i)).join('') || `<div class="empty">${ic('dl', 'big')}<p>${t('noDownloads')}</p></div>`}</div><div class="spacer"></div>`;
  },
  // ----- actions -----
  a_gotab(b) { this.tab = b.dataset.t; this.stack = []; this.shell(); },
  a_sub() { S.subbed = !S.subbed; save(); this.page(); if (S.subbed) toast(t('subscribed')); },
  a_exit2() { go('entry'); },
  a_offline(b) { S.offline = b.checked; save(); this.shell(); toast(S.offline ? t('offlineOn') : 'Online'); },
  a_dark(b) { S.dark = b.checked; save(); applyLang(); },
  a_dlall(b) { live().filter(i => i.course === b.dataset.c && i.type !== 'yt').forEach((i, k) => { if (S.dl[i.id] !== 1) setTimeout(() => startDl(i.id, true), k * 250); }); toast(t('downloading') + '…'); },
  a_read(b) { Reader.open(b.dataset.id); },
  a_langs() {
    const ov = sheet(`<h2>${t('chooseLang')}</h2><div class="langlist">${S.langs.map(l => `<button class="ll ${l === S.lang ? 'on' : ''}" data-l="${l}"><span class="fl">${LANGS_ALL[l].flag}</span><b>${LANGS_ALL[l].native}</b>${l === S.lang ? ic('check') : ''}</button>`).join('')}</div><p class="muted">${t('langNote')}</p>`);
    $$('.ll', ov).forEach(b => b.onclick = () => { S.lang = b.dataset.l; save(); closeSheet(ov); applyLang(); this.shell(); if (!I18N.hello[S.lang]) toast(t('machineNote')); });
  },
  a_notifs() {
    sheet(`<h2>${t('notifications')}</h2>${S.notifs.length ? S.notifs.slice().reverse().map(n => `<div class="nt"><img src="img/icon.png" alt=""><div><b>${esc(n.title)}</b><span>${esc(n.body)}</span></div></div>`).join('') : `<p class="empty">${t('noNotifs')}</p>`}`);
  },
  a_search() {
    const ov = sheet(`<div class="sbox">${ic('search')}<input id="q" placeholder="${t('search')}" autocomplete="off"></div><div id="sres" class="list"></div>`, 'tall');
    const q = $('#q', ov), res = $('#sres', ov);
    const run = () => { const v = q.value.trim().toLowerCase(); const r = live().filter(i => !v || Object.values(i.t).join(' ').toLowerCase().includes(v) || Object.values(course(i.course).t).join(' ').toLowerCase().includes(v)); res.innerHTML = r.map(i => this.row(i)).join('') || `<p class="empty">${t('noResults')}</p>`; this.bind(res); $$('[data-play],[data-open]', res).forEach(b => b.addEventListener('click', () => closeSheet(ov))); };
    q.oninput = run; run(); setTimeout(() => q.focus(), 300);
  }
};

// ===== Players =====
const Player = {
  cur: null, a: null, ctx: null, an: null,
  el() {
    if (!this.a) {
      this.a = new Audio(); this.a.preload = 'metadata'; this.a.crossOrigin = 'anonymous';
      this.a.ontimeupdate = () => this.tick(); this.a.onended = () => { S.prog[this.cur.id] = 1; S.done++; save(); confetti(); toast(t('completed')); this.sync(); };
      this.a.onplay = this.a.onpause = () => this.sync();
    }
    return this.a;
  },
  play(id) {
    const i = item(id); if (!i) return;
    if (Student.locked(i)) return toast(i.type === 'yt' ? t('ytOnline') : t('offlineLocked'));
    if (i.type === 'pdf') return Reader.open(id);
    if (i.type === 'yt') return this.yt(i);
    if (i.type === 'video') return this.video(i);
    const a = this.el();
    S.last = id; save();
    if (!this.cur || this.cur.id !== id) { this.cur = i; a.src = i.src; const p = S.prog[id]; a.onloadedmetadata = () => { if (p && p < .98) a.currentTime = p * a.duration; }; }
    this.initViz(); a.play().catch(() => {});
    this.full();
  },
  initViz() {
    try {
      if (!this.ctx) { const C = window.AudioContext || window.webkitAudioContext; this.ctx = new C(); const s = this.ctx.createMediaElementSource(this.a); this.an = this.ctx.createAnalyser(); this.an.fftSize = 128; s.connect(this.an); this.an.connect(this.ctx.destination); }
      if (this.ctx.state === 'suspended') this.ctx.resume();
    } catch (e) {}
  },
  tick() {
    const a = this.a; if (!a.duration || !this.cur) return;
    const p = a.currentTime / a.duration; S.prog[this.cur.id] = p;
    $$('.pl-seek').forEach(s => { if (!s.dragging) s.value = p * 1000; s.style.setProperty('--p', p * 100 + '%'); });
    $$('.pl-cur').forEach(e => e.textContent = fmtT(a.currentTime)); $$('.pl-dur').forEach(e => e.textContent = fmtT(a.duration));
    const m = $('.mini-bar i'); if (m) m.style.width = p * 100 + '%';
    if (Math.random() < .05) save();
  },
  sync() {
    const pl = this.a && !this.a.paused;
    $$('.pp').forEach(b => b.innerHTML = ic(pl ? 'pause' : 'play'));
    $('.apl')?.classList.toggle('playing', pl); $('#mini .mini')?.classList.toggle('playing', pl);
  },
  mini() {
    const m = $('#mini'); if (!m) return;
    if (!this.cur) { m.innerHTML = ''; return; }
    const i = this.cur;
    m.innerHTML = `<div class="mini ${this.a && !this.a.paused ? 'playing' : ''}"><div class="mini-ph" style="background-image:url('${itemPhoto(i, 200)}')"></div>
      <div class="mini-b"><b>${esc(L(i.t))}</b><small>${esc(L(course(i.course).t))}</small></div>
      <button class="icb pp">${ic(this.a && !this.a.paused ? 'pause' : 'play')}</button><div class="mini-bar"><i></i></div></div>`;
    $('.mini', m).onclick = e => { if (e.target.closest('.pp')) { this.toggle(); return; } this.full(); };
  },
  toggle() { const a = this.el(); if (a.paused) { this.initViz(); a.play(); } else a.pause(); },
  full() {
    const i = this.cur, c = course(i.course);
    const nx = live().filter(x => x.course === i.course && x.id !== i.id && x.type === 'audio');
    const ov = sheet(`<div class="apl ${this.a.paused ? '' : 'playing'}"><div class="apl-bg" style="background-image:url('${itemPhoto(i, 600)}')"></div>
      <div class="apl-top"><button class="icb glass" data-x>${ic('back', 'down')}</button><small>${t('nowPlaying')}</small><button class="icb glass" data-a="pdl">${ic(S.dl[i.id] === 1 ? 'check' : 'dl')}</button></div>
      <div class="apl-art"><div class="halo"></div><div class="art" style="background-image:url('${itemPhoto(i, 700)}')"></div></div>
      <div class="apl-t"><h2>${esc(L(i.t))}</h2><p>${esc(L(c.t))} · ${esc(L(c.teacher))}</p></div>
      <canvas class="viz"></canvas>
      <input type="range" class="pl-seek" min="0" max="1000" value="${(S.prog[i.id] || 0) * 1000}"><div class="pl-times"><span class="pl-cur">0:00</span><span class="pl-dur">${fmtT(i.dur)}</span></div>
      <div class="apl-ctl"><button class="icb" data-a="speed"><b class="spd">${this.a.playbackRate}x</b></button><button class="icb" data-a="rw">${ic('rw')}</button>
      <button class="bigp pp">${ic(this.a.paused ? 'play' : 'pause')}</button><button class="icb" data-a="ff">${ic('ff')}</button><button class="icb" data-a="sleep">${ic('timer')}</button></div>
      <div class="apl-row"><button data-a="fav" class="${S.fav[i.id] ? 'on' : ''}">${ic('heart')}</button><button data-a="share">${ic('share')}</button></div>
      ${nx.length ? `<div class="apl-next"><small>${t('upNext')}</small>${nx.map(x => `<div class="nx" data-p="${x.id}"><div style="background-image:url('${itemPhoto(x, 200)}')"></div><b>${esc(L(x.t))}</b><span>${fmtT(x.dur)}</span></div>`).join('')}</div>` : ''}
    </div>`, 'full dark-sheet');
    $('[data-x]', ov).onclick = () => { closeSheet(ov); this.mini(); };
    $('.pp', ov).onclick = () => this.toggle();
    const sk = $('.pl-seek', ov);
    sk.oninput = () => { sk.dragging = true; sk.style.setProperty('--p', sk.value / 10 + '%'); };
    sk.onchange = () => { sk.dragging = false; if (this.a.duration) this.a.currentTime = sk.value / 1000 * this.a.duration; };
    const A = { speed: b => { const r = [1, 1.25, 1.5, 2, .75]; const n = r[(r.indexOf(this.a.playbackRate) + 1) % r.length]; this.a.playbackRate = n; $('.spd', ov).textContent = n + 'x'; },
      rw: () => this.a.currentTime -= 15, ff: () => this.a.currentTime += 15, sleep: () => toast(t('sleepSet')),
      fav: b => { S.fav[i.id] = !S.fav[i.id]; b.classList.toggle('on'); save(); if (S.fav[i.id]) toast(t('favAdd')); }, share: () => toast(t('shareMsg')),
      pdl: b => { startDl(i.id); setTimeout(() => b.innerHTML = ic('check'), 1200); } };
    $$('[data-a]', ov).forEach(b => b.onclick = () => A[b.dataset.a](b));
    $$('[data-p]', ov).forEach(b => b.onclick = () => { closeSheet(ov); setTimeout(() => this.play(b.dataset.p), 200); });
    this.mini(); this.tick(); this.drawViz($('.viz', ov));
  },
  drawViz(cv) {
    const x = cv.getContext('2d'); const r = cv.getBoundingClientRect(); cv.width = r.width * 2; cv.height = r.height * 2;
    const data = new Uint8Array(64); let ph = 0;
    const loop = () => {
      if (!document.body.contains(cv)) return;
      x.clearRect(0, 0, cv.width, cv.height);
      const n = 48, w = cv.width / n;
      if (this.an) this.an.getByteFrequencyData(data);
      const playing = this.a && !this.a.paused; ph += .05;
      for (let k = 0; k < n; k++) {
        let v = this.an && playing ? data[Math.floor(k / n * 40) + 2] / 255 : 0;
        if (!this.an && playing) v = (Math.sin(k * .5 + ph * 3) * .5 + .5) * .6 + Math.random() * .2;
        const h = Math.max(6, v * cv.height * .95);
        const g = x.createLinearGradient(0, cv.height, 0, cv.height - h); g.addColorStop(0, '#14b8a6'); g.addColorStop(1, '#ff7a59');
        x.fillStyle = g; const xx = k * w + w * .2;
        x.beginPath(); x.roundRect ? x.roundRect(xx, (cv.height - h) / 2, w * .6, h, w * .3) : x.rect(xx, (cv.height - h) / 2, w * .6, h); x.fill();
      }
      requestAnimationFrame(loop);
    }; loop();
  },
  video(i) {
    if (this.a) this.a.pause();
    const c = course(i.course);
    const ov = sheet(`<div class="vp"><div class="vp-top"><button class="icb glass" data-x>${ic('back', 'down')}</button></div>
      <video src="${i.src}" poster="${i.poster || ''}" controls playsinline autoplay></video>
      <div class="vp-b"><span class="chip">${ic('video')} ${t('video')} · ${fmtT(i.dur)}</span><h2>${esc(L(i.t))}</h2><p class="muted">${esc(L(c.t))} · ${esc(L(c.teacher))}</p>
      <div class="cv-btns"><button class="btn ghost" data-a="vdl">${ic(S.dl[i.id] === 1 ? 'check' : 'dl')} ${t(S.dl[i.id] === 1 ? 'downloaded' : 'download')}</button><button class="btn ghost" data-a="vshare">${ic('share')}</button></div>
      <h3 class="sh">${t('upNext')}</h3><div class="list">${live().filter(x => x.course === i.course && x.id !== i.id).map(x => Student.row(x)).join('')}</div></div></div>`, 'full');
    const v = $('video', ov);
    v.onended = () => { S.done++; S.prog[i.id] = 1; save(); confetti(); toast(t('completed')); };
    v.ontimeupdate = () => { if (v.duration) S.prog[i.id] = v.currentTime / v.duration; };
    $('[data-x]', ov).onclick = () => { v.pause(); closeSheet(ov); Student.page(); };
    $('[data-a="vdl"]', ov).onclick = b => { startDl(i.id); };
    $('[data-a="vshare"]', ov).onclick = () => toast(t('shareMsg'));
    Student.bind(ov); $$('[data-play],[data-open]', $('.list', ov)).forEach(b => b.addEventListener('click', () => { v.pause(); closeSheet(ov); }));
  },
  yt(i) {
    if (this.a) this.a.pause();
    const rel = live().filter(x => x.type === 'yt' && x.id !== i.id);
    const ov = sheet(`<div class="vp"><div class="vp-top"><button class="icb glass" data-x>${ic('back', 'down')}</button></div>
      <div class="ytf"><iframe src="https://www.youtube-nocookie.com/embed/${i.yt}?autoplay=1&rel=0&playsinline=1&modestbranding=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>
      <div class="vp-b"><span class="chip red">${ic('yt')} YouTube · ${t('channelName')}</span><h2>${esc(L(i.t))}</h2>
      <h3 class="sh">${t('latestVideos')}</h3><div class="list">${rel.map(x => Student.row(x)).join('')}</div></div></div>`, 'full');
    $('[data-x]', ov).onclick = () => closeSheet(ov);
    Student.bind(ov); $$('[data-play]', ov).forEach(b => b.addEventListener('click', () => closeSheet(ov)));
  }
};

// ===== PDF reader =====
const Reader = {
  open(id) {
    const i = item(id); if (Student.locked(i)) return toast(t('offlineLocked'));
    this.i = i; this.p = +(localStorage.getItem('pg-' + id) || 1); this.z = 1; this.mode = 'day';
    const ov = sheet(`<div class="rd day"><div class="rd-top"><button class="icb" data-x>${ic('close')}</button><b>${esc(L(i.t))}</b>
      <button class="icb" data-r="mode">${ic('moon')}</button><button class="icb" data-r="mark">${ic('mark')}</button></div>
      <div class="rd-stage"><div class="rd-page"><img alt=""></div><button class="rz prev" data-r="prev"></button><button class="rz next" data-r="next"></button></div>
      <div class="rd-bot"><button class="icb" data-r="zout">${ic('zout')}</button><input type="range" min="1" max="${i.pages}" value="${this.p}" class="rd-sl"><button class="icb" data-r="zin">${ic('zin')}</button>
      <span class="rd-n"></span></div>
      <div class="rd-thumbs">${Array.from({ length: i.pages }, (_, k) => `<img src="media/${i.book}/p${k + 1}.webp" data-pg="${k + 1}" loading="lazy" alt="">`).join('')}</div></div>`, 'full');
    this.ov = ov;
    $('[data-x]', ov).onclick = () => closeSheet(ov);
    $$('[data-r]', ov).forEach(b => b.onclick = () => this[b.dataset.r](b));
    $('.rd-sl', ov).oninput = e => this.go(+e.target.value);
    $$('[data-pg]', ov).forEach(b => b.onclick = () => this.go(+b.dataset.pg));
    let sx = null; const st = $('.rd-stage', ov);
    st.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
    st.addEventListener('touchend', e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) (dx < 0) === (dir() === 'ltr') ? this.next() : this.prev(); sx = null; });
    this.show(0);
  },
  show(dirn) {
    const pg = $('.rd-page', this.ov), im = $('img', pg);
    const set = () => { im.src = `media/${this.i.book}/p${this.p}.webp`; im.style.transform = `scale(${this.z})`; };
    if (dirn) { pg.className = 'rd-page flip-out' + (dirn > 0 ? '' : ' rev'); setTimeout(() => { set(); pg.className = 'rd-page flip-in' + (dirn > 0 ? '' : ' rev'); }, 260); } else set();
    $('.rd-n', this.ov).textContent = `${t('page')} ${this.p} / ${this.i.pages}`; $('.rd-sl', this.ov).value = this.p;
    $$('[data-pg]', this.ov).forEach(b => b.classList.toggle('on', +b.dataset.pg === this.p));
    localStorage.setItem('pg-' + this.i.id, this.p); S.prog[this.i.id] = this.p / this.i.pages; save();
    if (this.p === this.i.pages && dirn > 0) { confetti(); }
  },
  go(p) { const d = p - this.p; if (!d) return; this.p = Math.max(1, Math.min(this.i.pages, p)); this.show(d > 0 ? 1 : -1); },
  next() { if (this.p < this.i.pages) this.go(this.p + 1); },
  prev() { if (this.p > 1) this.go(this.p - 1); },
  zin() { this.z = Math.min(2.2, this.z + .3); this.show(0); },
  zout() { this.z = Math.max(1, this.z - .3); this.show(0); },
  mode() { const m = ['day', 'sepia', 'night']; this.mode = m[(m.indexOf(this.mode) + 1) % 3]; $('.rd', this.ov).className = 'rd ' + this.mode; },
  mark(b) { b.classList.toggle('on'); toast(t('bookmarkAdd')); }
};
