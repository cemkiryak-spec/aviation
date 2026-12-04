/* Kara Kutu — Telefon jokeri: her seferinde farklı kişiler, farklı uzmanlıklar ve konuşma tarzları.
   Bilgi modeli: kişinin kategori uzmanlığı ve sorunun zorluğu, cevabın doğruluğunu ve kişinin ne kadar emin konuştuğunu belirler. */
(function () {
  'use strict';

  const P = [
    { id: 'ayse', name: 'Kaptan Ayşe Demir', role: '22 yıllık geniş gövde kaptanı', color: '#46d4ff', exp: { tek: .9, ops: .9, tip: .8, kaza: .75, oncu: .45, tr: .5, askeri: .35 },
      greet: ['Alo {p}, Ayşe ben. Neyse ki bugün izinliyim, sor bakalım.', 'Roger {p}, frekanstayım. Oku soruyu.'],
      think: ['Kontrol listesi gibi tek tek eleyelim…', 'Şıkları bir daha düşüneyim… tamam.'],
      sure: ['Net söylüyorum: {L}, "{A}". Bunu hem simülatörde hem gerçekte gördüm.', 'Cevap {L}: "{A}". Kilitle, onaylıyorum.'],
      lean: ['Ben {L} derim, "{A}". Ama yüzde yüz emin değilim; son karar kaptanın, yani senin.', 'İçgüdüm {L} diyor: "{A}". Yüzde yetmiş eminim.'],
      guess: ['Bu benim branşım değil. Zorunda kalsam {L} derdim ama bu tahmin.', 'Açık konuşayım, bilmiyorum. {L} diyorum, yazı tura gibi.'],
      none: ['Bilmediğim konuda seni yanlış yönlendirmem. Bu sefer pas, belki seyirci bilir.'],
      bye: ['İyi uçuşlar, dikkatini kaybetme!', 'Bol şans {p}, over and out.'] },
    { id: 'mehmet', name: 'Mehmet Yıldız', role: 'Emekli hava trafik kontrolörü', color: '#3ee083', exp: { ops: .95, kaza: .8, tek: .6, tip: .55, oncu: .4, tr: .45, askeri: .3 },
      greet: ['Alo, Kule… pardon, alışkanlık. Mehmet ben, buyur {p}.', '{p}, seni net duyuyorum, okuyabilirsin.'],
      think: ['Stand by… bekle…', 'Bunu bir ayırma mesafesi gibi düşüneyim…'],
      sure: ['Teyit ediyorum: {L}, "{A}". Kulede yıllarca konuştuk bunu.', 'Kesin {L}: "{A}". Okuduğunu tekrar et ve kilitle.'],
      lean: ['Ben {L}\'ye yatkınım: "{A}". Ufak bir şüphem var ama.', 'Radarda pek net değil ama {L} görünüyor: "{A}".'],
      guess: ['Bu sorunun radar kapsamı dışındayım. Tahminim {L}.', 'Emin değilim; {L} desem yalan olmaz ama doğru da olmayabilir.'],
      none: ['Negatif, bu konuda bilgim yok. Kafanı karıştırmayayım.'],
      bye: ['Frekansı bırakıyorum, iyi şanslar!', 'Bol şans {p}, iyi günler.'] },
    { id: 'selin', name: 'Prof. Dr. Selin Arslan', role: 'Havacılık tarihçisi', color: '#ff5cd6', exp: { oncu: .95, tr: .9, askeri: .75, kaza: .6, tip: .55, tek: .4, ops: .35 },
      greet: ['Merhaba {p}! Tarihle ilgiliyse doğru kişiyi aradın.', 'Alo, Selin ben. Ders arasındayım, hızlıca dinliyorum.'],
      think: ['Kaynakları zihnimde tarıyorum…', 'Kronolojiye göre düşünelim…'],
      sure: ['Bu, tarih kitaplarında net: {L}, "{A}".', 'Hiç tereddüt etmeden {L}: "{A}". Derste her yıl anlatırım.'],
      lean: ['Arşivden hatırladığım kadarıyla {L}, "{A}". Ama tarihleri bazen karıştırırım.', '{L} olmalı: "{A}". Yine de dipnotlu bir "galiba".'],
      guess: ['Teknik ayrıntı benim alanım değil. Tahminen {L}.', 'Burada bilgim sınırlı; {L} desem de pek güvenme.'],
      none: ['Bunu bilmiyorum ve uydurmak bir tarihçiye yakışmaz.'],
      bye: ['Kolay gelsin, sonra hikâyesini anlatırım!', 'Bol şans, tarih yazmanı bekliyorum.'] },
    { id: 'murat', name: 'Murat Kaya', role: 'Kaza kırım inceleme uzmanı', color: '#ffb62e', exp: { kaza: .95, tek: .8, ops: .7, tip: .6, oncu: .4, tr: .45, askeri: .3 },
      greet: ['Murat ben. Kaza raporuysa raflarımda vardır.', 'Alo {p}, sahada değilim, dinliyorum.'],
      think: ['Olay zincirini kafamda kuruyorum…', 'Raporun sonuç bölümünü hatırlamaya çalışıyorum…'],
      sure: ['Nihai raporda yazıyor: {L}, "{A}". Eminim.', 'Kanıtlar açık: {L}, "{A}".'],
      lean: ['Bulgulara göre en olası {L}: "{A}". Ama kesin hüküm vermem.', 'Ön değerlendirmem {L}: "{A}".'],
      guess: ['Bu benim incelediğim konulardan değil. {L} diyelim ama dayanağım yok.'],
      none: ['Kanıt yoksa yorum da yok. Bu soruda yardımcı olamam.'],
      bye: ['Dikkatli ol, emniyet önce gelir!', 'Kolay gelsin {p}.'] },
    { id: 'hakan', name: 'Hakan "Usta" Çelik', role: 'Uçak bakım teknisyeni', color: '#ff7a1a', exp: { tek: .9, tip: .85, kaza: .6, ops: .5, askeri: .5, oncu: .3, tr: .4 },
      greet: ['Ooo {p}, hangardayım ama söyle.', 'Usta burada, motor kapağı açık, çabuk söyle!'],
      think: ['Dur, anahtarı bırakayım…', 'Hmm, bu parçayı sökmüş takmıştım ben…'],
      sure: ['Kesin {L}: "{A}". Elimle dokundum ben ona.', 'Gözüm kapalı {L} derim: "{A}".'],
      lean: ['Bence {L}, "{A}". Ama yemin edemem.', '{L} gibi ya, "{A}"… yüzde altmış-yetmiş.'],
      guess: ['Bu kitap bilgisi, ben vidacıyım. Salla {L}.', 'Valla bilmiyorum, {L} diyorum ama sorumluluk almam.'],
      none: ['Hiç fikrim yok, yanlış yönlendirmeyeyim.'],
      bye: ['Hadi kolay gelsin, ben motora döndüm!', 'Bol şans usta!'] },
    { id: 'elif', name: 'Elif Şahin', role: 'Kabin amiri, 15 yıllık', color: '#46d4ff', exp: { ops: .7, kaza: .65, tip: .6, tek: .4, oncu: .4, tr: .55, askeri: .2 },
      greet: ['Elif ben, aktarmadayım, çabuk söyle!', 'Hoş geldiniz… ay pardon, anons modundayım. Söyle {p}.'],
      think: ['Servis arabası gibi tek tek gidiyorum…', 'Eğitimlerde anlatmışlardı bunu…'],
      sure: ['Bu kesin {L}: "{A}". Güvenlik eğitiminde her yıl görüyoruz.'],
      lean: ['{L} diyeceğim, "{A}". Ama içim tam rahat değil.', 'Galiba {L}: "{A}". Öyle hatırlıyorum.'],
      guess: ['Kokpitteki işler benden uzak. Tahminim {L}.', 'Bilmiyorum valla, {L} desem?'],
      none: ['Hiç bilmiyorum, kusura bakma.'],
      bye: ['Kemerini bağla, bol şans!', 'Kazan gel!'] },
    { id: 'riza', name: 'Rıza Dede', role: 'Emekli Hava Kuvvetleri astsubayı, 78 yaşında', color: '#8da4c0', story: true, exp: { askeri: .85, tr: .8, oncu: .7, tip: .5, kaza: .45, tek: .35, ops: .3 },
      greet: ['Alo? Alooo? {p} sen misin evladım? Ses geliyor mu?', 'Evladım {p}, televizyonu kısayım, söyle bakalım.'],
      story: ['Bizim zamanımızda Eskişehir\'de F-104\'ler vardı, ne uçaklardı onlar…', 'Ben gençken hangar nöbetinde sabahlara kadar motor sesi dinlerdim, neyse, sonra anlatırım…'],
      think: ['Gözlüğümü takayım… şimdi…', 'Dur bakalım, aklım bir yerden çıkaracak…'],
      sure: ['O zamanları bizzat yaşadım evladım: {L}, "{A}"!', '{L}! "{A}"! Bunu bilmeyen havacı değildir.'],
      lean: ['Hafızam eskisi gibi değil ama {L} diyorum: "{A}".', 'Sanki {L}… "{A}"… öyleydi galiba.'],
      guess: ['Bunlar yeni zaman işleri evladım. {L} de geç.', 'Vallahi bilmem, {L} deyiver.'],
      none: ['Hatırlamıyorum evladım, kusura bakma.'],
      bye: ['Haydi, Allah utandırmasın!', 'Kazanırsan bana baklava getir!'] },
    { id: 'deniz', name: 'Deniz', role: 'Model uçak meraklısı yeğen, 14 yaşında', color: '#3ee083', exp: { tip: .85, askeri: .7, tek: .6, kaza: .45, ops: .45, tr: .4, oncu: .35 },
      greet: ['Yoo {p}! Canlı yayında mıyız şu an? Sor sor!', 'Aaa {p}! Yarışmadasın değil mi? Hadi sor!'],
      think: ['Dur, YouTube\'da izlemiştim bunu…', 'Bir saniye, simülatörde uçmuştum bununla…'],
      sure: ['Bu çok kolay ya: {L}! "{A}". Odamda maketi var!', 'Kesin {L}: "{A}". O sayfayı ezberledim.'],
      lean: ['Bence {L}, "{A}"… ama sınavlarda da böyle deyip yanlış yapıyorum.', '{L} sanki: "{A}". Yüzde yetmiş.'],
      guess: ['Hiç bilmiyorum ya… {L} de bari.', 'Bu bizim müfredatta yoktu. {L}?'],
      none: ['Yok, bilmiyorum, başka birini ara!'],
      bye: ['Kazanırsan bana oyun konsolu!', 'Hadi bay, ekrandan izliyorum!'] },
    { id: 'burak', name: 'Burak Özkan', role: 'Havacılık muhabiri', color: '#ffb62e', exp: { tip: .75, kaza: .75, ops: .65, tr: .6, tek: .55, askeri: .55, oncu: .5 },
      greet: ['Burak ben, haber yetiştiriyorum ama sana her zaman vaktim var.', 'Alo {p}, son dakika gibi bir şey mi? Sor!'],
      think: ['Arşivime bakıyorum…', 'Bununla ilgili bir haber yapmıştım…'],
      sure: ['Kaynağım sağlam: {L}, "{A}".', 'Yazmıştım bunu: {L}, "{A}".'],
      lean: ['Teyitsiz haber gibi ama {L}: "{A}".', 'Bence {L}: "{A}". Tek kaynaklı ama, dikkat.'],
      guess: ['Doğrulayamadığım şeyi söylemem normalde ama… {L}?', 'Bilmiyorum; spekülasyon olarak {L}.'],
      none: ['Bunu bilmiyorum, uydurma haber yapmam.'],
      bye: ['Haberini yaparız, sen kazan!', 'Bol şans, manşet ol!'] },
    { id: 'cem', name: 'Cem', role: 'Uçuş simülatörü tutkunu arkadaş', color: '#46d4ff', exp: { tek: .8, tip: .75, ops: .7, kaza: .55, askeri: .5, oncu: .35, tr: .35 },
      greet: ['Cem ben, kulaklık takılı, simde alçalıyordum. Söyle!', '{p}! Otopilotu açtım, dinliyorum.'],
      think: ['Dur, kokpit paneline bakıyorum…', 'Bu kontrol listesinde vardı…'],
      sure: ['Kesin {L}: "{A}". Yüz kere yaptım bunu simde.', '{L}! "{A}". Hiç düşünme.'],
      lean: ['{L} gibi: "{A}". Ama sim gerçek hayat değil tabii.', 'Bence {L}: "{A}".'],
      guess: ['Bu tarih sorusu, ben düğmelerden anlarım. {L}?', 'Bilmiyorum ya, {L} salla.'],
      none: ['Hiç fikrim yok, kusura bakma.'],
      bye: ['Hadi ben piste dönüyorum, bol şans!', 'Kazan da kutlayalım!'] },
    { id: 'zeynep', name: 'Dr. Zeynep Kurt', role: 'Aerodinamik mühendisi', color: '#ff5cd6', exp: { tek: .95, tip: .8, askeri: .8, tr: .75, kaza: .55, oncu: .5, ops: .4 },
      greet: ['Zeynep ben, rüzgâr tüneli testindeydim, dinliyorum.', 'Merhaba {p}, mühendislik sorusu olsun lütfen!'],
      think: ['Denklemleri kafamda çözüyorum…', 'Fiziğine bakalım…'],
      sure: ['Fizik yalan söylemez: {L}, "{A}".', 'Kesin {L}: "{A}". İstersen hesabını da yaparım.'],
      lean: ['Mühendislik sezgim {L} diyor: "{A}".', '{L} olası görünüyor: "{A}". Tolerans payıyla.'],
      guess: ['Bu tarih kısmı benden değil. {L} diyorum ama verim yok.', 'Bilmiyorum; düşük güvenle {L}.'],
      none: ['Bu konuda verim yok, cevap vermeyeyim.'],
      bye: ['Başarılar, kaldırma kuvveti seninle olsun!', 'Bol şans {p}!'] },
    { id: 'kerem', name: 'Kerem', role: 'Uçak fotoğrafçısı (spotter)', color: '#3ee083', exp: { tip: .9, ops: .7, askeri: .6, kaza: .5, tr: .5, tek: .45, oncu: .4 },
      greet: ['Kerem ben, pist kenarındayım, motor sesi var, yüksek sesle konuş!', 'Alo {p}! Tam bir A350 iniyordu, söyle!'],
      think: ['Fotoğraf arşivimi düşünüyorum…', 'Kuyruk tescilinden hatırlamaya çalışıyorum…'],
      sure: ['Bunun fotoğrafını çektim ben: {L}, "{A}"!', '{L} kesin: "{A}". Gözüm kapalı tanırım.'],
      lean: ['{L} diyorum: "{A}". Siluetinden öyle hatırlıyorum.', 'Galiba {L}: "{A}".'],
      guess: ['Fotoğrafını çekmediğim konu, {L} diyorum.', 'Bilmiyorum, {L}?'],
      none: ['Yok, bilmiyorum. Motor sesinden duyamadım da zaten!'],
      bye: ['Bol şans, uçak geliyor, kapatıyorum!', 'Hadi, kazan gel!'] },
    { id: 'nermin', name: 'Annem (Nermin Hanım)', role: 'Bulmaca ustası', color: '#ff7a1a', exp: { tr: .4, oncu: .35, kaza: .3, tip: .2, tek: .15, ops: .2, askeri: .2 },
      greet: ['Alo yavrum! Televizyondan izliyoruz, baban heyecandan ayakta!', '{p}! Yemek yedin mi? Neyse, sor bakalım.'],
      think: ['Dur gözlüğümü bulayım…', 'Babana soruyorum… "Bey, sen bilir misin?"…'],
      sure: ['Bulmacada çıkmıştı bu! {L}: "{A}".'],
      lean: ['Ben {L} derim yavrum: "{A}". İçimden öyle geliyor.', 'Annelik sezgisi: {L}.'],
      guess: ['Ben ne bileyim yavrum uçaktan, {L} de geç.', 'Vallahi bilmiyorum, {L} güzel bir harf.'],
      none: ['Hiç bilmiyorum yavrum, babana da sordum, o da bilmiyor.'],
      bye: ['Kazanırsan dolma yaparım!', 'Üzülme yavrum, sen her halükârda kazandın!'] },
    { id: 'tolga', name: 'Albay (E) Tolga Aydın', role: 'Emekli F-16 pilotu', color: '#46d4ff', exp: { askeri: .95, tek: .75, tip: .75, ops: .7, tr: .7, kaza: .55, oncu: .5 },
      greet: ['Aydın ben. Kısa ve net, soruyu oku.', 'Albay Tolga, dinliyorum {p}.'],
      think: ['Hedefi kilitliyorum…', 'Brifing gibi gideceğim, bir saniye…'],
      sure: ['Net: {L}, "{A}". Tamam, bitti.', 'Kesin {L}: "{A}". Tekrar etmeyeceğim.'],
      lean: ['{L} muhtemel: "{A}". Risk sende.', 'Tahminim {L}: "{A}". Ama tam görüş yok.'],
      guess: ['Sivil havacılık ayrıntısı, uzmanlığım dışı. {L}?', 'Bilmiyorum. {L} de.'],
      none: ['Bilmediğim konuda konuşmam. Pas.'],
      bye: ['Başarılar, görev tamamlansın!', 'Bol şans, rüzgâr arkanda olsun.'] },
    { id: 'nilay', name: 'Nilay Akın', role: 'Havalimanı meteoroloğu', color: '#3ee083', exp: { ops: .75, kaza: .7, tek: .6, tip: .4, tr: .4, oncu: .35, askeri: .3 },
      greet: ['Nilay ben, METAR raporu yazıyordum, sor!', 'Alo {p}, bugün gökyüzü açık, sor bakalım!'],
      think: ['Hava haritasına bakar gibi bakıyorum…', 'Bulut tabanını hesaplar gibi düşünüyorum…'],
      sure: ['Bu kesin {L}: "{A}". Hava kadar açık.'],
      lean: ['Tahminim {L}: "{A}". Yağış ihtimali gibi, yüzde yetmiş.', '{L} görünüyor: "{A}".'],
      guess: ['Bu konu benim radarımda yok, {L} diyorum.', 'Bilmiyorum, {L}?'],
      none: ['Görüş sıfır, bilmiyorum.'],
      bye: ['Rüzgâr arkandan essin!', 'Bol şans, bulutsuz bir gün dilerim!'] },
    { id: 'okan', name: 'Okan Er', role: 'Havalimanı yer hizmetleri şefi', color: '#ffb62e', exp: { ops: .85, tip: .65, tr: .5, kaza: .45, tek: .45, oncu: .3, askeri: .25 },
      greet: ['Okan ben, apronda koşturuyorum, çabuk!', '{p}! Uçağı geri itiyorduk, söyle.'],
      think: ['Bagaj etiketlerinden hatırlıyorum…', 'Bir saniye…'],
      sure: ['Her gün görüyorum: {L}, "{A}".'],
      lean: ['{L} diyorum: "{A}". Aşağı yukarı.', 'Bence {L}: "{A}".'],
      guess: ['Bilmem ki, {L}?', 'Hiç emin değilim, {L}.'],
      none: ['Bilmiyorum kardeşim, başkasını ara.'],
      bye: ['Kolay gelsin, uçak bekliyor!', 'Bol şans!'] },
    { id: 'ferhat', name: 'Ferhat Bilgin', role: 'Eski bilgi yarışması şampiyonu', color: '#ff5cd6', exp: { kaza: .65, oncu: .65, tip: .6, tek: .6, ops: .55, tr: .7, askeri: .55 },
      greet: ['Ferhat ben! Yarışma demek, en sevdiğim. Sor!', 'Ooo {p}, jokeri bana harcadın, hakkını vereyim.'],
      think: ['Eleme yöntemiyle gidiyorum…', 'Şıkların yapısına bakıyorum…'],
      sure: ['Bu bilinen bir soru: {L}, "{A}".'],
      lean: ['Eleme yaparsam {L} kalıyor: "{A}".', 'Yarışma mantığıyla {L}: "{A}".'],
      guess: ['Bilmiyorum ama yarışmacı içgüdüm {L} diyor.', 'Tahmin: {L}.'],
      none: ['Bunu bilmiyorum, dürüst olayım.'],
      bye: ['Hadi şampiyon, göster kendini!', 'Bol şans, son soruda görüşürüz!'] },
    { id: 'ece', name: 'Ece Tunç', role: 'Pilot adayı, uçuş okulunda', color: '#46d4ff', exp: { ops: .75, tek: .7, tip: .55, kaza: .5, oncu: .45, tr: .45, askeri: .3 },
      greet: ['Ece ben, ders arasıydı, tam zamanında!', 'Alo {p}! Lisans sınavına çalışıyordum, sor!'],
      think: ['Ders notlarımı düşünüyorum…', 'Bunu sınavda sormuşlardı…'],
      sure: ['Bu ders kitabında var: {L}, "{A}".'],
      lean: ['{L} diye hatırlıyorum: "{A}".', 'Sanırım {L}: "{A}".'],
      guess: ['Daha o üniteye gelmedik, {L}?', 'Bilmiyorum, {L} desem?'],
      none: ['Bu konu müfredatta yok, bilmiyorum.'],
      bye: ['Bol şans, ben derse döndüm!', 'Başarılar!'] },
    { id: 'halil', name: 'Halil Hoca', role: 'Lise tarih öğretmeni', color: '#8da4c0', exp: { tr: .8, oncu: .7, askeri: .65, kaza: .4, tip: .3, tek: .25, ops: .25 },
      greet: ['Halil Hoca, buyurun {p}. Şu an dersim yok.', 'Evladım, tarihse doğru adres.'],
      think: ['Tarih şeridinde geziniyorum…', 'Kitapta hangi ünitedeydi…'],
      sure: ['Bunu sınıfta anlatırım: {L}, "{A}".'],
      lean: ['{L} olabilir: "{A}".', 'Muhtemelen {L}: "{A}".'],
      guess: ['Teknik konular bana yabancı. {L}?', 'Bilmiyorum, {L} deyin.'],
      none: ['Bu konuyu bilmiyorum, yanlış bilgi vermeyeyim.'],
      bye: ['Başarılar dilerim!', 'Hadi bakalım, kazanın!'] },
    { id: 'arda', name: 'Arda', role: 'Kuzen, havacılık müzesinde rehber', color: '#ff7a1a', exp: { oncu: .8, askeri: .8, tip: .75, kaza: .5, tek: .5, tr: .4, ops: .35 },
      greet: ['Arda ben, müzede tur bitti, dinliyorum!', 'Alo {p}! Tam bir Spitfire\'ın yanındayım, sor!'],
      think: ['Vitrinlere bakıyorum, bir saniye…', 'Tur metnimde vardı bu…'],
      sure: ['Her gün anlatıyorum bunu: {L}, "{A}".'],
      lean: ['{L} diyorum: "{A}". Etiketini hatırlıyorum gibi.', 'Bence {L}: "{A}".'],
      guess: ['Müzede yok bu, {L}?', 'Bilmiyorum, tahminim {L}.'],
      none: ['Hiç fikrim yok, kusura bakma.'],
      bye: ['Bol şans, müzeye bekliyorum!', 'Hadi, kazan gel!'] }
  ];

  const CAT_LABEL = { kaza: 'kazalar', oncu: 'havacılık öncüleri', tip: 'uçak tipleri', tek: 'teknoloji', ops: 'uçuş operasyonu', tr: 'Türk havacılık tarihi', askeri: 'askeri havacılık' };
  const RECENT_KEY = 'kk_phone_recent';

  // Kalıcı kayıt store.js üzerinden (yoksa yalnızca localStorage).
  const KS = window.KKStore;
  function store(k, v) { if (KS) { KS.set(k, v); return; } try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* depolama yok */ } }
  function load(k, d) { if (KS) return KS.get(k, d); try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  // Son aranan kişileri tekrar teklif etmemeye çalış; havuz daralırsa en eskiden başlayarak geri aç.
  function offer(cat, n) {
    n = n || 3;
    const recent = load(RECENT_KEY, []);
    let pool = P.filter(p => !recent.includes(p.id));
    if (pool.length < n) pool = P.filter(p => !recent.slice(-6).includes(p.id));
    pool = shuffle(pool);
    // En az bir kişinin bu kategoride uzman olmasını sağla (gerçek hayatta da uzmanı ararsınız).
    const expert = pool.find(p => (p.exp[cat] || 0) >= .8);
    let chosen = pool.slice(0, n);
    if (expert && !chosen.includes(expert) && Math.random() < .7) chosen[n - 1] = expert;
    return shuffle(chosen);
  }

  function remember(id) {
    const recent = load(RECENT_KEY, []).filter(x => x !== id);
    recent.push(id);
    store(RECENT_KEY, recent.slice(-12));
  }

  /* Cevap üret.
     ctx: { cat, lvl, visible: [poz,...], correct: poz, letters: ['A','B','C','D'], texts: [...] } */
  function answer(person, ctx, player) {
    const skill = person.exp[ctx.cat] == null ? .3 : person.exp[ctx.cat];
    const pKnow = Math.max(.05, Math.min(.93, .22 + .62 * skill - .19 * (ctx.lvl - 1)));
    const wrongs = ctx.visible.filter(i => i !== ctx.correct);
    const r = Math.random();
    let mode, pos;
    if (r < pKnow) {
      mode = 'sure';
      pos = Math.random() < .95 || !wrongs.length ? ctx.correct : pick(wrongs);
    } else if (r < pKnow + (1 - pKnow) * .5) {
      mode = 'lean';
      pos = Math.random() < .58 || !wrongs.length ? ctx.correct : pick(wrongs);
    } else if (Math.random() < .72) {
      mode = 'guess';
      pos = pick(ctx.visible);
    } else {
      mode = 'none';
      pos = null;
    }
    const fill = s => s.replace(/\{p\}/g, player).replace(/\{L\}/g, pos == null ? '' : ctx.letters[pos]).replace(/\{A\}/g, pos == null ? '' : ctx.texts[pos]);
    const lines = [];
    lines.push(fill(pick(person.greet)));
    if (person.story && Math.random() < .6) lines.push(fill(pick(person.story)));
    lines.push(fill(pick(person.think)));
    lines.push(fill(pick(person[mode])));
    lines.push(fill(pick(person.bye)));
    return { mode, pos, lines };
  }

  window.KKPhone = { people: P, offer, remember, answer, catLabel: c => CAT_LABEL[c] || c };
})();
