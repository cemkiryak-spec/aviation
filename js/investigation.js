/* Kara Kutu — Kaza Kırım Masası: isimleri karartılmış gerçek kaza dosyalarını delillerle çözme modu.
   Her girişte dosya sırası, numaralar ve başlıklar değişir. Her açılışta görünen deliller, sebep/faktör/kimlik
   şıkları havuzdan yeniden seçilir ve dosyaya rastgele bir koşul verilir. Rapor beş adımdır:
   asıl sebep, dayanak delil, katkı faktörleri, olay zinciri ve (isteğe bağlı) kimlik. */
(function () {
  'use strict';

  const $ = s => document.querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const CASES = window.KK_CASES || [];
  const EXT = window.KK_CASE_EXT || {};
  const V = window.KKVisuals;
  const esc = s => V.esc(s);
  const KEY = 'kk_inv2';
  const P = { budget: 60, cost: 10, cause: 100, cite: 40, factor: 25, factorBad: 15, chain: 10, ident: 50, hint: 20 };
  const reduce = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // İlk 16 dosyanın genişletmelerini havuzlara ekle (key sıraları korunur; ek deliller sona eklenir).
  CASES.forEach(c => {
    const x = EXT[c.id];
    if (!x || c._merged) return;
    c.alt = (c.alt || []).concat(x.alt || []);
    c.clues = c.clues.concat(x.clues || []);
    c.cause = c.cause.concat(x.cause || []);
    c.factors = c.factors.concat(x.factors || []);
    c.ident = c.ident.concat(x.ident || []);
    if (x.interview && !c.interview) c.interview = x.interview;
    c._merged = true;
  });

  // Kalıcı kayıt: bellek + localStorage + (claude.ai içinde) hesaba bağlı veritabanı. Bkz. store.js
  const store = window.KKStore;
  const DESK = 8;
  const load = () => {
    const d = store.get(KEY, null) || {};
    const st = { best: d.best || {}, badges: d.badges || [], intro: !!d.intro, daily: d.daily || null,
      closed: d.closed || {}, desk: Array.isArray(d.desk) ? d.desk : [], fresh: Array.isArray(d.fresh) ? d.fresh : [] };
    // Eski kayıtlar: puanı olan her dosya kapanmış sayılır.
    Object.keys(st.best).forEach(id => { if (!st.closed[id]) st.closed[id] = { d: '', ok: null, n: 1 }; });
    return st;
  };
  const save = st => store.set(KEY, st);
  const total = st => Object.keys(st.best).reduce((a, k) => a + st.best[k], 0);
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const range = n => Array.from({ length: n }, (_, i) => i);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const fmtTime = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  // Rütbe eşikleri dosya sayısıyla ölçeklenir (dosya başına ~330 puan alınabilir).
  const RANK_NAMES = ['Stajyer Müfettiş', 'Müfettiş Yardımcısı', 'Müfettiş', 'Kıdemli Müfettiş', 'Baş Müfettiş', 'Kaza Kırım Efsanesi'];
  const RANK_FRAC = [0, .08, .2, .36, .54, .72];
  const RANKS = RANK_NAMES.map((n, i) => [Math.round(CASES.length * 330 * RANK_FRAC[i] / 50) * 50, n]);
  function rankOf(p) {
    let i = 0;
    RANKS.forEach((r, k) => { if (p >= r[0]) i = k; });
    return { name: RANKS[i][1], min: RANKS[i][0], next: RANKS[i + 1] || null };
  }

  // Dosya koşulları: her açılışta biri seçilir (ağırlıklı).
  const MODS = [
    { id: 'std', w: 4, name: 'Standart dosya', desc: 'Olağan koşullar. Bütçe 60 puan.' },
    { id: 'butce', w: 2, name: 'Kısıtlı bütçe', desc: 'Bütçe yalnızca 30 puan. Sebebi bulursan +40 bonus.', bonus: 40 },
    { id: 'basin', w: 2, name: 'Basın kapıda', desc: 'Raporu 6 dakika içinde yayımlar ve sebebi bulursan +50 bonus.', bonus: 50, time: 360 },
    { id: 'kayip', w: 2, name: 'Kayıp evrak', desc: 'Delillerden biri arşivde kayboldu. Sebebi bulursan +30 bonus.', bonus: 30 },
    { id: 'tanik', w: 2, name: 'Konuşkan tanık', desc: 'Sorguda bir soru fazla sorabilirsin.' }
  ];
  function pickMod() { const bag = []; MODS.forEach(m => { for (let i = 0; i < m.w; i++) bag.push(m); }); return pick(bag); }
  // Günün acil dosyası: tarihten türetilir, herkes için aynı gün aynı dosya.
  function dailyId() {
    const d = new Date(), key = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
    let h = 0;
    for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    return CASES[h % CASES.length].id;
  }
  const todayKey = () => new Date().toISOString().slice(0, 10);

  const ic = d => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = {
    cvr: ic('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
    fdr: ic('<path d="M3 20h18M4 16l5-6 4 4 7-9"/>'),
    atc: ic('<path d="M12 21V12M9 21h6M8.5 8.5a5 5 0 0 1 7 0M5.5 5.5a9 9 0 0 1 13 0"/><circle cx="12" cy="11" r="1.4"/>'),
    enkaz: ic('<circle cx="10" cy="10" r="6"/><path d="M15 15l6 6"/>'),
    bakim: ic('<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 3h6v3H9zM8 11h8M8 15h6"/>'),
    hava: ic('<path d="M7 18h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 2A3 3 0 0 0 7 18z"/>'),
    tanik: ic('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
    belge: ic('<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>'),
    radar: ic('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 12l6-5"/>'),
    sorgu: ic('<path d="M4 5h16v10H9l-5 4z"/><path d="M9 9h6M9 12h4"/>'),
    star: ic('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'),
    heart: ic('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'),
    box: ic('<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v11h14V9M10 13h4"/>'),
    five: ic('<path d="M16 4H9l-1 7a5 5 0 1 1-1 7"/>'),
    layers: ic('<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>'),
    lamp: ic('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>'),
    book: ic('<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/>'),
    clock: ic('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    siren: ic('<path d="M7 18v-6a5 5 0 0 1 10 0v6M5 18h14v3H5zM12 3v2M4.5 6.5l1.4 1.4M19.5 6.5l-1.4 1.4"/>'),
    coin: ic('<circle cx="12" cy="12" r="8"/><path d="M12 8v8M9.5 10h4a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3H15"/>')
  };
  const KINDS = {
    cvr: ['CVR', 'Kokpit ses kaydı'], fdr: ['FDR', 'Uçuş veri kaydı'], atc: ['ATC', 'Telsiz ve kule kaydı'],
    enkaz: ['ENKAZ', 'Enkaz incelemesi'], bakim: ['BAKIM', 'Bakım kayıtları'], hava: ['METEO', 'Meteoroloji'],
    tanik: ['TANIK', 'Tanık ifadesi'], belge: ['BELGE', 'Belge ve tasarım dosyası'], radar: ['RADAR', 'Radar ve rota kaydı'],
    sorgu: ['SORGU', 'Tanık sorgusu']
  };
  const BADGES = {
    kartal: ['Kartal Göz', 'Sebebi ve kilit delili en fazla 3 delille buldun', ICON.enkaz],
    kanit: ['Kanıt Ustası', 'Sebebi doğru delile dayandırdın', ICON.belge],
    katman: ['Katman Avcısı', 'Üç katkı faktörünün üçünü de buldun', ICON.layers],
    kronolog: ['Kronolog', 'Olay zincirini kusursuz sıraladın', ICON.fdr],
    hafiza: ['Dosya Hafızası', 'Kazayı adıyla tanıdın', ICON.book],
    sorgu: ['Sorgu Odası', 'Bir tanığı sorgulayıp sebebi buldun', ICON.sorgu],
    yalniz: ['Tek Başına', 'İpucu almadan sebebi buldun', ICON.lamp],
    saat: ['Son Dakika', 'Basın beklerken süre dolmadan doğru raporu yayımladın', ICON.clock],
    tasarruf: ['Kıt Kanaat', 'Kısıtlı bütçeyle sebebi buldun', ICON.coin],
    acil: ['Acil Müdahale', 'Günün acil dosyasını doğru çözdün', ICON.siren],
    kusursuz: ['Kusursuz Rapor', 'Her adım doğru, ipucu yok', ICON.star],
    mutlu: ['Mutlu Son', 'Herkesin kurtulduğu bir dosyayı çözdün', ICON.heart],
    seri: ['Seri Müfettiş', '5 dosya kapattın', ICON.five],
    arsiv: ['Arşiv Kapandı', 'Tüm dosyaları kapattın', ICON.box]
  };

  /* ---------- Ses ---------- */
  const Snd = (() => {
    let ctx = null;
    const on = () => { const b = $('#btn-sound'); return !b || b.getAttribute('aria-pressed') !== 'false'; };
    function ac() {
      if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { ctx = null; } }
      if (ctx && ctx.state === 'suspended') ctx.resume();
      return ctx;
    }
    function tone(f, t0, dur, type, vol, f2) {
      const c = ac(); if (!c) return;
      const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + t0;
      o.type = type; o.frequency.setValueAtTime(f, t);
      if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dur + 0.03);
    }
    const play = fn => { if (on()) { try { fn(); } catch (e) { /* ses yok */ } } };
    return {
      key: () => play(() => tone(1400 + Math.random() * 500, 0, .025, 'square', .018)),
      flip: () => play(() => tone(500, 0, .12, 'triangle', .05, 900)),
      stamp: () => play(() => { tone(120, 0, .25, 'sine', .25, 50); tone(260, 0, .06, 'square', .06); }),
      good: () => play(() => [523, 659, 784, 1047].forEach((f, i) => tone(f, .15 + i * .09, .3, 'triangle', .1))),
      promo: () => play(() => [392, 523, 659, 784, 1047].forEach((f, i) => tone(f, .3 + i * .1, .4, 'triangle', .1))),
      page: () => play(() => tone(300, 0, .18, 'triangle', .04, 600)),
      tick: () => play(() => tone(1000, 0, .03, 'square', .02)),
      draw: () => play(() => { tone(700, 0, .08, 'triangle', .05); tone(900, .09, .08, 'triangle', .05); tone(1200, .18, .14, 'triangle', .06); })
    };
  })();

  /* ---------- Zamanlayıcılar ve daktilo ---------- */
  let jobs = [], ticker = null;
  const later = (fn, ms) => { const id = setTimeout(fn, ms); jobs.push(id); return id; };
  const clearJobs = () => { jobs.forEach(clearTimeout); jobs = []; clearInterval(ticker); ticker = null; };

  function typeText(el, str, speed, done) {
    if (reduce() || speed === 0) { el.textContent = str; if (done) done(); return; }
    let i = 0;
    el.classList.add('caret');
    const step = () => {
      if (!el.isConnected) return;
      const box = el.closest('[data-fast]');
      if (box && box.dataset.fast === '1') i = str.length; else i++;
      el.textContent = str.slice(0, i);
      if (i % 3 === 0) Snd.key();
      if (i < str.length) later(step, speed);
      else { el.classList.remove('caret'); if (done) done(); }
    };
    step();
  }

  const root = () => $('#inv-root');
  const player = () => store.get('kk_name', '') || 'Müfettiş';

  /* ---------- Oturum: her girişte sıra, numara ve başlıklar yeniden karılır ---------- */
  let SES = null;
  function newSession() {
    const order = shuffle(CASES.map(c => c.id));
    const no = {}, title = {};
    order.forEach((id, i) => { no[id] = String(i + 1).padStart(2, '0'); });
    CASES.forEach(c => { title[c.id] = pick([c.title].concat(c.alt || [])); });
    SES = { order, no, title, daily: dailyId() };
  }
  const caseById = id => CASES.find(c => c.id === id);

  /* ---------- Masa düzeni: açık dosyalar masada, kapananlar ayrı bölümde ---------- */
  // Masada her zaman en fazla DESK açık dosya durur. Bir dosya kapanınca Kapanan Dosyalar'a taşınır
  // ve yerine arşivden (henüz kapanmamış dosyalardan) rastgele biri gelir.
  function syncDesk(st) {
    const valid = new Set(CASES.map(c => c.id));
    const desk = (st.desk || []).filter((id, i, a) => valid.has(id) && !st.closed[id] && a.indexOf(id) === i);
    const pool = shuffle(CASES.map(c => c.id).filter(id => !st.closed[id] && !desk.includes(id)));
    const added = [];
    while (desk.length < DESK && pool.length) { const id = pool.pop(); desk.push(id); added.push(id); }
    st.desk = desk;
    st.fresh = (st.fresh || []).filter(id => desk.includes(id));
    return added;
  }
  // Görünüm sırası her girişte değişir; yeni gelen dosyalar başa alınır.
  function deskOrder(st) {
    const fr = id => (st.fresh.includes(id) ? 1 : 0), at = id => SES.order.indexOf(id);
    return st.desk.slice().sort((a, b) => fr(b) - fr(a) || at(a) - at(b));
  }
  const closedIds = st => Object.keys(st.closed).filter(id => caseById(id));
  const fmtDay = d => { if (!d) return ''; const t = new Date(d + 'T12:00:00'); return isNaN(t) ? '' : t.toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' }); };
  let TAB = 'open';

  /* ---------- Dosya masası ---------- */
  function renderHub() {
    clearJobs();
    C = null;
    if (!SES) newSession();
    const st = load();
    const before = JSON.stringify([st.desk, st.fresh]);
    syncDesk(st);
    if (JSON.stringify([st.desk, st.fresh]) !== before) save(st);
    const pts = total(st), r = rankOf(pts), closed = closedIds(st), solved = closed.length;
    const desk = deskOrder(st), archive = Math.max(0, CASES.length - solved - desk.length);
    const pct = r.next ? Math.round((pts - r.min) / (r.next[0] - r.min) * 100) : 100;
    const daily = caseById(SES.daily), dailyDone = st.daily === todayKey();
    const byDate = closed.slice().sort((a, b) => (st.closed[b].d || '').localeCompare(st.closed[a].d || '') || caseById(a).reveal.name.localeCompare(caseById(b).reveal.name, 'tr'));
    if (!desk.length && TAB === 'open' && solved) TAB = 'closed';
    root().innerHTML = `
      <div class="inv-hub">
        <header class="inv-head">
          <div>
            <p class="eyebrow">KAZA KIRIM MASASI</p>
            <h1 class="inv-title">Gizli Dosyalar</h1>
            <p class="inv-lede">Arşivde ${CASES.length} gerçek kaza dosyası var; masanda her an ${DESK} tanesi açık durur. Kapattığın her dosya <b>Kapanan Dosyalar</b> bölümüne kaldırılır ve yerine arşivden yenisi gelir. Başlıklar, görünen deliller ve şıklar her açılışta değişir: ezberle değil, delille çöz.</p>
          </div>
          <aside class="id-card" aria-label="Müfettiş kimliği">
            <span class="id-kicker">MÜFETTİŞ KİMLİĞİ</span>
            <span class="id-name">${esc(player())}</span>
            <span class="id-rank">${esc(r.name)}</span>
            <span class="id-points">${pts.toLocaleString('tr-TR')}<small>puan · ${solved}/${CASES.length} dosya kapandı</small></span>
            <span class="id-bar"><span style="width:${pct}%"></span></span>
            <span class="id-next">${r.next ? `Sonraki rütbe: ${esc(r.next[1])} (${r.next[0].toLocaleString('tr-TR')} puan)` : 'En yüksek rütbedesin.'}</span>
          </aside>
        </header>
        <button type="button" class="daily ${dailyDone ? 'done' : ''}" id="inv-daily">
          <span class="daily-ico">${ICON.siren}</span>
          <span class="daily-copy"><b>Günün acil dosyası: DOSYA ${SES.no[daily.id]} · ${esc(SES.title[daily.id])}</b>
          <span>${dailyDone ? 'Bugünkü acil dosyayı kapattın. Yarın yeni bir dosya gelecek.' : 'Bugün doğru çözersen puanın 1,5 katı sayılır.'}</span></span>
          <span class="daily-cta">${dailyDone ? 'Yeniden aç' : 'Dosyayı aç'}</span>
        </button>
        <div class="memo" data-fast="0">
          <p class="memo-head">KURUL BAŞKANLIĞI · İÇ YAZIŞMA</p>
          <p class="memo-text" id="memo-text"></p>
        </div>
        <ol class="how">
          <li><b><span class="n">1</span> · Delilleri ve tanığı incele</b><span>Bütçe ${P.budget}. İlk kart ücretsiz, sonrakiler ${P.cost}'ar puan. Sorguda sınırlı sayıda soru sorabilirsin. Takılırsan kıdemli müfettişe danış (−${P.hint}).</span></li>
          <li><b><span class="n">2</span> · Sebebi savun</b><span>Asıl sebep +${P.cause}, doğru dayanak delil +${P.cite}. Altı faktörden gerçek üçünü seç: doğru +${P.factor}, yanlış −${P.factorBad}.</span></li>
          <li><b><span class="n">3</span> · Zinciri kur, kazayı tanı</b><span>Doğru yerdeki her olay +${P.chain}, kimlik +${P.ident}. Her dosyaya rastgele bir koşul gelir: kısıtlı bütçe, basın baskısı, kayıp evrak…</span></li>
        </ol>
        <div class="hub-tabs" role="tablist" aria-label="Dosya bölümleri">
          <button type="button" role="tab" class="hub-tab" id="tab-open" data-tab="open" aria-controls="panel-open" aria-selected="${TAB === 'open'}">Açık Dosyalar <span class="tab-count">${desk.length}</span></button>
          <button type="button" role="tab" class="hub-tab" id="tab-closed" data-tab="closed" aria-controls="panel-closed" aria-selected="${TAB === 'closed'}">Kapanan Dosyalar <span class="tab-count">${solved}</span></button>
        </div>
        <section class="hub-panel" id="panel-open" role="tabpanel" aria-labelledby="tab-open" ${TAB === 'open' ? '' : 'hidden'}>
          ${desk.length ? `
          <p class="panel-note">Masanda <b>${desk.length}</b> açık dosya var${archive ? `; arşivde <b>${archive}</b> dosya daha sırasını bekliyor` : '; arşivde bekleyen dosya kalmadı'}. Bir raporu yayımladığında dosya buradan kalkar ve yerine yenisi gelir.</p>
          <div class="folders">${desk.map(id => folderHtml(caseById(id), st)).join('')}</div>
          <div class="hub-actions">
            <button type="button" class="btn btn-ghost random-btn" id="inv-random">Rastgele açık dosya</button>
            <button type="button" class="btn btn-ghost" id="inv-shuffle">Masayı yenile: başka dosyalar getir</button>
          </div>` : `
          <div class="desk-empty">
            <span class="stamp ok">ARŞİV TAMAM</span>
            <p>Masada açık dosya kalmadı: ${CASES.length} dosyanın hepsini kapattın. Kapanan Dosyalar'dan istediğini yeni şıklarla yeniden açıp rekorunu geliştirebilirsin.</p>
            <button type="button" class="btn btn-primary" id="inv-goclosed">Kapanan Dosyalar'a git</button>
          </div>`}
        </section>
        <section class="hub-panel" id="panel-closed" role="tabpanel" aria-labelledby="tab-closed" ${TAB === 'closed' ? '' : 'hidden'}>
          ${solved ? `
          <p class="panel-note">Kapattığın <b>${solved}</b> dosya burada, son kapanandan başlayarak. Herhangi birini yeni şıklarla yeniden açabilirsin; daha yüksek puan alırsan rekorun güncellenir.</p>
          <div class="closed-list">${byDate.map(id => closedHtml(caseById(id), st)).join('')}</div>` : `
          <p class="panel-note">Henüz kapanan dosya yok. Bir dosyanın raporunu yayımladığında dosya bu bölüme taşınır ve gerçek adıyla burada durur.</p>`}
        </section>
        <section class="badges">
          <h3>Rozetler · ${st.badges.length}/${Object.keys(BADGES).length}</h3>
          <div class="badge-list">${Object.keys(BADGES).map(k => `<div class="badge ${st.badges.includes(k) ? 'earned' : ''}"><span class="badge-ico">${BADGES[k][2]}</span><span><b>${esc(BADGES[k][0])}</b><small>${esc(BADGES[k][1])}</small></span></div>`).join('')}</div>
        </section>
        <p class="sync-note" id="inv-sync" data-status="${store.status}">${esc(store.note())}</p>
      </div>`;
    $$('.folder').forEach(b => b.addEventListener('click', () => { Snd.flip(); openCase(b.dataset.id); }));
    $$('.ci-open').forEach(b => b.addEventListener('click', () => { Snd.flip(); openCase(b.dataset.id); }));
    $('#inv-daily').addEventListener('click', () => { Snd.flip(); openCase(SES.daily); });
    const setTab = t => {
      TAB = t;
      $$('.hub-tab').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === t)));
      $('#panel-open').hidden = t !== 'open';
      $('#panel-closed').hidden = t !== 'closed';
      Snd.flip();
    };
    $$('.hub-tab').forEach(b => b.addEventListener('click', () => setTab(b.dataset.tab)));
    $$('.hub-tab').forEach(b => b.addEventListener('keydown', e => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      const t = TAB === 'open' ? 'closed' : 'open';
      setTab(t);
      $('#tab-' + t).focus();
    }));
    const go = $('#inv-goclosed');
    if (go) go.addEventListener('click', () => setTab('closed'));
    const rnd = $('#inv-random');
    if (rnd) rnd.addEventListener('click', () => openCase(pick(desk)));
    const shf = $('#inv-shuffle');
    if (shf) shf.addEventListener('click', () => {
      const s = load();
      const old = s.desk.slice();
      s.desk = [];
      s.fresh = [];
      syncDesk(s);
      // Mümkünse masadakilerin tamamen yenilenmesini sağla
      if (archive >= DESK) {
        const pool = shuffle(CASES.map(c => c.id).filter(id => !s.closed[id] && !old.includes(id)));
        s.desk = pool.slice(0, DESK);
      }
      save(s);
      newSession();
      Snd.draw();
      renderHub();
    });
    const memo = st.intro
      ? `KİME: ${player()}\nDURUM: Masada ${desk.length} açık dosya${archive ? `, arşivde ${archive} dosya daha` : ''}; ${solved} dosya kapandı. Başlıkları ve sırayı yeniden karıştırdım. ${desk.length ? 'Kolay gelsin.' : 'Rekorlarınızı geliştirmek için kapanan dosyaları yeniden açabilirsiniz.'}\n— Kurul Başkanı`
      : `KİME: ${player()}\nKONU: Gizli kaza dosyaları\n\nMasanıza ${DESK} dosya bıraktım; arşivde ${CASES.length - DESK} dosya daha var. Bir dosyayı kapattığınızda onu Kapanan Dosyalar bölümüne kaldıracağım ve yerine arşivden yenisini getireceğim. Uyarayım: bu dosyalarda kolay cevap yok. Her şıkta bir gerçek payı var; asıl sebebi katkı faktörlerinden ayırmanız, sonucunuzu da bir delile dayandırmanız gerekecek. Dosyayı kapattığınızda, o gün gerçekte ne olduğunu baştan sona anlatacağım.\n— Kurul Başkanı`;
    typeText($('#memo-text'), memo, st.intro ? 0 : 14);
    if (!st.intro) { st.intro = true; save(st); }
    $('.memo').addEventListener('click', e => { e.currentTarget.dataset.fast = '1'; });
  }

  function folderHtml(cs, st) {
    const daily = SES.daily === cs.id, fresh = st.fresh.includes(cs.id);
    return `<button type="button" class="folder ${daily ? 'is-daily' : ''} ${fresh ? 'is-new' : ''}" data-id="${cs.id}">
      <span class="folder-tab">DOSYA ${SES.no[cs.id]}${daily ? ' · ACİL' : ''}</span>
      ${fresh ? '<span class="folder-new">YENİ</span>' : ''}
      <span class="folder-body">
        <span class="folder-era">${esc(cs.era)} · ${esc(cs.phase)}</span>
        <span class="folder-title">${esc(SES.title[cs.id])}</span>
        <span class="folder-meta">${esc(cs.aircraft)}</span><span class="stamp small">GİZLİ</span>
      </span>
    </button>`;
  }

  function closedHtml(cs, st) {
    const c = st.closed[cs.id] || {}, best = st.best[cs.id];
    const stamp = c.ok === false ? '<span class="stamp small">KAPANDI</span>' : '<span class="stamp small ok">ÇÖZÜLDÜ</span>';
    const when = [fmtDay(c.d) && `Kapanış: ${fmtDay(c.d)}`, (c.n || 1) > 1 && `${c.n} kez açıldı`].filter(Boolean).join(' · ');
    return `<article class="closed-item ${cs.outcome}">
      <div class="ci-main">
        <span class="ci-era">${esc(cs.era)} · ${esc(cs.phase)}</span>
        <b class="ci-name">${esc(cs.reveal.name)}</b>
        <span class="ci-when">${esc(cs.reveal.when)}</span>
        ${c.ok === false ? '<span class="ci-warn">Asıl sebep bulunamamıştı: yeniden açıp dene.</span>' : ''}
      </div>
      <div class="ci-side">
        ${stamp}
        <span class="ci-score">${best != null ? `En iyi <b>${best}</b> puan` : ''}</span>
        ${when ? `<span class="ci-date">${esc(when)}</span>` : ''}
        <button type="button" class="btn btn-ghost btn-sm ci-open" data-id="${cs.id}">Yeni şıklarla aç</button>
      </div>
    </article>`;
  }

  /* ---------- Tek dosya ---------- */
  let C = null;

  function derange(n) {
    let a;
    do { a = shuffle(range(n)); } while (n > 1 && a.every((v, i) => v === i));
    return a;
  }

  // Havuzdan bu açılışa özel bir dosya örneği kur.
  function buildInstance(cs, forceMod) {
    const mod = MODS.find(m => m.id === forceMod) || pickMod();
    const keys = cs.key.slice();
    const others = shuffle(range(cs.clues.length).filter(i => !keys.includes(i)));
    let show = cs.clues.length >= 6 ? cs.clues.length - 1 : cs.clues.length;
    let lost = null;
    if (mod.id === 'kayip') { show -= 1; }
    show = Math.max(keys.length + 2, show);
    const visible = keys.concat(others.slice(0, show - keys.length));
    if (mod.id === 'kayip') lost = others[show - keys.length] != null ? others[show - keys.length] : null;
    const wrongC = shuffle(range(cs.cause.length).filter(i => i !== 0)).slice(0, 3);
    const trueF = shuffle(range(cs.factors.length).filter(i => cs.factors[i][1])).slice(0, 3);
    const falseF = shuffle(range(cs.factors.length).filter(i => !cs.factors[i][1])).slice(0, 3);
    const wrongI = shuffle(range(cs.ident.length).filter(i => i !== 0)).slice(0, 3);
    const cards = shuffle(visible.map(String).concat(cs.interview ? ['q'] : []).concat(lost != null ? ['x'] : []));
    return {
      cs, mod, title: (SES && SES.title[cs.id]) || cs.title, no: (SES && SES.no[cs.id]) || '00',
      daily: SES && SES.daily === cs.id, cards, visible,
      opened: [], budget: mod.id === 'butce' ? 30 : P.budget, cause: null, cite: null, factors: [], chain: [], ident: null,
      hints: 0, struck: null, keyShown: false, done: false,
      asked: [], askMax: mod.id === 'tanik' ? 3 : 2, qOpened: false,
      causeOrder: shuffle([0].concat(wrongC)), factorOrder: shuffle(trueF.concat(falseF)),
      identOrder: shuffle([0].concat(wrongI)), pool: derange(cs.chain.length),
      left: mod.time || 0, timeUp: false
    };
  }

  function openCase(id, forceMod) {
    clearJobs();
    if (!SES) newSession();
    const cs = caseById(id);
    if (!cs) { renderHub(); return; }
    const st0 = load();
    if (st0.fresh.includes(id)) { st0.fresh = st0.fresh.filter(x => x !== id); save(st0); }
    C = buildInstance(cs, forceMod);
    root().innerHTML = `
      <div class="case">
        <div class="case-bar">
          <button type="button" class="btn btn-ghost btn-sm" id="inv-back">← Dosyalar</button>
          <span class="case-code">DOSYA ${C.no} · ${esc(cs.era).toLocaleUpperCase('tr')}${C.daily ? ' · ACİL' : ''}</span>
          ${C.mod.time ? `<span class="press" id="inv-press">${ICON.clock}<b>${fmtTime(C.left)}</b></span>` : ''}
          <span class="budget" id="inv-budget">BÜTÇE <b>${C.budget}</b></span>
        </div>
        <article class="dossier">
          <span class="stamp">GİZLİ</span>
          <div class="mod-note mod-${C.mod.id}" id="mod-note"><span>DOSYA KOŞULU</span><b>${esc(C.mod.name)}</b><small>${esc(C.mod.desc)}${C.daily ? ' Bugünün acil dosyası: doğru çözersen puan ×1,5.' : ''}</small></div>
          <p class="dossier-kicker">OLAY DOSYASI</p>
          <h2>${esc(C.title)}</h2>
          <dl class="dossier-facts">
            <div><dt>Dönem</dt><dd>${esc(cs.era)}</dd></div>
            <div><dt>Uçak</dt><dd>${esc(cs.aircraft)}</dd></div>
            <div><dt>Uçuş evresi</dt><dd>${esc(cs.phase)}</dd></div>
          </dl>
          <div class="narrator">
            <span class="narrator-label">Anlatıcı</span>
            <p class="story-text">${esc(cs.prologue)}</p>
          </div>
        </article>
        <section class="board">
          <div class="board-head">
            <h3>Delil Panosu</h3>
            <p>İlk kart ücretsiz; sonrakilerin her biri ${P.cost} puan. Deliller sebebi doğrudan söylemez: ham veriyi oku, çelişkileri yakala. Açılan dökümü hızlandırmak için üzerine dokun.</p>
          </div>
          <div class="evidence" id="inv-evidence">${C.cards.map(cardHtml).join('')}</div>
          <div class="hints" id="inv-hints">
            <span class="hints-label">${ICON.lamp} Kıdemli müfettişe danış</span>
            <button type="button" class="btn btn-ghost btn-sm" id="hint-strike">Bir yanlış sebebi ele (−${P.hint})</button>
            <button type="button" class="btn btn-ghost btn-sm" id="hint-key">Kilit delili göster (−${P.hint})</button>
            <p class="hint-note" id="hint-note" aria-live="polite"></p>
          </div>
        </section>
        <section class="verdict panel" id="inv-verdict"></section>
        <section id="inv-report"></section>
      </div>`;
    $('#inv-back').addEventListener('click', renderHub);
    $$('.ev[data-i]').forEach(b => b.addEventListener('click', () => openCard(b.dataset.i)));
    $('#hint-strike').addEventListener('click', hintStrike);
    $('#hint-key').addEventListener('click', hintKey);
    renderVerdict();
    Snd.draw();
    if (C.mod.time) startPress();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function startPress() {
    const el = $('#inv-press');
    ticker = setInterval(() => {
      if (!C || C.done) { clearInterval(ticker); return; }
      C.left = Math.max(0, C.left - 1);
      el.querySelector('b').textContent = fmtTime(C.left);
      el.classList.toggle('warn', C.left <= 60);
      if (C.left <= 10 && C.left > 0) Snd.tick();
      if (C.left === 0) {
        clearInterval(ticker);
        C.timeUp = true;
        el.classList.add('over');
        $('#mod-note small').textContent = 'Basın beklemekten vazgeçti; süre bonusu kaçtı. Dosyayı yine de kapatabilirsin.';
      }
    }, 1000);
  }

  function costLabel() {
    if (C.done) return ['Arşivden ücretsiz', true];
    return C.opened.length === 0 ? ['Ücretsiz', true] : [`−${P.cost} puan`, false];
  }
  function cardHtml(id) {
    if (id === 'x') return `<div class="ev lost"><span class="ev-ico">${ICON.belge}</span><span class="ev-kind">KAYIP EVRAK</span><span class="ev-title">Bu dosya arşivde bulunamadı</span><span class="ev-cost">Erişilemez</span></div>`;
    const [lbl, free] = costLabel();
    if (id === 'q') {
      const iv = C.cs.interview;
      return `<button type="button" class="ev ev-q" data-i="q"><span class="ev-ico">${ICON.sorgu}</span><span class="ev-kind">SORGU · ${C.askMax} soru hakkı</span><span class="ev-title">${esc(iv.who)}</span><span class="ev-cost ${free ? 'free' : ''}">${lbl}</span></button>`;
    }
    const cl = C.cs.clues[+id], k = KINDS[cl.k] || ['DELİL', ''];
    return `<button type="button" class="ev" data-i="${id}"><span class="ev-ico">${ICON[cl.k] || ICON.belge}</span><span class="ev-kind">${k[0]} · ${esc(k[1])}</span><span class="ev-title">${esc(cl.t)}</span><span class="ev-cost ${free ? 'free' : ''}">${lbl}</span></button>`;
  }
  function refreshBudget() {
    const [lbl, free] = costLabel();
    $$('.ev[data-i] .ev-cost').forEach(e => { e.textContent = lbl; e.classList.toggle('free', free); });
    const b = $('#inv-budget'), v = Math.max(0, C.budget - C.hints * P.hint);
    b.querySelector('b').textContent = v;
    b.classList.toggle('low', v <= 20);
  }

  function openCard(id) {
    if (!C) return;
    const isQ = id === 'q';
    if (isQ ? C.qOpened : C.opened.includes(+id)) return;
    const cost = C.done || (C.opened.length === 0 && !C.qOpened) ? 0 : P.cost;
    if (!C.done && cost > C.budget) {
      $('#hint-note').textContent = 'Bütçen bu kartı açmaya yetmiyor. Elindekilerle karar vermelisin.';
      return;
    }
    C.budget -= cost;
    let art;
    if (isQ) { C.qOpened = true; art = buildInterview(); }
    else { C.opened.push(+id); art = buildClue(C.cs.clues[+id], +id); }
    $(`.ev[data-i="${id}"]`).replaceWith(art);
    Snd.flip();
    refreshBudget();
    if (!C.done) { renderCite(); updateVerdict(); }
  }

  function decode(body, label, then) {
    if (reduce()) { then(); return; }
    body.innerHTML = `<div class="decode">${esc(label)}<div class="decode-bar"><span></span></div></div>`;
    requestAnimationFrame(() => requestAnimationFrame(() => { const s = body.querySelector('.decode-bar span'); if (s) s.style.width = '100%'; }));
    later(() => { if (body.isConnected) { body.innerHTML = ''; then(); } }, 1000);
  }

  function buildClue(cl, i) {
    const k = KINDS[cl.k] || ['DELİL', ''];
    const art = document.createElement('article');
    art.className = 'ev-open' + (C.keyShown && C.cs.key[0] === i ? ' key-hint' : '');
    art.dataset.fast = '0';
    art.dataset.i = i;
    const note = cl.l ? 'Kamuya açık kayıtlardan çeviri, kısaltılmış · isimler karartıldı' : cl.v ? 'Şematik çizim' : '';
    art.innerHTML = `<header><span class="ev-kind">${k[0]}</span><h4>${esc(cl.t)}</h4>${note ? `<span class="note">${esc(note)}</span>` : ''}</header><div class="ev-body"></div>`;
    art.addEventListener('click', () => { art.dataset.fast = '1'; });
    const body = art.querySelector('.ev-body');
    if (cl.l) {
      decode(body, 'Kara kutu verisi çözümleniyor…', () => {
        const tx = document.createElement('div');
        tx.className = 'tx';
        body.appendChild(tx);
        let n = 0;
        const next = () => {
          if (n >= cl.l.length) return;
          const [who, say] = cl.l[n++];
          const row = document.createElement('div');
          row.className = 'tx-row' + (who ? '' : ' narr');
          row.innerHTML = `<span class="tx-who">${esc(who)}</span><span class="tx-say"></span>`;
          tx.appendChild(row);
          typeText(row.querySelector('.tx-say'), who ? say : `[${say}]`, who ? 24 : 12, () => later(next, art.dataset.fast === '1' ? 0 : 360));
        };
        next();
      });
    } else if (cl.v) {
      decode(body, 'Uçuş verisi çözümleniyor…', () => {
        const p = document.createElement('p');
        p.className = 'ev-text';
        body.appendChild(p);
        body.insertAdjacentHTML('beforeend', V.render(cl.v));
        typeText(p, cl.x, 10);
      });
    } else {
      const p = document.createElement('p');
      p.className = 'ev-text';
      body.appendChild(p);
      later(() => typeText(p, cl.x, 11), 30);
    }
    return art;
  }

  // Sorgu: tanığa sınırlı sayıda soru sorulur; cevaplar daktiloyla yazılır.
  function buildInterview() {
    const iv = C.cs.interview;
    const art = document.createElement('article');
    art.className = 'ev-open interview';
    art.dataset.fast = '0';
    art.dataset.i = 'q';
    art.innerHTML = `<header><span class="ev-kind">SORGU</span><h4>${esc(iv.who)}</h4><span class="note">Canlandırma · belgelenmiş bulgulara dayanır</span></header>
      <p class="iv-intro">${esc(iv.intro)}</p>
      <div class="iv-chat" id="iv-chat"></div>
      <p class="iv-left" id="iv-left"></p>
      <div class="iv-qs" id="iv-qs">${iv.qs.map((q, i) => `<button type="button" class="chip-ev iv-q" data-q="${i}">${esc(q[0])}</button>`).join('')}</div>`;
    art.addEventListener('click', e => { if (!e.target.closest('.iv-q')) art.dataset.fast = '1'; });
    later(() => {
      $$('.iv-q', art).forEach(b => b.addEventListener('click', () => ask(+b.dataset.q, art)));
      refreshAsk(art);
    }, 0);
    return art;
  }
  function refreshAsk(art) {
    const left = C.askMax - C.asked.length;
    const max = C.done ? C.cs.interview.qs.length : C.askMax;
    $('#iv-left', art).textContent = C.done ? 'Dosya kapandı; kalan soruları da sorabilirsin.' : left > 0 ? `Tanığın sabrı: ${left} soru daha.` : 'Tanık yoruldu ve konuşmayı kesti.';
    $$('.iv-q', art).forEach(b => { b.disabled = C.asked.includes(+b.dataset.q) || C.asked.length >= max; });
  }
  function ask(i, art) {
    const max = C.done ? C.cs.interview.qs.length : C.askMax;
    if (C.asked.includes(i) || C.asked.length >= max) return;
    C.asked.push(i);
    art.dataset.fast = '0';
    const [q, a] = C.cs.interview.qs[i];
    const chat = $('#iv-chat', art);
    chat.insertAdjacentHTML('beforeend', `<div class="iv-row me"><span class="tx-who">MÜFETTİŞ</span><span class="tx-say">${esc(q)}</span></div>`);
    const row = document.createElement('div');
    row.className = 'iv-row them';
    row.innerHTML = `<span class="tx-who">${esc(C.cs.interview.who.toLocaleUpperCase('tr'))}</span><span class="tx-say"></span>`;
    chat.appendChild(row);
    Snd.key();
    refreshAsk(art);
    later(() => typeText(row.querySelector('.tx-say'), a, 18), 350);
  }

  /* ---------- İpuçları ---------- */
  function hintStrike() {
    if (!C || C.done || C.struck != null) return;
    C.struck = pick(C.causeOrder.filter(i => i !== 0));
    C.hints++;
    if (C.cause === C.struck) C.cause = null;
    $('#hint-strike').disabled = true;
    $('#hint-note').textContent = 'Kıdemli müfettiş: "Şu şıkkı unut, kanıtlar onu desteklemiyor."';
    Snd.flip();
    refreshBudget();
    updateVerdict();
  }
  function hintKey() {
    if (!C || C.done || C.keyShown) return;
    C.keyShown = true;
    C.hints++;
    const k = C.cs.key[0];
    const el = $(`.ev[data-i="${k}"], .ev-open[data-i="${k}"]`);
    if (el) { el.classList.add('key-hint'); el.scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth', block: 'center' }); }
    $('#hint-key').disabled = true;
    $('#hint-note').textContent = `Kıdemli müfettiş: "${C.cs.clues[k].t} dosyasına iyi bak. Cevap orada."`;
    Snd.flip();
    refreshBudget();
  }

  /* ---------- Rapor formu ---------- */
  function renderVerdict() {
    const cs = C.cs;
    $('#inv-verdict').innerHTML = `
      <h3>Müfettiş Raporu</h3>
      <div class="step"><p class="step-n">1 · Asıl sebep <span>Kazayı başlatan ve sonucu belirleyen etken. Diğer şıkların çoğu da kazada rol oynamış olabilir. +${P.cause}</span></p>
        <div class="opts one" id="v-cause">${C.causeOrder.map(i => `<button type="button" class="opt" data-i="${i}">${esc(cs.cause[i][0])}</button>`).join('')}</div></div>
      <div class="step"><p class="step-n">2 · Dayanak delil <span>Bu sonuca hangi delil götürdü? Yalnızca açtığın delillerden seçebilirsin; sorgu kanıt sayılmaz. +${P.cite}</span></p>
        <div class="chain-pool" id="v-cite"></div></div>
      <div class="step"><p class="step-n">3 · Katkıda bulunan faktörler <span>Tam olarak üç tane seç. Doğru +${P.factor}, yanlış −${P.factorBad}.</span></p>
        <div class="opts" id="v-factors">${C.factorOrder.map(i => `<button type="button" class="opt" data-i="${i}" aria-pressed="false">${esc(cs.factors[i][0])}</button>`).join('')}</div></div>
      <div class="step"><p class="step-n">4 · Olay zinciri <span>Olayları gerçekleşme sırasına göre dokunarak diz; yanlış yerleştirdiğine dokunup geri al. Doğru yerdeki her olay +${P.chain}.</span></p>
        <ol class="chain-slots" id="v-slots"></ol>
        <div class="chain-pool" id="v-pool"></div></div>
      <div class="step"><p class="step-n">5 · Bu hangi kaza? <span>İsteğe bağlı. Şıkların hepsi benzer kazalar. +${P.ident}</span></p>
        <div class="opts" id="v-ident">${C.identOrder.map(i => `<button type="button" class="opt" data-i="${i}">${esc(cs.ident[i])}</button>`).join('')}<button type="button" class="opt skip" data-i="-1">Emin değilim, tahmin etmeyeceğim</button></div></div>
      <div class="verdict-actions"><p id="v-hint" aria-live="polite"></p><button type="button" class="btn btn-primary" id="v-publish" disabled>Raporu İmzala ve Yayımla</button></div>`;
    $$('#v-cause .opt').forEach(b => b.addEventListener('click', () => { if (C.done || +b.dataset.i === C.struck) return; C.cause = +b.dataset.i; Snd.key(); updateVerdict(); }));
    $$('#v-factors .opt').forEach(b => b.addEventListener('click', () => {
      if (C.done) return;
      const i = +b.dataset.i, at = C.factors.indexOf(i);
      if (at >= 0) C.factors.splice(at, 1);
      else if (C.factors.length < 3) C.factors.push(i);
      else { $('#v-hint').textContent = 'En fazla üç faktör seçebilirsin; önce birini bırak.'; return; }
      Snd.key();
      updateVerdict();
    }));
    $$('#v-ident .opt').forEach(b => b.addEventListener('click', () => { if (C.done) return; C.ident = +b.dataset.i; Snd.key(); updateVerdict(); }));
    $('#v-publish').addEventListener('click', publish);
    renderCite();
    renderChain();
    updateVerdict();
  }

  function renderCite() {
    const box = $('#v-cite');
    if (!box) return;
    if (!C.opened.length) { box.innerHTML = '<p class="muted-note">Henüz kanıt niteliğinde bir delil açmadın.</p>'; return; }
    box.innerHTML = C.opened.slice().sort((a, b) => a - b).map(i => {
      const cl = C.cs.clues[i], k = KINDS[cl.k] || ['DELİL'];
      return `<button type="button" class="chip-ev cite ${C.cite === i ? 'sel' : ''}" data-i="${i}"><b>${k[0]}</b> ${esc(cl.t)}</button>`;
    }).join('');
    $$('#v-cite .chip-ev').forEach(b => b.addEventListener('click', () => { if (C.done) return; C.cite = +b.dataset.i; Snd.key(); renderCite(); updateVerdict(); }));
  }

  function renderChain() {
    const cs = C.cs, n = cs.chain.length;
    $('#v-slots').innerHTML = range(n).map(p => {
      const ev = C.chain[p];
      return ev == null
        ? `<li class="slot"><span class="sn">${p + 1}</span><span>—</span></li>`
        : `<li class="slot filled" data-p="${p}" role="button" tabindex="0" aria-label="${p + 1}. sıradaki olayı geri al: ${esc(cs.chain[ev])}"><span class="sn">${p + 1}</span><span>${esc(cs.chain[ev])}</span></li>`;
    }).join('');
    $('#v-pool').innerHTML = C.pool.filter(i => !C.chain.includes(i)).map(i => `<button type="button" class="chip-ev" data-i="${i}">${esc(cs.chain[i])}</button>`).join('');
    $$('#v-pool .chip-ev').forEach(b => b.addEventListener('click', () => { if (C.done) return; C.chain.push(+b.dataset.i); Snd.key(); renderChain(); updateVerdict(); }));
    $$('#v-slots .slot.filled').forEach(s => {
      const undo = () => { if (C.done) return; C.chain.splice(+s.dataset.p, 1); renderChain(); updateVerdict(); };
      s.addEventListener('click', undo);
      s.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); undo(); } });
    });
  }

  function updateVerdict() {
    if (!C || C.done) return;
    $$('#v-cause .opt').forEach(b => {
      const i = +b.dataset.i;
      b.classList.toggle('sel', i === C.cause);
      b.classList.toggle('struck', i === C.struck);
      b.disabled = i === C.struck;
    });
    $$('#v-factors .opt').forEach(b => { const on = C.factors.includes(+b.dataset.i); b.classList.toggle('sel', on); b.setAttribute('aria-pressed', String(on)); });
    $$('#v-ident .opt').forEach(b => b.classList.toggle('sel', +b.dataset.i === C.ident));
    const n = C.cs.chain.length;
    let hint = '', ready = false;
    if (!C.opened.length) hint = 'Rapor yazmadan önce en az bir delil incele.';
    else if (C.cause == null) hint = 'Asıl sebebi seç.';
    else if (C.cite == null) hint = 'Sonucunu bir delile dayandır.';
    else if (C.factors.length !== 3) hint = `Üç katkı faktörü seç (${C.factors.length}/3).`;
    else if (C.chain.length < n) hint = `Olay zincirini tamamla (${C.chain.length}/${n}).`;
    else { ready = true; hint = C.ident == null ? 'Rapor hazır. İstersen kazayı tanımaya çalış.' : 'Rapor hazır. İmzala ve yayımla.'; }
    $('#v-hint').textContent = hint;
    $('#v-publish').disabled = !ready;
  }

  /* ---------- Yayımla ---------- */
  function publish() {
    if (!C || C.done) return;
    const cs = C.cs, n = cs.chain.length;
    C.done = true;
    clearInterval(ticker);
    const causeOk = C.cause === 0;
    const citeOk = causeOk && cs.key.includes(C.cite);
    const fGood = C.factors.filter(i => cs.factors[i][1]).length, fBad = C.factors.length - fGood;
    const hits = C.chain.filter((e, p) => e === p).length;
    const identOk = C.ident === 0;
    const modOk = causeOk && C.mod.bonus && !(C.mod.id === 'basin' && C.timeUp);
    const parts = {
      budget: C.budget, cause: causeOk ? P.cause : 0, cite: citeOk ? P.cite : 0,
      factors: Math.max(0, fGood * P.factor - fBad * P.factorBad), chain: hits * P.chain,
      ident: identOk ? P.ident : 0, hints: C.hints * P.hint, mod: modOk ? C.mod.bonus : 0
    };
    let score = Math.max(0, parts.budget + parts.cause + parts.cite + parts.factors + parts.chain + parts.ident + parts.mod - parts.hints);
    const dailyOk = C.daily && causeOk;
    if (dailyOk) { parts.daily = Math.round(score * .5); score += parts.daily; }
    const st = load(), rankBefore = rankOf(total(st)).name;
    const prev = st.best[cs.id], newBest = prev == null || score > prev;
    if (newBest) st.best[cs.id] = score;
    if (dailyOk) st.daily = todayKey();
    // Dosyayı Kapanan Dosyalar'a taşı ve masaya arşivden yenisini getir.
    const wasClosed = !!st.closed[cs.id], pc = st.closed[cs.id] || {};
    st.closed[cs.id] = { d: todayKey(), ok: !!(pc.ok || causeOk), n: (pc.n || 0) + 1 };
    const arrived = syncDesk(st);
    st.fresh = Array.from(new Set(st.fresh.concat(arrived)));
    const earned = [];
    const give = k => { if (!st.badges.includes(k)) { st.badges.push(k); earned.push(k); } };
    if (citeOk && C.opened.length + (C.qOpened ? 1 : 0) <= 3) give('kartal');
    if (citeOk) give('kanit');
    if (fGood === 3) give('katman');
    if (hits === n) give('kronolog');
    if (identOk) give('hafiza');
    if (C.qOpened && C.asked.length && causeOk) give('sorgu');
    if (causeOk && C.hints === 0) give('yalniz');
    if (C.mod.id === 'basin' && modOk) give('saat');
    if (C.mod.id === 'butce' && causeOk) give('tasarruf');
    if (dailyOk) give('acil');
    if (citeOk && fGood === 3 && hits === n && identOk && C.hints === 0) give('kusursuz');
    if (cs.outcome === 'survived' && causeOk) give('mutlu');
    const solved = closedIds(st).length;
    if (solved >= 5) give('seri');
    if (solved >= CASES.length) give('arsiv');
    save(st);
    const rankAfter = rankOf(total(st)).name;

    lockVerdict();
    $('.dossier .stamp').outerHTML = '<span class="stamp ok">KAPANDI</span>';
    $('#inv-hints').hidden = true;
    refreshBudget();
    const ivArt = $('.ev-open.interview');
    if (ivArt) refreshAsk(ivArt);
    Snd.stamp();
    if (causeOk) Snd.good();
    if (rankAfter !== rankBefore) Snd.promo();
    renderReport({ cs, parts, score, causeOk, citeOk, fGood, fBad, hits, n, identOk, newBest, prev, earned, rankAfter, promoted: rankAfter !== rankBefore, modOk, dailyOk, wasClosed, arrived: arrived[0] || null });
  }

  function lockVerdict() {
    const cs = C.cs;
    $$('#v-cause .opt').forEach(b => { const i = +b.dataset.i; b.disabled = true; b.classList.remove('sel'); if (i === 0) b.classList.add('right'); else if (i === C.cause) b.classList.add('wrong'); });
    $$('#v-factors .opt').forEach(b => { const i = +b.dataset.i, ok = cs.factors[i][1], mine = C.factors.includes(i); b.disabled = true; b.classList.remove('sel'); if (ok) b.classList.add('right'); if (mine && !ok) b.classList.add('wrong'); if (mine) b.classList.add('mine'); });
    $$('#v-cite .chip-ev').forEach(b => { const i = +b.dataset.i; b.disabled = true; if (cs.key.includes(i)) b.classList.add('right'); else if (i === C.cite) b.classList.add('wrong'); });
    $$('#v-ident .opt').forEach(b => { const i = +b.dataset.i; b.disabled = true; b.classList.remove('sel'); if (i === 0) b.classList.add('right'); else if (i === C.ident && i !== -1) b.classList.add('wrong'); });
    $$('#v-slots .slot').forEach((s, p) => { s.classList.add(C.chain[p] === p ? 'right' : 'wrong'); s.removeAttribute('role'); s.removeAttribute('tabindex'); });
    $('#v-pool').innerHTML = '';
    $('.verdict-actions').hidden = true;
  }

  /* ---------- Nihai rapor: bulgular + hikâye ---------- */
  function renderReport(R) {
    const cs = R.cs, rv = cs.reveal;
    const cell = (lbl, val, sub, ok) => `<div class="score-cell"><span>${lbl}</span><b>${val}</b>${sub ? `<em class="${ok == null ? '' : ok ? 'ok' : 'no'}">${sub}</em>` : ''}</div>`;
    const identSub = C.ident === -1 || C.ident == null ? 'tahmin yok' : R.identOk ? 'doğru tahmin' : 'yanlış tahmin';
    const nextCase = (() => { const d = deskOrder(load()); return d.length ? caseById(d[0]) : null; })();
    const deskNote = R.wasClosed
      ? 'Kapanan Dosyalar\'daki kaydın güncellendi.'
      : `Bu dosya masandan kalktı ve <b>Kapanan Dosyalar</b> bölümüne taşındı. ${R.arrived ? `Arşivden masana yeni bir dosya geldi: <b>DOSYA ${SES.no[R.arrived]} · ${esc(SES.title[R.arrived])}</b>.` : 'Arşivde bekleyen yeni dosya kalmadı.'}`;
    const keyNames = cs.key.map(k => cs.clues[k].t).join(' · ');
    const mark = ok => `<span class="mk ${ok ? 'ok' : 'no'}">${ok ? '✓' : '✗'}</span>`;
    const modSub = !C.mod.bonus ? 'bonus yok' : R.modOk ? 'kazanıldı' : (C.mod.id === 'basin' && C.timeUp ? 'süre doldu' : 'sebep yanlış');
    $('#inv-report').innerHTML = `
      <article class="report" aria-labelledby="rep-title">
        <span class="stamp big-stamp ${R.causeOk ? 'ok' : ''}">DOSYA<br>KAPANDI</span>
        <p class="eyebrow">NİHAİ RAPOR · DOSYA ${C.no}</p>
        <h2 id="rep-title">${esc(rv.name)}</h2>
        <p class="report-when">${esc(rv.when)}</p>
        <p class="report-toll ${cs.outcome}">${esc(rv.toll)}</p>
        <div class="score-card">
          ${cell('Bütçe', '+' + R.parts.budget, `${C.opened.length + (C.qOpened ? 1 : 0)} kart açıldı`)}
          ${cell('Sebep', '+' + R.parts.cause, R.causeOk ? 'doğru' : 'yanlış', R.causeOk)}
          ${cell('Dayanak', '+' + R.parts.cite, R.citeOk ? 'kilit delil' : 'eşleşmedi', R.citeOk)}
          ${cell('Faktörler', '+' + R.parts.factors, `${R.fGood}/3 doğru`, R.fGood === 3)}
          ${cell('Zincir', '+' + R.parts.chain, `${R.hits}/${R.n} doğru yerde`, R.hits === R.n)}
          ${cell('Kimlik', '+' + R.parts.ident, identSub, C.ident === -1 || C.ident == null ? null : R.identOk)}
          ${C.mod.bonus ? cell(esc(C.mod.name), '+' + R.parts.mod, modSub, R.modOk) : ''}
          ${R.parts.hints ? cell('İpucu', '−' + R.parts.hints, `${C.hints} kez danışıldı`, false) : ''}
          ${R.parts.daily ? cell('Acil dosya', '+' + R.parts.daily, '×1,5', true) : ''}
          ${cell('Toplam', R.score, R.newBest ? (R.prev == null ? 'ilk kayıt' : 'yeni rekor!') : `rekor: ${R.prev}`)}
        </div>
        ${R.promoted ? `<p class="promo">TERFİ: ${esc(R.rankAfter)}</p>` : ''}
        ${R.earned.length ? `<div class="new-badges"><b>Yeni rozet</b>${R.earned.map(k => `<span class="nb">${BADGES[k][2]}${esc(BADGES[k][0])}</span>`).join('')}</div>` : ''}

        <section class="findings">
          <h3>Kurulun Bulguları</h3>
          <div class="finding">
            <p class="finding-q">Asıl sebep</p>
            <ul class="why-list">${C.causeOrder.map(i => `<li class="${i === 0 ? 'is-right' : ''} ${i === C.cause ? 'is-mine' : ''}">${mark(i === 0)}<div><b>${esc(cs.cause[i][0])}</b>${i === C.cause ? '<span class="mine-tag">senin cevabın</span>' : ''}<p>${esc(cs.cause[i][1])}</p></div></li>`).join('')}</ul>
          </div>
          <div class="finding">
            <p class="finding-q">Dayanak delil</p>
            <p class="finding-a">Kurulun dayandığı kilit deliller: <b>${esc(keyNames)}</b>. ${C.cite != null ? `Senin gösterdiğin: <b>${esc(cs.clues[C.cite].t)}</b>${R.citeOk ? ': doğru.' : R.causeOk ? ': bu delil tek başına sonucu kanıtlamıyor.' : ': sebep yanlış olduğu için puan alınamadı.'}` : ''}</p>
          </div>
          <div class="finding">
            <p class="finding-q">Katkıda bulunan faktörler</p>
            <ul class="why-list">${C.factorOrder.map(i => { const f = cs.factors[i], mine = C.factors.includes(i); return `<li class="${f[1] ? 'is-right' : ''} ${mine ? 'is-mine' : ''}">${mark(!!f[1])}<div><b>${esc(f[0])}</b>${mine ? '<span class="mine-tag">seçtin</span>' : ''}<p>${esc(f[2])}</p></div></li>`; }).join('')}</ul>
          </div>
          <div class="finding">
            <p class="finding-q">Gerçek olay zinciri</p>
            <ol class="chain-check">${cs.chain.map((e, p) => `<li class="${C.chain[p] === p ? 'ok' : 'no'}">${esc(e)}<span>${C.chain[p] === p ? '✓' : '✗'}</span></li>`).join('')}</ol>
          </div>
        </section>

        <section class="story" aria-label="Hikâyenin tamamı">
          <p class="story-kicker">${ICON.book} Hikâyenin tamamı</p>
          <div id="story-pages"></div>
          <div class="story-nav"><button type="button" class="btn btn-ghost" id="story-next"></button><button type="button" class="link-btn dark" id="story-all">Tamamını göster</button></div>
        </section>

        <div class="report-tail" id="report-tail" hidden>
          <div class="report-grid">
            <div>${V.render(rv.v)}</div>
            <div class="swiss-wrap">
              <h3>Savunma katmanlarındaki delikler</h3>
              ${V.render({ t: 'dia', n: 'swiss', labels: rv.swiss, cap: 'Tek bir hata değil, aynı anda hizalanan birçok açık: James Reason\'ın İsviçre peyniri modeli.' })}
            </div>
          </div>
          <div class="lesson"><b>Bu kazadan sonra ne değişti?</b><p>${esc(rv.lesson)}</p></div>
        </div>
        <p class="desk-note">${deskNote}</p>
        <div class="report-actions">
          ${nextCase ? `<button type="button" class="btn btn-primary" id="rep-next">Sonraki dosya: ${esc(SES.title[nextCase.id])}</button>` : ''}
          <button type="button" class="btn btn-ghost" id="rep-hub">Dosyalara dön</button>
          <button type="button" class="btn btn-ghost" id="rep-again">Bu dosyayı yeni şıklarla aç</button>
        </div>
      </article>`;
    let shown = 0;
    const chs = rv.chapters, pages = $('#story-pages'), nextBtn = $('#story-next');
    const showNext = quiet => {
      if (shown >= chs.length) return;
      const [title, text] = chs[shown];
      const cap = /^[A-Za-zÇĞİÖŞÜçğıöşü]/.test(text) ? ' dropcap' : '';
      pages.insertAdjacentHTML('beforeend', `<div class="chapter"><p class="chapter-n">Bölüm ${shown + 1} / ${chs.length}</p><h4>${esc(title)}</h4><p class="story-text${cap}">${esc(text)}</p></div>`);
      shown++;
      if (!quiet) Snd.page();
      if (shown < chs.length) nextBtn.textContent = `Sonraki bölüm: ${chs[shown][0]} →`;
      else { $('.story-nav').hidden = true; $('#report-tail').hidden = false; }
    };
    showNext(true);
    nextBtn.addEventListener('click', () => { showNext(); const last = pages.lastElementChild; if (last) last.scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth', block: 'start' }); });
    $('#story-all').addEventListener('click', () => { while (shown < chs.length) showNext(true); });
    if (nextCase) $('#rep-next').addEventListener('click', () => openCase(nextCase.id));
    $('#rep-hub').addEventListener('click', () => { if (!R.wasClosed) TAB = 'open'; renderHub(); });
    $('#rep-again').addEventListener('click', () => openCase(cs.id));
    later(() => $('#inv-report .report').scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth', block: 'start' }), 60);
  }

  /* ---------- Giriş ---------- */
  function enter() {
    newSession();
    TAB = 'open';
    if (window.KKGame && window.KKGame.show) window.KKGame.show('#screen-inv');
    renderHub();
  }
  const btn = $('#btn-inv');
  if (btn) btn.addEventListener('click', enter);
  // Kayıtlı ilerleme hesaptan gelince masayı tazele (açık bir dosyanın ortasında dokunma).
  store.on(ev => {
    const onHub = !$('#screen-inv').hidden && C === null && root().querySelector('.inv-hub');
    if (!onHub) return;
    if (ev.changed) renderHub();
    else { const n = $('#inv-sync'); if (n) { n.textContent = store.note(); n.dataset.status = store.status; } }
  });
  window.KKInv = { enter, openCase, renderHub, cases: CASES, get state() { return C; }, get session() { return SES; }, mods: MODS, build: buildInstance };
})();
