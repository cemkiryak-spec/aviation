/* Kara Kutu — ilerleme deposu.
   Üç katman: (1) bellek: sayfa açık kaldıkça her şey hatırlanır, depolama tamamen kapalı olsa bile;
   (2) localStorage: tarayıcı izin veriyorsa yeniden yüklemede geri gelir;
   (3) Claude artifact veritabanı: sayfa claude.ai içinde açıldığında ilerleme oyuncunun kendi özel
   kaydına (data/users/<id>/progress) yazılır ve başka cihazda da kaldığı yerden devam eder.
   Okuma ve yazma senkrondur; uzak kayıt arka planda birleştirilir ve gelince dinleyicilere haber verilir. */
(function () {
  'use strict';

  const KEYS = ['kk_seen', 'kk_stats', 'kk_name', 'kk_settings', 'kk_sound', 'kk_phone_recent', 'kk_inv2'];
  const STAMP = 'kk_stamp';
  const clone = v => (v === undefined ? undefined : JSON.parse(JSON.stringify(v)));
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

  let ls = null;
  try { ls = window.localStorage; ls.setItem('__kk', '1'); ls.removeItem('__kk'); } catch (e) { ls = null; }
  const lsGet = k => { if (!ls) return undefined; try { const r = ls.getItem(k); return r == null ? undefined : JSON.parse(r); } catch (e) { return undefined; } };
  const lsSet = (k, v) => { if (!ls) return; try { ls.setItem(k, JSON.stringify(v)); } catch (e) { /* kota dolu ya da kapalı */ } };

  const mem = {};
  const stamp = Object.assign({}, lsGet(STAMP) || {});
  KEYS.forEach(k => { const v = lsGet(k); if (v !== undefined) mem[k] = v; });

  let status = ls ? 'local' : 'memory';     // memory | local | connecting | cloud
  let doc = null, dirty = false, inflight = false, timer = null;
  const listeners = [];
  const emit = changed => listeners.forEach(fn => { try { fn({ status, changed: !!changed }); } catch (e) { /* dinleyici hatası */ } });

  function get(k, d) { return k in mem ? clone(mem[k]) : d; }
  function set(k, v) {
    if (same(mem[k], v)) return;
    mem[k] = clone(v);
    stamp[k] = Date.now();
    lsSet(k, v);
    lsSet(STAMP, stamp);
    schedule();
  }

  /* ---------- Uzak kayıt ---------- */
  function schedule() {
    if (!doc) return;
    dirty = true;
    clearTimeout(timer);
    timer = setTimeout(flush, 1200);
  }
  async function flush() {
    if (!doc || inflight || !dirty) return;
    inflight = true;
    dirty = false;
    const body = { v: 1, keys: {}, stamp: {} };
    KEYS.forEach(k => { if (k in mem) { body.keys[k] = mem[k]; body.stamp[k] = stamp[k] || 0; } });
    try {
      await doc.set(body);
    } catch (e) {
      const code = e && e.code;
      if (code === 'unavailable' || code === 'resource_exhausted' || !code) { dirty = true; inflight = false; timer = setTimeout(flush, 4000 + Math.random() * 2000); return; }
      doc = null;                     // yazma izni yok ya da bağlantı geri alındı: yerel kayıtla devam
      status = ls ? 'local' : 'memory';
      emit(false);
    }
    inflight = false;
    if (dirty) timer = setTimeout(flush, 800);
  }

  // Kaza masası kaydı: puanlar ve rozetler hiçbir zaman kaybolmasın diye alan alan birleştirilir.
  function mergeInv(local, remote, localNewer) {
    const a = local || {}, b = remote || {};
    const out = localNewer ? Object.assign({}, b, a) : Object.assign({}, a, b);
    const best = Object.assign({}, a.best || {});
    Object.keys(b.best || {}).forEach(id => { if (best[id] == null || b.best[id] > best[id]) best[id] = b.best[id]; });
    out.best = best;
    out.badges = Array.from(new Set((a.badges || []).concat(b.badges || [])));
    const closed = Object.assign({}, a.closed || {});
    Object.keys(b.closed || {}).forEach(id => {
      const x = closed[id], y = b.closed[id];
      closed[id] = !x ? y : { d: (x.d || '') > (y.d || '') ? x.d : y.d, ok: !!(x.ok || y.ok), n: Math.max(x.n || 1, y.n || 1) };
    });
    out.closed = closed;
    out.intro = !!(a.intro || b.intro);
    return out;
  }

  function merge(remote) {
    const rk = (remote && remote.keys) || {}, rs = (remote && remote.stamp) || {};
    let changed = false, push = false;
    KEYS.forEach(k => {
      const lv = mem[k], rv = rk[k], lt = stamp[k] || 0, rt = rs[k] || 0;
      if (rv === undefined) { if (lv !== undefined) push = true; return; }
      let nv;
      if (lv === undefined) nv = rv;
      else if (k === 'kk_inv2') nv = mergeInv(lv, rv, lt > rt);
      else nv = rt >= lt ? rv : lv;
      if (!same(nv, rv)) push = true;
      if (!same(nv, lv)) {
        mem[k] = clone(nv);
        stamp[k] = Math.max(lt, rt);
        lsSet(k, nv);
        changed = true;
      }
    });
    if (changed) lsSet(STAMP, stamp);
    return { changed, push };
  }

  async function connect() {
    const c = window.claude;
    if (!c || typeof c.use !== 'function') return false;
    const prev = status;
    status = 'connecting';
    emit(false);
    const giveUp = setTimeout(() => { if (status === 'connecting') { status = prev; emit(false); } }, 10000);
    try {
      const [db, user] = await Promise.all([c.use('db'), c.use('user')]);
      const id = db && user ? await user.id() : null;
      if (!db || !id) throw new Error('db yok');
      const ref = db.doc('data/users/' + id + '/progress');
      let snap;
      try { snap = await ref.get(); } catch (e) {
        if (e && e.code === 'unavailable') { await new Promise(r => setTimeout(r, 800 + Math.random() * 800)); snap = await ref.get(); } else throw e;
      }
      doc = ref;
      const r = merge(snap && snap.exists ? snap.data() : null);
      clearTimeout(giveUp);
      status = 'cloud';
      emit(r.changed);
      if (r.push) { dirty = true; flush(); }
      return true;
    } catch (e) {
      clearTimeout(giveUp);
      doc = null;
      status = prev;
      emit(false);
      return true;
    }
  }

  // window.claude sayfa betiklerinden hemen sonra hazır olmayabilir: kısa bir süre bekle.
  let tries = 0;
  (function wait() {
    if (window.claude && typeof window.claude.use === 'function') { connect(); return; }
    if (++tries < 12) setTimeout(wait, 250);
  })();

  // Sekme kapanırken bekleyen değişikliği göndermeyi dene.
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && dirty) { clearTimeout(timer); flush(); } });

  const NOTES = {
    cloud: 'İlerlemen hesabına kaydediliyor: sayfayı kapatsan da kaldığın yerden devam edersin.',
    connecting: 'Kayıtlı ilerlemen yükleniyor…',
    local: 'İlerlemen bu tarayıcıda saklanıyor.',
    memory: 'Bu görünümde kalıcı kayıt yok; ilerlemen sayfa açık kaldığı sürece korunur.'
  };

  window.KKStore = {
    get, set,
    on(fn) { listeners.push(fn); },
    get status() { return status; },
    note() { return NOTES[status]; },
    _merge: merge, _mergeInv: mergeInv
  };
})();
