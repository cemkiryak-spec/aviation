/* Soru havuzu, görseller ve telefon jokeri için bağımlılıksız doğrulama.
   Çalıştırma: node tests/validate.js */
'use strict';
const path = require('path');
global.window = {};
const js = f => require(path.join(__dirname, '..', 'js', f));
['questions-kazalar.js', 'questions-tarih.js', 'questions-teknoloji.js', 'visuals.js', 'diagrams-a.js', 'diagrams-b.js', 'phone.js'].forEach(js);

const Q = window.KK_QUESTIONS, V = window.KKVisuals, PH = window.KKPhone;
const CATS = ['kaza', 'oncu', 'tip', 'tek', 'ops', 'tr', 'askeri'];
const errors = [];
const err = (q, m) => errors.push(`${q && q.id ? q.id : '?'}: ${m}`);

const ids = new Set();
Q.forEach(q => {
  if (ids.has(q.id)) err(q, 'tekrarlanan id');
  ids.add(q.id);
  if (!CATS.includes(q.cat)) err(q, 'geçersiz kategori ' + q.cat);
  if (![1, 2, 3].includes(q.lvl)) err(q, 'geçersiz seviye');
  if (!q.g) err(q, 'konu grubu (g) eksik');
  if (!q.q || q.q.length < 15) err(q, 'soru metni eksik');
  if (!Array.isArray(q.o) || q.o.length !== 4) err(q, '4 şık olmalı');
  else {
    if (new Set(q.o.map(s => s.trim().toLocaleLowerCase('tr'))).size !== 4) err(q, 'şıklar birbirinin aynısı');
    q.o.forEach(s => { if (!s || !s.trim()) err(q, 'boş şık'); });
  }
  if (!q.e || q.e.length < 60) err(q, 'açıklama çok kısa');
  if (q.v) {
    if (!V.has(q.v)) err(q, 'bilinmeyen görsel ' + JSON.stringify(q.v));
    else {
      const html = V.render(q.v);
      if (!html || !html.includes('<svg')) err(q, 'görsel oluşturulamadı');
      if (/NaN|undefined/.test(html)) err(q, 'görselde NaN/undefined var');
    }
  }
  // Doğru cevap metni soru metninde aynen geçmesin (ipucu vermesin)
  if (q.o && q.o[0].length > 6 && q.q.includes(q.o[0])) err(q, 'doğru cevap soru metninde geçiyor');
});

// Her seviyede tek oyunluk farklı konu grubu olmalı
[1, 2, 3].forEach(l => {
  const qs = Q.filter(q => q.lvl === l);
  const groups = new Set(qs.map(q => q.g));
  if (qs.length < 30) errors.push(`seviye ${l}: yalnızca ${qs.length} soru`);
  if (groups.size < 5) errors.push(`seviye ${l}: yalnızca ${groups.size} konu grubu`);
});

// Telefon: her kişi, her kategori ve her seviye için yer tutucu kalmamalı
PH.people.forEach(p => {
  ['greet', 'think', 'sure', 'lean', 'guess', 'none', 'bye'].forEach(k => { if (!p[k] || !p[k].length) errors.push(`telefon ${p.id}: ${k} satırı yok`); });
  CATS.forEach(cat => [1, 2, 3].forEach(lvl => {
    for (let n = 0; n < 15; n++) {
      const r = PH.answer(p, { cat, lvl, visible: [0, 1, 2, 3], correct: 2, letters: ['A', 'B', 'C', 'D'], texts: ['a', 'b', 'c', 'd'] }, 'Test');
      if (r.lines.some(l => /[{}]/.test(l))) errors.push(`telefon ${p.id}: doldurulmamış yer tutucu`);
      if (r.pos != null && ![0, 1, 2, 3].includes(r.pos)) errors.push(`telefon ${p.id}: geçersiz cevap`);
    }
  }));
});
if (new Set(PH.people.map(p => p.id)).size !== PH.people.length) errors.push('telefon: tekrarlanan kişi id');

// Uzman bir kişinin kolay sorularda çoğunlukla doğru bilmesi gerekir
const expert = PH.people.find(p => p.id === 'murat');
let hits = 0;
for (let n = 0; n < 2000; n++) { const r = PH.answer(expert, { cat: 'kaza', lvl: 1, visible: [0, 1, 2, 3], correct: 1, letters: ['A', 'B', 'C', 'D'], texts: ['a', 'b', 'c', 'd'] }, 'T'); if (r.pos === 1) hits++; }
if (hits / 2000 < .75) errors.push(`telefon: uzman kolay soruda yalnızca %${Math.round(hits / 20)} doğru`);

// Diyagramların tamamı hata vermeden çizilmeli
Object.keys(V.dia).filter(k => !k.startsWith('_')).forEach(n => {
  const h = V.render({ t: 'dia', n });
  if (!h.includes('<svg') || /NaN|undefined/.test(h)) errors.push(`diyagram ${n} bozuk`);
});
Object.keys(V.planes).forEach(k => {
  const h = V.render({ t: 'plane', k });
  if (!h.includes('<svg') || /NaN|undefined/.test(h)) errors.push(`uçak ${k} bozuk`);
});

const byLvl = [1, 2, 3].map(l => Q.filter(q => q.lvl === l).length);
const byCat = CATS.map(c => `${c}:${Q.filter(q => q.cat === c).length}`).join(' ');
const withVis = Q.filter(q => q.v).length;
console.log(`Soru: ${Q.length} (kolay ${byLvl[0]}, orta ${byLvl[1]}, zor ${byLvl[2]}) · görselli ${withVis}`);
console.log(`Kategoriler: ${byCat}`);
console.log(`Telefon kişileri: ${PH.people.length} · diyagram: ${Object.keys(V.dia).filter(k => !k.startsWith('_')).length} · uçak siluetleri: ${Object.keys(V.planes).length}`);
console.log(`Tekrarsız tam oyun kapasitesi (en dar seviyeye göre): ~${Math.floor(Math.min(...byLvl) / 5)} oyun`);
if (errors.length) { console.error('\nHATALAR:\n' + errors.join('\n')); process.exit(1); }
console.log('Tüm kontroller geçti.');
