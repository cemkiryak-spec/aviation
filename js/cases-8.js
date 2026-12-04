/* Kara Kutu — Kaza Kırım Masası dosyaları (8): yeni dosyalar. Biçim için cases-5.js başlığına bakın. */
(window.KK_CASES = window.KK_CASES || []).push(
  {
    id: "c29", era: "1970'ler", title: "Kanadın Üstünden Geçen Motor", alt: ["Forklift", "Otuz Bir Saniye"], outcome: "fatal",
    aircraft: "Üç motorlu geniş gövdeli yolcu uçağı", phase: "Kalkış",
    prologue: "Bir bahar öğleden sonrası, ülkenin en yoğun havalimanlarından biri. Uzun bir tatil hafta sonunun başlangıcı; batı kıyısına giden geniş gövdeli jet dolu. Kalkış koşusu sıradan. Tam burun kalkarken kuledeki kontrolör, sol kanattan bir şeyin koptuğunu görüyor. Pilotlar el kitabının dediğini yapıyor: hızı koru, tırman. Bir motorun kaybı, bu uçak için sorun olmamalıydı. Ama kokpitte kimsenin göremediği iki şey daha oluyor.",
    clues: [
      { k: "atc", t: "Kule kaydı (özet)", l: [["KULE", "Kalkış izni verir."], ["", "Kontrolör, burun kalkarken sol motorun pilonuyla birlikte kanattan koptuğunu ve kanadın üstünden geriye uçtuğunu görür."], ["KULE", "Uçağa geri dönmek isteyip istemediğini sorar. Cevap gelmez."]] },
      { k: "fdr", t: "Uçuş verisi", x: "Uçak havalanıyor ve pilotlar hızı el kitabındaki tek motor tırmanış hızına düşürüyor. Bu hızda uçak yavaş yavaş sola yatıyor; yatış hızla artıyor ve uçak tırmanıştan yaklaşık 30 saniye sonra yere çarpıyor.", v: { t: "fdr", series: [{ n: "Hız", c: "amber", p: [[0, .2], [.3, .65], [.5, .62], [.8, .55], [1, .5]] }, { n: "Sola yatış", c: "red", p: [[0, 0], [.4, 0], [.6, .1], [.8, .35], [1, 1]] }, { n: "İrtifa", c: "cyan", p: [[0, 0], [.3, 0], [.7, .3], [.85, .32], [1, 0]] }], marks: [[.3, "Motor kopar"], [.8, "Yatış artar"]] } },
      { k: "enkaz", t: "Pilon incelemesi", x: "Kopan pilonun arka bağlantı bölgesinde eski bir çatlak ve yorgunluk izleri bulundu. Çatlağın, bakım sırasında yapıya verilen bir darbeyle başladığı anlaşılıyor." },
      { k: "bakim", t: "Bakım prosedürü", x: "Havayolu, motor ve pilonu ayrı ayrı sökmek yerine ikisini birlikte bir forkliftle indirip takan bir yöntem geliştirmişti. Bu, yüzlerce iş saati tasarruf sağlıyordu, ama üreticinin önerdiği yöntem değildi. Forklift operatörü yükü hassas biçimde tutamadığında pilon bağlantısı zarar görebiliyordu." },
      { k: "belge", t: "Hidrolik ve uyarı sistemi", x: "Kopan motor, sol kanat hücum kenarındaki slatları açık tutan hidrolik hatları kopardı. Slatlar hava basıncıyla kapandı. Kokpitteki stall uyarısı ve slat uyumsuzluk ışığı, kopan motorun beslediği elektrik devresine bağlıydı ve sustu." },
      { k: "tanik", t: "Görgü tanıkları", x: "Tanıklar uçağın havalanmasından sonra bir süre düzgün tırmandığını, sonra sol kanadın düşüp uçağın neredeyse dikey bir yatışla yere çarptığını anlattı. Çarpma, bir karavan parkının yakınındaki açık bir alandaydı." }
    ],
    key: [2, 4],
    interview: {
      who: "Kuledeki kontrolör", intro: "Kalkışı izleyen yerel kontrolör. O gün gördüğü şeyi kolay kolay anlatamıyor.",
      qs: [
        ["Ne gördünüz?", "Burun tam kalkarken sol motor kanattan koptu, kanadın üstünden geriye takla attı ve piste düştü. Uçak yine de havalandı."],
        ["Pilotlar motorun koptuğunu biliyor muydu?", "Motoru kaybettiklerini biliyorlardı. Ama kokpitten kanat görünmez. Motorun tamamen koptuğunu ve neye zarar verdiğini bilmiyorlardı."],
        ["Tek motor kaybı bu uçağı düşürür müydü?", "Normalde hayır. Bu uçak iki motorla rahatça tırmanabilir. Sorun, motorun koparken başka sistemlere de zarar vermesiydi."],
        ["Sonra ne oldu?", "Tüm bu tipteki uçakların uçuşu birkaç haftalığına durduruldu. Başka uçaklarda da aynı yerde çatlaklar bulundu."]
      ]
    },
    cause: [
      ["Bakımda zarar gören pilonun kopması ve sol slatların kapanması", "Kopan motor slatların hidroliğini kesti; slatsız sol kanat düşük hızda stall'a girdi."],
      ["Sol motorda başlayan yangının kanadı zayıflatıp motoru koparması", "Yangın yoktu; pilon eski bir yorgunluk çatlağından koptu."],
      ["Pilotların motor kaybı sonrası hızı çok fazla düşürüp tüm uçağı stall'a sokması", "Pilotlar el kitabındaki hızı uyguladı; bu hız yalnızca slatları kapanmış sol kanat için yetersizdi."],
      ["Uçağın kalkışta bir kuş sürüsüne girmesi", "Kuş çarpması yoktu."],
      ["Uçağın azami kalkış ağırlığını aşması", "Uçak sınırlar içindeydi."],
      ["Kanattaki buzun kaldırmayı bozması", "Bir mayıs öğleden sonrasıydı; buzlanma yoktu."]
    ],
    factors: [
      ["Motor ve pilonun forkliftle birlikte sökülüp takılması", 1, "Pilon bağlantısındaki çatlak bu işlem sırasında oluştu."],
      ["Slatların hidrolik kaybında kapanmasını önleyen bir kilit olmaması", 1, "Slatlar hava basıncıyla kendiliğinden kapandı."],
      ["Stall uyarısının kopan motorun elektrik devresine bağlı olması", 1, "Pilotları uyaracak sistem sustu."],
      ["El kitabındaki tek motor tırmanış hızının slatsız kanat için yetersiz olması", 1, "Prosedür, bu kombinasyonu öngörmüyordu."],
      ["Pilotların kalkışı durdurmaması", 0, "Motor durdurma hızından sonra koptu; kalkışa devam etmek doğruydu."],
      ["Yangın", 0, "Uçuşta yangın yoktu."],
      ["Aşırı yük", 0, "Uçak sınırlar içindeydi."],
      ["Fırtına", 0, "Hava açıktı."]
    ],
    chain: ["Bakımda motor ve pilon forkliftle birlikte indirilip takılır", "Pilon bağlantısında bir çatlak oluşur ve büyür", "Kalkışta sol motor pilonuyla birlikte kopar", "Kopan motor hidrolik hatları keser, sol slatlar kapanır", "Pilotlar el kitabındaki hıza iner, sol kanat stall'a girer", "Uçak sola yuvarlanarak yere çarpar"],
    ident: ["American 191", "El Al 1862", "China Airlines 358", "Air Canada 621", "Delta 1141"],
    reveal: {
      name: "American 191 (Chicago)", when: "25 Mayıs 1979 · Chicago O'Hare, Illinois (ABD)", toll: "273 ölü (yerde 2) · kurtulan yok",
      chapters: [
        ["Uzun Hafta Sonu", "25 Mayıs 1979'da, ABD'de uzun bir tatil hafta sonunun başında, American Airlines 191 Chicago O'Hare'den Los Angeles'a kalkacaktı. DC-10'da 258 yolcu ve 13 ekip üyesi vardı. Kalkış koşusu normal geçti; ama burun kalktığı anda sol motor, pilonuyla birlikte kanattan koptu, kanadın üstünden geriye takla attı ve piste düştü."],
        ["Görünmeyen Hasar", "Pilotlar bir motoru kaybettiklerini biliyordu, ama kokpitten kanat görünmüyordu. Kopan motor, sol kanadın hücum kenarındaki slatları açık tutan hidrolik hatları da koparmıştı; slatlar hava basıncıyla kapandı. Kaptan Walter Lux'un ekibi el kitabının dediğini yaptı ve hızı tek motor tırmanış hızına düşürdü. Bu hız, slatları kapanmış sol kanat için stall hızının altındaydı. Stall uyarısı ise kopan motorun beslediği elektrik devresine bağlı olduğu için sustu."],
        ["Otuz Bir Saniye", "Sol kanat stall'a girdi ve uçak sola yuvarlandı. Havalanmasından yaklaşık 31 saniye sonra, neredeyse dikey bir yatışla havalimanının yakınındaki açık bir alana çarptı. Uçaktaki 271 kişi ve yerde 2 kişi hayatını kaybetti. Bu, 11 Eylül saldırılarına kadar ABD topraklarındaki en ölümcül uçak kazası olarak kaldı."],
        ["Forklift", "NTSB, pilonun arka bağlantısındaki çatlağın, American Airlines'ın motoru ve pilonu birlikte forkliftle söküp takma yönteminden kaynaklandığını belirledi. Yöntem iş saatinden tasarruf sağlıyordu, ama üreticinin önerdiği yöntem değildi. FAA, DC-10'ların uçuşunu birkaç haftalığına durdurdu; başka uçaklarda da benzer çatlaklar bulundu."]
      ],
      lesson: "Üretici tarafından onaylanmamış bakım kısayolları yasaklandı; kritik sistemlerin tek bir arızayla birlikte devre dışı kalmaması (ayrılık ilkesi) ve hidrolik kayıpta slatların kilitlenmesi tasarım gündemine girdi.",
      v: { t: "plane", k: "trijet", label: "McDonnell Douglas DC-10-10" },
      swiss: ["Forkliftli bakım kısayolu", "Kilitsiz slatlar", "Susan stall uyarısı", "Yetersiz el kitabı hızı"]
    }
  },
  {
    id: "c30", era: "2000'ler", title: "Karlı Gecede Yaklaşma", alt: ["Titreyen Lövye", "Yorgun Kokpit"], outcome: "fatal",
    aircraft: "Çift motorlu turboprop bölgesel uçak", phase: "Yaklaşma",
    prologue: "Şubat gecesi, karla kaplı bir şehrin üzerinde. Bölgesel bir havayolunun pervaneli uçağı kısa bir sefer sonunda alçalıyor. Kaptan geceyi ekip odasındaki bir kanepede geçirmiş; yardımcı pilot işe gelmek için ülkeyi bir uçtan bir uca kat etmiş, kargo uçağında yolculuk etmiş. Kokpitte sohbet koyu: kariyer, kar, buzlanma. İniş takımları açılıyor, hız düşüyor. Bir anda lövye titremeye başlıyor.",
    clues: [
      { k: "cvr", t: "Kokpit kaydı (özet)", l: [["", "Alçalma boyunca, kurallara göre yalnızca uçuşla ilgili konuşulması gereken irtifanın altında, pilotlar uzun süre kariyer ve deneyim üzerine sohbet eder."], ["", "İniş takımları ve flaplar açılır; hız düşmeye devam eder."], ["", "Stall uyarısı (lövye sarsıcısı) devreye girer."], ["", "Lövye geriye çekilir; uçak sert biçimde yükselir ve yatar."], ["YARDIMCI PİLOT", "Kaptana sormadan flapları toplar."], ["", "Kayıt birkaç saniye sonra sona erer."]] },
      { k: "fdr", t: "Uçuş verisi", x: "Hız yaklaşma sırasında 20 knot'tan fazla düşüyor ve kimse güç eklemiyor. Lövye sarsıcısı çalıştığında lövye geriye çekiliyor, burun 30 derecenin üzerine çıkıyor. Lövye iticisi devreye giriyor ama aşılıyor.", v: { t: "fdr", series: [{ n: "Hız", c: "amber", p: [[0, .7], [.5, .5], [.7, .35], [.8, .3], [1, .25]] }, { n: "Burun açısı", c: "magenta", p: [[0, .35], [.7, .4], [.78, .95], [.85, .2], [1, .05]] }], marks: [[.72, "Lövye sarsıcısı"], [.82, "Lövye iticisi"]] } },
      { k: "belge", t: "Hız referans ayarı", x: "Kokpitteki bir anahtar, buzlanma koşulları için stall uyarısının daha yüksek bir hızda çalmasını sağlıyordu ve açık konumdaydı. Ekip ise yaklaşma hızlarını bu ayara göre yükseltmemişti. Uyarı, ekibin beklediğinden çok daha erken geldi." },
      { k: "hava", t: "Meteoroloji", x: "Hafif kar ve hafif buzlanma. Soruşturma, kanatlardaki buzun uçağın performansını önemli ölçüde etkilemediği sonucuna vardı." },
      { k: "belge", t: "Ekip geçmişi", x: "Kaptanın kariyerinde başarısız olduğu birkaç kontrol uçuşu vardı. Stall kurtarma eğitiminde lövye iticisinin gerçek tepkisini deneyimlememişti. Yardımcı pilot bir önceki gece uzun bir yolculukla işe gelmişti; ikisi de muhtemelen yorgundu." },
      { k: "tanik", t: "Görgü tanıkları", x: "Tanıklar uçağın alçakta ve alışılmadık bir sesle geçtiğini, sonra burun aşağı düşüp bir evin üzerine çarptığını anlattı. Evde bir kişi hayatını kaybetti." }
    ],
    key: [1, 0],
    interview: {
      who: "Simülatör eğitmeni", intro: "Havayolunun pilotlarına yıllarca stall kurtarma eğitimi vermiş bir eğitim kaptanı.",
      qs: [
        ["Lövye sarsıcısı çalınca ne yapılması gerekir?", "Burnu indirmek ve güç vermek. Kanadın tekrar kaldırma üretmesi için hücum açısını azaltmak gerekir. Geriye çekmek tam tersini yapar."],
        ["Kaptan neden geriye çekti?", "Ani bir uyarıya karşı içgüdüsel bir tepki olabilir: yere yakınsın, irtifa kaybetmek istemiyorsun. Eğitimler o dönem irtifa kaybını en aza indirmeye odaklanıyordu."],
        ["Lövye iticisi ne işe yarar?", "Stall yaklaşırken burnu kendiliğinden aşağı iter. Kaptan bu iticiye her seferinde karşı koydu."],
        ["Buz bir rol oynadı mı?", "Pek değil. Kanatlarda biraz buz vardı ama uçağın uçmasını engelleyecek kadar değil. Sorun hızın izlenmemesi ve uyarıya verilen tepkiydi."]
      ]
    },
    cause: [
      ["Stall uyarısına burnu indirmek yerine lövyeyi çekerek karşılık verilmesi", "Hücum açısı arttı, uçak gerçek bir stall'a girdi ve kontrol kaybedildi."],
      ["Kanatlarda biriken buzun kaldırmayı yok edip uçağı düşürmesi", "Buz hafifti; soruşturma performansı önemli ölçüde etkilemediğini belirledi."],
      ["Motorlardan birinin yaklaşmada durması", "İki motor da çalışıyordu."],
      ["Otopilotun arızalanıp uçağı ani bir dalışa sokması", "Otopilot stall uyarısıyla birlikte kendiliğinden ayrıldı; dalış stall'ın sonucuydu."],
      ["Kontrolörün uçağı çok alçak bir irtifaya yönlendirmesi", "İrtifa talimatları uygundu."],
      ["Kuyruk yüzeylerinde biriken buzun burnu aşağı kilitlemesi", "Ekip bu olasılığı konuşmuştu, ama verilerde kuyruk stall'ı izi yoktu."]
    ],
    factors: [
      ["Yaklaşmada hızın izlenmemesi", 1, "Hız 20 knot'tan fazla düştü ve kimse fark etmedi."],
      ["Steril kokpit kuralının ihlal edilmesi", 1, "Uzun sohbet, dikkati uçuştan uzaklaştırdı."],
      ["Ekibin muhtemel yorgunluğu", 1, "İkisi de dinlenmemiş olarak uçuşa başladı."],
      ["Kaptanın stall kurtarma eğitimindeki eksiklikler", 1, "Lövye iticisinin gerçek tepkisini hiç deneyimlememişti."],
      ["Kanat buzlanması", 0, "Etkisi önemsizdi."],
      ["Motor arızası", 0, "Motorlar çalışıyordu."],
      ["Kontrolör hatası", 0, "Talimatlar uygundu."],
      ["Pistin kapalı olması", 0, "Pist açıktı ve uygundu."]
    ],
    chain: ["Yorgun bir ekip gece uçuşuna başlar", "Alçalmada uzun bir sohbet dikkati dağıtır", "İniş takımı ve flaplar açılırken hız fark edilmeden düşer", "Lövye sarsıcısı çalar, kaptan lövyeyi geriye çeker", "Uçak gerçek bir stall'a girer, lövye iticisi aşılır", "Uçak bir evin üzerine düşer"],
    ident: ["Colgan Air 3407", "American Eagle 4184", "Pinnacle 3701", "Comair 3272", "Atlantic Southeast 529"],
    reveal: {
      name: "Colgan Air 3407 (Buffalo)", when: "12 Şubat 2009 · Clarence Center, New York (ABD)", toll: "50 ölü (yerde 1) · kurtulan yok",
      chapters: [
        ["Bölgesel Sefer", "12 Şubat 2009 gecesi Colgan Air 3407, Continental Connection adıyla Newark'tan Buffalo'ya uçuyordu. Bombardier Q400'de 45 yolcu ve 4 ekip üyesi vardı. Kaptan Marvin Renslow geceyi havalimanındaki ekip odasında geçirmişti; yardımcı pilot Rebecca Shaw, işe gelmek için Seattle'dan gece boyunca kargo uçaklarıyla yolculuk etmişti. Bölgesel pilotların düşük maaşları, havalimanı yakınında ev tutmalarını zorlaştırıyordu."],
        ["Sohbet", "Alçalma boyunca, kurallara göre yalnızca uçuşla ilgili konuşulması gereken irtifanın altında pilotlar uzun süre kariyerleri ve deneyimleri üzerine sohbet etti. Buffalo'ya yaklaşırken iniş takımları ve flaplar açıldı; hız düşmeye devam etti ve kimse güç eklemedi. Buzlanma koşulları için açılmış bir anahtar, stall uyarısının daha yüksek bir hızda çalmasına neden oldu."],
        ["Lövye Sarsıcısı", "Lövye sarsıcısı çaldığında kaptan burnu indirmek yerine lövyeyi geriye çekti. Burun 30 derecenin üzerine çıktı; lövye iticisi devreye girdi, ama kaptan her seferinde ona karşı koydu. Yardımcı pilot sormadan flapları topladı. Uçak gerçek bir stall'a girdi, yuvarlandı ve Clarence Center'da bir evin üzerine düştü. Uçaktaki 49 kişi ve evde bir kişi hayatını kaybetti."],
        ["Ailelerin Mücadelesi", "NTSB, kazanın kaptanın stall uyarısına uygunsuz tepkisinden kaynaklandığını; hızın izlenmemesi, steril kokpit ihlali ve yorgunluğun da katkıda bulunduğunu belirledi. Kurbanların aileleri yıllarca Washington'da lobi yaptı. 2010'da çıkarılan yasa, havayolu yardımcı pilotları için en az 1.500 saat uçuş deneyimi şartını ve yeni yorgunluk kurallarını getirdi."]
      ],
      lesson: "ABD'de yardımcı pilotlar için 1.500 saat kuralı, daha sıkı dinlenme ve yorgunluk kuralları ile stall kurtarma eğitiminde irtifa kaybından çok hücum açısını azaltmaya odaklanan yeni bir yaklaşım getirildi.",
      v: { t: "plane", k: "prop", label: "Bombardier Q400" },
      swiss: ["Yorgun ekip", "Steril kokpit ihlali", "İzlenmeyen hız", "Lövyeyi çekme tepkisi"]
    }
  },
  {
    id: "c31", era: "2010'lar", title: "Deniz Duvarı", alt: ["Bekleyen Otomatik Gaz", "Kapalı Süzülüş Yolu"], outcome: "fatal",
    aircraft: "Çift motorlu geniş gövdeli yolcu uçağı", phase: "İniş",
    prologue: "Açık, rüzgârsız bir yaz sabahı. Okyanusu aşan uzun bir gece uçuşu, körfezin kıyısındaki bir havalimanında bitmek üzere. Havalimanının hassas yaklaşma sistemi inşaat yüzünden kapalı; pilotlar pisti gözle takip ederek inecek. Bu, çoğu pilot için sıradan bir yaklaşmadır. Kumanda, bu uçak tipinde eğitimini sürdüren bir kaptanda; yanında ilk kez eğitmen olarak uçan bir başka kaptan oturuyor. Uçak alçalıyor, alçalıyor. Pistin başında, denizi tutan alçak bir set var.",
    clues: [
      { k: "fdr", t: "Yaklaşma verisi", x: "Uçak yaklaşmanın başında yüksek. Bir otomatik uçuş modu seçildikten sonra gaz kolları elle rölantiye çekiliyor ve otomatik gaz sistemi 'bekle' moduna geçiyor; bu modda hızı korumuyor. Son 30 saniyede hız referans hızın çok altına düşüyor.", v: { t: "fdr", series: [{ n: "Hız", c: "amber", p: [[0, .7], [.4, .65], [.7, .5], [.9, .3], [1, .28]] }, { n: "Motor gücü", c: "green", p: [[0, .4], [.3, .1], [.92, .1], [1, .8]] }, { n: "Yükseklik", c: "cyan", p: [[0, .8], [.5, .45], [.9, .1], [1, 0]] }], marks: [[.3, "Otomatik gaz: bekle"], [.92, "Pas geçme"]] } },
      { k: "cvr", t: "Kokpit kaydı (özet)", l: [["", "Pilotlar yaklaşmanın yüksek olduğunu konuşur; alçalma hızı artırılır."], ["", "Pilotlar otomatik gaz sisteminin hızı koruduğunu varsayar."], ["", "Yere yaklaşık 200 feet kala pilotlardan biri hızın düştüğünü fark eder."], ["", "Düşük hız uyarısı çalar. Pas geçme çağrısı çarpmadan yaklaşık bir buçuk saniye önce yapılır."]] },
      { k: "belge", t: "Otomatik uçuş sistemi", x: "Bu uçak tipinde, belirli bir mod kombinasyonunda pilot gaz kollarını elle geri çekerse otomatik gaz sistemi devrede görünmesine rağmen hızı korumaz. Bu davranış el kitabında anlatılıyor, ama karmaşık ve eğitimde yeterince vurgulanmıyordu." },
      { k: "belge", t: "Havalimanı bildirimi", x: "Pistin hassas yaklaşma sisteminin süzülüş yolu bileşeni, inşaat çalışmaları nedeniyle haftalardır kapalıydı. Yaklaşma görsel olarak, pistin yanındaki ışıklara bakılarak yapılacaktı." },
      { k: "enkaz", t: "Enkaz incelemesi", x: "İniş takımları ve kuyruk, pistin başındaki deniz setine çarpmış. Kuyruk koptu; gövde pist boyunca dönerek kaydı ve durduktan sonra yangın çıktı. Kabindeki iki kaydırak içeride açılarak kabin görevlilerini sıkıştırdı." },
      { k: "hava", t: "Meteoroloji", x: "Açık hava, hafif rüzgâr, görüş çok iyi. Hava koşulları kazayla ilgili değil." }
    ],
    key: [0, 2],
    interview: {
      who: "Kabin amiri", intro: "Arka kabinde görev yapan ve tahliyeyi yöneten kabin amiri. Kolunda hâlâ bir sargı var.",
      qs: [
        ["Çarpmayı nasıl hissettiniz?", "Önce sert bir darbe, sonra uçak döndü. Birkaç kaydırak içeride açıldı; arkadaşlarımdan ikisi sıkıştı, birini kurtarmak için kaydırağı bıçakla deldik."],
        ["Tahliye nasıl geçti?", "Ön ve arka kapılardan insanları çıkardık. Duman artıyordu. Birkaç dakika içinde kabin boşaldı."],
        ["Kayıp oldu mu?", "Üç genç kız. İkisi çarpmada uçaktan fırlamıştı. Biri, yerde köpükle örtülü yatarken bir itfaiye aracının altında kaldı."],
        ["Pilotlardan bir şey duydunuz mu?", "Çarpmadan önce hayır. Sonradan öğrendim ki hız çok düşmüş ve kimse zamanında fark etmemiş."]
      ]
    },
    cause: [
      ["Hızın izlenmemesi ve otomatik gazın hızı koruyacağının varsayılması", "Otomatik gaz 'bekle' modundaydı; hız düştü ve pas geçme çok geç kaldı."],
      ["Hassas yaklaşma sisteminin kapalı olması nedeniyle uçağın yanlış piste yönelmesi", "Uçak doğru piste yaklaşıyordu; sorun alçalma profili ve hızdı."],
      ["Motorlardan birinin son yaklaşmada güç vermemesi", "Pas geçmede iki motor da tam güç verdi."],
      ["Rüzgâr kesmesinin uçağı son anda aşağı bastırması", "Hava sakindi; rüzgâr kesmesi yoktu."],
      ["Pilotun güneş ışığıyla kamaşıp pisti kaybetmesi", "Görsel bir yanılsama iddiası incelendi, ama veriler hızın izlenmediğini gösterdi."],
      ["İniş takımı hidroliğindeki bir arıza nedeniyle uçağın erken yere değmesi", "İniş takımları normal açılmıştı; erken temas, alçak ve yavaş yaklaşmanın sonucuydu."]
    ],
    factors: [
      ["Otomatik uçuş sisteminin karmaşık mod davranışı", 1, "Sistem devrede görünüyordu ama hızı korumuyordu."],
      ["Pilotların otomasyona aşırı güvenmesi", 1, "Hız göstergesi izlenmedi."],
      ["Yüksek başlayan ve düzeltilmeye çalışılan yaklaşma", 1, "Ekibin dikkati alçalma hızına kaydı."],
      ["Eğitmen kaptanın ilk eğitmenlik uçuşu olması", 1, "Rollerin ve izleme sorumluluklarının belirsizleşmesine katkıda bulundu."],
      ["Rüzgâr kesmesi", 0, "Hava sakindi."],
      ["Motor arızası", 0, "Motorlar çalışıyordu."],
      ["Pistin kısa olması", 0, "Pist bu uçak için yeterince uzundu."],
      ["Kontrolörün yanlış talimatı", 0, "Talimatlar uygundu."]
    ],
    chain: ["Hassas yaklaşma sisteminin süzülüş yolu bileşeni kapalıdır", "Uçak görsel yaklaşmaya yüksek başlar", "Gaz kolları elle geri çekilir, otomatik gaz 'bekle' moduna geçer", "Hız fark edilmeden referans hızın altına düşer", "Pas geçme çok geç başlatılır", "Kuyruk deniz setine çarpar, uçak pistte döner"],
    ident: ["Asiana 214", "Turkish Airlines 1951", "Emirates 521", "China Airlines 140", "Air France 358"],
    reveal: {
      name: "Asiana 214 (San Francisco)", when: "6 Temmuz 2013 · San Francisco, Kaliforniya (ABD)", toll: "3 ölü · 304 kurtulan",
      chapters: [
        ["Seul'den San Francisco'ya", "6 Temmuz 2013 sabahı Asiana 214, Seul'den San Francisco'ya yaklaşıyordu. Boeing 777'de 291 yolcu ve 16 ekip üyesi vardı. Kumandada, 777 tipinde eğitimini sürdüren kaptan Lee Kang-kuk vardı; yanında ilk kez eğitmen olarak uçan kaptan Lee Jung-min oturuyordu. Pistin hassas yaklaşma sisteminin süzülüş yolu bileşeni inşaat nedeniyle kapalıydı; yaklaşma görsel yapılacaktı."],
        ["Bekleyen Sistem", "Uçak yaklaşmanın başında yüksekti. Bir otomatik uçuş modu seçildi, sonra gaz kolları elle rölantiye çekildi. Bu kombinasyonda otomatik gaz sistemi 'bekle' moduna geçti ve hızı korumayı bıraktı. Pilotlar sistemin hızı koruduğunu varsaydı. Hız, son 30 saniyede referans hızın çok altına düştü; pas geçme çağrısı çarpmadan yaklaşık bir buçuk saniye önce yapıldı."],
        ["Set", "İniş takımları ve kuyruk, pistin başındaki deniz setine çarptı. Kuyruk koptu; gövde pist boyunca dönerek kaydı ve yangın çıktı. Birkaç kaydırak kabinin içinde açılarak görevlileri sıkıştırdı. Üç genç yolcu hayatını kaybetti: ikisi çarpmada uçaktan fırlamıştı, biri yerde köpükle örtülü yatarken bir itfaiye aracının altında kaldı. 187 kişi yaralandı; geri kalan yolcular kurtuldu."],
        ["Otomasyon", "NTSB, kazanın pilotların yaklaşmayı kötü yönetmesi ve hızı izlememesinden kaynaklandığını belirledi. Kurul, otomatik uçuş sistemlerinin karmaşıklığına ve pilotların otomasyona aşırı güvenmesine dikkat çekti; Asiana'ya elle uçuş eğitimini artırmasını önerdi. Kaza, havacılıkta 'otomasyona bağımlılık' tartışmasının simgelerinden biri oldu."]
      ],
      lesson: "Havayolları elle uçuş becerilerine ve otomatik uçuş modlarının izlenmesine yönelik eğitimi artırdı; kararsız yaklaşmalarda erken pas geçme kuralları vurgulandı. İtfaiye ekiplerinin kaza alanındaki araç hareketleri için yeni prosedürler geliştirildi.",
      v: { t: "plane", k: "jet2", label: "Boeing 777-200ER" },
      swiss: ["Kapalı süzülüş yolu", "Karmaşık otomatik gaz modu", "Otomasyona aşırı güven", "İzlenmeyen hız"]
    }
  },
  {
    id: "c32", era: "2000'ler", title: "Son Yarım Mil", alt: ["Soğuk Yakıt", "Çimdeki Jet"], outcome: "survived",
    aircraft: "Çift motorlu geniş gövdeli yolcu uçağı", phase: "Son yaklaşma",
    prologue: "Ocak öğleden sonrası, Avrupa'nın en yoğun havalimanlarından biri. Uzak doğudan gelen geniş gövdeli bir jet, on saatlik bir uçuşun sonunda son yaklaşmada. Rota boyunca Sibirya'nın üzerinden geçerken dışarıdaki hava eksi 70 dereceye kadar inmiş. Her şey normal. Yere birkaç yüz metre kala otomatik gaz sistemi motorlara daha fazla güç vermek istiyor. Gaz kolları ileri gidiyor. Motorlar ise yerinden kıpırdamıyor.",
    clues: [
      { k: "fdr", t: "Motor verisi", x: "Yaklaşık 700 feet'te iki motor da güç artışına yanıt vermiyor; yakıt akışı düşük kalıyor. Gaz kolları tam ileride olmasına rağmen itki rölantinin biraz üzerinde. Uçak süzülüş yolunun altına iniyor.", v: { t: "fdr", series: [{ n: "Gaz kolu", c: "cyan", p: [[0, .4], [.5, .4], [.55, .95], [1, .95]] }, { n: "Yakıt akışı", c: "red", p: [[0, .4], [.5, .4], [.55, .45], [.6, .2], [1, .2]] }, { n: "Yükseklik", c: "amber", p: [[0, .6], [.5, .35], [1, 0]] }], marks: [[.55, "Güç istenir"]] } },
      { k: "cvr", t: "Kokpit kaydı (özet)", l: [["YARDIMCI PİLOT", "Gücü artıramadığını söyler."], ["", "Kaptan, sürüklemeyi azaltmak için flap ayarını bir kademe geri alır."], ["", "Yere yakınlık uyarıları çalar."], ["", "Uçak pistin önündeki çimlere iner."]] },
      { k: "belge", t: "Yakıt sıcaklığı", x: "Uzun ve çok soğuk bir rota boyunca yakıtın sıcaklığı eksi 30 derecenin altına inmişti; donma noktasının üzerindeydi ama yakıtın içindeki su buz kristallerine dönüşmüştü. Uçuş boyunca yakıt akışı düşük olduğundan kristaller boru duvarlarında birikti." },
      { k: "bakim", t: "Isı değiştirici incelemesi", x: "Motorlarda yakıtı motor yağıyla ısıtan bir ısı değiştirici var. Testler, birden yükselen yakıt akışıyla borulardan kopan buzun bu değiştiricinin girişinde birikip akışı kısıtlayabildiğini gösterdi." },
      { k: "enkaz", t: "Uçak incelemesi", x: "Ana iniş takımları çarpmada koptu ve bir kısmı gövdeye girdi; gövde ve kanat ağır hasarlı. Yakıt tankları sağlam, yangın çıkmamış. Tanklarda bolca yakıt var." },
      { k: "tanik", t: "Görgü tanıkları", x: "Havalimanının çevresindeki yoldan geçenler uçağın çok alçaktan, neredeyse sessiz biçimde geldiğini ve havalimanı çitinin hemen üzerinden geçip çimlere oturduğunu anlattı." }
    ],
    key: [2, 3],
    interview: {
      who: "Kaptan", intro: "Uçağın kaptanı. Kazanın ardından basında kahraman ilan edilmiş, sonra şirketiyle zor günler geçirmiş.",
      qs: [
        ["Ne fark ettiniz?", "Yardımcı pilot motorlardan güç alamadığını söyledi. Gaz kolları ileriydi, ama motorlar rölantide kalıyordu. Elimizde birkaç saniye vardı."],
        ["Flap ayarını neden değiştirdiniz?", "Daha az flap, daha az sürükleme demek. Uçak biraz daha uzağa süzülebilirdi. Bu, çitin ve yolun üzerinden geçmemize yetti."],
        ["Yakıt yeterli miydi?", "Tanklar doluydu. Sorun yakıtın miktarı değil, motorlara ulaşamamasıydı."],
        ["Kayıp oldu mu?", "Hayır. Ağır yaralı bir yolcu vardı, birkaç düzine hafif yaralı. Herkes uçaktan kendi ayağıyla çıktı."]
      ]
    },
    cause: [
      ["Yakıttaki buzun ısı değiştiricide birikip yakıt akışını kısıtlaması", "Soğuk uçuşta birikip kopan buz, motorlara giden yakıtı kıstı; iki motor güç artışına yanıt vermedi."],
      ["Yakıt hesabındaki bir hata nedeniyle uçağın yakıtının bitmesi", "Tanklarda bolca yakıt vardı."],
      ["Bir kuş sürüsünün iki motoru birden devre dışı bırakması", "Kuş çarpması izi yoktu."],
      ["Otomatik gaz sistemindeki bir yazılım hatasının gücü rölantide tutması", "Gaz kolları ileri gitmişti; motorlar yakıt alamıyordu."],
      ["Rüzgâr kesmesinin uçağı süzülüş yolunun altına bastırması", "Hava koşulları buna işaret etmiyordu; motorlar güç vermedi."],
      ["Pilotların flap ayarını yanlış seçip uçağı yavaşlatması", "Flap ayarı değişikliği uçağın süzülme mesafesini uzattı; nedeni değil, kurtarıcı hamleydi."]
    ],
    factors: [
      ["Çok soğuk rota boyunca yakıtın uzun süre düşük sıcaklıkta kalması", 1, "Yakıttaki su buza dönüştü."],
      ["Uçuşun büyük bölümünde yakıt akışının düşük olması", 1, "Buz boru duvarlarında birikebildi."],
      ["Isı değiştiricinin giriş tasarımının buz birikmesine açık olması", 1, "Motor üreticisi tasarımı değiştirdi."],
      ["Yaklaşmada ani güç artışının biriken buzu koparması", 1, "Kopan buz değiştiricinin girişinde toplandı."],
      ["Yakıt miktarının yetersiz olması", 0, "Tanklar doluydu."],
      ["Kuş çarpması", 0, "İz bulunmadı."],
      ["Pilot yorgunluğu", 0, "Ekip doğru ve hızlı tepki verdi."],
      ["Kontrolörün geç iniş izni vermesi", 0, "İniş izni zamanında verildi."]
    ],
    chain: ["Uçak çok soğuk bir rotada saatlerce düşük yakıt akışıyla uçar", "Yakıttaki su buz olarak borularda birikir", "Son yaklaşmada güç artışı istenir, buz kopar", "Buz ısı değiştiricinin girişini tıkar, motorlar güç vermez", "Kaptan flap ayarını azaltarak süzülmeyi uzatır", "Uçak pistin önündeki çimlere iner; herkes kurtulur"],
    ident: ["British Airways 38", "British Airways 9", "Air Transat 236", "Hapag-Lloyd 3378", "Air Canada 143"],
    reveal: {
      name: "British Airways 38", when: "17 Ocak 2008 · Londra Heathrow (Birleşik Krallık)", toll: "Ölü yok · 1 ağır, onlarca hafif yaralı",
      chapters: [
        ["Pekin'den Londra'ya", "17 Ocak 2008'de British Airways 38, Pekin'den Londra Heathrow'a yaklaşıyordu. Boeing 777'de 136 yolcu ve 16 ekip üyesi vardı. Rota Sibirya'nın ve İskandinavya'nın üzerinden geçiyordu; dışarıdaki hava son derece soğuktu ve yakıtın sıcaklığı eksi 30 derecenin altına inmişti. Uçuşun büyük bölümünde motorlar düşük güçte çalışmış, yakıt borularda yavaş akmıştı."],
        ["Yanıt Vermeyen Motorlar", "Son yaklaşmada, yaklaşık 700 feet'te otomatik gaz sistemi daha fazla güç istedi. İki motor da yanıt vermedi. Yardımcı pilot John Coward kumandadaydı; kaptan Peter Burkill, sürüklemeyi azaltmak için flap ayarını bir kademe geri aldı. Bu küçük değişiklik uçağın birkaç yüz metre daha süzülmesini sağladı."],
        ["Çimler", "Uçak havalimanı çitinin ve çevre yolunun hemen üzerinden geçti ve pistin yaklaşık 300 metre önündeki çimlere sert biçimde indi. Ana iniş takımları koptu, biri gövdeye girdi. Yangın çıkmadı ve 152 kişinin hepsi uçaktan çıktı; bir yolcu ağır yaralandı."],
        ["Buz Kristalleri", "İngiltere Hava Kazaları Soruşturma Birimi, yakıttaki suyun soğuk uçuş boyunca buz olarak borularda biriktiğini, yaklaşmadaki güç artışıyla kopan buzun Rolls-Royce motorlarının yakıt-yağ ısı değiştiricilerinin girişini tıkadığını belirledi. Aynı yıl başka bir 777'de tek motorda benzer bir olay yaşandı. Rolls-Royce ısı değiştiricinin tasarımını değiştirdi."]
      ],
      lesson: "Motor yakıt sistemlerinin yakıttaki buza karşı dayanıklılığı yeniden değerlendirildi; ısı değiştirici tasarımı değiştirildi ve çok soğuk rotalarda geçici operasyon önlemleri uygulandı.",
      v: { t: "plane", k: "jet2", label: "Boeing 777-200ER" },
      swiss: ["Çok soğuk rota", "Uzun süre düşük akış", "Buza açık ısı değiştirici", "Yaklaşmada güç artışı"]
    }
  }
);
