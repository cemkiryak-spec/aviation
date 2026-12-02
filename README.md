# Kara Kutu: Havacılık Tarihi Bilgi Yarışması

Havacılık tarihi üzerine Türkçe, tarayıcıda çalışan bir bilgi yarışması. Kazalar ve nedenleri, öncüler ve ilkler, uçak tipleri, teknoloji, uçuş operasyonu, askeri havacılık ve Türk havacılık tarihi üzerine 227 soru içerir.

## Nasıl oynanır

Kurulum gerekmez. `index.html` dosyasını bir tarayıcıda açmanız yeterli. Yazı tipleri Google Fonts'tan yüklenir; internet yoksa sistem yazı tipleriyle çalışmaya devam eder.

- **15 soru**, kolaydan zora. Her doğru cevap bir sonraki "irtifaya" çıkarır (1.000 ft'ten 41.000 ft'e).
- **Ödül merdiveni:** 1.000 ₺'den 1.000.000 ₺'ye. **5. soru (10.000 ₺)** ve **10. soru (100.000 ₺)** güvenli irtifadır.
- İstediğiniz an **çekilip** kazancınızı alabilirsiniz.
- Klavye: `A`–`D` (veya `1`–`4`) şık seçer, `Enter` cevabı kilitler.
- İsteğe bağlı **süreli mod**: kolay sorularda 30, orta sorularda 45, zor sorularda 60 saniye.

## Jokerler

| Joker | Ne yapar |
| --- | --- |
| **50:50** | İki yanlış şıkkı kaldırır. |
| **Telefon** | 20 kişilik rehberden her seferinde farklı 3 kişi teklif edilir (kaptan pilot, hava trafik kontrolörü, kaza kırım uzmanı, havacılık tarihçisi, bakım teknisyeni, dede, yeğen, anne…). Her kişinin uzmanlık alanı, konuşma tarzı ve güven düzeyi farklıdır; uzman olduğu konuda daha çok bilir. Son aranan kişiler bir sonraki oyunlarda öne çıkarılmaz. |
| **Seyirci** | Oy dağılımı. Zor sorularda seyirci de yanılabilir. |
| **Çift Cevap** | 7. soruyu geçince (8. sorudan itibaren) açılır. O soruda iki tahmin hakkı verir; kullanıldığı soruda çekilemezsiniz. |

## Açıklamalar ve görseller

Her cevaptan sonra (doğru, yanlış, süre dolması veya çekilme) doğru cevap, açıklama ve varsa "Biliyor muydunuz?" notu gösterilir. Soruların yarısından fazlasında konuyu anlatan bir görsel vardır: zaman çizelgeleri, uçak siluetleri, karşılaştırma grafikleri ve kaza mekanizmalarını gösteren diyagramlar (Tenerife pist düzeni, pitot buzlanması, MCAS, TCAS çelişkisi, rüzgâr kesmesi, derin stall, İsviçre peyniri modeli vb.). Tüm görseller kod içinde SVG olarak çizilir; dışarıdan resim yüklenmez.

## Kaza Kırım Masası (dedektif modu)

Başlangıç ekranındaki **Kaza Kırım Masası** kartından açılır. Oyuncu bir kaza müfettişidir; masasında isimleri ve tarihleri karartılmış **16 gerçek kaza dosyası** vardır (Tenerife, AF447, Gimli Planörü, Hudson, BA9, Aloha 243, THY 981, JAL 123, Überlingen, Eastern 401, Helios 522, United 232, Air Transat 236, Kegworth, Lion Air 610, Comet).

Her dosya bir **anlatıcının** sahneyi kurduğu, isim vermeyen bir açılışla başlar. Ardından:

1. **Delilleri aç.** 5–6 delil kartı var: kokpit ses kaydı (CVR) dökümleri daktiloyla yazılır, uçuş verisi (FDR) grafiklere dönüşür; ayrıca telsiz kayıtları, enkaz, bakım, meteoroloji, tanık ifadeleri ve belgeler. Deliller sebebi doğrudan söylemez; bazıları ham veridir (örneğin Gimli'nin yakıt hesap kâğıdı: hatayı oyuncu bulur). Bütçe 60 puan; ilk delil ücretsiz, sonrakiler 10'ar puan.
2. **Asıl sebebi seç** (+100). Dört şıkkın hepsi akla yatkındır; çoğu kazada gerçekten rol oynamış ama asıl sebep olmayan ayrıntılardır. Doğru cevap şık uzunluğundan anlaşılmaz (bu, testlerle kontrol edilir).
3. **Sonucunu bir delile dayandır** (+40). Yalnızca açtığın delillerden seçebilirsin; kurulun kilit delilini göstermen gerekir.
4. **Katkıda bulunan faktörleri ayıkla.** Altı faktörden gerçek üçünü seç: doğru +25, yanlış −15.
5. **Olay zincirini kur.** Altı olayı dokunarak sıraya diz (doğru yerdeki her olay +10).
6. **Kazayı tanı** (isteğe bağlı, +50). Şıklarda yıl yoktur ve hepsi benzer kazalardır.

Takılan oyuncu **kıdemli müfettişe danışabilir**: bir yanlış sebebi eleme ya da kilit delili gösterme (her biri −20).

Rapor yayımlanınca dosya "KAPANDI" damgasıyla açılır:

- **Kurulun bulguları:** her sebep şıkkının ve her faktörün neden doğru ya da yanlış olduğu tek tek açıklanır.
- **Hikâyenin tamamı:** anlatıcı ağzıyla, bölüm bölüm açılan dört bölümlük gerçek hikâye (öncesi, o gün, son anlar, soruşturma ve sonrası). Toplamda yaklaşık 4.400 kelime.
- Kazaya özel İsviçre peyniri diyagramı ve **bu kazadan sonra havacılıkta neyin değiştiği**.

Puanlar müfettiş rütbesini yükseltir (Stajyer Müfettiş → Kaza Kırım Efsanesi) ve on rozet kazanılabilir. Her dosyanın en iyi puanı saklanır; dosyalar yeniden açılabilir.

CVR dökümleri kamuya açık kayıtlardan Türkçeye çevrilip kısaltılmıştır; "özet" olarak işaretli satırlar birebir alıntı değildir. FDR grafikleri şematiktir.

## Tekrarsız sorular

Görülen sorular tarayıcının yerel deposunda (`localStorage`) tutulur ve havuz bitene kadar aynı soru tekrar gelmez. Aynı oyunda aynı konudan iki soru (örneğin Tenerife hakkında iki soru) çıkmaz. Havuz tükenince otomatik olarak sıfırlanır; başlangıç ekranından elle de sıfırlanabilir. Mevcut havuzla yaklaşık 12 tam oyun tekrarsız oynanabilir.

## Proje yapısı

```
index.html                 Sayfa iskeleti
css/style.css              Cam kokpit temalı arayüz
js/questions-kazalar.js    Kazalar ve nedenleri
js/questions-tarih.js      Öncüler, Türk havacılığı, askeri tarih
js/questions-teknoloji.js  Uçak tipleri, teknoloji, operasyon ve kurallar
js/visuals.js              Zaman çizelgesi, grafik ve uçak silueti çizimi
js/diagrams-a.js / -b.js   Açıklama diyagramları
js/phone.js                Telefon jokeri kişileri ve cevap modeli
js/game.js                 Oyun akışı, jokerler, süre, sonuç ekranı
js/cases-1.js … -4.js      Kaza Kırım Masası dosyaları (açılış, deliller, şıklar, hikâye)
js/investigation.js        Kaza Kırım Masası: deliller, rapor, puan, rütbe, rozet
css/investigation.css      Kaza Kırım Masası görünümü
tests/validate.js          Soru havuzu ve görseller için doğrulama
```

## Soru eklemek

Bir soru dosyasındaki diziye şu biçimde bir nesne ekleyin. `o` dizisinin **ilk elemanı her zaman doğru cevaptır**; şıklar oyunda karıştırılır.

```js
{ id: 'kz99', cat: 'kaza', lvl: 2, g: 'konu-grubu',
  q: 'Soru metni?',
  o: ['Doğru cevap', 'Yanlış 1', 'Yanlış 2', 'Yanlış 3'],
  e: 'Cevaptan sonra gösterilecek açıklama.',
  f: 'İsteğe bağlı "Biliyor muydunuz?" notu.',
  v: { t: 'dia', n: 'pitot', cap: 'İsteğe bağlı görsel alt yazısı' } }
```

- `cat`: `kaza`, `oncu`, `tip`, `tek`, `ops`, `tr`, `askeri`
- `lvl`: `1` kolay (1–5. sorular), `2` orta (6–10), `3` zor (11–15)
- `g`: aynı oyunda birlikte çıkmaması gereken sorular için ortak konu adı
- `v.t`: `timeline`, `big`, `bars`, `route`, `plane` veya `dia` (diyagram adları için `js/diagrams-*.js`)

Ekledikten sonra doğrulamayı çalıştırın:

```bash
node tests/validate.js
```
