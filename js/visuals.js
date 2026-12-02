/* Kara Kutu — görsel motoru: SVG zaman çizelgeleri, grafikler ve uçak siluetleri.
   Diyagramlar js/diagrams.js içinde KKVisuals.dia nesnesine eklenir. */
(function () {
  'use strict';

  // Oyun tek bir koyu temaya sahip; renkler css/style.css içindeki tokenların aynısıdır.
  const C = {
    bg: '#050b14', panel: '#0d1c30', panel2: '#12263f', line: '#2a4669', bezel: '#1e3553',
    fg: '#e6eef8', muted: '#8da4c0', faint: '#5b7494',
    cyan: '#46d4ff', magenta: '#ff5cd6', amber: '#ffb62e', green: '#3ee083', red: '#ff5a5a', orange: '#ff7a1a',
    body: '#c9d7e8', body2: '#9fb3cc', dark: '#0b1a2c'
  };
  const FONT = "IBM Plex Sans, Segoe UI, Arial, sans-serif";
  const NUM = "B612, IBM Plex Sans, Segoe UI, sans-serif";
  const COND = "Saira Condensed, Arial Narrow, sans-serif";

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  }
  function svg(w, h, inner, label) {
    return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label || 'Görsel')}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  }
  function wrap(str, max) {
    const words = String(str).split(/\s+/);
    const lines = [];
    let cur = '';
    words.forEach(w => {
      if ((cur + ' ' + w).trim().length > max && cur) { lines.push(cur); cur = w; } else { cur = (cur + ' ' + w).trim(); }
    });
    if (cur) lines.push(cur);
    return lines;
  }
  // Çok satırlı metin. o: {size, fill, anchor, weight, font, lh, max}
  function text(x, y, str, o) {
    o = o || {};
    const size = o.size || 14, lh = o.lh || size * 1.25;
    const lines = o.max ? wrap(str, o.max) : [String(str)];
    const tspans = lines.map((l, i) => `<tspan x="${x}" dy="${i === 0 ? 0 : lh}">${esc(l)}</tspan>`).join('');
    return `<text x="${x}" y="${y}" font-family="${o.font || FONT}" font-size="${size}" fill="${o.fill || C.fg}" text-anchor="${o.anchor || 'start'}" font-weight="${o.weight || 400}"${o.ls ? ` letter-spacing="${o.ls}"` : ''}>${tspans}</text>`;
  }
  // Ok: çizgi + elle hesaplanan ok ucu (marker id çakışmalarını önler)
  function arrow(x1, y1, x2, y2, color, w, dash) {
    const a = Math.atan2(y2 - y1, x2 - x1), hl = 10 + (w || 2) * 1.5, hw = 5 + (w || 2);
    const bx = x2 - hl * Math.cos(a), by = y2 - hl * Math.sin(a);
    const p1 = `${bx + hw * Math.sin(a)},${by - hw * Math.cos(a)}`, p2 = `${bx - hw * Math.sin(a)},${by + hw * Math.cos(a)}`;
    return `<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="${color}" stroke-width="${w || 2}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>` +
      `<polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`;
  }
  function fmt(n) { return Number(n).toLocaleString('tr-TR'); }

  /* ---------- Zaman çizelgesi (sıralı, eşit aralıklı) ---------- */
  function timeline(s) {
    const ev = s.ev || [], n = ev.length, W = 640, H = 190, pad = 56;
    const step = n > 1 ? (W - pad * 2) / (n - 1) : 0, y = 95;
    let g = `<line x1="${pad - 24}" y1="${y}" x2="${W - pad + 24}" y2="${y}" stroke="${C.line}" stroke-width="2"/>`;
    ev.forEach((e, i) => {
      const x = n > 1 ? pad + i * step : W / 2, hl = String(e[0]) === String(s.hl);
      const col = hl ? C.orange : C.cyan, up = i % 2 === 0;
      g += `<circle cx="${x}" cy="${y}" r="${hl ? 9 : 6}" fill="${hl ? C.orange : C.bg}" stroke="${col}" stroke-width="3"/>`;
      g += text(x, up ? y - 22 : y + 34, e[0], { size: hl ? 17 : 14, fill: col, anchor: 'middle', font: NUM, weight: 700 });
      const ly = up ? y - 62 : y + 56;
      const lines = wrap(e[1], 16).slice(0, 2);
      g += text(x, up && lines.length > 1 ? ly - 14 : ly, lines.join(' '), { size: 12.5, fill: hl ? C.fg : C.muted, anchor: 'middle', max: 16, lh: 15 });
    });
    return svg(W, H, g, 'Zaman çizelgesi');
  }

  /* ---------- Büyük sayı ---------- */
  function big(s) {
    const W = 640, H = 170;
    let g = `<rect x="0" y="0" width="${W}" height="${H}" fill="${C.bg}"/>`;
    g += text(W / 2, 92, s.val, { size: 72, fill: s.color ? C[s.color] : C.orange, anchor: 'middle', font: NUM, weight: 700 });
    g += text(W / 2, 128, s.lbl || '', { size: 18, fill: C.fg, anchor: 'middle', font: COND, weight: 600, ls: 1.5 });
    if (s.sub) g += text(W / 2, 154, s.sub, { size: 13, fill: C.muted, anchor: 'middle' });
    return svg(W, H, g, `${s.val} ${s.lbl || ''}`);
  }

  /* ---------- Yatay çubuk grafik ---------- */
  function bars(s) {
    const items = s.items || [], W = 640, rowH = 38, top = 14, lw = 210, H = top + items.length * rowH + 14;
    const max = s.max || Math.max.apply(null, items.map(i => i[1])) * 1.05;
    const bw = W - lw - 90;
    let g = '';
    items.forEach((it, i) => {
      const y = top + i * rowH, w = Math.max(2, (it[1] / max) * bw);
      const col = it[2] ? C[it[2]] : (i === (s.hl == null ? -1 : s.hl) ? C.orange : C.cyan);
      g += text(lw - 12, y + 19, it[0], { size: 13.5, fill: C.fg, anchor: 'end' });
      g += `<rect x="${lw}" y="${y + 5}" width="${bw}" height="20" fill="${C.panel}"/>`;
      g += `<rect x="${lw}" y="${y + 5}" width="${w}" height="20" fill="${col}"/>`;
      g += text(lw + w + 8, y + 20, (s.pre || '') + fmt(it[1]) + (s.unit || ''), { size: 13, fill: C.fg, font: NUM, weight: 700 });
    });
    return svg(W, H, g, 'Grafik');
  }

  /* ---------- Rota ---------- */
  function route(s) {
    const W = 640, H = 190, ax = 70, bx = 570, y = 140, p = s.p == null ? 1 : s.p;
    const cx = (ax + bx) / 2, cy = 20;
    const qx = (t) => (1 - t) * (1 - t) * ax + 2 * (1 - t) * t * cx + t * t * bx;
    const qy = (t) => (1 - t) * (1 - t) * y + 2 * (1 - t) * t * cy + t * t * y;
    let g = `<path d="M${ax} ${y} Q${cx} ${cy} ${bx} ${y}" fill="none" stroke="${C.line}" stroke-width="2" stroke-dasharray="6 6"/>`;
    // gerçekleşen kısım
    let d = `M${ax} ${y}`;
    for (let t = 0.02; t <= p + 0.001; t += 0.02) d += ` L${qx(t).toFixed(1)} ${qy(t).toFixed(1)}`;
    g += `<path d="${d}" fill="none" stroke="${C.cyan}" stroke-width="3"/>`;
    [[ax, s.a], [bx, s.b]].forEach(([x, l]) => {
      g += `<circle cx="${x}" cy="${y}" r="7" fill="${C.bg}" stroke="${C.fg}" stroke-width="3"/>`;
      g += text(x, y + 32, l, { size: 14, fill: C.fg, anchor: 'middle', weight: 600 });
    });
    if (p < 1) {
      const px = qx(p), py = qy(p);
      g += `<circle cx="${px}" cy="${py}" r="16" fill="none" stroke="${C.red}" stroke-width="2"/>`;
      g += `<path d="M${px - 8} ${py - 8} L${px + 8} ${py + 8} M${px + 8} ${py - 8} L${px - 8} ${py + 8}" stroke="${C.red}" stroke-width="3"/>`;
      if (s.note) g += text(px, py - 26, s.note, { size: 13, fill: C.red, anchor: 'middle', weight: 600, max: 30, lh: 15 });
    } else if (s.note) {
      g += text(cx, 70, s.note, { size: 13, fill: C.muted, anchor: 'middle', max: 40, lh: 15 });
    }
    return svg(W, H, g, `${s.a} - ${s.b} rotası`);
  }

  /* ---------- FDR (uçuş veri kaydı) — şematik, ölçeksiz zaman grafiği ---------- */
  function fdr(s) {
    const W = 640, H = 262, x0 = 40, x1 = 620, y0 = 36, y1 = 196;
    const X = t => (x0 + t * (x1 - x0)).toFixed(1), Y = v => (y1 - v * (y1 - y0)).toFixed(1);
    let g = `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="${C.panel}"/>`;
    [.25, .5, .75].forEach(v => { g += `<line x1="${x0}" y1="${Y(v)}" x2="${x1}" y2="${Y(v)}" stroke="${C.bezel}"/>`; });
    for (let t = .1; t < 1; t += .1) g += `<line x1="${X(t)}" y1="${y0}" x2="${X(t)}" y2="${y1}" stroke="${C.bezel}" stroke-dasharray="2 4"/>`;
    (s.marks || []).forEach((m, i) => {
      const x = X(m[0]), anchor = m[0] > .8 ? 'end' : m[0] < .15 ? 'start' : 'middle';
      g += `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y1}" stroke="${C.fg}" stroke-opacity=".5" stroke-dasharray="5 4"/>`;
      g += text(x, i % 2 ? 26 : 14, m[1], { size: 11.5, fill: C.fg, anchor, weight: 600 });
    });
    (s.series || []).forEach(se => {
      const pts = se.p.map(([t, v]) => `${X(t)},${Y(v)}`).join(' ');
      g += `<polyline points="${pts}" fill="none" stroke="${C[se.c] || C.cyan}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>`;
    });
    g += `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="none" stroke="${C.line}"/>`;
    let lx = x0;
    (s.series || []).forEach(se => {
      g += `<rect x="${lx}" y="216" width="14" height="4" fill="${C[se.c] || C.cyan}"/>`;
      g += text(lx + 20, 222, se.n, { size: 12, fill: C.fg });
      lx += 34 + se.n.length * 7;
    });
    g += text(x0, 250, 'Şematik gösterim · ölçeksiz', { size: 11, fill: C.faint });
    g += text(x1, 250, 'zaman →', { size: 11, fill: C.faint, anchor: 'end' });
    return svg(W, H, g, 'Uçuş veri kaydı grafiği');
  }

  /* ---------- Uçak siluetleri (yandan görünüş) ---------- */
  function pod(x, bot) {
    return `<rect x="${x + 18}" y="${bot - 5}" width="22" height="9" fill="${C.body2}"/>` +
      `<rect x="${x}" y="${bot + 2}" width="64" height="24" rx="12" fill="${C.body}"/>` +
      `<ellipse cx="${x + 4}" cy="${bot + 14}" rx="3" ry="10" fill="${C.dark}"/>` +
      `<rect x="${x + 44}" y="${bot + 6}" width="22" height="16" rx="6" fill="${C.body2}"/>`;
  }
  function propEngine(x, bot) {
    return `<rect x="${x}" y="${bot - 8}" width="70" height="20" rx="8" fill="${C.body}"/>` +
      `<ellipse cx="${x - 4}" cy="${bot + 2}" rx="4" ry="34" fill="${C.cyan}" fill-opacity=".25" stroke="${C.cyan}" stroke-opacity=".5"/>` +
      `<circle cx="${x - 2}" cy="${bot + 2}" r="5" fill="${C.body2}"/>`;
  }
  function airliner(o) {
    o = o || {};
    const top = o.double ? 64 : 88, bot = 132, mid = (top + bot) / 2;
    let s = '';
    // dikey kuyruk
    if (o.ttail) {
      s += `<path d="M470 ${top} L536 24 L580 24 L586 ${top - 4} Z" fill="${C.body}"/>`;
      s += `<rect x="520" y="18" width="74" height="8" rx="4" fill="${C.body2}"/>`;
    } else {
      s += `<path d="M476 ${top} L548 22 L586 22 L588 ${top - 4} Z" fill="${C.body}"/>`;
    }
    if (o.trijet) {
      s += `<rect x="496" y="${top - 34}" width="94" height="26" rx="11" fill="${C.body}"/>`;
      s += `<ellipse cx="499" cy="${top - 21}" rx="3" ry="10" fill="${C.dark}"/>`;
    }
    // gövde
    let fus;
    if (o.noseOpen) {
      fus = `M120 ${top} L480 ${top} L588 ${top - 6} L588 100 L470 ${bot} L120 ${bot} Z`;
    } else {
      fus = `M110 ${top} L480 ${top} L588 ${top - 6} L588 100 L470 ${bot} L110 ${bot} C78 ${bot} 54 ${bot - 10} 52 ${mid + 4} C54 ${top + 10} 80 ${top} 110 ${top} Z`;
    }
    s += `<path d="${fus}" fill="${C.body}"/>`;
    if (o.noseOpen) {
      s += `<rect x="114" y="${top + 2}" width="8" height="${bot - top - 4}" fill="${C.dark}"/>`;
      s += `<path transform="rotate(-32 118 ${top})" d="M118 ${top} L118 ${bot} C80 ${bot} 56 ${bot - 10} 54 ${mid + 4} C56 ${top + 10} 82 ${top} 118 ${top} Z" fill="${C.body}" stroke="${C.dark}"/>`;
    }
    if (o.hump) {
      s += `<path d="M96 ${top + 2} C118 62 150 56 192 56 L252 58 C266 62 274 76 284 ${top} Z" fill="${C.body}"/>`;
      for (let x = 160; x < 260; x += 14) s += `<circle cx="${x}" cy="70" r="2.6" fill="${C.dark}"/>`;
      s += `<path d="M118 70 L140 63 L143 71 L122 74 Z" fill="${C.dark}"/>`;
    } else if (!o.noseOpen) {
      s += `<path d="M72 ${top + 12} L100 ${top + 5} L103 ${top + 13} L80 ${top + 17} Z" fill="${C.dark}"/>`;
    }
    // yatay stabilize
    if (!o.ttail) s += `<ellipse cx="566" cy="${top - 2}" rx="32" ry="4" fill="${C.body2}"/>`;
    // pencereler
    const wy = o.double ? top + 18 : mid - 6;
    for (let x = 132; x < 462; x += 14) {
      s += o.comet ? `<rect x="${x - 3}" y="${wy - 3}" width="7" height="7" fill="${C.dark}"/>` : `<circle cx="${x}" cy="${wy}" r="2.8" fill="${C.dark}"/>`;
      if (o.double) s += `<circle cx="${x}" cy="${wy + 30}" r="2.8" fill="${C.dark}"/>`;
    }
    // kanat
    s += `<ellipse cx="300" cy="${bot - 3}" rx="92" ry="6" fill="${C.body2}"/>`;
    // motorlar
    if (o.prop) {
      s += propEngine(262, bot);
      if (o.engines === 4) s += propEngine(330, bot + 4);
    } else if (o.ttail) {
      s += `<rect x="436" y="${top - 6}" width="78" height="24" rx="11" fill="${C.body2}" stroke="${C.dark}"/>`;
      s += `<ellipse cx="439" cy="${top + 6}" rx="3" ry="10" fill="${C.dark}"/>`;
    } else if (!o.comet) {
      if (o.engines === 4) { s += pod(236, bot); s += pod(320, bot + 2); } else { s += pod(268, bot); }
    } else {
      s += `<ellipse cx="262" cy="${bot - 6}" rx="10" ry="5" fill="${C.dark}"/>`;
    }
    if (o.door) {
      s += `<rect x="430" y="${bot - 28}" width="26" height="24" fill="${C.bg}" stroke="${C.red}" stroke-width="2"/>`;
      s += `<rect x="430" y="${bot - 54}" width="26" height="24" fill="${C.red}"/>`;
      s += `<path d="M120 ${mid + 10} L390 ${mid + 10} Q424 ${mid + 30} 462 ${mid + 12}" fill="none" stroke="${C.amber}" stroke-width="2" stroke-dasharray="6 4"/>`;
    }
    if (o.roof) {
      s += `<path d="M150 ${top - 2} L262 ${top - 2} L262 ${top + 16} L250 ${top + 12} L238 ${top + 18} L222 ${top + 12} L206 ${top + 17} L190 ${top + 12} L174 ${top + 18} L160 ${top + 12} L150 ${top + 16} Z" fill="${C.bg}" stroke="${C.red}" stroke-width="2"/>`;
    }
    return s;
  }

  const planes = {
    jet2: () => airliner({ engines: 2 }),
    jet4: () => airliner({ engines: 4 }),
    b747: () => airliner({ engines: 4, hump: true }),
    b747f: () => airliner({ engines: 4, hump: true, noseOpen: true }),
    a380: () => airliner({ engines: 4, double: true }),
    trijet: () => airliner({ engines: 3, trijet: true }),
    ttail: () => airliner({ ttail: true }),
    comet: () => airliner({ comet: true }),
    prop: () => airliner({ prop: true, engines: 2 }),
    prop4: () => airliner({ prop: true, engines: 4 }),
    door: () => airliner({ engines: 3, trijet: true, door: true }),
    roof: () => airliner({ engines: 2, ttail: false, roof: true }),
    concorde: () =>
      `<path d="M470 98 L556 30 L588 30 L592 94 Z" fill="${C.body}"/>` +
      `<path d="M96 102 L520 98 L594 92 L594 106 L520 118 L96 118 C70 118 50 121 26 128 C46 114 70 104 96 102 Z" fill="${C.body}"/>` +
      `<path d="M240 118 L566 115 L566 122 L310 123 Z" fill="${C.body2}"/>` +
      `<path d="M380 122 L566 122 L566 140 L404 140 Z" fill="${C.body}"/>` +
      `<rect x="556" y="124" width="10" height="14" fill="${C.dark}"/>` +
      Array.from({ length: 26 }, (_, i) => `<circle cx="${126 + i * 12}" cy="108" r="2" fill="${C.dark}"/>`).join('') +
      `<path d="M66 112 L84 106 L86 112 L70 116 Z" fill="${C.dark}"/>`,
    wright: () => {
      let s = '';
      s += `<rect x="60" y="56" width="520" height="8" rx="3" fill="${C.body}"/>`;
      s += `<rect x="60" y="140" width="520" height="8" rx="3" fill="${C.body}"/>`;
      for (let x = 70; x <= 570; x += 50) s += `<line x1="${x}" y1="64" x2="${x}" y2="140" stroke="${C.body2}" stroke-width="3"/>`;
      s += `<line x1="70" y1="64" x2="570" y2="140" stroke="${C.faint}" stroke-width="1"/><line x1="570" y1="64" x2="70" y2="140" stroke="${C.faint}" stroke-width="1"/>`;
      [230, 410].forEach(x => { s += `<ellipse cx="${x}" cy="102" rx="34" ry="34" fill="${C.cyan}" fill-opacity=".12" stroke="${C.cyan}" stroke-opacity=".5"/>`; });
      s += `<rect x="250" y="92" width="140" height="5" fill="${C.amber}"/><rect x="250" y="110" width="140" height="5" fill="${C.amber}"/>`;
      s += `<circle cx="300" cy="132" r="6" fill="${C.orange}"/><rect x="306" y="130" width="30" height="5" fill="${C.orange}"/>`;
      s += `<line x1="200" y1="148" x2="200" y2="182" stroke="${C.body2}" stroke-width="3"/><line x1="440" y1="148" x2="440" y2="182" stroke="${C.body2}" stroke-width="3"/>`;
      s += `<line x1="150" y1="184" x2="250" y2="184" stroke="${C.body2}" stroke-width="4"/><line x1="390" y1="184" x2="490" y2="184" stroke="${C.body2}" stroke-width="4"/>`;
      s += text(320, 30, 'Önden görünüş: çift kanat, önde irtifa dümeni (sarı), itici pervaneler', { size: 12, fill: C.muted, anchor: 'middle' });
      return s;
    },
    fighter: () =>
      `<path d="M470 100 L540 38 L574 38 L586 96 Z" fill="${C.body}"/>` +
      `<path d="M30 112 L120 100 L470 100 L592 96 L592 112 L470 122 L150 126 C110 126 70 121 30 112 Z" fill="${C.body}"/>` +
      `<path d="M118 100 C140 78 196 78 216 100 Z" fill="${C.cyan}" fill-opacity=".45" stroke="${C.cyan}"/>` +
      `<path d="M210 122 L262 120 L262 136 L222 136 Z" fill="${C.dark}"/>` +
      `<path d="M250 120 L470 118 L480 126 L300 128 Z" fill="${C.body2}"/>` +
      `<ellipse cx="556" cy="104" rx="34" ry="4" fill="${C.body2}"/>` +
      `<rect x="586" y="98" width="10" height="16" fill="${C.dark}"/>`,
    heli: () =>
      `<rect x="236" y="70" width="10" height="22" fill="${C.body2}"/>` +
      `<rect x="40" y="64" width="400" height="5" rx="2" fill="${C.body2}"/>` +
      `<path d="M340 112 L560 118 L560 128 L345 138 Z" fill="${C.body}"/>` +
      `<path d="M540 118 L556 80 L572 80 L566 122 Z" fill="${C.body}"/>` +
      `<circle cx="566" cy="96" r="22" fill="none" stroke="${C.cyan}" stroke-opacity=".6" stroke-width="2"/>` +
      `<path d="M120 152 C120 112 160 90 230 90 L320 92 C342 94 352 112 352 132 L352 152 Z" fill="${C.body}"/>` +
      `<path d="M124 140 C126 112 150 100 180 98 L184 140 Z" fill="${C.cyan}" fill-opacity=".4"/>` +
      `<line x1="170" y1="152" x2="160" y2="172" stroke="${C.body2}" stroke-width="3"/><line x1="310" y1="152" x2="320" y2="172" stroke="${C.body2}" stroke-width="3"/>` +
      `<line x1="120" y1="174" x2="350" y2="174" stroke="${C.body2}" stroke-width="5" stroke-linecap="round"/>`,
    airship: () => {
      let s = `<path d="M520 70 L590 30 L600 70 Z" fill="${C.body2}"/><path d="M520 140 L590 180 L600 140 Z" fill="${C.body2}"/>`;
      s += `<ellipse cx="320" cy="105" rx="276" ry="58" fill="${C.body}"/>`;
      for (let x = 100; x < 560; x += 46) s += `<line x1="${x}" y1="${105 - 55 * Math.sqrt(Math.max(0, 1 - Math.pow((x - 320) / 276, 2)))}" x2="${x}" y2="${105 + 55 * Math.sqrt(Math.max(0, 1 - Math.pow((x - 320) / 276, 2)))}" stroke="${C.body2}" stroke-width="1"/>`;
      s += `<rect x="150" y="158" width="80" height="18" rx="6" fill="${C.body2}"/>`;
      return s;
    },
    balloon: () => {
      let s = `<path d="M320 24 C396 24 436 78 426 128 C416 162 366 182 350 196 L290 196 C274 182 224 162 214 128 C204 78 244 24 320 24 Z" fill="${C.orange}"/>`;
      s += `<path d="M320 24 C350 24 372 80 366 128 C362 160 346 182 340 196 L300 196 C294 182 278 160 274 128 C268 80 290 24 320 24 Z" fill="${C.amber}"/>`;
      s += `<path d="M320 24 C330 24 338 80 336 128 C334 160 326 182 324 196 L316 196 C314 182 306 160 304 128 C302 80 310 24 320 24 Z" fill="${C.orange}"/>`;
      s += `<line x1="292" y1="196" x2="302" y2="218" stroke="${C.body2}"/><line x1="348" y1="196" x2="338" y2="218" stroke="${C.body2}"/>`;
      s += `<rect x="298" y="216" width="44" height="22" rx="3" fill="${C.body2}"/>`;
      return s;
    },
    b2: () => {
      const r = [[320, 30], [612, 140], [584, 160], [530, 140], [470, 164], [410, 144], [320, 172]];
      const pts = r.concat(r.slice(1, -1).reverse().map(p => [640 - p[0], p[1]])).map(p => p.join(',')).join(' ');
      return `<polygon points="${pts}" fill="${C.body2}"/>` + `<path d="M306 70 L320 58 L334 70 Z" fill="${C.dark}"/>` +
        text(320, 214, 'Üstten görünüş: kuyruksuz "uçan kanat"', { size: 12, fill: C.muted, anchor: 'middle' });
    },
    tiltrotor: () =>
      `<path d="M520 86 L548 40 L572 40 L574 88 Z" fill="${C.body}"/>` +
      `<path d="M80 122 C80 102 110 94 150 94 L470 94 L574 84 L574 102 L470 140 L150 140 C110 140 80 134 80 122 Z" fill="${C.body}"/>` +
      `<path d="M92 112 L118 104 L120 114 L98 118 Z" fill="${C.dark}"/>` +
      `<ellipse cx="300" cy="96" rx="80" ry="5" fill="${C.body2}"/>` +
      `<rect x="284" y="40" width="32" height="60" rx="10" fill="${C.body2}"/>` +
      `<ellipse cx="300" cy="36" rx="160" ry="7" fill="${C.cyan}" fill-opacity=".25" stroke="${C.cyan}" stroke-opacity=".6"/>`,
    x1: () =>
      `<path d="M482 88 L520 42 L554 42 L560 94 Z" fill="${C.orange}"/>` +
      `<path d="M36 110 C80 86 160 80 220 82 L520 86 L566 96 L566 122 L520 132 L220 136 C160 138 80 134 36 110 Z" fill="${C.orange}"/>` +
      `<ellipse cx="300" cy="126" rx="72" ry="5" fill="${C.amber}"/>` +
      `<ellipse cx="540" cy="92" rx="30" ry="4" fill="${C.amber}"/>` +
      `<path d="M150 88 L190 84 L192 92 L154 94 Z" fill="${C.dark}"/>` +
      `<rect x="560" y="100" width="10" height="18" fill="${C.dark}"/>`,
    sr71: () =>
      `<path d="M460 100 L512 46 L548 46 L556 100 Z" fill="#26364c" stroke="${C.body2}"/>` +
      `<path d="M16 112 C80 104 160 100 260 100 L604 100 L614 108 L604 118 L260 120 C160 120 80 118 16 112 Z" fill="#26364c" stroke="${C.body2}"/>` +
      `<path d="M120 104 L170 98 L172 104 L124 108 Z" fill="${C.cyan}" fill-opacity=".5"/>` +
      `<path d="M330 118 L600 116 L600 124 L360 126 Z" fill="#1b2738" stroke="${C.body2}"/>`
  };

  function plane(s) {
    const draw = planes[s.k] || planes.jet2;
    let g = `<line x1="20" y1="200" x2="620" y2="200" stroke="${C.bezel}" stroke-dasharray="4 6"/>` + draw();
    if (s.label) g += text(620, 228, s.label, { size: 15, fill: C.fg, anchor: 'end', font: COND, weight: 600, ls: 1 });
    return svg(640, 240, g, s.label || 'Uçak silueti');
  }

  const api = {
    C, FONT, NUM, COND, esc, svg, wrap, text, arrow, fmt, airliner, planes,
    dia: {},
    render(spec) {
      if (!spec) return '';
      let out = '';
      try {
        if (spec.t === 'timeline') out = timeline(spec);
        else if (spec.t === 'big') out = big(spec);
        else if (spec.t === 'bars') out = bars(spec);
        else if (spec.t === 'route') out = route(spec);
        else if (spec.t === 'fdr') out = fdr(spec);
        else if (spec.t === 'plane') out = plane(spec);
        else if (spec.t === 'dia' && api.dia[spec.n]) out = api.dia[spec.n](spec);
      } catch (e) { out = ''; }
      if (!out) return '';
      return `<figure class="visual">${out}${spec.cap ? `<figcaption>${esc(spec.cap)}</figcaption>` : ''}</figure>`;
    },
    has(spec) {
      if (!spec) return false;
      if (spec.t === 'dia') return !!api.dia[spec.n];
      if (spec.t === 'plane') return !!planes[spec.k];
      return ['timeline', 'big', 'bars', 'route', 'fdr'].includes(spec.t);
    }
  };
  window.KKVisuals = api;
})();
