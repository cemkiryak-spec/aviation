/* Kara Kutu — açıklama diyagramları (1/2): temel aerodinamik, sistemler ve kokpit. */
(function () {
  'use strict';
  const V = window.KKVisuals, C = V.C, T = V.text, A = V.arrow, S = V.svg, D = V.dia;

  // Üstten görünüş yolcu uçağı (burun yukarı), merkez (0,0) etrafında.
  function topPlane(cx, cy, sc, rot, hl) {
    hl = hl || {};
    const w = (d, f) => `<path d="${d}" fill="${f}"/>`;
    let g = '';
    g += w('M14 -30 L190 40 L190 58 L14 20 Z', C.body2) + w('M-14 -30 L-190 40 L-190 58 L-14 20 Z', C.body2);
    g += w('M14 95 L82 126 L82 136 L14 122 Z', C.body2) + w('M-14 95 L-82 126 L-82 136 L-14 122 Z', C.body2);
    g += `<rect x="60" y="-6" width="16" height="38" rx="6" fill="${C.body}"/><rect x="-76" y="-6" width="16" height="38" rx="6" fill="${C.body}"/>`;
    g += w('M0 -150 C10 -150 14 -130 14 -110 L14 120 C14 135 6 145 0 150 C-6 145 -14 135 -14 120 L-14 -110 C-14 -130 -10 -150 0 -150 Z', C.body);
    if (hl.ail) g += w('M136 46 L189 57 L187 65 L134 53 Z', C.orange) + w('M-136 46 L-189 57 L-187 65 L-134 53 Z', C.orange);
    if (hl.elev) g += w('M22 124 L82 136 L81 143 L21 131 Z', C.cyan) + w('M-22 124 L-82 136 L-81 143 L-21 131 Z', C.cyan);
    if (hl.rud) g += `<rect x="-3" y="118" width="6" height="34" fill="${C.magenta}"/>`;
    return `<g transform="translate(${cx} ${cy}) rotate(${rot || 0}) scale(${sc})">${g}</g>`;
  }
  // Yandan küçük yolcu uçağı
  function mini(x, y, sc, flip, opts) {
    return `<g transform="translate(${x} ${y}) scale(${flip ? -sc : sc} ${sc})">${V.airliner(opts || { engines: 2 })}</g>`;
  }
  D._topPlane = topPlane;
  D._mini = mini;

  D.forces = () => {
    let g = mini(160, 62, 0.5);
    g += A(320, 92, 320, 22, C.green, 4) + T(334, 34, 'KALDIRMA', { fill: C.green, weight: 700, font: V.COND, size: 16 });
    g += A(320, 140, 320, 232, C.red, 4) + T(334, 228, 'AĞIRLIK', { fill: C.red, weight: 700, font: V.COND, size: 16 });
    g += A(180, 118, 70, 118, C.cyan, 4) + T(70, 104, 'İTKİ', { fill: C.cyan, weight: 700, font: V.COND, size: 16 });
    g += A(460, 118, 590, 118, C.amber, 4) + T(590, 104, 'SÜRÜKLEME', { fill: C.amber, weight: 700, font: V.COND, size: 16, anchor: 'end' });
    return S(640, 250, g, 'Uçuşun dört kuvveti');
  };

  D.axes = (s) => {
    s = s || {};
    const hl = { ail: !s.only || s.only === 'ail', elev: !s.only || s.only === 'elev', rud: !s.only || s.only === 'rud' };
    let g = topPlane(470, 150, 0.78, 0, hl);
    const rows = [
      [C.orange, 'Kanatçık (aileron)', '→ Yatış (roll)'],
      [C.cyan, 'İrtifa dümeni (elevator)', '→ Yunuslama (pitch)'],
      [C.magenta, 'İstikamet dümeni (rudder)', '→ Sapma (yaw)']
    ];
    rows.forEach((r, i) => {
      const y = 70 + i * 62;
      g += `<rect x="20" y="${y - 14}" width="16" height="16" fill="${r[0]}"/>`;
      g += T(46, y, r[1], { size: 15, weight: 600 }) + T(46, y + 20, r[2], { size: 14, fill: C.muted });
    });
    return S(640, 290, g, 'Kumanda yüzeyleri ve eksenler');
  };

  D.pitot = () => {
    let g = '';
    [80, 110, 140].forEach(y => { g += A(20, y, 120, y, C.faint, 2); });
    g += T(20, 60, 'Hava akışı', { size: 13, fill: C.muted });
    g += `<path d="M206 102 L520 102 L520 118 L206 118 C198 118 196 102 206 102 Z" fill="${C.body}"/>`;
    g += `<path d="M470 118 L496 118 L520 200 L456 200 Z" fill="${C.body2}"/>`;
    g += `<rect x="30" y="200" width="590" height="6" fill="${C.line}"/>`;
    g += `<ellipse cx="202" cy="110" rx="3" ry="6" fill="${C.dark}"/>`;
    const ice = [[150, 96], [168, 112], [182, 100], [192, 120], [160, 128], [200, 108], [176, 88], [140, 116]];
    ice.forEach(([x, y]) => {
      g += `<path d="M${x - 6} ${y} L${x + 6} ${y} M${x - 3} ${y - 5} L${x + 3} ${y + 5} M${x + 3} ${y - 5} L${x - 3} ${y + 5}" stroke="${C.cyan}" stroke-width="2"/>`;
    });
    g += A(250, 60, 208, 98, C.amber, 2) + T(256, 56, 'Giriş buz kristalleriyle tıkanıyor', { size: 13, fill: C.amber, weight: 600 });
    g += `<rect x="520" y="22" width="104" height="56" rx="4" fill="${C.bg}" stroke="${C.red}"/>`;
    g += T(572, 42, 'HIZ (kt)', { size: 11, fill: C.muted, anchor: 'middle', font: V.COND, ls: 1 }) + T(572, 68, '???', { size: 22, fill: C.red, anchor: 'middle', font: V.NUM, weight: 700 });
    g += T(320, 232, 'Toplam basınç ölçülemez → hız göstergeleri çelişir → otopilot devreden çıkar', { size: 13, fill: C.fg, anchor: 'middle' });
    return S(640, 248, g, 'Pitot tüpü buzlanması');
  };

  D.swiss = (s) => {
    s = s || {};
    const labels = s.labels || ['Kurumsal kararlar', 'Gözetim eksikleri', 'Ön koşullar (yorgunluk, iletişim)', 'Anlık hata'];
    let g = '';
    const holes = [[[70, 14], [150, 18], [120, 10]], [[60, 12], [120, 16], [170, 12]], [[90, 14], [120, 15], [160, 10]], [[50, 12], [120, 16], [180, 12]]];
    [130, 240, 350, 460].forEach((x, i) => {
      g += `<path d="M${x} 40 L${x + 44} 22 L${x + 44} 200 L${x} 218 Z" fill="${C.amber}" fill-opacity="${0.92 - i * 0.08}"/>`;
      holes[i].forEach(([y, r]) => { g += `<ellipse cx="${x + 22}" cy="${y + 10}" rx="${r * 0.7}" ry="${r}" fill="${C.bg}"/>`; });
      g += T(x + 22, 238, labels[i], { size: 11.5, fill: C.muted, anchor: 'middle', max: 15, lh: 13 });
    });
    g += A(30, 130, 600, 130, C.red, 3);
    g += T(30, 116, 'Tehlike', { size: 13, fill: C.muted }) + T(606, 116, 'KAZA', { size: 15, fill: C.red, anchor: 'end', weight: 700, font: V.COND, ls: 1 });
    return S(640, 270, g, 'İsviçre peyniri modeli');
  };

  D.blackbox = () => {
    let g = '';
    const box = (x, title, sub) => {
      let b = `<rect x="${x}" y="40" width="200" height="120" rx="6" fill="${C.orange}"/>`;
      b += `<rect x="${x}" y="64" width="200" height="10" fill="${C.fg}" fill-opacity=".85"/><rect x="${x}" y="126" width="200" height="10" fill="${C.fg}" fill-opacity=".85"/>`;
      b += T(x + 100, 100, 'FLIGHT RECORDER', { size: 14, fill: C.dark, anchor: 'middle', weight: 700, font: V.COND, ls: 1 });
      b += T(x + 100, 118, 'DO NOT OPEN', { size: 11, fill: C.dark, anchor: 'middle', font: V.COND, ls: 1 });
      b += `<rect x="${x - 28}" y="80" width="28" height="40" rx="6" fill="${C.body2}"/>`;
      b += T(x + 100, 184, title, { size: 15, anchor: 'middle', weight: 600 }) + T(x + 100, 204, sub, { size: 12.5, fill: C.muted, anchor: 'middle', max: 34, lh: 15 });
      return b;
    };
    g += box(70, 'FDR — Uçuş Veri Kaydedici', 'Hız, irtifa, yön, kumanda girdileri ve yüzlerce parametre');
    g += box(380, 'CVR — Kokpit Ses Kaydedici', 'Kokpitteki konuşmalar, uyarı sesleri ve telsiz trafiği');
    g += T(320, 252, 'Ön taraftaki silindir: su altı yer belirleme vericisi (ULB)', { size: 12.5, fill: C.cyan, anchor: 'middle' });
    return S(640, 266, g, 'Kara kutular');
  };

  D.tcas = () => {
    let g = '';
    g += mini(40, 84, 0.17) + T(40, 132, 'Tu-154 (Bashkirian 2937)', { size: 12.5, weight: 600 });
    g += A(90, 96, 90, 30, C.green, 3) + T(100, 40, 'TCAS: TIRMAN', { size: 13, fill: C.green, weight: 700 });
    g += A(225, 112, 225, 166, C.red, 3) + T(215, 172, 'Kontrolör: ALÇAL', { size: 13, fill: C.red, weight: 700, anchor: 'end' });
    g += `<path d="M130 106 Q240 120 320 196" fill="none" stroke="${C.red}" stroke-width="2.5" stroke-dasharray="7 5"/>`;
    g += mini(600, 84, 0.17, true) + T(580, 70, 'Boeing 757 (DHL 611)', { size: 12.5, weight: 600, anchor: 'end' });
    g += A(540, 112, 540, 160, C.amber, 3) + T(530, 160, 'TCAS: ALÇAL', { size: 13, fill: C.amber, weight: 700, anchor: 'end' });
    g += `<path d="M510 106 Q400 120 320 196" fill="none" stroke="${C.amber}" stroke-width="2.5" stroke-dasharray="7 5"/>`;
    g += `<path d="M308 184 L332 208 M332 184 L308 208" stroke="${C.red}" stroke-width="4"/>`;
    g += T(320, 240, 'İki uçak da alçaldı ve yaklaşık 35.000 ft\'te çarpıştı', { size: 13, fill: C.muted, anchor: 'middle' });
    return S(640, 256, g, 'Überlingen TCAS çelişkisi');
  };

  D.windshear = () => {
    let g = '';
    g += `<ellipse cx="290" cy="40" rx="60" ry="22" fill="${C.faint}"/><ellipse cx="350" cy="34" rx="62" ry="26" fill="${C.faint}"/><ellipse cx="320" cy="52" rx="80" ry="18" fill="${C.faint}"/>`;
    [290, 320, 350].forEach(x => { g += A(x, 72, x, 196, C.cyan, 2.5); });
    g += `<path d="M300 212 Q260 222 140 220" fill="none" stroke="${C.cyan}" stroke-width="2.5"/>` + A(160, 220, 120, 220, C.cyan, 2.5);
    g += `<path d="M340 212 Q380 222 500 220" fill="none" stroke="${C.cyan}" stroke-width="2.5"/>` + A(480, 220, 520, 220, C.cyan, 2.5);
    g += `<line x1="20" y1="232" x2="620" y2="232" stroke="${C.line}" stroke-width="3"/>`;
    g += `<line x1="40" y1="80" x2="600" y2="225" stroke="${C.muted}" stroke-width="1.5" stroke-dasharray="6 6"/>`;
    g += `<path d="M40 80 Q150 92 200 100 Q262 104 320 142 Q400 190 462 232" fill="none" stroke="${C.orange}" stroke-width="3"/>`;
    g += T(60, 130, '1 · Karşı rüzgâr: hız artar, uçak yukarı kalkar', { size: 12.5, fill: C.fg, max: 26, lh: 15 });
    g += T(370, 100, '2 · Güçlü aşağı hava akımı', { size: 12.5, fill: C.fg, max: 22, lh: 15 });
    g += T(500, 168, '3 · Arka rüzgâr: hız ve kaldırma kaybı', { size: 12.5, fill: C.red, max: 20, lh: 15 });
    g += T(40, 70, 'planlanan süzülüş yolu (kesikli)', { size: 11, fill: C.muted });
    return S(640, 250, g, 'Mikro patlama ve rüzgâr kesmesi');
  };

  D.mcas = () => {
    let g = mini(30, 40, 0.8);
    g += `<path d="M96 132 L110 124 L112 132 Z" fill="${C.red}"/>`;
    g += A(150, 200, 108, 138, C.red, 2) + T(110, 216, 'Tek hücum açısı (AoA) sensörü: hatalı yüksek değer', { size: 13, fill: C.red, weight: 600, max: 36, lh: 15 });
    g += `<rect x="250" y="12" width="150" height="42" rx="4" fill="${C.bg}" stroke="${C.amber}"/>`;
    g += T(325, 32, 'MCAS', { size: 16, fill: C.amber, anchor: 'middle', weight: 700, font: V.NUM }) + T(325, 48, '"Hücum açısı çok yüksek!"', { size: 11, fill: C.muted, anchor: 'middle' });
    g += A(500, 50, 486, 98, C.amber, 2.5) + A(520, 52, 506, 100, C.amber, 2.5) + A(540, 54, 526, 102, C.amber, 2.5);
    g += T(630, 30, 'Stabilizeyi tekrar tekrar', { size: 12.5, fill: C.amber, anchor: 'end' }) + T(630, 46, 'burun aşağı trimler', { size: 12.5, fill: C.amber, anchor: 'end' });
    return S(640, 250, g, 'MCAS çalışma mantığı');
  };

  D.wingtip = () => {
    let g = '';
    const vortex = (cx, cy, r, col) => {
      let v = '';
      for (let i = 1; i <= 3; i++) v += `<circle cx="${cx}" cy="${cy}" r="${(r * i) / 3}" fill="none" stroke="${col}" stroke-width="2" stroke-dasharray="${8 + i * 4} 6" opacity="${1 - i * 0.2}"/>`;
      return v;
    };
    g += `<circle cx="40" cy="120" r="22" fill="${C.body}"/><rect x="58" y="116" width="230" height="8" rx="3" fill="${C.body2}"/>`;
    g += vortex(296, 130, 54, C.red) + T(160, 210, 'Winglet yok: güçlü uç girdabı', { size: 13.5, anchor: 'middle', weight: 600 });
    g += `<circle cx="350" cy="120" r="22" fill="${C.body}"/><rect x="368" y="116" width="200" height="8" rx="3" fill="${C.body2}"/>`;
    g += `<path d="M562 116 L578 66 L586 68 L572 124 Z" fill="${C.body2}"/>`;
    g += vortex(588, 76, 24, C.green) + T(470, 210, 'Winglet var: girdap zayıflar', { size: 13.5, anchor: 'middle', weight: 600 });
    g += T(320, 30, 'Önden görünüş', { size: 12, fill: C.muted, anchor: 'middle' });
    return S(640, 230, g, 'Winglet etkisi');
  };

  D.swept = () => {
    let g = '';
    g += `<rect x="40" y="100" width="220" height="40" fill="${C.body2}"/>`;
    g += A(150, 30, 150, 96, C.cyan, 3) + T(160, 44, 'V', { size: 16, fill: C.cyan, font: V.NUM, weight: 700 });
    g += T(150, 180, 'Düz kanat: hava hızının tamamı kanada dik etki eder', { size: 12.5, anchor: 'middle', max: 30, lh: 15 });
    g += `<path d="M360 80 L600 170 L600 200 L360 116 Z" fill="${C.body2}"/>`;
    g += A(470, 30, 470, 110, C.cyan, 3) + T(478, 44, 'V', { size: 16, fill: C.cyan, font: V.NUM, weight: 700 });
    g += A(470, 30, 432, 132, C.green, 3) + T(372, 80, 'V·cos Λ', { size: 14, fill: C.green, font: V.NUM, weight: 700 });
    g += T(480, 226, 'Ok açılı kanat: yalnızca dik bileşen etkili, şok dalgası gecikir', { size: 12.5, anchor: 'middle', max: 34, lh: 15 });
    return S(640, 260, g, 'Ok açılı kanat');
  };

  D.engine = () => {
    let g = `<path d="M60 50 C60 36 80 30 110 30 L560 50 C590 52 600 70 600 120 C600 170 590 188 560 190 L110 210 C80 210 60 204 60 190 Z" fill="none" stroke="${C.body2}" stroke-width="4"/>`;
    g += `<ellipse cx="110" cy="120" rx="14" ry="84" fill="${C.cyan}" fill-opacity=".2" stroke="${C.cyan}"/>`;
    for (let y = 46; y <= 194; y += 12) g += `<line x1="104" y1="${y}" x2="116" y2="${y + 4}" stroke="${C.cyan}" stroke-width="2"/>`;
    g += `<rect x="180" y="96" width="120" height="48" fill="${C.body2}"/>`;
    for (let x = 190; x < 300; x += 12) g += `<line x1="${x}" y1="98" x2="${x}" y2="142" stroke="${C.dark}"/>`;
    g += `<rect x="300" y="96" width="60" height="48" fill="${C.red}" fill-opacity=".8"/><rect x="360" y="96" width="80" height="48" fill="${C.body}"/>`;
    g += `<path d="M440 96 L560 108 L560 132 L440 144 Z" fill="${C.body2}"/>`;
    g += A(130, 70, 590, 70, C.cyan, 3) + A(130, 172, 590, 172, C.cyan, 3) + A(140, 120, 176, 120, C.orange, 3) + A(560, 120, 630, 120, C.orange, 3);
    g += T(240, 88, 'Kompresör', { size: 12, anchor: 'middle', fill: C.muted }) + T(330, 88, 'Yanma', { size: 12, anchor: 'middle', fill: C.red }) + T(400, 88, 'Türbin', { size: 12, anchor: 'middle', fill: C.muted });
    g += T(340, 60, 'Bypass havası: itkinin büyük kısmı', { size: 13, anchor: 'middle', fill: C.cyan, weight: 600 });
    g += T(340, 236, 'Modern turbofanlarda bypass oranı ≈ 9–12 : 1', { size: 13, anchor: 'middle', fill: C.fg });
    return S(640, 250, g, 'Turbofan motor kesiti');
  };

  D.ils = () => {
    let g = T(20, 22, 'Üstten: localizer (yatay hizalama)', { size: 12.5, fill: C.muted });
    g += `<path d="M600 80 L120 40 L120 80 Z" fill="${C.cyan}" fill-opacity=".18"/><path d="M600 80 L120 120 L120 80 Z" fill="${C.amber}" fill-opacity=".18"/>`;
    g += `<rect x="470" y="72" width="130" height="16" fill="${C.line}"/><line x1="120" y1="80" x2="600" y2="80" stroke="${C.fg}" stroke-dasharray="6 6"/>`;
    g += T(20, 160, 'Yandan: glide slope (süzülüş yolu ≈ 3°)', { size: 12.5, fill: C.muted });
    g += `<line x1="20" y1="260" x2="620" y2="260" stroke="${C.line}" stroke-width="3"/><rect x="470" y="256" width="130" height="8" fill="${C.body2}"/>`;
    g += `<line x1="490" y1="258" x2="100" y2="180" stroke="${C.green}" stroke-width="2.5"/>`;
    g += mini(170, 178, 0.14);
    g += T(320, 290, 'Çizim ölçekli değildir; gerçek açı yaklaşık 3 derecedir', { size: 11.5, fill: C.faint, anchor: 'middle' });
    return S(640, 300, g, 'Aletli iniş sistemi');
  };

  D.mach = () => {
    let g = '';
    for (let k = 4; k >= 1; k--) g += `<circle cx="${250 - 14 * k}" cy="120" r="${22 * k}" fill="none" stroke="${C.cyan}" stroke-opacity="${1 - k * 0.15}"/>`;
    g += `<circle cx="250" cy="120" r="5" fill="${C.fg}"/>` + T(160, 232, 'Ses altı (Mach < 1)', { size: 13.5, anchor: 'middle', weight: 600 });
    for (let k = 4; k >= 1; k--) g += `<circle cx="${600 - 36 * k}" cy="120" r="${22 * k}" fill="none" stroke="${C.amber}" stroke-opacity="${1 - k * 0.15}"/>`;
    g += `<line x1="600" y1="120" x2="470" y2="20" stroke="${C.red}" stroke-width="2.5"/><line x1="600" y1="120" x2="470" y2="220" stroke="${C.red}" stroke-width="2.5"/>`;
    g += `<circle cx="600" cy="120" r="5" fill="${C.fg}"/>` + T(480, 246, 'Ses üstü (Mach > 1): şok konisi → sonik patlama', { size: 13.5, anchor: 'middle', weight: 600, max: 34, lh: 16 });
    g += `<line x1="320" y1="20" x2="320" y2="220" stroke="${C.bezel}"/>`;
    return S(640, 270, g, 'Ses hızı ve şok konisi');
  };

  D.transponder = (s) => {
    s = s || {};
    const codes = [['7500', 'Uçak kaçırma'], ['7600', 'Telsiz arızası'], ['7700', 'Genel acil durum']];
    let g = '';
    codes.forEach((c, i) => {
      const x = 30 + i * 200, on = s.hl === c[0];
      g += `<rect x="${x}" y="40" width="180" height="80" rx="6" fill="${C.bg}" stroke="${on ? C.orange : C.line}" stroke-width="${on ? 3 : 1.5}"/>`;
      g += T(x + 90, 96, c[0], { size: 40, anchor: 'middle', font: V.NUM, weight: 700, fill: on ? C.orange : C.green });
      g += T(x + 90, 150, c[1], { size: 15, anchor: 'middle', weight: 600, fill: on ? C.fg : C.muted });
    });
    g += T(320, 22, 'SQUAWK — transponder acil durum kodları', { size: 12.5, anchor: 'middle', fill: C.muted, font: V.COND, ls: 1 });
    return S(640, 175, g, 'Transponder kodları');
  };

  D.runwaynum = () => {
    let g = `<circle cx="320" cy="135" r="110" fill="none" stroke="${C.line}" stroke-width="2"/>`;
    [['K', 320, 18], ['D', 446, 141], ['G', 320, 266], ['B', 194, 141]].forEach(([l, x, y]) => { g += T(x, y, l, { size: 15, anchor: 'middle', fill: C.muted, weight: 700, font: V.COND }); });
    g += `<rect x="200" y="121" width="240" height="28" fill="${C.line}"/><line x1="230" y1="135" x2="410" y2="135" stroke="${C.fg}" stroke-dasharray="10 8"/>`;
    g += T(222, 141, '09', { size: 16, anchor: 'middle', font: V.NUM, weight: 700, fill: C.orange });
    g += T(418, 141, '27', { size: 16, anchor: 'middle', font: V.NUM, weight: 700, fill: C.cyan });
    g += A(240, 175, 400, 175, C.orange, 2) + T(320, 196, 'Pist 09 → 090° (doğu)', { size: 13, anchor: 'middle', fill: C.orange });
    g += A(400, 95, 240, 95, C.cyan, 2) + T(320, 86, 'Pist 27 → 270° (batı)', { size: 13, anchor: 'middle', fill: C.cyan });
    return S(640, 280, g, 'Pist numaralandırma');
  };
})();
