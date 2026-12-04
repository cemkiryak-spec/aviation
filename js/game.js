/* Kara Kutu — oyun motoru: soru seçimi, jokerler, süre, açıklamalar ve sonuç ekranı. */
(function () {
  'use strict';

  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
  const QUESTIONS = window.KK_QUESTIONS || [];
  const V = window.KKVisuals, PH = window.KKPhone;

  const PRIZES = [1000, 2000, 3000, 5000, 10000, 15000, 25000, 40000, 60000, 100000, 150000, 250000, 400000, 600000, 1000000];
  const ALT = [1000, 2500, 5000, 8000, 10000, 14000, 18000, 22000, 26000, 30000, 33000, 35000, 37000, 39000, 41000];
  const SAFE = [4, 9];            // 5. ve 10. sorular
  const DOUBLE_UNLOCK = 7;        // Çift Cevap 8. sorudan itibaren (7 doğru cevaptan sonra)
  const LETTERS = ['A', 'B', 'C', 'D'];
  const TIMES = { 1: 30, 2: 45, 3: 60 };
  const CAT = { kaza: 'Kazalar & Nedenleri', oncu: 'Öncüler & İlkler', tip: 'Uçak Tipleri', tek: 'Teknoloji', ops: 'Uçuş Operasyonu', tr: 'Türk Havacılık Tarihi', askeri: 'Askeri Havacılık' };
  const LVL = { 1: 'Kolay', 2: 'Orta', 3: 'Zor' };

  // Kalıcı kayıt: bellek + localStorage + (claude.ai içinde) hesaba bağlı veritabanı. Bkz. store.js
  const store = window.KKStore;
  const tl = n => n.toLocaleString('tr-TR') + ' ₺';
  const esc = s => V.esc(s);
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const initials = n => n.replace(/\(.*?\)|"/g, '').split(/\s+/).filter(w => /^[A-ZÇĞİÖŞÜ]/.test(w)).slice(-2).map(w => w[0]).join('');

  /* ---------- Ses (WebAudio ile sentezlenir, dosya gerekmez) ---------- */
  const Sound = (() => {
    let ctx = null, on = store.get('kk_sound', true);
    function ac() {
      if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { ctx = null; } }
      if (ctx && ctx.state === 'suspended') ctx.resume();
      return ctx;
    }
    function tone(f, t0, dur, type, vol) {
      const c = ac(); if (!c) return;
      const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + t0;
      o.type = type || 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol || 0.12, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dur + 0.05);
    }
    const fx = {
      select() { tone(660, 0, .08, 'square', .04); },
      lock() { tone(220, 0, .6, 'sawtooth', .05); tone(330, .05, .6, 'sine', .05); },
      correct() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .09, .35, 'triangle', .12)); },
      wrong() { tone(196, 0, .6, 'sawtooth', .08); tone(147, .15, .8, 'sawtooth', .07); },
      ring() { [0, .4, 1.6, 2.0].forEach(t => { tone(880, t, .3, 'sine', .07); tone(1110, t, .3, 'sine', .04); }); },
      life() { tone(440, 0, .12, 'triangle', .08); tone(880, .1, .2, 'triangle', .08); },
      tick() { tone(1200, 0, .04, 'square', .03); },
      win() { [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => tone(f, i * .12, .5, 'triangle', .12)); }
    };
    return {
      play(n) { if (on && fx[n]) { try { fx[n](); } catch (e) { /* ses yok */ } } },
      isOn: () => on,
      toggle() { on = !on; store.set('kk_sound', on); if (on) ac(); return on; }
    };
  })();

  /* ---------- Durum ---------- */
  let S = null;

  function newGame(name, opts) {
    S = {
      name, timer: opts.timer, confirm: opts.confirm,
      i: 0, used: { fifty: false, phone: false, audience: false, double: false },
      usedGroups: new Set(), usedIds: new Set(), log: [],
      q: null, order: [], correct: 0, removed: new Set(), struck: new Set(),
      selected: null, locked: false, doubleActive: false, noWalk: false, over: false,
      timeLeft: 0, timerId: null, paused: false, poolReset: false
    };
  }

  /* Soru seçimi: önce hiç görülmemiş ve bu oyunda konusu çıkmamış sorular. Havuz biterse sıfırlanır. */
  function pickQuestion(level) {
    let seen = new Set(store.get('kk_seen', []));
    const avail = lvl => QUESTIONS.filter(q => q.lvl === lvl && !seen.has(q.id) && !S.usedIds.has(q.id) && !S.usedGroups.has(q.g));
    let cands = avail(level);
    if (!cands.length) {
      const order = level === 1 ? [2, 3] : level === 2 ? [1, 3] : [2, 1];
      for (const l of order) { cands = avail(l); if (cands.length) break; }
    }
    if (!cands.length) {
      seen = new Set();
      store.set('kk_seen', []);
      S.poolReset = true;
      cands = QUESTIONS.filter(q => q.lvl === level && !S.usedIds.has(q.id) && !S.usedGroups.has(q.g));
      if (!cands.length) cands = QUESTIONS.filter(q => !S.usedIds.has(q.id));
    }
    const q = pick(cands);
    seen.add(q.id);
    store.set('kk_seen', Array.from(seen));
    S.usedIds.add(q.id);
    S.usedGroups.add(q.g);
    return q;
  }

  const optText = pos => S.q.o[S.order[pos]];
  const visible = () => [0, 1, 2, 3].filter(p => !S.removed.has(p) && !S.struck.has(p));
  const safePrize = () => { const s = SAFE.filter(x => x < S.i); return s.length ? PRIZES[s[s.length - 1]] : 0; };

  /* ---------- Ekranlar ---------- */
  function show(id) {
    $$('.screen').forEach(s => { s.hidden = '#' + s.id !== id; });
    $('#btn-home').hidden = id === '#screen-start';
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function renderStart() {
    const st = store.get('kk_stats', { games: 0, best: 0, correct: 0, wins: 0 });
    const ids = new Set(QUESTIONS.map(q => q.id));
    const seen = store.get('kk_seen', []).filter(id => ids.has(id)).length;
    $('#stats').innerHTML = [
      [st.games, 'Oynanan uçuş'],
      [tl(st.best), 'En yüksek ödül'],
      [st.correct, 'Toplam doğru'],
      [`${seen}/${QUESTIONS.length}`, 'Görülen soru']
    ].map(([v, l]) => `<div class="stat"><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('');
    $('#pool-note').innerHTML = `Havuzda <b>${QUESTIONS.length}</b> soru var; <b>${QUESTIONS.length - seen}</b> tanesini henüz görmediniz. ` +
      (seen ? '<button type="button" class="link-btn" id="btn-reset-pool">Havuzu sıfırla</button>' : '');
    const rp = $('#btn-reset-pool');
    if (rp) rp.addEventListener('click', confirmResetPool);
    const nm = store.get('kk_name', '');
    if (nm && !$('#player-name').value) $('#player-name').value = nm;
    const settings = store.get('kk_settings', null);
    if (settings) { $('#opt-timer').checked = !!settings.timer; $('#opt-confirm').checked = settings.confirm !== false; }
    renderSync();
  }
  function renderSync() {
    const el = $('#sync-note');
    if (el) { el.textContent = store.note(); el.dataset.status = store.status; }
  }
  // Uzak kayıt geldiğinde başlangıç ekranını tazele (oyun sırasında dokunma).
  store.on(ev => {
    if (!$('#screen-start').hidden) { if (ev.changed) renderStart(); else renderSync(); }
  });

  function confirmResetPool() {
    openModal(`<h2 id="modal-title">Soru havuzu sıfırlansın mı?</h2>
      <p class="modal-sub">Gördüğünüz soruların kaydı silinir; daha önce çıkan sorular yeniden gelebilir. İstatistikleriniz korunur.</p>
      <div class="modal-actions"><button class="btn btn-ghost" type="button" id="m-cancel">Vazgeç</button><button class="btn btn-primary" type="button" id="m-ok">Sıfırla</button></div>`);
    $('#m-cancel').onclick = closeModal;
    $('#m-ok').onclick = () => { store.set('kk_seen', []); closeModal(); renderStart(); };
  }

  /* ---------- Modal ---------- */
  function openModal(html) {
    $('#modal-box').innerHTML = html;
    $('#modal').hidden = false;
    $('#modal-box').scrollTop = 0;
    const f = $('#modal-box').querySelector('.btn-primary, .contact, .btn');
    if (f) setTimeout(() => f.focus({ preventScroll: true }), 30);
  }
  function closeModal() { $('#modal').hidden = true; $('#modal-box').innerHTML = ''; }
  const modalOpen = () => !$('#modal').hidden;

  /* ---------- Merdiven ---------- */
  function renderLadder() {
    const ol = $('#ladder');
    ol.innerHTML = PRIZES.map((p, i) => {
      const cls = ['rung', SAFE.includes(i) ? 'safe' : '', i < S.i ? 'done' : '', i === S.i && !S.over ? 'current' : '', S.over && S.lostAt === i ? 'lost' : ''].join(' ');
      return `<li class="${cls}"><span class="r-n">${i + 1}</span><span class="r-alt">${ALT[i].toLocaleString('tr-TR')} ft</span><span class="r-prize">${tl(p)}</span></li>`;
    }).join('');
    const cur = ol.querySelector('.current');
    if (cur && window.matchMedia('(max-width: 900px)').matches) {
      ol.scrollTo({ left: cur.offsetLeft - ol.clientWidth / 2 + cur.clientWidth / 2, behavior: 'smooth' });
    }
  }

  /* ---------- Soru akışı ---------- */
  function showQuestion() {
    const lvl = S.i < 5 ? 1 : S.i < 10 ? 2 : 3;
    S.q = pickQuestion(lvl);
    S.order = shuffle([0, 1, 2, 3]);
    S.correct = S.order.indexOf(0);
    S.removed = new Set(); S.struck = new Set();
    S.selected = null; S.locked = false; S.doubleActive = false; S.noWalk = false;

    $('#q-cat').textContent = CAT[S.q.cat] || 'Havacılık';
    $('#q-diff').textContent = `${LVL[S.q.lvl]} · ${S.i + 1}. soru · ${ALT[S.i].toLocaleString('tr-TR')} ft`;
    $('#q-text').textContent = S.q.q;
    $('#ro-qnum').textContent = `${S.i + 1}/15`;
    $('#ro-prize').textContent = tl(PRIZES[S.i]);
    $('#answers').innerHTML = S.order.map((oi, pos) =>
      `<button class="ans" type="button" id="ans-${pos}" data-pos="${pos}"><span class="ans-key">${LETTERS[pos]}</span><span class="ans-text">${esc(S.q.o[oi])}</span></button>`).join('');
    $$('.ans').forEach(b => b.addEventListener('click', () => choose(+b.dataset.pos)));
    $('#btn-lock').disabled = true;
    $('#btn-lock').hidden = !S.confirm;
    $('#btn-walk').disabled = false;
    renderLadder();
    updateLifelines();
    let msg = '';
    if (S.poolReset) { msg = 'Havuzdaki tüm soruları gördünüz; havuz yeniden karıştırıldı.'; S.poolReset = false; }
    if (S.i === DOUBLE_UNLOCK && !S.used.double) { msg = 'Çift Cevap jokeri artık kullanılabilir!'; $('#ll-double').classList.add('just-unlocked'); }
    if (SAFE.includes(S.i)) msg = (msg ? msg + ' ' : '') + 'Bu soru güvenli irtifa: bilirseniz ' + tl(PRIZES[S.i]) + ' garanti.';
    setStatus(msg);
    startTimer(true);
  }

  function setStatus(t) { $('#q-status').textContent = t || ''; }

  function refreshAnswers() {
    $$('.ans').forEach(b => {
      const p = +b.dataset.pos;
      b.classList.toggle('selected', p === S.selected && !b.classList.contains('correct') && !b.classList.contains('wrong'));
      b.classList.toggle('removed', S.removed.has(p));
      b.classList.toggle('struck', S.struck.has(p));
      b.disabled = S.locked || S.removed.has(p) || S.struck.has(p);
    });
  }

  function choose(pos) {
    if (!S || S.locked || S.over || S.removed.has(pos) || S.struck.has(pos) || modalOpen()) return;
    S.selected = pos;
    Sound.play('select');
    refreshAnswers();
    if (S.confirm) {
      $('#btn-lock').disabled = false;
      setStatus(`${LETTERS[pos]} şıkkını seçtiniz. Emin misiniz? "Son Cevap" ile kilitleyin ya da başka bir şık seçin.`);
    } else {
      lock();
    }
  }

  function lock() {
    if (S.selected == null || S.locked) return;
    S.locked = true;
    stopTimer();
    Sound.play('lock');
    $('#btn-lock').disabled = true;
    $('#btn-walk').disabled = true;
    updateLifelines();
    refreshAnswers();
    setStatus(`${LETTERS[S.selected]} kilitlendi…`);
    setTimeout(reveal, 900 + S.i * 110);
  }

  function reveal() {
    const pos = S.selected, ok = pos === S.correct, btn = $('#ans-' + pos);
    btn.classList.remove('selected');
    if (ok) {
      btn.classList.add('correct');
      Sound.play(S.i === 14 ? 'win' : 'correct');
      record(pos, true);
      setTimeout(() => explain('ok'), 1000);
    } else if (S.doubleActive) {
      S.doubleActive = false;
      S.struck.add(pos);
      S.selected = null;
      S.locked = false;
      btn.classList.add('wrong');
      Sound.play('wrong');
      refreshAnswers();
      updateLifelines();
      setStatus('Çift Cevap: ilk tahmininiz yanlış. Bir hakkınız daha var.');
      startTimer(false);
    } else {
      btn.classList.add('wrong');
      $('#ans-' + S.correct).classList.add('correct', 'blink');
      Sound.play('wrong');
      record(pos, false);
      setTimeout(() => explain('no'), 1500);
    }
  }

  function record(pos, ok, kind) {
    S.log.push({ n: S.i + 1, q: S.q.q, given: pos == null ? null : `${LETTERS[pos]}) ${optText(pos)}`, correct: `${LETTERS[S.correct]}) ${optText(S.correct)}`, ok, kind: kind || (ok ? 'ok' : 'no') });
  }

  /* Her cevaptan sonra (doğru, yanlış, süre ya da çekilme) açıklama + görsel. */
  function explain(kind) {
    const q = S.q, last = S.i === 14;
    let cls, badge, title, sub;
    if (kind === 'ok') {
      cls = 'ok'; badge = 'Doğru';
      title = last ? 'Seyir irtifasına ulaştınız!' : 'Tebrikler, doğru cevap';
      sub = SAFE.includes(S.i) ? `${tl(PRIZES[S.i])} · güvenli irtifa kilitlendi` : `${tl(PRIZES[S.i])} · ${ALT[S.i].toLocaleString('tr-TR')} ft`;
    } else if (kind === 'walk') {
      cls = 'info'; badge = 'Çekildiniz'; title = 'Doğru cevap buydu'; sub = `Kazancınız: ${tl(S.i ? PRIZES[S.i - 1] : 0)}`;
    } else {
      cls = 'no'; badge = kind === 'time' ? 'Süre doldu' : 'Yanlış'; title = 'Doğru cevap buydu'; sub = `Kazancınız: ${tl(safePrize())}`;
    }
    const last2 = S.log[S.log.length - 1];
    const yours = kind === 'no' && last2 && last2.given ? `<p class="answer-line">Sizin cevabınız: ${esc(last2.given)}</p>` : '';
    const btn = kind === 'ok' ? (last ? 'Ödülü Al' : `${S.i + 2}. Soruya Geç`) : 'Sonucu Gör';
    openModal(`<div class="verdict ${cls}"><span class="verdict-badge">${badge}</span><span class="verdict-prize">${esc(sub)}</span></div>
      <h2 id="modal-title">${esc(title)}</h2>
      <p class="answer-line">Doğru cevap: <b>${LETTERS[S.correct]}) ${esc(optText(S.correct))}</b></p>
      ${yours}
      <p class="explain-text">${esc(q.e)}</p>
      ${V.render(q.v)}
      ${q.f ? `<p class="fact"><b>Biliyor muydunuz?</b>${esc(q.f)}</p>` : ''}
      <div class="modal-actions"><button class="btn btn-primary" type="button" id="m-next">${btn}</button></div>`);
    $('#m-next').onclick = () => {
      closeModal();
      if (kind === 'ok' && !last) { S.i++; showQuestion(); }
      else endGame(kind === 'ok' ? 'win' : kind);
    };
  }

  /* ---------- Süre ---------- */
  function paintTimer() {
    const w = $('#ro-timer-wrap');
    $('#ro-timer').textContent = Math.max(0, S.timeLeft);
    w.classList.toggle('warn', S.timeLeft <= 10 && S.timeLeft > 5);
    w.classList.toggle('crit', S.timeLeft <= 5);
  }
  function startTimer(reset) {
    $('#ro-timer-wrap').hidden = !S.timer;
    if (!S.timer) return;
    if (reset) S.timeLeft = TIMES[S.q.lvl];
    clearInterval(S.timerId);
    S.paused = false;
    paintTimer();
    S.timerId = setInterval(() => {
      if (S.paused || modalOpen()) return;
      S.timeLeft--;
      paintTimer();
      if (S.timeLeft <= 5 && S.timeLeft > 0) Sound.play('tick');
      if (S.timeLeft <= 0) { clearInterval(S.timerId); timeUp(); }
    }, 1000);
  }
  function stopTimer() { if (S) clearInterval(S.timerId); }
  function timeUp() {
    if (S.locked || S.over) return;
    S.locked = true;
    refreshAnswers();
    updateLifelines();
    $('#btn-walk').disabled = true;
    $('#btn-lock').disabled = true;
    $('#ans-' + S.correct).classList.add('correct', 'blink');
    Sound.play('wrong');
    record(null, false, 'time');
    setTimeout(() => explain('time'), 1300);
  }

  /* ---------- Jokerler ---------- */
  function updateLifelines() {
    const map = { fifty: '#ll-fifty', phone: '#ll-phone', audience: '#ll-audience', double: '#ll-double' };
    Object.keys(map).forEach(k => {
      const b = $(map[k]);
      const lockedDouble = k === 'double' && S.i < DOUBLE_UNLOCK;
      b.classList.toggle('used', S.used[k]);
      b.classList.toggle('locked', lockedDouble && !S.used[k]);
      b.classList.toggle('active', k === 'double' && S.doubleActive);
      b.disabled = S.used[k] || lockedDouble || S.locked || S.over;
      b.setAttribute('aria-label', b.title + (S.used[k] ? ' (kullanıldı)' : lockedDouble ? ' (8. soruda açılır)' : ''));
    });
    if (S.i !== DOUBLE_UNLOCK) $('#ll-double').classList.remove('just-unlocked');
  }

  function fifty() {
    if (S.used.fifty || S.locked) return;
    const wrongs = visible().filter(p => p !== S.correct);
    if (wrongs.length < 2) return;
    const keep = pick(wrongs);
    wrongs.filter(p => p !== keep).forEach(p => S.removed.add(p));
    if (S.selected != null && S.removed.has(S.selected)) { S.selected = null; $('#btn-lock').disabled = true; }
    S.used.fifty = true;
    Sound.play('life');
    refreshAnswers();
    updateLifelines();
    setStatus('Yarı Yarıya: iki yanlış şık kaldırıldı.');
  }

  function audience() {
    if (S.used.audience || S.locked) return;
    S.used.audience = true;
    Sound.play('life');
    updateLifelines();
    const vis = visible(), lvl = S.q.lvl;
    let share = lvl === 1 ? rand(.55, .85) : lvl === 2 ? rand(.38, .66) : rand(.24, .5);
    if (vis.length === 2) share = Math.min(.92, share + .18);
    let fav = S.correct;
    const wrongVis = vis.filter(p => p !== S.correct);
    if (lvl === 3 && wrongVis.length && Math.random() < .18) fav = pick(wrongVis); // seyirci de yanılabilir
    const dist = {};
    dist[fav] = share;
    const others = vis.filter(p => p !== fav), w = others.map(() => Math.random() + .25), ws = w.reduce((a, b) => a + b, 0);
    others.forEach((p, k) => { dist[p] = (1 - share) * w[k] / ws; });
    const pct = {};
    vis.forEach(p => { pct[p] = Math.round(dist[p] * 100); });
    const diff = 100 - vis.reduce((a, p) => a + pct[p], 0);
    pct[fav] += diff;
    const max = vis.reduce((a, p) => (pct[p] > pct[a] ? p : a), vis[0]);
    openModal(`<h2 id="modal-title">Seyirci Oylaması</h2>
      <p class="modal-sub">Stüdyodaki seyircilerin oy dağılımı. Seyirci her zaman haklı değildir, özellikle zor sorularda.</p>
      <div class="poll">${[0, 1, 2, 3].map(p => `<div class="poll-col"><span class="poll-val">${vis.includes(p) ? '%' + pct[p] : '—'}</span><div class="poll-bar" data-h="${vis.includes(p) ? pct[p] : 0}" style="background:${p === max ? 'var(--orange)' : 'var(--cyan)'}"></div></div>`).join('')}</div>
      <div class="poll-keys">${LETTERS.map(l => `<span>${l}</span>`).join('')}</div>
      <div class="modal-actions"><button class="btn btn-primary" type="button" id="m-ok">Soruya Dön</button></div>`);
    requestAnimationFrame(() => requestAnimationFrame(() => { $$('.poll-bar').forEach(b => { b.style.height = b.dataset.h + '%'; }); }));
    $('#m-ok').onclick = () => {
      closeModal();
      setStatus('Seyirci: ' + vis.map(p => `${LETTERS[p]} %${pct[p]}`).join(' · '));
    };
  }

  function phone() {
    if (S.used.phone || S.locked) return;
    const people = PH.offer(S.q.cat, 3);
    openModal(`<h2 id="modal-title">Telefon Jokeri</h2>
      <p class="modal-sub">Kimi aramak istersiniz? Bu sorunun konusu: <b>${esc(CAT[S.q.cat])}</b>. Rehberinizden her seferinde farklı kişiler çıkar.</p>
      <div class="contacts">${people.map(p => `<button class="contact" type="button" data-id="${p.id}"><span class="avatar" style="background:${p.color}">${esc(initials(p.name))}</span><span><span class="contact-name">${esc(p.name)}</span><span class="contact-role">${esc(p.role)}</span></span></button>`).join('')}</div>
      <div class="modal-actions"><button class="btn btn-ghost" type="button" id="m-cancel">Vazgeç</button></div>`);
    $('#m-cancel').onclick = closeModal;
    $$('.contact').forEach(b => b.addEventListener('click', () => {
      const person = people.find(p => p.id === b.dataset.id);
      S.used.phone = true;
      PH.remember(person.id);
      updateLifelines();
      call(person);
    }));
  }

  function call(person) {
    const vis = visible();
    const res = PH.answer(person, { cat: S.q.cat, lvl: S.q.lvl, visible: vis, correct: S.correct, letters: LETTERS, texts: [0, 1, 2, 3].map(optText) }, S.name);
    openModal(`<div class="call-head"><span class="avatar" style="background:${person.color}">${esc(initials(person.name))}</span>
        <span><span class="contact-name" id="modal-title">${esc(person.name)}</span><span class="contact-role">${esc(person.role)}</span></span>
        <span class="call-timer" id="call-timer">30</span></div>
      <div class="call-bar"><span id="call-bar"></span></div>
      <div class="chat" id="chat" aria-live="polite"></div>
      <div class="modal-actions"><button class="btn btn-primary" type="button" id="m-ok" disabled>Telefonu Kapat</button></div>`);
    const chat = $('#chat');
    const add = (who, text) => {
      const typing = chat.querySelector('.typing-bubble');
      if (typing) typing.remove();
      const d = document.createElement('div');
      d.className = 'bubble ' + who;
      d.textContent = text;
      chat.appendChild(d);
      d.scrollIntoView({ block: 'nearest' });
    };
    const typing = () => {
      const d = document.createElement('div');
      d.className = 'bubble them typing-bubble';
      d.innerHTML = '<span class="typing"><i></i><i></i><i></i></span>';
      chat.appendChild(d);
    };
    let left = 30, done = false, timers = [];
    const finish = (cut) => {
      if (done) return;
      done = true;
      timers.forEach(clearTimeout);
      clearInterval(tick);
      if (cut) { const t = chat.querySelector('.typing-bubble'); if (t) t.remove(); add('sys', 'Süre doldu, hat kesildi.'); }
      $('#m-ok').disabled = false;
      $('#m-ok').focus({ preventScroll: true });
    };
    const tick = setInterval(() => {
      left--;
      const el = $('#call-timer');
      if (!el) { clearInterval(tick); return; }
      el.textContent = left;
      el.classList.toggle('crit', left <= 5);
      $('#call-bar').style.width = (left / 30 * 100) + '%';
      if (left <= 0) finish(true);
    }, 1000);
    Sound.play('ring');
    add('sys', `${person.name} aranıyor…`);
    const opts = vis.map(p => `${LETTERS[p]}) ${optText(p)}`).join('   ');
    const steps = [];
    let t = 2400;
    steps.push([t, () => add('them', res.lines[0])]);
    t += 1500;
    steps.push([t, () => add('me', `Merhaba, ben ${S.name}. Soru şu: "${S.q.q}" Şıklar: ${opts}`)]);
    res.lines.slice(1).forEach((line, k) => {
      t += 700;
      steps.push([t, typing]);
      t += 1400 + Math.min(2600, line.length * 22) + (k === 0 && person.story ? 800 : 0);
      steps.push([t, () => add('them', line)]);
    });
    steps.push([t + 400, () => finish(false)]);
    timers = steps.map(([ms, fn]) => setTimeout(() => { if (!done) fn(); }, ms));
    $('#m-ok').onclick = () => {
      finish(false);
      closeModal();
      const said = res.pos == null ? 'bir cevap veremedi' : `"${LETTERS[res.pos]}" dedi`;
      const how = { sure: 'emin', lean: 'kısmen emin', guess: 'tahmin', none: '' }[res.mode];
      setStatus(`Telefon: ${person.name} ${said}${how ? ' (' + how + ')' : ''}.`);
    };
  }

  function double() {
    if (S.used.double || S.locked || S.i < DOUBLE_UNLOCK) return;
    S.used.double = true;
    S.doubleActive = true;
    S.noWalk = true;
    Sound.play('life');
    updateLifelines();
    $('#btn-walk').disabled = true;
    setStatus('Çift Cevap aktif: bu soruda iki tahmin hakkınız var. Bu soruda artık çekilemezsiniz.');
  }

  /* ---------- Çekilme ve bitiş ---------- */
  function walk() {
    if (!S || S.locked || S.over) return;
    if (S.noWalk) { setStatus('Çift Cevap kullandığınız soruda çekilemezsiniz.'); return; }
    const amount = S.i ? PRIZES[S.i - 1] : 0;
    openModal(`<h2 id="modal-title">Çekilmek istiyor musunuz?</h2>
      <p class="modal-sub">Şimdi çekilirseniz <b>${tl(amount)}</b> ile ayrılırsınız. Doğru cevap ve açıklaması yine gösterilecek.</p>
      <div class="modal-actions"><button class="btn btn-ghost" type="button" id="m-cancel">Devam Et</button><button class="btn btn-primary" type="button" id="m-ok">Çekil</button></div>`);
    $('#m-cancel').onclick = closeModal;
    $('#m-ok').onclick = () => {
      closeModal();
      S.locked = true;
      stopTimer();
      refreshAnswers();
      updateLifelines();
      $('#btn-walk').disabled = true;
      $('#btn-lock').disabled = true;
      $('#ans-' + S.correct).classList.add('correct');
      record(null, null, 'walk');
      setTimeout(() => explain('walk'), 700);
    };
  }

  function endGame(kind) {
    S.over = true;
    stopTimer();
    let prize, title, eyebrow, msg;
    if (kind === 'win') {
      prize = PRIZES[14]; eyebrow = 'SEYİR İRTİFASI · 41.000 FT'; title = 'Büyük ödül sizin!';
      msg = '15 sorunun hepsini bildiniz. Havacılık tarihi sizden sorulur.';
    } else if (kind === 'walk') {
      prize = S.i ? PRIZES[S.i - 1] : 0; eyebrow = 'KONTROLLÜ İNİŞ'; title = 'Güvenli iniş';
      msg = S.i ? `${S.i}. soruya kadar tırmandınız ve kazancınızı koruyarak indiniz.` : 'Daha kalkışta indiniz. Bir sonraki uçuşta şansınızı deneyin.';
    } else {
      prize = safePrize(); S.lostAt = S.i; eyebrow = kind === 'time' ? 'SÜRE DOLDU' : 'ZORUNLU İNİŞ'; title = prize ? 'Güvenli irtifada kaldınız' : 'Pist sonuna kadar gelmedik';
      msg = prize ? `${S.i + 1}. soruda yanlış yaptınız, ama ${tl(prize)} güvenli irtifası sizi korudu.` : `${S.i + 1}. soruda yanlış yaptınız ve güvenli irtifaya ulaşamadınız.`;
    }
    const st = store.get('kk_stats', { games: 0, best: 0, correct: 0, wins: 0 });
    st.games++;
    st.best = Math.max(st.best, prize);
    st.correct += S.log.filter(l => l.ok === true).length;
    if (kind === 'win') st.wins++;
    store.set('kk_stats', st);

    $('#end-eyebrow').textContent = eyebrow;
    $('#end-title').textContent = title;
    $('#end-prize').textContent = tl(prize);
    $('#end-msg').textContent = msg;
    $('#log-list').innerHTML = S.log.map(l => {
      const yours = l.kind === 'walk' ? 'Çekildiniz' : l.kind === 'time' ? 'Süre doldu' : `Cevabınız: <span class="${l.ok ? 'ok' : 'no'}">${esc(l.given)} ${l.ok ? '✓' : '✗'}</span>`;
      return `<li class="log-item"><span class="log-n">${String(l.n).padStart(2, '0')}</span><div><p class="log-q">${esc(l.q)}</p><p class="log-a">${yours}${l.ok ? '' : ` · Doğru: <span class="ok">${esc(l.correct)}</span>`}</p></div></li>`;
    }).join('');
    renderLadder();
    show('#screen-end');
  }

  /* ---------- Başlatma ---------- */
  function start(name, opts) {
    store.set('kk_name', name);
    store.set('kk_settings', opts);
    newGame(name, opts);
    show('#screen-game');
    showQuestion();
  }

  function bind() {
    $('#start-form').addEventListener('submit', e => {
      e.preventDefault();
      const name = ($('#player-name').value || '').trim() || 'Yarışmacı';
      Sound.play('select');
      start(name, { timer: $('#opt-timer').checked, confirm: $('#opt-confirm').checked });
    });
    $('#btn-lock').addEventListener('click', lock);
    $('#btn-walk').addEventListener('click', walk);
    $('#ll-fifty').addEventListener('click', fifty);
    $('#ll-phone').addEventListener('click', phone);
    $('#ll-audience').addEventListener('click', audience);
    $('#ll-double').addEventListener('click', double);
    $('#btn-again').addEventListener('click', () => start(S.name, { timer: S.timer, confirm: S.confirm }));
    $('#btn-end-home').addEventListener('click', () => { renderStart(); show('#screen-start'); });
    $('#btn-home').addEventListener('click', () => {
      if (!S || S.over || $('#screen-game').hidden) { renderStart(); show('#screen-start'); return; }
      openModal(`<h2 id="modal-title">Uçuşu yarıda bırakalım mı?</h2>
        <p class="modal-sub">Bu oyun sonuçlara kaydedilmez. Bu oyunda gördüğünüz sorular yine "görüldü" sayılır.</p>
        <div class="modal-actions"><button class="btn btn-ghost" type="button" id="m-cancel">Oyuna Dön</button><button class="btn btn-primary" type="button" id="m-ok">Ana Ekrana Dön</button></div>`);
      $('#m-cancel').onclick = closeModal;
      $('#m-ok').onclick = () => { closeModal(); stopTimer(); S.over = true; renderStart(); show('#screen-start'); };
    });
    const snd = $('#btn-sound');
    snd.setAttribute('aria-pressed', String(Sound.isOn()));
    snd.addEventListener('click', () => snd.setAttribute('aria-pressed', String(Sound.toggle())));
    document.addEventListener('keydown', e => {
      if (modalOpen()) {
        if (e.key === 'Escape' && $('#m-cancel')) $('#m-cancel').click();
        return;
      }
      if ($('#screen-game').hidden || !S || S.locked || S.over) return;
      if (e.target && e.target.tagName === 'INPUT') return;
      const k = e.key.toUpperCase();
      const idx = LETTERS.indexOf(k) >= 0 ? LETTERS.indexOf(k) : ['1', '2', '3', '4'].indexOf(k);
      if (idx >= 0) { choose(idx); e.preventDefault(); }
      else if (e.key === 'Enter' && S.selected != null && S.confirm) { lock(); e.preventDefault(); }
    });
  }

  // Türkçe büyük harf dönüşümleri (i → İ) için belge dili her ortamda Türkçe olmalı.
  document.documentElement.lang = 'tr';
  bind();
  renderStart();
  window.KKGame = { get state() { return S; }, questions: QUESTIONS, show, renderStart };
})();
