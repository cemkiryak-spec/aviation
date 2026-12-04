# Kara Kutu: Havacılık Tarihi Bilgi Yarışması

Havacılık tarihi üzerine Türkçe, tarayıcıda çalışan bir bilgi yarışması. Kazalar ve nedenleri, öncüler ve ilkler, uçak tipleri, teknoloji, uçuş operasyonu, askeri havacılık ve Türk havacılık tarihi üzerine 380 soru içerir.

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

Başlangıç ekranındaki **Kaza Kırım Masası** kartından açılır. Oyuncu bir kaza müfettişidir; arşivde isimleri ve tarihleri karartılmış **48 gerçek kaza dosyası** vardır: Tenerife, AF447, Gimli Planörü, Hudson, BA9, Aloha 243, THY 981, JAL 123, Überlingen, Eastern 401, Helios 522, United 232, Air Transat 236, Kegworth, Lion Air 610, Comet, BA 5390, Alaska 261, American 965 (Cali), Air Ontario 1363 (Dryden), Northwest 255, Lauda Air 004, Tuninter 1153, Qantas 72, Air France 4590 (Concorde), Swissair 111, ValuJet 592, TWA 800, American 191, Colgan Air 3407, Asiana 214, British Airways 38, Aeroperú 603, Birgenair 301, Air Florida 90, THY 1951 (Amsterdam), Pinnacle 3701, Air New Zealand 901 (Erebus), Qantas 32, Hapag-Lloyd 3378, TACA 110, SAS 751 (Gottröra), United 173, Comair 5191, British Airtours 28M (Manchester), Air Inter 148, Partnair 394 ve Air France 358 (Toronto).

### Açık Dosyalar ve Kapanan Dosyalar

- Masada her zaman **8 açık dosya** durur. Bir dosya çözülünce masadan kalkar ve **Kapanan Dosyalar** bölümüne taşınır; yerine arşivden henüz çözülmemiş yeni bir dosya gelir ("YENİ" etiketiyle).
- **Masayı yenile** düğmesi, masadaki dosyaların hepsini arşivdeki başka dosyalarla değiştirir.
- Kapanan Dosyalar bölümünde her dosyanın gerçek adı, kapanış tarihi, en iyi puanı ve kaç kez açıldığı görünür; istenirse "Yeni şıklarla aç" ile yeniden oynanabilir.
- Tüm dosyalar kapanınca masa boşalır; kapanan dosyalar oynanmaya devam edebilir.

### Ezberlenemez dosyalar

- **Her girişte** dosyaların sırası, numaraları ve başlıkları yeniden karılır (her dosyanın 2–3 başlık varyantı var).
- **Her açılışta** dosya havuzundan yeni bir örnek kurulur: görünen deliller değişir (kilit deliller hep vardır), 5–6 sebep şıkkından 3 çeldirici, 6–9 faktörden 3 gerçek ve 3 sahte, 5–6 kimlik şıkkından 3 çeldirici rastgele seçilir. Toplam havuz: 947 şık, 294 delil, 192 sorgu sorusu.
- Doğru sebebin uzunluğu ipucu vermez: rastgele açılışlarda doğru şık yaklaşık %32 oranında en uzun şıktır (tamamen rastgele olsa %25 olurdu). Doğrulama betiği bunu denetler.

### Oynanış

Her dosya bir **anlatıcının** sahneyi kurduğu, isim vermeyen bir açılışla ve sarı bir **dosya koşulu** notuyla başlar:

| Koşul | Etkisi |
| --- | --- |
| Standart dosya | Bütçe 60 puan. |
| Kısıtlı bütçe | Bütçe 30 puan; sebebi bulursan +40. |
| Basın kapıda | 6 dakikalık sayaç; süre dolmadan doğru rapor +50. |
| Kayıp evrak | Delillerden biri arşivde kaybolmuştur; sebebi bulursan +30. |
| Konuşkan tanık | Sorguda bir soru fazla sorulabilir. |

1. **Delilleri ve tanığı incele.** Kokpit ses kaydı (CVR) dökümleri daktiloyla yazılır, uçuş verisi (FDR) grafiklere dönüşür; ayrıca telsiz, enkaz, bakım, meteoroloji, tanık ve belge kartları vardır. Her dosyada bir **sorgu** kartı bulunur: bir kontrolör, teknisyen, kurtulan ya da kurtarıcı (belgelenmiş bulgulara dayanan canlandırma). Dört sorudan yalnızca ikisini sorabilirsin. İlk kart ücretsiz, sonrakiler 10'ar puan; bütçe yetmezse kart açılamaz.
2. **Asıl sebebi seç** (+100) ve **bir delile dayandır** (+40; sorgu kanıt sayılmaz).
3. **Katkıda bulunan faktörleri ayıkla:** altı faktörden gerçek üçü (doğru +25, yanlış −15).
4. **Olay zincirini kur** (doğru yerdeki her olay +10) ve isteğe bağlı olarak **kazayı tanı** (+50; şıklarda yıl yok, hepsi benzer kazalar).

Takılan oyuncu **kıdemli müfettişe danışabilir**: bir yanlış sebebi eleme ya da kilit delili gösterme (her biri −20).

**Günün acil dosyası:** tarihe göre her gün bir dosya "ACİL" olarak işaretlenir; o gün doğru çözülürse puan 1,5 katına çıkar.

Rapor yayımlanınca dosya "KAPANDI" damgasıyla açılır: **kurulun bulguları** (her sebep şıkkının ve faktörün neden doğru ya da yanlış olduğu), bölüm bölüm açılan **dört bölümlük gerçek hikâye** (toplam yaklaşık 12.400 kelime), kazaya özel İsviçre peyniri diyagramı ve **bu kazadan sonra havacılıkta neyin değiştiği**. Puanlar müfettiş rütbesini yükseltir ve 14 rozet kazanılabilir.

CVR dökümleri kamuya açık kayıtlardan Türkçeye çevrilip kısaltılmıştır; "özet" olarak işaretli satırlar birebir alıntı değildir. Sorgular, gerçek kişilerin sözleri değil, belgelenmiş bulgulara dayanan canlandırmalardır. FDR grafikleri şematiktir.

## İlerlemenin saklanması

İlerleme (görülen sorular, istatistikler, ayarlar, açık ve kapanan dosyalar, puanlar, rozetler) `js/store.js` üzerinden üç katmanda tutulur: sayfa açık kaldıkça bellekte; tarayıcı izin veriyorsa `localStorage`'da; sayfa claude.ai üzerinde bir artifact olarak açıldığında ise oyuncunun kendi özel veritabanı kaydında. Böylece sayfa yeniden açıldığında, tarayıcı deposu kapalı olsa bile kaldığınız yerden devam edersiniz. Başlangıç ekranının altındaki küçük not, ilerlemenin nerede saklandığını gösterir.

## Tekrarsız sorular

Görülen sorular saklanır ve havuz bitene kadar aynı soru tekrar gelmez. Aynı oyunda aynı konudan iki soru (örneğin Tenerife hakkında iki soru) çıkmaz. Havuz tükenince otomatik olarak sıfırlanır; başlangıç ekranından elle de sıfırlanabilir. Mevcut havuzla yaklaşık 22 tam oyun tekrarsız oynanabilir.

## Proje yapısı

```
index.html                 Sayfa iskeleti
css/style.css              Cam kokpit temalı arayüz
js/questions-kazalar.js    Kazalar ve nedenleri
js/questions-tarih.js      Öncüler, Türk havacılığı, askeri tarih
js/questions-teknoloji.js  Uçak tipleri, teknoloji, operasyon ve kurallar
js/questions-ek-1.js … -3.js  Ek sorular (kazalar; tarih ve askeri; tipler, teknoloji ve operasyon)
js/store.js                İlerleme deposu (bellek, localStorage, artifact veritabanı)
js/visuals.js              Zaman çizelgesi, grafik ve uçak silueti çizimi
js/diagrams-a.js / -b.js   Açıklama diyagramları
js/phone.js                Telefon jokeri kişileri ve cevap modeli
js/game.js                 Oyun akışı, jokerler, süre, sonuç ekranı
js/cases-1.js … -12.js     Kaza Kırım Masası dosyaları (açılış, deliller, sorgu, şık havuzları, hikâye)
js/cases-ext.js            İlk 16 dosya için ek başlıklar, deliller, sorgular ve şıklar
js/investigation.js        Kaza Kırım Masası: açık/kapanan dosyalar, deliller, rapor, puan, rütbe, rozet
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
