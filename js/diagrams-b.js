/* Kara Kutu — açıklama diyagramları (2/2): kaza senaryoları. */
(function () {
  'use strict';
  const V = window.KKVisuals, C = V.C, T = V.text, A = V.arrow, S = V.svg, D = V.dia;
  const mini = D._mini, topPlane = D._topPlane;

  D.window = () => {
    let g = '';
    [0, 1, 2].forEach(i => { g += `<rect x="${90 - i * 16}" y="${50 - i * 16}" width="${120 + i * 32}" height="${120 + i * 32}" fill="none" stroke="${C.faint}" stroke-dasharray="4 4"/>`; });
    g += `<rect x="90" y="50" width="120" height="120" fill="${C.panel2}" stroke="${C.body}" stroke-width="3"/>`;
    [[90, 50], [210, 50], [90, 170], [210, 170]].forEach(([x, y]) => {
      g += `<circle cx="${x}" cy="${y}" r="16" fill="${C.red}" fill-opacity=".35"/><circle cx="${x}" cy="${y}" r="6" fill="${C.red}"/>`;
    });
    g += T(150, 230, 'Keskin köşe: gerilim köşelerde yığılır', { size: 13.5, anchor: 'middle', weight: 600, fill: C.red });
    [0, 1, 2].forEach(i => { g += `<rect x="${430 - i * 16}" y="${50 - i * 16}" width="${120 + i * 32}" height="${120 + i * 32}" rx="${50 + i * 16}" fill="none" stroke="${C.green}" stroke-opacity=".6" stroke-dasharray="4 4"/>`; });
    g += `<rect x="430" y="50" width="120" height="120" rx="50" fill="${C.panel2}" stroke="${C.body}" stroke-width="3"/>`;
    g += T(490, 230, 'Yuvarlak köşe: gerilim eşit dağılır', { size: 13.5, anchor: 'middle', weight: 600, fill: C.green });
    return S(640, 250, g, 'Pencere köşelerinde gerilim');
  };

  D.tenerife = () => {
    let g = `<rect x="20" y="96" width="600" height="52" fill="${C.line}"/>`;
    g += `<line x1="40" y1="122" x2="600" y2="122" stroke="${C.fg}" stroke-dasharray="14 10" stroke-opacity=".6"/>`;
    [['C1', 200], ['C2', 300], ['C3', 400], ['C4', 500]].forEach(([l, x]) => {
      g += `<rect x="${x - 8}" y="148" width="16" height="40" fill="${C.bezel}"/>` + T(x, 204, l, { size: 12, anchor: 'middle', fill: C.muted, font: V.NUM });
    });
    g += topPlane(80, 122, 0.12, 90) + A(110, 80, 190, 80, C.orange, 3) + T(40, 70, 'KLM 4805: izinsiz kalkış', { size: 13, fill: C.orange, weight: 700 });
    g += topPlane(470, 122, 0.12, -90) + T(470, 70, 'Pan Am 1736: hâlâ pistte', { size: 13, fill: C.cyan, weight: 700, anchor: 'middle' });
    g += `<path d="M458 110 L482 134 M482 110 L458 134" stroke="${C.red}" stroke-width="4"/>`;
    g += `<rect x="20" y="40" width="600" height="160" fill="${C.muted}" fill-opacity=".12"/>`;
    g += T(600, 30, 'Yoğun sis', { size: 12, fill: C.muted, anchor: 'end' });
    g += T(320, 232, 'Kuleden: "OK… kalkış için bekleyin" — "bekleyin" kısmı eşzamanlı telsiz yayınında kayboldu', { size: 12.5, anchor: 'middle', max: 60, lh: 15 });
    return S(640, 264, g, 'Tenerife pist düzeni');
  };

  D.fuel = () => {
    let g = '';
    const tank = (x, frac, col, title, val) => {
      let t = `<rect x="${x}" y="30" width="200" height="140" rx="8" fill="${C.bg}" stroke="${C.line}" stroke-width="2"/>`;
      t += `<rect x="${x + 4}" y="${30 + 4 + (132 * (1 - frac))}" width="192" height="${132 * frac}" rx="5" fill="${col}" fill-opacity=".75"/>`;
      t += T(x + 100, 194, title, { size: 14, anchor: 'middle', weight: 600 }) + T(x + 100, 214, val, { size: 13, anchor: 'middle', fill: C.muted, font: V.NUM });
      return t;
    };
    g += tank(70, 1, C.cyan, 'Gereken yakıt', '22.300 kg');
    g += tank(370, 0.45, C.amber, 'Gerçekte yüklenen', '≈ 22.300 lb ≈ 10.100 kg');
    g += T(320, 248, 'Litre → kilogram yerine litre → pound katsayısı (1,77) kullanıldı', { size: 13, anchor: 'middle', fill: C.red });
    return S(640, 262, g, 'Gimli yakıt hatası');
  };

  D.deepstall = () => {
    let g = '';
    g += `<rect x="370" y="70" width="260" height="90" rx="40" fill="${C.amber}" fill-opacity=".14"/>`;
    for (let i = 0; i < 9; i++) {
      const x = 390 + (i % 5) * 50, y = 88 + Math.floor(i / 5) * 40 + (i % 2) * 10;
      g += `<path d="M${x} ${y} a12 12 0 1 1 12 12" fill="none" stroke="${C.amber}" stroke-width="2"/>`;
    }
    g += `<g transform="rotate(16 320 120)">${V.airliner({ ttail: true })}</g>`;
    [190, 216, 242].forEach(y => { g += A(20, y, 120, y, C.faint, 2); });
    g += T(20, 178, 'Bağıl rüzgâr', { size: 12, fill: C.muted });
    g += T(620, 40, 'Kanadın türbülanslı izi T-kuyruğu örter', { size: 13, fill: C.amber, anchor: 'end', weight: 600 });
    g += T(320, 252, 'İrtifa dümeni etkisini yitirir, burun aşağı indirilemez', { size: 13, anchor: 'middle' });
    return S(640, 266, g, 'Derin stall');
  };

  D.volcano = () => {
    let g = `<path d="M40 230 L150 120 L176 118 L290 230 Z" fill="${C.body2}" fill-opacity=".5"/>`;
    [[200, 90, 60], [270, 70, 70], [350, 60, 70], [430, 66, 60], [500, 74, 50]].forEach(([x, y, r]) => { g += `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.45}" fill="${C.faint}" fill-opacity=".55"/>`; });
    g += `<path d="M150 118 Q170 100 200 90" fill="none" stroke="${C.faint}" stroke-width="10" stroke-opacity=".5"/>`;
    g += `<path d="M30 62 L330 62" stroke="${C.cyan}" stroke-width="3"/>`;
    g += `<path d="M330 62 Q430 110 500 170" fill="none" stroke="${C.red}" stroke-width="3" stroke-dasharray="8 6"/>`;
    g += `<path d="M500 170 Q540 190 620 150" fill="none" stroke="${C.green}" stroke-width="3"/>`;
    g += T(30, 40, '~37.000 ft: kül bulutu, 4 motor durdu', { size: 13, fill: C.red, weight: 600 });
    g += T(470, 214, '~13.000 ft: motorlar yeniden çalıştı', { size: 13, fill: C.green, weight: 600, anchor: 'middle' });
    g += T(470, 130, 'Motorsuz süzülüş', { size: 12, fill: C.muted });
    return S(640, 240, g, 'Volkan külü ve motor kaybı');
  };

  D.radioalt = () => {
    let g = '';
    const box = (x, y, w, lbl, val, col) =>
      `<rect x="${x}" y="${y}" width="${w}" height="74" rx="6" fill="${C.bg}" stroke="${col}" stroke-width="2"/>` +
      T(x + w / 2, y + 24, lbl, { size: 12, anchor: 'middle', fill: C.muted, font: V.COND, ls: 1 }) +
      T(x + w / 2, y + 56, val, { size: 24, anchor: 'middle', fill: col, font: V.NUM, weight: 700 });
    g += box(30, 30, 260, 'SOL RADYO ALTİMETRE', '−8 ft', C.red);
    g += box(350, 30, 260, 'GERÇEK YÜKSEKLİK', '≈ 1.950 ft', C.green);
    g += A(160, 108, 280, 150, C.amber, 2.5);
    g += box(180, 150, 280, 'OTOMATİK GAZ', 'RETARD → RÖLANTİ', C.amber);
    return S(640, 240, g, 'Radyo altimetre arızası');
  };

  D.hydraulics = () => {
    let g = mini(60, 40, 0.7, false, { engines: 3, trijet: true });
    const cols = [C.cyan, C.green, C.magenta];
    cols.forEach((c, i) => {
      const y = 186 + i * 14;
      g += `<path d="M80 ${y} L370 ${y} L${404 + i * 6} 96" fill="none" stroke="${c}" stroke-width="3"/>`;
      g += T(74, y + 4, `Hidrolik ${i + 1}`, { size: 11.5, fill: c, anchor: 'end' });
    });
    g += `<polygon points="412,52 420,70 440,64 428,80 444,92 424,92 418,110 408,94 390,100 400,82 386,70 404,70" fill="${C.red}"/>`;
    g += `<path d="M392 88 L438 108 M396 108 L436 86" stroke="${C.orange}" stroke-width="3"/>`;
    g += T(620, 196, 'Kuyruk motorunun fan diski parçalandı;', { size: 12.5, anchor: 'end', fill: C.fg }) + T(620, 212, 'şarapnel üç hattı birden kesti', { size: 12.5, anchor: 'end', fill: C.fg });
    return S(640, 240, g, 'Üç hidrolik sistemin kaybı');
  };

  D.cfit = () => {
    let g = `<path d="M260 230 L420 60 L470 90 L560 30 L640 230 Z" fill="${C.body2}" fill-opacity=".45"/>`;
    g += `<rect x="0" y="40" width="640" height="70" fill="${C.muted}" fill-opacity=".14"/>`;
    g += mini(30, 70, 0.32);
    g += `<path d="M210 112 L380 112" stroke="${C.cyan}" stroke-width="2.5" stroke-dasharray="8 6"/>`;
    g += `<rect x="40" y="160" width="190" height="52" rx="6" fill="${C.bg}" stroke="${C.red}" stroke-width="2"/>`;
    g += T(135, 194, '"PULL UP!"', { size: 22, anchor: 'middle', font: V.NUM, weight: 700, fill: C.red });
    g += T(330, 250, 'Uçak arızasız; ekip araziye yaklaştığını fark etmiyor', { size: 13, anchor: 'middle', fill: C.fg });
    return S(640, 264, g, 'Kontrollü uçuşla araziye çarpma');
  };

  D.birds = () => {
    let g = mini(150, 40, 0.75);
    const bird = (x, y) => `<path d="M${x - 10} ${y} q5 -7 10 0 q5 -7 10 0" fill="none" stroke="${C.fg}" stroke-width="2"/>`;
    [[60, 120], [80, 150], [40, 160], [100, 128], [70, 186], [110, 170], [30, 136]].forEach(([x, y]) => { g += bird(x, y); });
    g += `<circle cx="351" cy="152" r="28" fill="none" stroke="${C.red}" stroke-width="3"/>`;
    g += T(380, 220, 'Kuş yutulması: iki motorda da itki kaybı', { size: 13.5, fill: C.red, weight: 600, anchor: 'middle' });
    return S(640, 240, g, 'Kuş çarpması');
  };

  D.decompression = () => {
    let g = mini(20, 30, 0.95);
    g += `<rect x="230" y="118" width="24" height="28" fill="${C.bg}" stroke="${C.red}" stroke-width="2"/>`;
    [[242, 112, 242, 40], [258, 122, 320, 60], [226, 122, 170, 60]].forEach(([a, b, c, d]) => { g += A(a, b, c, d, C.amber, 2.5); });
    g += T(330, 30, 'Kabin basıncı saniyeler içinde dış ortama eşitlenir', { size: 13, fill: C.amber, max: 30, lh: 15 });
    g += T(320, 236, 'Oksijen maskeleri düşer; ekip acil alçalma yapar', { size: 13, anchor: 'middle' });
    return S(640, 250, g, 'Ani dekompresyon');
  };
})();
