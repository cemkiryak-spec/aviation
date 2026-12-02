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

1. **Delilleri aç.** Her dosyada 4–5 delil kartı var: kokpit ses kaydı (CVR) dökümleri daktiloyla yazılır, uçuş verisi (FDR) grafiklere dönüşür; ayrıca telsiz kayıtları, enkaz, bakım, meteoroloji ve tanık ifadeleri. Bütçe 60 puan; ilk delil ücretsiz, sonrakiler 10'ar puan. Bazı deliller yanlış ize sürükler.
2. **Raporu yaz.** Olası sebebi seç (+100) ve olay zincirini dokunarak sıraya diz (doğru yerdeki her olay +15).
3. **Kazayı tanı.** İsteğe bağlı: hangi kaza olduğunu tahmin et (+50).

Rapor yayımlanınca dosya "KAPANDI" damgasıyla açılır: gerçek adı, tarihi, can kaybı ya da kurtulanlar, ne olduğu, doğru olay zinciri, kazaya özel İsviçre peyniri diyagramı ve **bu kazadan sonra havacılıkta neyin değiştiği**. Puanlar müfettiş rütbesini yükseltir (Stajyer Müfettiş → Kaza Kırım Efsanesi) ve yedi rozet kazanılabilir. Her dosyanın en iyi puanı saklanır; dosyalar yeniden açılabilir.

CVR dökümleri kamuya açık kayıtlardan Türkçeye çevrilip kısaltılmıştır; FDR grafikleri şematiktir.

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
js/cases-1.js / -2.js      Kaza Kırım Masası dosyaları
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
