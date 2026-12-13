// ===== Admin panel =====
const Admin = {
  tab: 'dash', q: '', f: 'all',
  render() {
    const tabs = [['dash', 'dashboard', 'chart'], ['content', 'content', 'grid'], ['yt', 'ytChannel', 'yt'], ['langs', 'languages', 'globe'], ['push', 'push', 'bell']];
    $('#app').innerHTML = `<div class="adm">
      <aside class="side"><div class="side-brand"><img src="img/mark.png" alt=""><div><b>${S.lang === 'ar' ? 'مِداد' : 'Midad'}</b><small>${t('adminApp')}</small></div></div>
        ${tabs.map(([k, l, i]) => `<button data-t="${k}" class="${this.tab === k ? 'on' : ''}">${ic(i)}<span>${t(l)}</span></button>`).join('')}
        <div class="side-foot">${langChips('adm-l')}<button class="side-prev" data-a="prev">${ic('eye')} ${t('previewApp')}</button><button class="side-prev ghost" data-a="exit">${ic('exit')} ${t('exitDemo')}</button></div></aside>
      <main class="amain"><div class="amob"><img src="img/mark.png" alt=""><b>${t('adminApp')}</b><button class="icb" data-a="prev">${ic('eye')}</button><button class="icb" data-a="exit">${ic('exit')}</button></div>
        <div id="apage" class="apage"></div></main>
      <nav class="abar">${tabs.map(([k, l, i]) => `<button data-t="${k}" class="${this.tab === k ? 'on' : ''}">${ic(i)}<span>${t(l)}</span></button>`).join('')}</nav>
    </div>`;
    $$('[data-t]').forEach(b => b.onclick = () => { this.tab = b.dataset.t; this.render(); });
    $$('[data-a="prev"]').forEach(b => b.onclick = () => { S.onboarded = true; Student.tab = 'home'; Student.stack = []; go('student'); });
    $$('[data-a="exit"]').forEach(b => b.onclick = () => go('entry'));
    this.page();
  },
  page() {
    const p = $('#apage'); p.innerHTML = this['p_' + this.tab](); p.classList.remove('enter'); void p.offsetWidth; p.classList.add('enter');
    $$('[data-x]', p).forEach(b => { const f = this['x_' + b.dataset.x]; if (f) b.onclick = e => f.call(this, b, e); });
    this['after_' + this.tab]?.();
  },
  h(title, sub, btn) { return `<div class="ah"><div><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div>${btn || ''}</div>`; },
  // ----- dashboard -----
  p_dash() {
    const k = [['kStudents', 12480, 'users', '#2563eb', '+8%'], ['kPlays', 86310, 'play', '#14b8a6', '+21%'], ['kDownloads', 9640, 'dl', '#ff7a59', '+14%'], ['kItems', S.items.length, 'grid', '#7c3aed', '']];
    const top = S.items.filter(i => i.type !== 'pdf').slice(0, 5);
    return `${this.h(t('adminHi'), new Date().toLocaleDateString(S.lang === 'ar' ? 'ar-EG' : S.lang, { weekday: 'long', day: 'numeric', month: 'long' }), `<button class="btn primary" data-x="add">${ic('plus')} ${t('addContent')}</button>`)}
    <div class="kpis">${k.map(([l, n, i, c, d], j) => `<div class="kpi rv tilt" style="--c:${c}"><span class="kpi-i">${ic(i)}</span><b class="cnt" data-n="${n}">0</b><small>${t(l)}</small>${d ? `<em>${d}</em>` : ''}</div>`).join('')}</div>
    <div class="agrid"><div class="card rv"><div class="card-h"><b>${t('last14')}</b><span class="chip">+21%</span></div><svg class="area" viewBox="0 0 400 160" preserveAspectRatio="none" id="area"></svg></div>
      <div class="card rv"><div class="card-h"><b>${t('langUsage')}</b></div>${[['ar', 62, '#2563eb'], ['en', 24, '#14b8a6'], ['fr', 14, '#ff7a59']].map(([l, p, c]) => `<div class="lu"><span>${LANGS_ALL[l].native}</span><div class="mbar big"><i class="grow" style="--w:${p}%;background:${c}"></i></div><b>${p}%</b></div>`).join('')}</div></div>
    <div class="card rv"><div class="card-h"><b>${t('topContent')}</b></div>${top.map((i, j) => `<div class="tc"><span class="tc-n">${j + 1}</span><div class="tc-ph" style="background-image:url('${itemPhoto(i, 160)}')"></div><div class="tc-b"><b>${esc(L(i.t))}</b><small>${ic(typeIc[i.type])} ${typeName(i.type)}</small></div><em>${fmtN([4210, 3380, 2950, 2410, 1990][j])} ${ic('play')}</em></div>`).join('')}</div>`;
  },
  after_dash() {
    $$('.cnt').forEach(el => { const n = +el.dataset.n; const t0 = performance.now(); const st = now => { const p = Math.min(1, (now - t0) / 1200); el.textContent = fmtN(Math.round(n * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(st); }; requestAnimationFrame(st); });
    const v = [32, 41, 38, 52, 47, 61, 58, 66, 72, 69, 81, 77, 92, 98]; const mx = 110;
    const pts = v.map((y, k) => [k * 400 / 13, 160 - y / mx * 150]);
    const d = pts.map((p, k) => (k ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
    $('#area').innerHTML = `<defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2563eb" stop-opacity=".35"/><stop offset="1" stop-color="#2563eb" stop-opacity="0"/></linearGradient></defs>
      ${[40, 80, 120].map(y => `<line x1="0" x2="400" y1="${y}" y2="${y}" class="gl"/>`).join('')}<path d="${d} L400 160 L0 160Z" fill="url(#ag)" class="afill"/><path d="${d}" class="aline"/>${pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3.2" class="adot"/>`).join('')}`;
  },
  // ----- content -----
  p_content() {
    let it = S.items;
    if (this.f !== 'all') it = it.filter(i => i.type === this.f);
    if (this.q) it = it.filter(i => Object.values(i.t).join(' ').toLowerCase().includes(this.q.toLowerCase()));
    const f = [['all', 'all'], ['audio', 'audio'], ['video', 'video'], ['yt', 'youtube'], ['pdf', 'books']];
    return `${this.h(t('content'), fmtN(S.items.length) + ' · ' + t('published') + ' ' + fmtN(S.items.filter(i => !i.draft).length), `<button class="btn primary" data-x="add">${ic('plus')} ${t('addContent')}</button>`)}
      <div class="atools"><div class="sbox sm">${ic('search')}<input id="aq" value="${esc(this.q)}" placeholder="${t('searchContent')}"></div>
      <div class="seg sm">${f.map(([k, l]) => `<button data-x="filt" data-f="${k}" class="${this.f === k ? 'on' : ''}">${t(l)}</button>`).join('')}</div></div>
      <div class="ctable">${it.map(i => `<div class="crow rv" data-id="${i.id}"><div class="cr-ph" style="background-image:url('${itemPhoto(i, 160)}')"><span>${ic(typeIc[i.type])}</span></div>
        <div class="cr-b"><b>${esc(L(i.t))}</b><small>${esc(L(course(i.course).t))} · ${typeName(i.type)}</small></div>
        <span class="st ${i.draft ? 'dr' : 'pb'}">${i.draft ? t('draft') : t('published')}</span>
        <div class="cr-a"><button class="icb" data-x="edit" data-id="${i.id}" title="${t('edit')}">${ic('editp')}</button><button class="icb del" data-x="del" data-id="${i.id}" title="${t('delete')}">${ic('trash')}</button></div></div>`).join('') || `<p class="empty">${t('noResults')}</p>`}</div>`;
  },
  after_content() { const q = $('#aq'); q.oninput = () => { this.q = q.value; const pos = q.selectionStart; this.page(); const n = $('#aq'); n.focus(); n.setSelectionRange(pos, pos); }; },
  x_filt(b) { this.f = b.dataset.f; this.page(); },
  x_add() { this.editor(); },
  x_edit(b) { this.editor(item(b.dataset.id)); },
  x_del(b) {
    const i = item(b.dataset.id);
    const ov = sheet(`<div class="confirm"><span class="big-ic del">${ic('trash')}</span><h2>${t('delQ')}</h2><p class="muted"><b>${esc(L(i.t))}</b><br>${t('delD')}</p>
      <div class="row2"><button class="btn ghost" data-c="no">${t('cancel')}</button><button class="btn danger" data-c="yes">${t('delete')}</button></div></div>`);
    $('[data-c="no"]', ov).onclick = () => closeSheet(ov);
    $('[data-c="yes"]', ov).onclick = () => {
      closeSheet(ov); const idx = S.items.indexOf(i); const row = $(`.crow[data-id="${i.id}"]`);
      if (row) row.classList.add('out');
      setTimeout(() => { S.items.splice(idx, 1); save(); this.page(); }, 350);
      toast(t('deleted'), { label: t('undo'), fn: () => { S.items.splice(idx, 0, i); save(); this.page(); } });
    };
  },
  editor(ed) {
    const n = ed ? JSON.parse(JSON.stringify(ed)) : { id: 'n' + Date.now().toString(36), type: 'audio', course: 'c1', t: {}, photo: 'notes', allowDl: true };
    const ytId = u => { const m = String(u).match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/) || String(u).match(/^([\w-]{11})$/); return m && m[1]; };
    let lt = S.langs[0];
    const ov = sheet(`<div class="ed"><h2>${ed ? t('editContent') : t('addContent')}</h2>
      <label class="lbl">${t('ctype')}</label>
      <div class="types">${[['audio', 'audioLesson', 'head'], ['video', 'videoLesson', 'video'], ['yt', 'ytLink', 'yt'], ['pdf', 'pdfBook', 'file']].map(([k, l, i]) => `<button data-ty="${k}">${ic(i)}<span>${t(l)}</span></button>`).join('')}</div>
      <div id="src"></div>
      <label class="lbl">${t('titleIn')}</label>
      <div class="ltabs">${S.langs.map(l => `<button data-lt="${l}">${LANGS_ALL[l].native}</button>`).join('')}<button class="ghostb" data-auto>${ic('globe')} ${t('autoTr')}</button></div>
      <input class="inp" id="ttl" dir="auto">
      <label class="lbl">${t('course')}</label>
      <select class="inp" id="crs">${COURSES.map(c => `<option value="${c.id}" ${n.course === c.id ? 'selected' : ''}>${esc(L(c.t))}</option>`).join('')}</select>
      <div id="covw"><label class="lbl">${t('cover')}</label><div class="pick">${PICK_PHOTOS.map(p => `<button data-ph="${p}" style="background-image:url('${img(p, 200)}')"></button>`).join('')}</div></div>
      <label class="mi flat" id="dlw">${ic('dl')}<span>${t('allowDl')}</span><input type="checkbox" class="sw" id="adl" ${n.allowDl !== false ? 'checked' : ''}></label>
      <div class="row2"><button class="btn ghost" data-s="draft">${t('saveDraft')}</button><button class="btn primary" data-s="pub">${ic('check')} ${t('publish')}</button></div></div>`, 'tall');
    const ttl = $('#ttl', ov);
    const setLt = l => { lt = l; $$('[data-lt]', ov).forEach(b => b.classList.toggle('on', b.dataset.lt === l)); ttl.value = n.t[l] || ''; ttl.dir = LANGS_ALL[l].dir; ttl.placeholder = LANGS_ALL[l].native; };
    ttl.oninput = () => { n.t[lt] = ttl.value; $$('[data-lt]', ov).forEach(b => b.classList.toggle('has', !!n.t[b.dataset.lt])); };
    $$('[data-lt]', ov).forEach(b => b.onclick = () => setLt(b.dataset.lt));
    $('[data-auto]', ov).onclick = () => { const base = n.t[lt] || Object.values(n.t).find(Boolean); if (!base) return ttl.focus(); S.langs.forEach(l => { if (!n.t[l]) n.t[l] = base; }); $$('[data-lt]', ov).forEach(b => b.classList.add('has')); toast(t('machineNote')); };
    const renderSrc = () => {
      $$('[data-ty]', ov).forEach(b => b.classList.toggle('on', b.dataset.ty === n.type));
      $('#covw', ov).style.display = (n.type === 'audio' || n.type === 'video') ? '' : 'none';
      $('#dlw', ov).style.display = n.type === 'yt' ? 'none' : '';
      const s = $('#src', ov);
      if (n.type === 'yt') {
        s.innerHTML = `<label class="lbl">${t('ytLink')}</label><div class="sbox sm">${ic('link')}<input id="yurl" dir="ltr" placeholder="https://youtu.be/..." value="${n.yt ? 'https://youtu.be/' + n.yt : ''}"></div><div id="yprev"></div>`;
        const u = $('#yurl', s), pv = $('#yprev', s);
        const chk = () => { const id = ytId(u.value.trim()); if (!u.value.trim()) { pv.innerHTML = ''; return; } if (!id) { pv.innerHTML = `<p class="err">${t('ytBad')}</p>`; return; } n.yt = id; n.dur = n.dur || 300; pv.innerHTML = `<div class="ypv"><img src="${ytThumb(id, 'mqdefault')}" alt=""><span>${ic('check')} ${t('ytFound')}</span></div>`; };
        u.oninput = chk; chk();
      } else {
        const acc = { audio: 'audio/*', video: 'video/*', pdf: 'application/pdf' }[n.type];
        s.innerHTML = `<label class="lbl">${t('file')}</label><label class="drop">${ic('upload')}<span id="fname">${n.fileName ? esc(n.fileName) : (ed && ed.type === n.type ? (n.src || n.book + '.pdf') : t('dropFile'))}</span><small>${acc.replace('/*', '').replace('application/', '').toUpperCase()}</small><input type="file" accept="${acc}" hidden><div class="upbar"><i></i></div></label>`;
        $('input', s).onchange = e => {
          const f = e.target.files[0]; if (!f) return;
          n.fileName = f.name; $('#fname', s).textContent = f.name + ' · ' + (f.size / 1048576).toFixed(1) + ' MB';
          if (n.type !== 'pdf') { n.src = URL.createObjectURL(f); n.noDl = true; const m = document.createElement(n.type); m.src = n.src; m.onloadedmetadata = () => n.dur = m.duration; }
          const bar = $('.upbar', s); bar.classList.add('on'); let p = 0;
          const tm = setInterval(() => { p += Math.random() * 14 + 4; bar.firstChild.style.width = Math.min(100, p) + '%'; if (p >= 100) { clearInterval(tm); bar.classList.add('done'); $('#fname', s).insertAdjacentHTML('beforeend', ` · ${t('uploaded')} ✓`); } }, 120);
        };
      }
    };
    $$('[data-ty]', ov).forEach(b => b.onclick = () => { n.type = b.dataset.ty; renderSrc(); });
    $$('[data-ph]', ov).forEach(b => { b.classList.toggle('on', b.dataset.ph === n.photo); b.onclick = () => { n.photo = b.dataset.ph; $$('[data-ph]', ov).forEach(x => x.classList.toggle('on', x === b)); }; });
    $('#crs', ov).onchange = e => n.course = e.target.value;
    $$('[data-s]', ov).forEach(b => b.onclick = () => {
      if (!Object.values(n.t).some(Boolean)) { setLt(lt); ttl.classList.add('shake'); setTimeout(() => ttl.classList.remove('shake'), 500); return ttl.focus(); }
      if (n.type === 'yt' && !n.yt) { $('#yurl', ov)?.focus(); return; }
      if ((n.type === 'audio' || n.type === 'video') && !n.src) { n.src = n.type === 'audio' ? 'media/lesson-a.m4a' : 'media/lesson-video.mp4'; n.dur = n.dur || (n.type === 'audio' ? 64 : 26); if (n.type === 'video') n.poster = 'media/lesson-video.jpg'; }
      if (n.type === 'pdf' && !n.book) { n.book = 'book-ar'; n.pages = 6; n.size = .5; }
      n.dur = n.dur || 60; n.draft = b.dataset.s === 'draft'; n.noDl = n.noDl || !$('#adl', ov).checked; n.allowDl = $('#adl', ov).checked;
      if (ed) Object.assign(ed, n); else { S.items.unshift(n); S.newIds.push(n.id); }
      save(); closeSheet(ov); this.page(); toast(n.draft ? t('savedDraft') : t('savedPub'), n.draft ? null : { label: t('previewApp'), fn: () => { S.onboarded = true; Student.tab = 'home'; Student.stack = []; go('student'); } });
    });
    setLt(lt); renderSrc(); $$('[data-lt]', ov).forEach(b => b.classList.toggle('has', !!n.t[b.dataset.lt]));
  },
  // ----- youtube -----
  p_yt() {
    const v = S.items.filter(i => i.type === 'yt');
    return `${this.h(t('ytChannel'), t('autoSync'))}
      <div class="card ytc rv"><div class="ytc-ban" style="background-image:url('${img('podcast', 900)}')"></div>
        <div class="ytc-in"><img src="img/icon.png" alt=""><div><b>${t('channelName')}</b><small>@midad-learning · ${t('subsN', { n: fmtN(128000) })}</small></div><span class="chip ok">${ic('check')} ${t('connected')}</span></div>
        <label class="lbl">${t('channelLink')}</label><div class="sbox sm">${ic('link')}<input dir="ltr" value="${esc(S.yt.url)}" id="churl"></div>
        <label class="mi flat">${ic('sync')}<span>${t('autoSync')}</span><input type="checkbox" class="sw" id="auto" ${S.yt.auto ? 'checked' : ''}></label>
        <button class="btn primary" data-x="sync"><span class="sp">${ic('sync')}</span> ${t('syncNow')}</button></div>
      <div class="card rv"><div class="card-h"><b>${t('latestVideos')}</b><span class="chip">${t('videosN', { n: v.length })}</span></div>
      ${v.map(i => `<div class="tc yv"><div class="tc-ph wide" style="background-image:url('${ytThumb(i.yt, 'mqdefault')}')"></div><div class="tc-b"><b>${esc(L(i.t))}</b><small>${esc(L(course(i.course).t))}</small></div>
        <label class="vis"><small>${S.yt.hidden[i.id] ? t('hidden') : t('showInApp')}</small><input type="checkbox" class="sw" data-hide="${i.id}" ${S.yt.hidden[i.id] ? '' : 'checked'}></label></div>`).join('')}</div>`;
  },
  after_yt() {
    $('#auto').onchange = e => { S.yt.auto = e.target.checked; save(); };
    $('#churl').onchange = e => { S.yt.url = e.target.value; save(); };
    $$('[data-hide]').forEach(c => c.onchange = () => { S.yt.hidden[c.dataset.hide] = !c.checked; save(); c.previousElementSibling.textContent = c.checked ? t('showInApp') : t('hidden'); });
  },
  x_sync(b) {
    b.classList.add('busy');
    setTimeout(() => {
      b.classList.remove('busy');
      const ids = S.ytPool.splice(0, 2);
      const titles = { OttRV5ykP7A: { ar: 'إزاي نسرّع التفاعلات الكيميائية', en: 'How to speed up chemical reactions', fr: 'Accélérer les réactions chimiques', tr: 'Kimyasal tepkimeler nasıl hızlanır' }, eIho2S0ZahI: { ar: 'إزاي تتكلم والناس تحب تسمعك', en: 'How to speak so that people want to listen', fr: 'Parler pour être écouté', tr: 'İnsanların dinlemek isteyeceği şekilde konuşmak' } };
      ids.forEach(id => { const n = { id: 'y' + id, type: 'yt', course: id === 'OttRV5ykP7A' ? 'c3' : 'c5', yt: id, dur: 300, t: titles[id] }; S.items.push(n); S.newIds.push(n.id); });
      save(); this.page(); toast(ids.length ? t('synced', { n: ids.length }) : t('syncedNone'));
    }, 1600);
  },
  // ----- languages -----
  p_langs() {
    const avail = Object.keys(LANGS_ALL).filter(l => !S.langs.includes(l));
    return `${this.h(t('appLangs'), t('appLangsD'), avail.length ? `<button class="btn primary" data-x="addl">${ic('plus')} ${t('addLang')}</button>` : '')}
      <div class="lgrid adm-langs">${S.langs.map(l => { const L2 = LANGS_ALL[l]; const pct = LANG_PCT[l] || 100; return `<div class="lcard rv tilt"><span class="fl big">${L2.flag}</span><div class="lc-b"><b>${L2.native}</b><small>${L2.dir === 'rtl' ? t('dirRtl') : t('dirLtr')}</small>
        <div class="mbar"><i class="grow" style="--w:${pct}%"></i></div><small>${pct}% ${t('translated')}</small></div>
        ${S.defLang === l ? `<span class="chip ok">${t('default')}</span>` : `<button class="lnk" data-x="def" data-l="${l}">${t('makeDefault')}</button>`}</div>`; }).join('')}</div>
      <div class="card rv"><div class="card-h"><div><b>${t('editTexts')}</b><p class="muted">${t('editTextsD')}</p></div>
        <select class="inp sm" id="trl">${S.langs.map(l => `<option value="${l}" ${l === (this.trl || S.lang) ? 'selected' : ''}>${LANGS_ALL[l].native}</option>`).join('')}</select></div>
        <div class="trt" id="trt"></div><button class="btn primary" data-x="savetr">${ic('check')} ${t('save')}</button></div>`;
  },
  after_langs() {
    const fill = () => {
      const l = $('#trl').value; this.trl = l;
      const keys = ['hello', 'helloSub', 'continue', 'featured', 'newAudio', 'fromYT', 'library', 'home', 'lessons', 'books', 'me', 'downloadAll', 'readNow', 'subscribe', 'startCourse'];
      $('#trt').innerHTML = keys.map(k => `<div class="trr"><small>${esc((I18N[k] || {})[S.defLang] || k)}</small><input class="inp sm" dir="${LANGS_ALL[l].dir}" data-k="${k}" value="${esc((S.custom[l] && S.custom[l][k]) || (I18N[k] && (I18N[k][l] || I18N[k].en)) || '')}"></div>`).join('');
    };
    $('#trl').onchange = fill; fill();
  },
  x_savetr() { const l = $('#trl').value; S.custom[l] = S.custom[l] || {}; $$('#trt [data-k]').forEach(i => S.custom[l][i.dataset.k] = i.value); save(); toast(t('saved')); },
  x_def(b) { S.defLang = b.dataset.l; save(); this.page(); },
  x_addl() {
    const avail = Object.keys(LANGS_ALL).filter(l => !S.langs.includes(l));
    const ov = sheet(`<h2>${t('addLang')}</h2><div class="langlist">${avail.map(l => `<button class="ll" data-nl="${l}"><span class="fl">${LANGS_ALL[l].flag}</span><b>${LANGS_ALL[l].name}</b><small>${LANGS_ALL[l].dir === 'rtl' ? t('dirRtl') : t('dirLtr')}</small></button>`).join('')}</div>`);
    $$('[data-nl]', ov).forEach(b => b.onclick = () => {
      const l = b.dataset.nl; const ready = !!I18N.hello[l];
      b.parentElement.innerHTML = `<div class="trprog"><span class="fl big">${LANGS_ALL[l].flag}</span><b>${LANGS_ALL[l].name}</b><p class="muted">${t('translating')}…</p><div class="mbar big"><i id="tp"></i></div><small id="tpn">0%</small></div>`;
      let p = 0; const tm = setInterval(() => { p += 3 + Math.random() * 6; const v = Math.min(100, p); $('#tp', ov).style.width = v + '%'; $('#tpn', ov).textContent = Math.round(v) + '%'; if (v >= 100) { clearInterval(tm); LANG_PCT[l] = ready ? 100 : 86; S.langs.push(l); save(); setTimeout(() => { closeSheet(ov); this.page(); toast(t('langAdded')); }, 400); } }, 90);
    });
  },
  // ----- push -----
  p_push() {
    return `${this.h(t('sendPush'), t('allStudents') + ' · ' + fmtN(12480))}
      <div class="agrid"><div class="card rv"><label class="lbl">${t('pushTitle')}</label><input class="inp" id="pt" dir="auto" value="${esc(t('pushDefT'))}">
        <label class="lbl">${t('pushBody')}</label><textarea class="inp" id="pb" dir="auto" rows="3">${esc(t('pushDefB'))}</textarea>
        <label class="lbl">${t('audience')}</label><div class="seg sm" id="aud"><button class="on">${t('allStudents')}</button>${S.langs.map(l => `<button>${LANGS_ALL[l].native}</button>`).join('')}</div>
        <button class="btn primary" data-x="send">${ic('send')} ${t('send')}</button></div>
      <div class="pprev rv"><div class="pp-phone"><div class="pp-time">9:41</div><div class="pushban on static"><img src="img/icon.png" alt=""><div><b id="ppt"></b><span id="ppb"></span></div><small>${t('now')}</small></div></div></div></div>
      ${S.notifs.length ? `<div class="card rv"><div class="card-h"><b>${t('sentHistory')}</b></div>${S.notifs.slice().reverse().map(n => `<div class="nt"><img src="img/icon.png" alt=""><div><b>${esc(n.title)}</b><span>${esc(n.body)}</span></div></div>`).join('')}</div>` : ''}`;
  },
  after_push() {
    const u = () => { $('#ppt').textContent = $('#pt').value; $('#ppb').textContent = $('#pb').value; };
    $('#pt').oninput = $('#pb').oninput = u; u();
    $$('#aud button').forEach(b => b.onclick = () => $$('#aud button').forEach(x => x.classList.toggle('on', x === b)));
  },
  x_send(b) {
    const title = $('#pt').value.trim(), body = $('#pb').value.trim(); if (!title) return;
    b.classList.add('busy'); setTimeout(() => { S.notifs.push({ title, body, at: Date.now() }); save(); this.page(); toast(t('pushSent'), { label: t('previewApp'), fn: () => { S.onboarded = true; Student.tab = 'home'; Student.stack = []; go('student'); } }); }, 900);
  }
};
