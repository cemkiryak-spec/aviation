/* Kara Kutu — Kaza Kırım Masası dosyaları (11): yeni dosyalar. Biçim için cases-5.js başlığına bakın. */
(window.KK_CASES = window.KK_CASES || []).push(
  {
    id: "c41", era: "1980'ler", title: "Setin Üzerindeki Jet", alt: ["Dolu Fırtınası", "Pistsiz İniş"], outcome: "survived",
    aircraft: "Çift motorlu dar gövdeli yolcu jeti", phase: "Alçalma",
    prologue: "Mayıs akşamı, Meksika Körfezi kıyısında bir liman şehri. Orta Amerika'dan gelen bir jet alçalmaya başlıyor; önünde fırtına bulutlarından bir duvar var. Radar ekranında kırmızı hücrelerin arasında yeşil ve sarı bir koridor görünüyor; pilotlar oradan geçmeye karar veriyor. Kokpitte kaptan, yıllar önce bir silahlı çatışmada bir gözünü kaybetmiş bir pilot. Bulutun içinde yağmur o kadar yoğunlaşıyor ki ön camda hiçbir şey görünmüyor. Sonra bir sessizlik geliyor: iki motor birden duruyor.",
    clues: [
      { k: "cvr", t: "Kokpit kaydı (özet)", l: [["", "Uçak yoğun yağmur ve dolu içinde alçalır; motor buz önleme ve ateşleme sistemleri açılır."], ["", "Her iki motor da durur. Uçak elektrik ve hidrolik gücün bir kısmını kaybeder."], ["", "Yardımcı güç ünitesi çalıştırılır; motorlar yeniden çalışır ama güç vermez."], ["", "Ekip pist bulamayacağını anlar; bir kanalın yanındaki dar, çimenli bir set seçilir."]] },
      { k: "hava", t: "Meteoroloji", x: "Alçalma rotası üzerinde güçlü gök gürültülü fırtınalar. Uçağın içinden geçtiği bölgede yağmur ve dolu yoğunluğu, motorların sertifikasyon testlerinde sınandığı değerlerin çok üzerinde." },
      { k: "bakim", t: "Motor incelemesi", x: "Motorlarda mekanik bir arıza yok; doludan kaynaklanan hasar var. Testler, motorun yuttuğu su miktarının yanma odasında alevi söndürebileceğini ve yeniden çalıştırmadan sonra motorun aşırı ısınarak güç artıramayacağını gösterdi." },
      { k: "fdr", t: "Motor verisi", x: "Yaklaşık 16.500 feet'te iki motorun devri birlikte düşüyor. Yeniden çalıştırmadan sonra devirler rölantinin altında asılı kalıyor ve motor sıcaklıkları sınırın üzerine çıkıyor.", v: { t: "fdr", series: [{ n: "Motor 1 devri", c: "cyan", p: [[0, .7], [.3, .7], [.35, .1], [.55, .35], [1, .35]] }, { n: "Motor 2 devri", c: "amber", p: [[0, .7], [.3, .7], [.36, .1], [.57, .33], [1, .33]] }, { n: "İrtifa", c: "magenta", p: [[0, .8], [.3, .6], [1, 0]] }], marks: [[.32, "İki motor durur"], [.56, "Yeniden çalıştırma"]] } },
      { k: "enkaz", t: "Uçak incelemesi", x: "Uçak, bir kanalın kıyısındaki çimenli setin üzerine iniş takımları açık olarak inmiş ve durmuş. Gövdede ve motor girişlerinde dolu izleri var; uçak neredeyse hasarsız." },
      { k: "radar", t: "Hava durumu radarı", x: "Kokpit radarında yoğun hücrelerin arasında daha zayıf görünen bir koridor vardı. Bu koridorun içinde de yoğun yağış bulunuyordu; radar dalgaları ön taraftaki yoğun yağmur nedeniyle zayıflamış olabilir." }
    ],
    key: [1, 2],
    interview: {
      who: "Seti kontrol eden bir bakım görevlisi", intro: "Kanal setinin bakımını yapan ekipten biri. O akşam bir jetin setin üzerine indiğini görmüş.",
      qs: [
        ["Ne gördünüz?", "Yağmurun içinden çok sessiz bir jet çıktı. Setin üzerine indi, biraz kaydı ve durdu. Hiç kimse yaralanmadı."],
        ["Uçak nasıl kaldırıldı?", "Mühendisler önce setin üzerinden kalkmayı düşündü. Sonunda bir motoru orada değiştirdiler ve uçak setin yanındaki yoldan havalandı."],
        ["Pilotlar neden havalimanına inmedi?", "Motorlar güç vermiyordu ve havalimanı çok uzaktaydı. Kanalın yanındaki set, ulaşabilecekleri tek düz alandı."],
        ["Motorlar neden durdu?", "Doludan ve yağmurdan. Motorlar o kadar suyu yutmak için tasarlanmamıştı. Sonra üretici motoru değiştirdi."]
      ]
    },
    cause: [
      ["Sertifika sınırlarını aşan yağmur ve dolunun iki motoru birden söndürmesi", "Yutulan su alevi söndürdü; yeniden çalıştırılan motorlar aşırı ısınıp güç veremedi."],
      ["Yakıt tanklarına karışan suyun iki motoru birden durdurması", "Yakıtta su yoktu; su motor girişinden yutuldu."],
      ["Yıldırımın uçağın elektrik sistemini çökertip motor kontrolünü kesmesi", "Motorlar elektrik nedeniyle değil, yutulan su nedeniyle durdu."],
      ["Ekibin fırtınada yanlışlıkla yakıt kesme kollarını çekmesi", "Kollar doğru konumdaydı."],
      ["Motor buz önleme sisteminin kapalı olması nedeniyle buzlanma", "Buz önleme açıktı; sorun yoğun su yutulmasıydı."],
      ["Yanlış yakıt ikmali nedeniyle yakıtın bitmesi", "Tanklarda bolca yakıt vardı."]
    ],
    factors: [
      ["Motorların aşırı su yutulmasına karşı yetersiz sertifikasyon testleri", 1, "Gerçek fırtına koşulları test değerlerini aştı."],
      ["Radar ekranında zayıf görünen bir koridordan geçilmesi", 1, "Koridorun içinde de yoğun yağış vardı."],
      ["Yeniden çalıştırılan motorların aşırı ısınıp güç verememesi", 1, "Ekip pist yerine bir sete inmek zorunda kaldı."],
      ["Ekibin uygun bir iniş alanı seçebilmesi", 1, "Kurtuluşa katkıda bulunan bir faktördü."],
      ["Yakıttaki su", 0, "Yakıt temizdi."],
      ["Yıldırım", 0, "Motorlar elektrik nedeniyle durmadı."],
      ["Yakıt eksikliği", 0, "Yakıt yeterliydi."],
      ["Bakım hatası", 0, "Motorlarda mekanik bir arıza yoktu."]
    ],
    chain: ["Uçak alçalırken bir fırtına duvarıyla karşılaşır", "Ekip radarda zayıf görünen bir koridora girer", "Yoğun yağmur ve dolu iki motoru birden söndürür", "Motorlar yeniden çalışır ama aşırı ısınıp güç vermez", "Ekip bir kanalın yanındaki çimenli seti seçer", "Uçak sete iner; herkes kurtulur"],
    ident: ["TACA 110", "Southern Airways 242", "Garuda Indonesia 421", "US Airways 1549", "Scandinavian 751"],
    reveal: {
      name: "TACA 110 (New Orleans)", when: "24 Mayıs 1988 · New Orleans, Louisiana (ABD)", toll: "Ölü yok · 45 kişinin hepsi kurtuldu",
      chapters: [
        ["Tek Gözlü Kaptan", "24 Mayıs 1988'de Orta Amerika havayolu TACA'nın Boeing 737-300'ü, Belize üzerinden New Orleans'a uçuyordu. Uçakta 38 yolcu ve 7 ekip üyesi vardı. 29 yaşındaki kaptan Carlos Dardano, El Salvador'daki iç savaş sırasında bir uçuşta açılan ateş yüzünden bir gözünü kaybetmişti; yanında yardımcı pilot Dionisio López ve kokpitte bir eğitmen kaptan vardı."],
        ["Fırtına Duvarı", "New Orleans'a alçalırken önlerinde güçlü fırtınalar vardı. Radar ekranında kırmızı hücrelerin arasında daha zayıf görünen bir koridor seçildi. Uçak yaklaşık 16.500 feet'te yoğun yağmur ve dolunun içine girdi ve iki motor birden durdu. Yardımcı güç ünitesi çalıştırıldı; motorlar yeniden çalıştı ama güç vermedi ve aşırı ısındı."],
        ["Set", "Uçak bulutların altına çıktığında pist çok uzaktaydı. Kaptan Dardano, Intracoastal Waterway kanalının kıyısındaki dar ve çimenli bir seti gördü ve uçağı oraya, iniş takımları açık olarak indirdi. Uçak neredeyse hasarsız durdu; 45 kişinin hepsi kurtuldu. Bir motor setin üzerinde değiştirildi ve uçak birkaç gün sonra setin yanındaki yoldan havalandı."],
        ["Su Yutan Motorlar", "NTSB, motorların sertifikasyon testlerindeki değerlerin çok üzerinde su ve dolu yuttuğunu belirledi. Motor üreticisi CFM, motorun burun konisinin biçimini değiştirdi, suyu motor çekirdeğinden uzaklaştıran ek önlemler aldı ve yoğun yağışta ateşleme sistemini sürekli açık tutan bir mantık ekledi. Sertifikasyon standartları da güncellendi."]
      ],
      lesson: "Jet motorlarının yoğun yağmur ve dolu yutulmasına karşı sertifikasyon testleri sıkılaştırıldı; motor tasarımları suyu çekirdekten uzaklaştıracak şekilde değiştirildi. Hava durumu radarının sınırlamaları pilot eğitimlerinde vurgulandı.",
      v: { t: "plane", k: "jet2", label: "Boeing 737-300" },
      swiss: ["Fırtına duvarı", "Yanıltıcı radar koridoru", "Yetersiz su testi", "Söndürülen motorlar"]
    }
  },
  {
    id: "c42", era: "1990'lar", title: "Tarlaya Konan Jet", alt: ["Şeffaf Buz", "Kendi Kendine Artan Güç"], outcome: "survived",
    aircraft: "Motorları kuyrukta, çift motorlu dar gövdeli jet", phase: "Kalkış ve tırmanış",
    prologue: "Aralık sabahı, kuzey ülkesinde karlı bir havalimanı. Bir gece önce uzun bir uçuştan dönen jet, soğuk yakıt dolu kanatlarıyla sabaha kadar nemli havada bekledi. Sabah uçak buzdan arındırılıyor. Kanatlarda görünür bir kar ya da kırağı kalmıyor. Kabinde, izinli bir kaptan da yolcu olarak oturuyor. Kalkıştan yirmi beş saniye sonra yolcular, kuyruktaki motorlardan gelen metalik patlama sesleri duyuyor.",
    clues: [
      { k: "enkaz", t: "Motor incelemesi", x: "İki motorun fan kanatları ağır hasarlı. Hasarın türü, motorlara büyük buz parçalarının girdiğini gösteriyor. Motorlar kanatların hemen arkasında, gövdenin iki yanında duruyor." },
      { k: "hava", t: "Gece koşulları", x: "Uçak gece boyunca açıkta, nemli ve sıfırın biraz üzerinde bir havada bekledi. Uzun uçuştan kalan çok soğuk yakıt, kanat yüzeyini donma noktasının altında tuttu. Bu koşullarda kanadın üst yüzeyinde gözle zor görülen şeffaf bir buz tabakası oluşabilir." },
      { k: "belge", t: "Buzdan arındırma kaydı", x: "Uçak kalkıştan önce buzdan arındırıldı. Kanadın üst yüzeyinde dokunarak yapılan bir kontrol yapılmadı; şeffaf buz görsel olarak fark edilmedi." },
      { k: "fdr", t: "Motor verisi", x: "Kalkıştan yaklaşık 25 saniye sonra iki motorda tekrarlayan pompalamalar (surge) başlıyor. Pilot gücü azaltıyor, ama bir sistem gücü kendiliğinden yeniden artırıyor. Kalkıştan yaklaşık bir dakika sonra iki motor da tamamen duruyor.", v: { t: "fdr", series: [{ n: "Gaz kolu (pilot)", c: "cyan", p: [[0, .9], [.3, .9], [.4, .5], [.6, .5], [1, .5]] }, { n: "Motor gücü", c: "red", p: [[0, .9], [.3, .9], [.35, .6], [.4, .95], [.5, .55], [.55, .9], [.7, .1], [1, 0]] }], marks: [[.3, "Pompalama başlar"], [.7, "Motorlar durur"]] } },
      { k: "belge", t: "Otomatik güç geri getirme", x: "Uçakta, bir motor arızalandığında diğer motorun gücünü kendiliğinden artıran bir sistem vardı. Havayolu bu sistemin uçaklarında bulunduğunu bilmiyordu; pilotlara eğitimi verilmemişti. Pilot pompalayan motorların gücünü azalttığında sistem gücü yeniden artırdı." },
      { k: "tanik", t: "Yolcu ifadesi", x: "Yolcular kuyruktan gelen patlama seslerini ve alevleri anlattı. Kabinde yolcu olarak bulunan izinli bir kaptan kokpite gidip ekibe yardım etti. Uçak bir ormanın kenarındaki tarlaya indi ve üç parçaya ayrıldı." }
    ],
    key: [0, 2],
    interview: {
      who: "Kabinde yolcu olarak bulunan kaptan", intro: "O gün izinli olarak yolculuk eden ve kokpite koşan havayolu kaptanı.",
      qs: [
        ["Kokpitte ne yaptınız?", "Motorların sesini duyunca kokpite gittim. Kaptan uçağı uçuruyordu; ben gaz kollarını ve motor göstergelerini izledim, kontrol listelerine yardım ettim."],
        ["Motorlar neden durdu?", "Kanatlardan kopan şeffaf buz motorlara girdi. Fanlar hasar gördü ve motorlar pompalamaya başladı. Güç azaltmak doğruydu, ama bir sistem gücü yeniden artırdı."],
        ["O sistemden haberiniz var mıydı?", "Hayır. Havayolumuz bu sistemin uçaklarımızda olduğunu bilmiyordu. Hiçbirimiz eğitimini almamıştık."],
        ["İniş nasıldı?", "Bulutların altına çıktığımızda önümüzde bir orman ve küçük bir tarla vardı. Kaptan uçağı ağaçlara sürterek tarlaya indirdi. Gövde üç parçaya ayrıldı ama yangın çıkmadı. Herkes kurtuldu."]
      ]
    },
    cause: [
      ["Kanatlardan kopan şeffaf buzun motorlara girmesi ve gücün kendiliğinden artması", "Buz fanlara zarar verdi; otomatik sistem gücü artırınca pompalama kötüleşti ve motorlar durdu."],
      ["İki motorun aynı yakıt kirliliği nedeniyle durması", "Yakıt temizdi; motorlar buz yutup pompaladı."],
      ["Kalkışta kuş sürüsüne girilmesi", "Fan hasarı kuşlara değil buza aitti; kış sabahı kuş yoktu."],
      ["Kalkışta motorlara giren buzdan arındırma sıvısının yanma odasındaki alevi söndürmesi", "Sıvı değil, kanatlardaki şeffaf buz parçaları yutuldu."],
      ["Pilotların yanlışlıkla iki motorun yakıtını kesmesi", "Yakıt kolları açıktı; motorlar pompalama sonucu durdu."],
      ["Motorlardan birinin parçalanıp fırlattığı parçalarla diğerine zarar vermesi", "İki motor da ayrı ayrı buz yuttu."]
    ],
    factors: [
      ["Soğuk yakıt nedeniyle kanatlarda gece boyunca şeffaf buz oluşması", 1, "Buz gözle görülmüyordu."],
      ["Kanat üst yüzeyinin dokunarak kontrol edilmemesi", 1, "Şeffaf buz ancak elle fark edilebilirdi."],
      ["Motorların kanatların hemen arkasında bulunması", 1, "Kopan buz doğrudan motorlara gitti."],
      ["Pilotların bilmediği otomatik güç geri getirme sistemi", 1, "Sistem güç azaltma çabasını boşa çıkardı."],
      ["Yakıt kirliliği", 0, "Yakıt temizdi."],
      ["Kuş çarpması", 0, "Kuş yoktu."],
      ["Aşırı yük", 0, "Uçak sınırlar içindeydi."],
      ["Kontrolör hatası", 0, "Kalkış izni normaldi."]
    ],
    chain: ["Uzun uçuştan dönen uçağın kanatlarında gece boyunca şeffaf buz oluşur", "Buzdan arındırmada şeffaf buz fark edilmez", "Kalkışta buz parçaları kopup iki motora girer", "Fan hasarıyla motorlar pompalamaya başlar", "Otomatik sistem gücü artırır, iki motor da durur", "Uçak bir tarlaya iner; herkes kurtulur"],
    ident: ["Scandinavian 751", "Air Florida 90", "USAir 405", "Air Ontario 1363", "TACA 110"],
    reveal: {
      name: "Scandinavian Airlines 751 (Gottröra)", when: "27 Aralık 1991 · Gottröra (İsveç)", toll: "Ölü yok · 129 kişinin hepsi kurtuldu",
      chapters: [
        ["Dana Viking", "27 Aralık 1991 sabahı SAS'ın 'Dana Viking' adlı MD-81'i Stockholm Arlanda'dan Kopenhag üzerinden Varşova'ya uçacaktı. Uçakta 123 yolcu ve 6 ekip üyesi vardı. Uçak bir gece önce uzun bir uçuştan dönmüş, çok soğuk yakıt dolu kanatlarıyla nemli havada beklemişti. Kanatların üst yüzeyinde gözle zor görülen şeffaf bir buz tabakası oluşmuştu."],
        ["Patlamalar", "Uçak buzdan arındırıldı, ama şeffaf buz fark edilmedi. Kalkıştan yaklaşık 25 saniye sonra kanatlardan kopan buz parçaları, kuyruktaki iki motora girdi. Fanlar hasar gördü ve motorlar pompalamaya başladı. Kaptan Stefan Rasmussen gücü azalttı, ama pilotların varlığından habersiz olduğu otomatik güç geri getirme sistemi gücü yeniden artırdı. Kalkıştan yaklaşık bir dakika sonra iki motor da durdu."],
        ["Tarla", "Kabinde yolcu olarak bulunan izinli SAS kaptanı Per Holmberg kokpite koşup ekibe yardım etti. Uçak bulutların altına çıktığında önlerinde bir orman ve küçük bir tarla vardı. Rasmussen uçağı ağaçlara sürterek Gottröra yakınlarındaki tarlaya indirdi; gövde üç parçaya ayrıldı ama yangın çıkmadı. 129 kişinin hepsi kurtuldu."],
        ["Bilinmeyen Sistem", "İsveç'in soruşturması, şeffaf buzun kalkış öncesi kontrollerde fark edilmemesini ve havayolunun uçaklarında bulunan bir sistemi bilmemesini kazanın nedenleri arasında saydı. Kaza, motorları kuyrukta olan uçaklarda kanat üst yüzeyinin elle kontrol edilmesini ve şeffaf buz uyarı sistemlerini yaygınlaştırdı."]
      ],
      lesson: "Motorları kuyrukta olan uçaklarda kış koşullarında kanat üst yüzeyinin elle kontrol edilmesi zorunlu hale geldi; bazı uçaklara şeffaf buz algılama sistemleri eklendi. Havayollarının kendi uçaklarındaki tüm otomatik sistemleri bilmesi ve eğitime yansıtması vurgulandı.",
      v: { t: "plane", k: "ttail", label: "McDonnell Douglas MD-81" },
      swiss: ["Gece oluşan şeffaf buz", "Elle kontrol yok", "Kuyruktaki motorlar", "Bilinmeyen güç sistemi"]
    }
  },
  {
    id: "c43", era: "1970'ler", title: "Bekleme Paterni", alt: ["Bir Lamba İçin", "Aralık Akşamı"], outcome: "fatal",
    aircraft: "Dört motorlu dar gövdeli yolcu jeti", phase: "Yaklaşma ve bekleme",
    prologue: "Aralık akşamı, kuzeybatıda bir şehir. Dört motorlu bir jet inişe hazırlanıyor; pilotlar iniş takımlarını açıyor. Yüksek bir gümbürtü ve uçakta hafif bir sarsıntı. Takımların indiğini gösteren lambalardan biri yanmıyor. Kaptan inişi erteliyor ve uçağı şehrin güneydoğusunda bir bekleme paternine sokuyor. Kabin ekibine acil iniş hazırlığı yapmalarını söylüyor. Ekip lambanın neden yanmadığını tartışıyor. Dakikalar geçiyor.",
    clues: [
      { k: "cvr", t: "Kokpit kaydı (özet)", l: [["", "Ekip yaklaşık bir saat boyunca iniş takımı sorununu ve acil iniş hazırlıklarını konuşur."], ["UÇUŞ MÜHENDİSİ", "Kalan yakıtın azaldığını belirtir."], ["YARDIMCI PİLOT", "Yakıtla ilgili endişesini dolaylı biçimde dile getirir."], ["KAPTAN", "Kabin hazırlığı için birkaç dakika daha ister."], ["", "Motorlar birer birer durur."]] },
      { k: "bakim", t: "İniş takımı incelemesi", x: "Sağ ana iniş takımının toplama silindirindeki bir parça korozyon nedeniyle kırılmıştı. Takım serbest düşerek inmiş ve kilitlenmişti, ama düşerken takımın indiğini gösteren lambanın anahtarına zarar vermişti. Takımlar inişe hazırdı." },
      { k: "radar", t: "Bekleme rotası", x: "Uçak yaklaşık bir saat boyunca havalimanının güneydoğusunda bekleme paterninde kaldı. Motorlar durduğunda havalimanına yaklaşık 10 kilometre uzaklıktaydı.", v: { t: "route", a: "Bekleme alanı", b: "Havalimanı", p: 0.6, note: "Yaklaşık bir saat bekleme" } },
      { k: "fdr", t: "Yakıt verisi", x: "Bekleme boyunca yakıt istikrarlı biçimde azalıyor. Yakıt bitmeden önce yeterli süre vardı; inişe dönüş kararı ancak motorlar durmaya başladığında veriliyor.", v: { t: "fdr", series: [{ n: "Kalan yakıt", c: "red", p: [[0, .55], [.8, .1], [.95, 0], [1, 0]] }, { n: "İrtifa", c: "cyan", p: [[0, .5], [.85, .5], [1, 0]] }], marks: [[.85, "Motorlar durur"]] } },
      { k: "enkaz", t: "Enkaz incelemesi", x: "Uçak ağaçlık bir banliyö alanına düştü; tanklarda yakıt yok, yangın çıkmamış. İniş takımları aşağıda ve kilitli." },
      { k: "belge", t: "Kokpit ilişkileri", x: "Kaptan çok deneyimliydi ve kokpitte otoritesi tartışılmazdı. Yardımcı pilot ve uçuş mühendisi yakıt durumunu birkaç kez dile getirdi, ama kaptanın kararına itiraz edecek kadar açık konuşmadı." }
    ],
    key: [0, 5],
    interview: {
      who: "Kurtulan bir kabin görevlisi", intro: "Ön kabinde görevli bir kabin görevlisi. Yolcuları acil iniş için hazırlayanlardan.",
      qs: [
        ["Bekleme sırasında kabinde ne oldu?", "Kaptan bize acil iniş hazırlığı yapmamızı söyledi. Yolculara pozisyonları anlattık, çıkışları gösterdik. Her şey sakindi."],
        ["Yakıt sorunu olduğunu biliyor muydunuz?", "Hayır. Biz takımlarla ilgili bir sorun olduğunu biliyorduk. Motorlar durana kadar yakıtın bittiğinden haberimiz yoktu."],
        ["Kayıp oldu mu?", "Uçuş mühendisi dahil on kişi hayatını kaybetti. Yangın çıkmadığı için yolcuların çoğu kurtuldu."],
        ["Bu kazadan sonra ne değişti?", "Havayolumuz pilotlar ve ekip arasında iletişimi öğreten yeni bir eğitim başlattı. Sonradan bütün dünyada uygulandı."]
      ]
    },
    cause: [
      ["Takım arızasıyla uğraşırken yakıtın izlenmemesi ve yakıtın bitmesi", "Ekip bir saat boyunca takım sorununa odaklandı; uyarılara rağmen yakıt bitene kadar inilmedi."],
      ["İniş takımlarının kilitlenmemesi nedeniyle uçağın pistte devrilmesi", "Takımlar aşağıda ve kilitliydi; uçak piste ulaşamadan düştü."],
      ["Yakıt tanklarındaki bir sızıntının yakıtı tüketmesi", "Sızıntı yoktu; yakıt beklemede normal biçimde tüketildi."],
      ["Kontrolörün uçağı gereğinden uzun süre bekletmesi", "Beklemeyi kaptan istedi ve sürdürdü."],
      ["Yakıt göstergelerinin arızalanıp yanlış değer göstermesi", "Göstergeler doğruydu; uçuş mühendisi azalan yakıtı bildirdi."],
      ["Buzlanmanın motorların yakıt sistemini tıkaması", "Motorlar yakıt bittiği için durdu."]
    ],
    factors: [
      ["Kaptanın dikkatinin tamamen takım sorununa ve kabin hazırlığına kayması", 1, "Yakıt durumu arka plana itildi."],
      ["Yardımcı pilot ve uçuş mühendisinin endişelerini açıkça dile getirmemesi", 1, "Uyarılar dolaylı kaldı."],
      ["Kokpitteki katı hiyerarşi", 1, "Kaptanın kararına itiraz edilmedi."],
      ["Korozyonla kırılan takım parçasının lamba anahtarına zarar vermesi", 1, "Zinciri başlatan teknik arıza buydu."],
      ["Yakıt sızıntısı", 0, "Sızıntı yoktu."],
      ["Kontrolör hatası", 0, "Beklemeyi ekip istedi."],
      ["Gösterge arızası", 0, "Yakıt göstergeleri doğruydu."],
      ["Fırtına", 0, "Hava koşulları uygundu."]
    ],
    chain: ["Takımlar açılırken bir parça kırılır, lambalardan biri yanmaz", "Kaptan uçağı bekleme paternine sokar", "Ekip bir saat boyunca takım sorunu ve kabin hazırlığıyla uğraşır", "Yakıtla ilgili uyarılar dolaylı kalır ve dikkate alınmaz", "Motorlar yakıt bittiği için birer birer durur", "Uçak havalimanına ulaşamadan banliyö alanına düşer"],
    ident: ["United 173", "Avianca 52", "Eastern 401", "Air Transat 236", "Hapag-Lloyd 3378"],
    reveal: {
      name: "United 173 (Portland)", when: "28 Aralık 1978 · Portland, Oregon (ABD)", toll: "10 ölü · 179 kurtulan",
      chapters: [
        ["Bir Gümbürtü", "28 Aralık 1978 akşamı United Airlines 173, Denver'dan Portland'a uçuyordu. DC-8'de 181 yolcu ve 8 ekip üyesi vardı. Kaptan Malburn McBroom çok deneyimli bir pilottu. İniş takımları açılırken yüksek bir gümbürtü duyuldu ve takımların indiğini gösteren lambalardan biri yanmadı. Kaptan inişi erteledi ve uçağı Portland'ın güneydoğusunda bir bekleme paternine soktu."],
        ["Bir Saat", "Ekip yaklaşık bir saat boyunca takım sorununu tartıştı; kaptan kabin ekibinden acil iniş hazırlığı yapmalarını istedi. Uçuş mühendisi Forrest Mendenhall ve yardımcı pilot Roderick Beebe yakıtın azaldığını birkaç kez dile getirdi, ama kaptanın kararına itiraz edecek kadar açık konuşmadılar. Kaptan, kabin hazırlığı için birkaç dakika daha istedi."],
        ["Yakıt Bitti", "Motorlar birer birer durdu. Uçak havalimanına yaklaşık 10 kilometre kala ağaçlık bir banliyö alanına düştü. Tanklarda yakıt kalmadığı için yangın çıkmadı; uçuş mühendisi dahil 10 kişi hayatını kaybetti, yolcuların çoğu kurtuldu. İniş takımları aşağıda ve kilitliydi; yalnızca lambanın anahtarı arızalanmıştı."],
        ["Ekip Kaynak Yönetimi", "NTSB, kazanın kaptanın yakıt durumunu izlememesinden ve diğer ekip üyelerinin endişelerini açıkça dile getirmemesinden kaynaklandığını belirledi. Kurul, havayollarının ekip üyelerine iletişimi ve ortak karar vermeyi öğreten eğitimler geliştirmesini önerdi. United Airlines 1981'de bu tür ilk kapsamlı programı başlattı; 'ekip kaynak yönetimi' (CRM) kısa sürede dünya genelinde standart oldu."]
      ],
      lesson: "Kaza, ekip kaynak yönetimi (CRM) eğitiminin doğuşuna yol açtı: ekip üyelerinin endişelerini açıkça dile getirmesi, kaptanın onları dinlemesi ve dikkatin tek bir soruna kilitlenmemesi bütün havacılıkta temel ilke oldu.",
      v: { t: "plane", k: "jet4", label: "Douglas DC-8-61" },
      swiss: ["Kırılan takım parçası", "Takıma kilitlenen dikkat", "Dolaylı uyarılar", "Katı hiyerarşi"]
    }
  },
  {
    id: "c44", era: "2000'ler", title: "Karanlık Pist", alt: ["Yanlış Dönüş", "Şafaktan Önce"], outcome: "fatal",
    aircraft: "Motorları kuyrukta, çift motorlu bölgesel jet", phase: "Kalkış",
    prologue: "Ağustos, şafaktan önce. Küçük bir şehrin havalimanında bölgesel bir jet ilk sefer için hazırlanıyor. Havalimanında iki pist var; biri uzun ve aydınlatılmış, diğeri kısa ve yalnızca gündüz küçük uçaklar için. Taksi yollarında birkaç gün önce bir inşaat düzenlemesi yapılmış. Kulede tek bir kontrolör var. Pilotlar taksi ederken sohbet ediyor. Uçak bir pistin başında hizalanıyor. Yardımcı pilot, ışıkların yanmamasını tuhaf bulduğunu söylüyor.",
    clues: [
      { k: "cvr", t: "Kokpit kaydı (özet)", l: [["", "Taksi sırasında pilotlar uçuşla ilgisi olmayan konular hakkında konuşur."], ["KULE", "Uzun piste kalkış izni verir."], ["", "Uçak kısa pistin başında hizalanır."], ["YARDIMCI PİLOT", "Işıkların yanmamasının tuhaf olduğunu söyler. Kaptan onaylar."], ["", "Kalkış koşusu başlar. Pistin sonu yaklaşırken kaptan erken bir dönüş hızı çağrısı yapar."]] },
      { k: "radar", t: "Havalimanı düzeni", x: "Kısa pistin uzunluğu yaklaşık 1.070 metre, uzun pistinki yaklaşık 2.130 metre. İki pistin başları birbirine çok yakın; kısa pist uzun pistin başına giden yoldan önce geliyor. Bir hafta önceki inşaat düzenlemesi taksi rotasını değiştirmişti." },
      { k: "belge", t: "Pist ışıkları", x: "Kısa pistin kenar ışıkları yalnızca gündüz kullanıldığı için kapalıydı. Uzun pist ise tamamen aydınlatılmıştı. Kokpitteki pusula ve yön göstergeleri, uçağın kalkış için beklenen yönden yaklaşık 40 derece farklı bir yöne baktığını gösteriyordu." },
      { k: "atc", t: "Kule kaydı", x: "Kontrolör kalkış iznini verdikten sonra uçağın hangi piste girdiğini izlemedi; o sırada idari bir iş yapıyordu. Kulede tek başına çalışıyordu ve bir önceki gece az uyumuştu." },
      { k: "fdr", t: "Kalkış verisi", x: "Uçak kısa pistin sonuna yaklaşırken kalkış hızına ulaşmamış. Burun kaldırılıyor, uçak pistin sonundaki toprak sete ve ağaçlara çarpıyor.", v: { t: "fdr", series: [{ n: "Hız", c: "amber", p: [[0, 0], [.8, .55], [.9, .6], [1, .4]] }, { n: "Burun açısı", c: "magenta", p: [[0, .1], [.82, .1], [.9, .6], [1, .3]] }], marks: [[.85, "Pistin sonu"]] } },
      { k: "tanik", t: "Kurtarma ekipleri", x: "Uçak pistin sonunun ötesindeki ağaçlık alana düştü ve alev aldı. Kurtarma ekipleri kokpitten ağır yaralı bir pilotu çıkardı; uçaktaki tek kurtulan oydu." }
    ],
    key: [2, 0],
    interview: {
      who: "Kurtarma ekibinden bir polis memuru", intro: "Enkaza ilk ulaşanlardan, yanan kokpitten bir pilotu çıkaran polis memuru.",
      qs: [
        ["Vardığınızda ne gördünüz?", "Pistin sonunun ötesindeki ağaçların arasında yanan bir enkaz. Kokpit bölümü görece sağlamdı."],
        ["Kimi kurtarabildiniz?", "Yardımcı pilotu. Ağır yaralıydı ama yaşıyordu. Başka kurtulan olmadı."],
        ["Uçak neden pistin sonunu geçti?", "Yanlış piste girmişlerdi. Kısa olan, ışıkları kapalı piste. O pist bu büyüklükte bir jet için çok kısaydı."],
        ["Kulede kimse fark etmedi mi?", "Kulede tek bir kontrolör vardı. İzni verdikten sonra başka bir işe dönmüştü."]
      ]
    },
    cause: [
      ["Uçağın kısa ve ışıksız piste girip oradan kalkmaya çalışması", "Kısa pist bu jet için yetersizdi; uçak kalkış hızına ulaşamadan pistin sonunu geçti."],
      ["Kanat flaplarının kalkış için açılmaması", "Flaplar kalkış konumundaydı."],
      ["Motorlardan birinin kalkış koşusunda güç kaybetmesi", "İki motor da tam güç veriyordu."],
      ["Kontrolörün yanlış piste kalkış izni vermesi", "İzin doğru, uzun pist içindi; uçak başka bir piste girdi."],
      ["Pistteki yağmur suyunun uçağı yavaşlatması", "Pist kuruydu."],
      ["Uçağın azami ağırlığı aştığı için kalkış hızına ulaşamaması", "Uçak sınırlar içindeydi; pist uzunluğu yetersizdi."]
    ],
    factors: [
      ["Pilotların taksi sırasında uçuşla ilgisi olmayan konuşmalar yapması", 1, "Dikkat taksi rotasından uzaklaştı."],
      ["Pist yönünün göstergelerle karşılaştırılmaması", 1, "Göstergeler yaklaşık 40 derece farkı gösteriyordu."],
      ["Işıksız pist gibi uyarıcı ipuçlarının göz ardı edilmesi", 1, "Yardımcı pilot fark etti ama sorgulanmadı."],
      ["Kontrolörün uçağın hangi piste girdiğini izlememesi", 1, "Son savunma hattı devrede değildi."],
      ["Yakın zamandaki inşaat düzenlemesinin taksi rotasını değiştirmesi", 1, "Alışılmış görsel ipuçları değişmişti."],
      ["Motor arızası", 0, "Motorlar çalışıyordu."],
      ["Kapalı flaplar", 0, "Flaplar doğru konumdaydı."],
      ["Islak pist", 0, "Pist kuruydu."]
    ],
    chain: ["Pilotlar taksi sırasında uçuşla ilgisi olmayan bir sohbete dalar", "Uçak uzun pist yerine kısa ve ışıksız pistin başına gelir", "Ekip pist yönünü göstergelerle karşılaştırmaz", "Kontrolör uçağın hangi piste girdiğini izlemez", "Uçak kalkış hızına ulaşamadan pistin sonuna gelir", "Uçak ağaçlara çarpar; tek kurtulan yardımcı pilottur"],
    ident: ["Comair 5191", "Singapore Airlines 006", "Western Airlines 2605", "Air Canada 759", "Colgan Air 3407"],
    reveal: {
      name: "Comair 5191 (Lexington)", when: "27 Ağustos 2006 · Lexington, Kentucky (ABD)", toll: "49 ölü · 1 kurtulan",
      chapters: [
        ["Şafak Uçuşu", "27 Ağustos 2006 sabahı, şafaktan önce Comair 5191 Lexington'daki Blue Grass Havalimanı'ndan Atlanta'ya kalkacaktı. Bombardier CRJ-100'de 47 yolcu ve 3 ekip üyesi vardı. Havalimanında iki pist vardı: yaklaşık 2.130 metrelik uzun pist 22 ve yaklaşık 1.070 metrelik, yalnızca gündüz küçük uçaklar için kullanılan kısa pist 26. Bir hafta önce taksi yollarında bir inşaat düzenlemesi yapılmıştı."],
        ["Yanlış Dönüş", "Kule uçağa pist 22'den kalkış izni verdi. Taksi sırasında kaptan Jeffrey Clay ve yardımcı pilot James Polehinke uçuşla ilgisi olmayan konular hakkında konuştu. Uçak, uzun pistin başına giden yoldan önce gelen kısa pistin başına döndü ve orada hizalandı. Yardımcı pilot pist ışıklarının yanmamasını tuhaf bulduğunu söyledi; kaptan onayladı. Kokpitteki yön göstergeleri uçağın beklenen yönden yaklaşık 40 derece farklı bir yöne baktığını gösteriyordu."],
        ["Pistin Sonu", "Kulede tek başına çalışan kontrolör, izni verdikten sonra idari bir işe dönmüştü ve uçağı izlemedi. Uçak kısa pistin sonuna yaklaşırken kalkış hızına ulaşmamıştı. Kaptan burnu kaldırdı; uçak pistin sonundaki toprak sete ve ağaçlara çarptı ve alev aldı. Uçaktaki 50 kişiden 49'u hayatını kaybetti. Kurtarma ekiplerinin kokpitten çıkardığı yardımcı pilot Polehinke ağır yaralı olarak kurtuldu."],
        ["Ders", "NTSB, kazanın pilotların pist konumunu teyit etmemesinden kaynaklandığını; taksi sırasındaki dikkat dağıtıcı konuşmaların da katkıda bulunduğunu belirledi. Kurul, kontrolörlerin uçağın doğru piste girdiğini izlemesini ve kalkış izinlerinin ancak uçak tüm pist geçişlerini tamamladıktan sonra verilmesini önerdi."]
      ],
      lesson: "Kalkıştan önce pist yönünün göstergelerle sesli olarak teyit edilmesi yaygınlaştı; havalimanı hareketli haritaları ve pist farkındalık sistemleri kokpitlere girdi. Kulelerde tek kontrolörlü vardiyalar yeniden değerlendirildi.",
      v: { t: "dia", n: "runwaynum", cap: "Pist numaraları pistin pusula yönünü gösterir; kalkıştan önce göstergelerle karşılaştırılır." },
      swiss: ["Dikkat dağıtan sohbet", "Değişen taksi rotası", "Teyit edilmeyen pist", "İzlemeyen kule"]
    }
  }
);
