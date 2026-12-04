/* Kara Kutu — Kaza Kırım Masası dosyaları (10): yeni dosyalar. Biçim için cases-5.js başlığına bakın. */
(window.KK_CASES = window.KK_CASES || []).push(
  {
    id: "c37", era: "2000'ler", title: "Kırk Bir Bin Feet Kulübü", alt: ["Yolcusuz Uçuş", "Dönmeyen Motorlar"], outcome: "fatal",
    aircraft: "Motorları kuyrukta, çift motorlu bölgesel jet", phase: "Seyir",
    prologue: "Ekim gecesi. Bölgesel bir havayolunun jeti, ertesi sabahki sefer için başka bir şehre boş olarak taşınıyor. Kabinde yolcu yok, kabin ekibi yok; yalnızca iki genç pilot. Gece sakin, kontrolörler meşgul değil. Pilotlardan biri bir fikir ortaya atıyor: bu uçağın sertifikalı en yüksek irtifasına çıkmak. Kulüp üyeliği gibi bir şey, diyor. Diğeri gülüyor ve kabul ediyor.",
    clues: [
      { k: "cvr", t: "Kokpit kaydı (özet)", l: [["", "Pilotlar sertifikalı azami irtifaya tırmanmaya karar verir ve şakalaşır."], ["", "Tırmanış dikey hız modunda, yüksek bir tırmanma oranıyla yapılır."], ["", "Azami irtifada pilotlar sohbet eder; hız yavaş yavaş düşer."], ["", "Stall uyarısı ve lövye iticisi defalarca devreye girer."], ["", "İki motor da durur. Ekip kontrolöre önce yalnızca bir motorun durduğunu bildirir."]] },
      { k: "fdr", t: "Uçuş verisi", x: "Uçak tırmanış performansının sınırında, giderek azalan bir hızla azami irtifaya ulaşıyor. Hız stall'a yaklaşıyor; lövye iticisi devreye giriyor, ama pilotlar her seferinde burnu yeniden kaldırıyor. Ardından iki motorun dönüş hızı birden düşüyor.", v: { t: "fdr", series: [{ n: "İrtifa", c: "cyan", p: [[0, .3], [.4, .95], [.55, .95], [.7, .7], [1, 0]] }, { n: "Hız", c: "amber", p: [[0, .7], [.4, .4], [.55, .3], [.7, .45], [1, .5]] }, { n: "Motor çekirdek devri", c: "red", p: [[0, .9], [.55, .9], [.6, .1], [1, .05]] }], marks: [[.55, "Motorlar durur"]] } },
      { k: "belge", t: "Motor yeniden çalıştırma", x: "Duran bir jet motoru, rüzgârla dönmesi için yeterli hızda bir dalış yapılarak yeniden çalıştırılabilir. El kitabı bunun için yaklaşık 300 knot hız öngörüyordu. Kayıtlar ekibin bu hıza hiç ulaşmadığını gösteriyor." },
      { k: "bakim", t: "Motor incelemesi", x: "Motorlar mekanik olarak sağlam. Ancak durduktan sonra motorların çekirdek bölümü dönmeyi tamamen bıraktı. Testler, sıcak motorun iç parçalarının farklı hızlarda soğuyup birbirine sürtünerek dönmeyi engelleyebildiğini gösterdi." },
      { k: "radar", t: "Alçalma rotası", x: "Motorlar durduğunda uçak, ulaşılabilecek birkaç havalimanının menzilindeydi. Ekip bir havalimanına yöneldi, ama süzülme sırasında motorları yeniden çalıştırma girişimleriyle zaman ve irtifa kaybetti. Uçak pistten birkaç kilometre önce bir yerleşim alanına düştü." },
      { k: "hava", t: "Meteoroloji", x: "Gece, rüzgâr hafif, görüş iyi. Hava koşulları kazayla ilgili değil." }
    ],
    key: [0, 1],
    interview: {
      who: "Saha kontrolörü", intro: "O gece uçakla konuşan saha kontrolörü. Pilotların ses tonunu hâlâ hatırlıyor.",
      qs: [
        ["Pilotlar azami irtifaya neden çıktı?", "Bize bir sebep söylemediler. Yolcusuz bir taşıma uçuşuydu; böyle uçuşlarda pilotlar daha rahat davranabiliyor."],
        ["Motor arızasını nasıl bildirdiler?", "Önce tek bir motor kaybı bildirdiler. İki motoru da kaybettiklerini ancak dakikalar sonra açıkça söylediler."],
        ["Neden önce tek motor dediler?", "Bilemiyorum. Belki durumu küçük göstermek istediler, belki motorları yeniden çalıştırabileceklerini düşündüler."],
        ["Bir havalimanına ulaşabilirler miydi?", "Motorlar durduğunda yakında birkaç havalimanı vardı. Hemen bir tanesine yönelip süzülmeye odaklansalardı muhtemelen ulaşabilirlerdi."]
      ]
    },
    cause: [
      ["Gereksiz azami irtifa tırmanışında hızın düşmesi ve motorların durması", "Performans sınırındaki tırmanış stall'a ve motor duruşuna yol açtı; motorlar yeniden çalıştırılamadı."],
      ["Yakıt sisteminin donması nedeniyle iki motorun birden durması", "Yakıt sorunu yoktu; motorlar stall sırasındaki bozulan hava akışıyla durdu."],
      ["Kuş sürüsünün iki motora girmesi", "Kırk bin feet'in üzerinde kuş yoktu."],
      ["Uçağın kanatlarındaki buzun stall'a yol açması", "Buzlanma koşulları yoktu."],
      ["Kontrolörün uçağı sertifikasının üzerinde bir irtifaya yönlendirmesi", "Pilotlar irtifayı kendileri istedi ve azami irtifayı aşmadılar."],
      ["Motor üreticisinin hatalı bir yazılım güncellemesinin iki motoru kapatması", "Motorların kontrol yazılımında hata bulunmadı."]
    ],
    factors: [
      ["Pilotların prosedür dışı ve gereksiz bir yüksek irtifa tırmanışı yapması", 1, "Zincir eğlence amaçlı bir kararla başladı."],
      ["Tırmanışın dikey hız modunda yapılıp hızın izlenmemesi", 1, "Hız stall'a yaklaşana dek düştü."],
      ["Stall uyarılarına rağmen burnun yeniden kaldırılması", 1, "Lövye iticisine defalarca karşı konuldu."],
      ["Motorların yeniden çalıştırılması için gereken hıza ulaşılmaması", 1, "Çekirdekler dönmeyi tamamen bıraktı."],
      ["Ekibin bir havalimanına süzülmeye öncelik vermemesi", 1, "Zaman ve irtifa yeniden çalıştırma denemelerine harcandı."],
      ["Yakıt eksikliği", 0, "Yakıt yeterliydi."],
      ["Kuş çarpması", 0, "Bu irtifada kuş yoktu."],
      ["Kanat buzlanması", 0, "Buzlanma koşulları yoktu."],
      ["Kontrolör hatası", 0, "İrtifayı pilotlar istedi."]
    ],
    chain: ["Pilotlar yolcusuz uçuşta azami irtifaya çıkmaya karar verir", "Tırmanış yüksek bir dikey hızla yapılır, hız düşer", "Stall uyarılarına rağmen burun yeniden kaldırılır", "İki motor da durur, çekirdekler dönmeyi bırakır", "Yeniden çalıştırma denemeleri başarısız olur, zaman kaybedilir", "Uçak pistin birkaç kilometre önüne düşer"],
    ident: ["Pinnacle 3701", "Colgan Air 3407", "West Caribbean 708", "Air Florida 90", "Comair 5191"],
    reveal: {
      name: "Pinnacle Airlines 3701", when: "14 Ekim 2004 · Jefferson City, Missouri (ABD)", toll: "2 ölü (iki pilot) · uçakta başka kimse yoktu",
      chapters: [
        ["Boş Uçak", "14 Ekim 2004 gecesi Pinnacle Airlines'ın Bombardier CRJ-200'ü, ertesi sabahki sefer için Little Rock'tan Minneapolis'e boş olarak taşınıyordu. Uçakta yalnızca iki pilot vardı: 31 yaşındaki kaptan Jesse Rhodes ve 23 yaşındaki yardımcı pilot Peter Cesarz. Pilotlar, uçağın sertifikalı azami irtifası olan 41.000 feet'e çıkmaya karar verdi; kokpit kaydında bunu bir kulübe katılmak gibi gördükleri ve şakalaştıkları duyuluyordu."],
        ["Kırk Bir Bin", "Tırmanış yüksek bir dikey hızla yapıldı ve uçak 41.000 feet'e performansının sınırında, giderek azalan bir hızla ulaştı. Hız stall'a yaklaştı; lövye iticisi defalarca devreye girdi, ama pilotlar her seferinde burnu yeniden kaldırdı. Sonunda iki motor da durdu. Ekip kontrolöre önce yalnızca tek motor kaybı bildirdi."],
        ["Dönmeyen Çekirdekler", "Motorları yeniden çalıştırmak için yaklaşık 300 knot hızla bir dalış gerekiyordu; ekip bu hıza hiç ulaşmadı. Motorların çekirdek bölümleri dönmeyi tamamen bıraktı ve sonraki denemeler başarısız oldu. Ekip Jefferson City'deki havalimanına yöneldi, ama süzülme sırasında zaman ve irtifa kaybetti. Uçak pistten yaklaşık 4 kilometre önce bir yerleşim alanına düştü; iki pilot hayatını kaybetti, yerde kimse yaralanmadı."],
        ["Profesyonellik", "NTSB, kazanın pilotların profesyonel olmayan davranışından, prosedür dışı uçuşundan ve zayıf uçuş becerilerinden kaynaklandığını belirledi. Ekibin bir havalimanına süzülmeye öncelik vermemesi ve yüksek irtifa uçuşu ile motor duruşu konusundaki eğitim eksiklikleri de katkıda bulundu. Kurul, motorların çekirdek kilitlenmesi davranışının testlerde ve el kitaplarında daha iyi anlatılmasını önerdi."]
      ],
      lesson: "Bölgesel havayollarında yüksek irtifa operasyonları, stall kurtarma ve çift motor duruşu eğitimi geliştirildi; yolcusuz taşıma uçuşlarının da aynı disiplinle yapılması gerektiği vurgulandı.",
      v: { t: "plane", k: "ttail", label: "Bombardier CRJ-200" },
      swiss: ["Gereksiz tırmanış", "İzlenmeyen hız", "Aşılan lövye iticisi", "Kilitlenen çekirdekler"]
    }
  },
  {
    id: "c38", era: "1970'ler", title: "Beyaz Sessizlik", alt: ["Değiştirilen Koordinatlar", "Buzulların Üzerinde"], outcome: "fatal",
    aircraft: "Üç motorlu geniş gövdeli yolcu uçağı", phase: "Alçak irtifa seyri",
    prologue: "Kasım, güney yarımkürede yaz başı. Bir geniş gövdeli jet, yolcularına dünyanın en uzak kıtasını göstermek için gün boyu sürecek bir gezi uçuşu yapıyor. Kabinde ünlü bir dağcı mikrofondan anlatım yapıyor; yolcular fotoğraf makinelerini pencerelere dayamış. Bulutların altında açık bir alan var; kaptan manzarayı göstermek için alçalıyor. Önlerinde, haritalarda gördükleri gibi geniş, düz bir buzul körfezi uzanıyor. En azından öyle görünüyor.",
    clues: [
      { k: "belge", t: "Rota belgesi", x: "Pilotlara brifingde verilen rota, geniş bir buzul körfezinin üzerinden geçiyordu. Uçuştan önceki gece, havayolunun seyrüsefer bölümü bilgisayardaki bir koordinatı 'düzeltti'. Yeni rota, 3.700 metrelik etkin bir yanardağın tam üzerinden geçiyordu. Pilotlara bu değişiklik bildirilmedi." },
      { k: "hava", t: "Meteoroloji", x: "Bölgede alçak bir bulut tabanı ve karla kaplı, beyaz bir zemin var. Bu koşullarda 'beyaz kör' denen bir yanılsama oluşur: bulutun altı ile karla kaplı yamaç aynı tonda birleşir, ufuk kaybolur ve yükselen bir arazi düz görünür." },
      { k: "cvr", t: "Kokpit kaydı (özet)", l: [["", "Uçak bulutların altındaki açık alanda alçalır; yolcular için manzara anlatılır."], ["", "Pilotlar konumlarının körfezin üzerinde olduğundan emindir."], ["", "Uçuş mühendisi bulunduğu yerden emin olmadığını dile getirir."], ["", "Yere yakınlık uyarısı çalar; çarpmadan yaklaşık 6 saniye önce."], ["", "Pilotlar tam güç ister; kayıt sona erer."]] },
      { k: "radar", t: "Seyrüsefer kaydı", x: "Uçağın seyrüsefer bilgisayarı, güncellenmiş koordinatlara göre tam olarak doğru yolu izledi. Yani uçak, pilotların sandığı körfezin onlarca kilometre doğusunda, yanardağa doğru uçuyordu.", v: { t: "route", a: "Brifingdeki rota", b: "Değiştirilen rota", p: 0.5, note: "Aradaki fark onlarca kilometre" } },
      { k: "enkaz", t: "Enkaz incelemesi", x: "Uçak yanardağın alt yamacına, yaklaşık 450 metre yükseklikte ve hafif bir tırmanışla çarptı. Motorlar güç veriyordu; uçakta herhangi bir teknik arıza yoktu." },
      { k: "tanik", t: "Yolcu fotoğrafları", x: "Enkazdan çıkarılan fotoğraf makinelerindeki son kareler, çarpmadan saniyeler önce pencereden görünenin bulut ve kar olduğunu, belirgin bir yamaç görünmediğini gösteriyor." }
    ],
    key: [0, 1],
    interview: {
      who: "Kaptanın meslektaşı bir pilot", intro: "Aynı gezi uçuşlarından birini daha önce yapmış bir kaptan. Soruşturma boyunca tanıklık etmiş.",
      qs: [
        ["Brifingde size hangi rota gösterildi?", "Buzul körfezinin üzerinden geçen bir rota. Hepimiz o rotayı uçtuk. Bilgisayardaki koordinatların da öyle olduğunu sanıyorduk."],
        ["Rota değişikliğini kim yaptı?", "Seyrüsefer bölümü, bir yazım hatası sandıkları bir koordinatı uçuştan önceki gece düzeltti. Ama bunu pilotlara söyleyen olmadı."],
        ["Pilotlar dağı neden görmedi?", "Beyaz kör. Bulutun altı ve karla kaplı yamaç aynı renkte birleşir. Önünüzde düz bir ova var sanırsınız; aslında yükselen bir dağdır."],
        ["İlk rapor kimi suçladı?", "İlk rapor pilotları suçladı. Sonra kurulan bir kraliyet komisyonu, asıl sorumluluğun havayolunun rota değişikliğinde olduğunu ve bazı yöneticilerin gerçeği gizlediğini söyledi."]
      ]
    },
    cause: [
      ["Pilotlara bildirilmeyen rota değişikliği ve beyaz kör yanılsaması", "Uçak yanardağa doğru yönlendirilmişti; beyaz kör yüzünden pilotlar yamacı göremedi."],
      ["Seyrüsefer bilgisayarının arızalanıp uçağı yanlış yöne götürmesi", "Bilgisayar kendisine verilen koordinatları kusursuz izledi; değiştirilen koordinatlardı."],
      ["Motorlardan birinin durması nedeniyle uçağın irtifa kaybetmesi", "Motorlar tam güç veriyordu."],
      ["Kanatlardaki buzun uçağın tırmanmasını engellemesi", "Uçak çarpmadan önce normal performansla uçuyordu."],
      ["Kabindeki yolcuların kokpite girip pilotların dikkatini dağıtması", "Kabin anlatımı yapılıyordu, ama pilotların algısını beyaz kör yanılttı."],
      ["Yanardağdan yükselen kül bulutunun motorları durdurması", "Yanardağ etkin değildi; motorlar çalışıyordu."]
    ],
    factors: [
      ["Seyrüsefer koordinatının uçuştan önceki gece değiştirilmesi", 1, "Rota yanardağın üzerine kaydı."],
      ["Değişikliğin pilotlara bildirilmemesi", 1, "Pilotlar brifingdeki rotada olduklarını sandı."],
      ["Beyaz kör yanılsaması", 1, "Yamaç görünmez hale geldi."],
      ["Alçak irtifada manzara uçuşu yapılması", 1, "Uçak güvenli asgari irtifanın altına indi."],
      ["Bilgisayar arızası", 0, "Bilgisayar doğru çalıştı."],
      ["Motor arızası", 0, "Motorlar çalışıyordu."],
      ["Kül bulutu", 0, "Yanardağ etkin değildi."],
      ["Yakıt eksikliği", 0, "Yakıt yeterliydi."]
    ],
    chain: ["Pilotlar brifingde körfezin üzerinden geçen bir rota görür", "Uçuştan önceki gece bilgisayardaki koordinat değiştirilir", "Uçak bulutların altında manzara için alçalır", "Bilgisayar uçağı yanardağa doğru götürür", "Beyaz kör yanılsaması yamacı gizler", "Yere yakınlık uyarısından saniyeler sonra uçak yamaca çarpar"],
    ident: ["Air New Zealand 901", "Air Inter 148", "American 965", "Prinair 277", "Pan Am 1736"],
    reveal: {
      name: "Air New Zealand 901 (Erebus)", when: "28 Kasım 1979 · Erebus Dağı, Antarktika", toll: "257 ölü · kurtulan yok",
      chapters: [
        ["Antarktika Turu", "1970'lerin sonunda Air New Zealand, Auckland'dan kalkıp Antarktika'nın üzerinde tur atan ve aynı gün Christchurch'e dönen gezi uçuşları düzenliyordu. 28 Kasım 1979'da DC-10'da 237 yolcu ve 20 ekip üyesi vardı. Kabinde ünlü dağcı Peter Mulgrew anlatım yapıyordu. Kaptan Jim Collins'e brifingde gösterilen rota, McMurdo Sound'un geniş buzul körfezinin üzerinden geçiyordu."],
        ["Bir Koordinat", "Uçuştan önceki gece havayolunun seyrüsefer bölümü, bilgisayardaki bir koordinatı bir yazım hatası sanarak düzeltti. Yeni rota, 3.794 metre yüksekliğindeki etkin yanardağ Erebus'un tam üzerinden geçiyordu. Bu değişiklik pilotlara bildirilmedi. Bölgeye vardıklarında pilotlar, yolculara manzarayı göstermek için bulutların altındaki açık alanda alçaldı."],
        ["Beyaz Kör", "Bulutun altı ile karla kaplı yamaç aynı beyaz tonda birleşti; pilotlar önlerinde düz bir buzul körfezi gördüklerini sandı. Yere yakınlık uyarısı çarpmadan yaklaşık 6 saniye önce çaldı. Ekip tam güç verdi, ama uçak Erebus'un alt yamacına çarptı. Uçaktaki 257 kişinin hepsi hayatını kaybetti; bu, Yeni Zelanda tarihinin en ölümcül kazasıdır."],
        ["Bir Yalanlar Silsilesi", "İlk resmi rapor, kazayı pilotların güvenli irtifanın altına inmesine bağladı. Ardından kurulan kraliyet komisyonunun başkanı Yargıç Peter Mahon, asıl sebebin rota değişikliği ve bunun pilotlara bildirilmemesi olduğunu belirledi; havayolu yönetiminin sunduğu kanıtları 'özenle düzenlenmiş bir yalanlar silsilesi' olarak niteledi. Air New Zealand, 2019'da kurbanların ailelerinden resmen özür diledi."]
      ],
      lesson: "Uçuş planı ve seyrüsefer verilerindeki her değişikliğin ekiplere bildirilmesi ve doğrulanması zorunlu hale geldi. Beyaz kör yanılsaması pilot eğitimine girdi; kaza, soruşturmalarda örgütsel sorumluluğun ele alınmasında bir dönüm noktası oldu.",
      v: { t: "dia", n: "cfit", cap: "Kontrollü uçuşla araziye çarpma: uçak sağlamdır, ekip araziyi fark etmez." },
      swiss: ["Değiştirilen koordinat", "Bildirilmeyen değişiklik", "Alçak manzara uçuşu", "Beyaz kör"]
    }
  },
  {
    id: "c39", era: "2010'lar", title: "Elli Dört Uyarı", alt: ["Durmayan Motor", "Endonezya Üzerinde Patlama"], outcome: "survived",
    aircraft: "Dört motorlu, iki katlı geniş gövdeli jet", phase: "Tırmanış",
    prologue: "Kasım sabahı, Güneydoğu Asya'da büyük bir aktarma havalimanı. Dünyanın en büyük yolcu uçağı, okyanusun öbür yakasına uçmak üzere kalkıyor. Kokpitte olağandışı bir kalabalık var: kaptanın yanında bir yardımcı pilot, ikinci bir yardımcı pilot ve kaptanın denetimini yapan iki kıdemli kaptan. Kalkıştan dört dakika sonra, bir adanın üzerinde tırmanırken, iki büyük patlama sesi duyuluyor. Ekranlar uyarılarla dolmaya başlıyor.",
    clues: [
      { k: "enkaz", t: "Motor ve kanat incelemesi", x: "İç sol motorun türbin diski parçalanmış; parçalar motor kaportasını delip kanadı, yakıt tanklarını ve gövdeyi delmiş. Bir parça kanattaki ana kablo demetlerini ve hidrolik hatları kesmiş. Altındaki adada evlerin çatısına motor parçaları düştü." },
      { k: "belge", t: "Kokpit ekranları", x: "Kokpit ekranında elliden fazla arıza ve uyarı mesajı belirdi: yakıt sızıntıları, yakıt dengesizliği, hidrolik sistemlerden birinin kaybı, elektrik arızaları, fren ve kumanda yüzeyi sorunları. Ekip bunları yaklaşık bir saat boyunca tek tek işledi." },
      { k: "bakim", t: "Motor üretim incelemesi", x: "Motorun içindeki bir yağ besleme borusunun et kalınlığı, üretim sırasında hizasız açılan bir delik yüzünden bir tarafta inceydi. Bu ince bölgede yorgunluk çatlağı oluştu, yağ sızdı ve motor içinde bir yangın başladı. Yangın türbin diskini milinden ayırdı; disk aşırı hızlanıp parçalandı." },
      { k: "cvr", t: "Kokpit kaydı (özet)", l: [["", "İki patlama sesi duyulur; ekip motorun arızalandığını görür."], ["", "Ekip uyarıları birer birer okur, uçağın hangi sistemlerinin çalıştığını tartışır."], ["", "Uçak bekleme paterninde kalarak kumanda kontrolleri ve iniş performansı hesapları yapılır."], ["", "Ekip, hesaplanan iniş mesafesinin pistin içinde kaldığını teyit eder ve inişe karar verir."]] },
      { k: "fdr", t: "İniş verisi", x: "Uçak azami iniş ağırlığının çok üzerinde, normalden yüksek bir hızla iniyor. Bazı frenler ve ters itki kısmen çalışıyor. Uçak pistin sonuna yaklaşık 150 metre kala duruyor; frenler aşırı ısınmış, sol kanattan yakıt sızıyor.", v: { t: "fdr", series: [{ n: "Hız", c: "amber", p: [[0, .8], [.3, .75], [.6, .4], [.9, .05], [1, 0]] }, { n: "Fren sıcaklığı", c: "red", p: [[0, .1], [.3, .2], [.6, .6], [1, .95]] }], marks: [[.3, "Teker koyma"], [.95, "Duruş"]] } },
      { k: "tanik", t: "Yer ekipleri", x: "İnişten sonra dış motorlardan biri kapatılamadı; kumanda kabloları kopmuştu. İtfaiye ekipleri bu motoru saatlerce köpükle ve suyla boğarak durdurdu. Yolcular, yakıt sızıntısı ve sıcak frenler nedeniyle uçakta bekletildi ve sonra merdivenlerle indirildi." }
    ],
    key: [0, 2],
    interview: {
      who: "Kokpitteki denetim kaptanı", intro: "O gün kaptanı denetlemek için kokpitte bulunan kıdemli kaptanlardan biri.",
      qs: [
        ["Kokpitte neden bu kadar çok pilot vardı?", "Kaptanın rutin bir denetim uçuşuydu ve yeni bir denetleyici de eğitiliyordu. Sonradan, bu kalabalığın büyük bir şans olduğu anlaşıldı: iş yükünü paylaştık."],
        ["Uyarıları nasıl yönettiniz?", "Bir kişi okudu, bir kişi uyguladı, bir kişi uçağı uçurdu, diğerleri izledi. Bir noktada neyin bozuk olduğuna değil, neyin çalıştığına bakmaya başladık."],
        ["Neden hemen inmediniz?", "Uçak çok ağırdı ve birçok sistemi bozuktu. Önce uçağın inişte kontrol edilebilir olduğundan ve pistte durabileceğinden emin olmamız gerekiyordu."],
        ["Kimse yaralandı mı?", "Hayır. Uçaktaki 469 kişinin hepsi sağ salim indi."]
      ]
    },
    cause: [
      ["Hatalı üretilmiş bir yağ borusunun yol açtığı yangın ve disk parçalanması", "Borudaki ince bölgede çatlak oluştu, yağ yangını diski milinden ayırdı; disk parçalandı ve kanadı deldi."],
      ["Bir kuş sürüsünün motoru parçalaması", "Kuş çarpması izi yoktu."],
      ["Kanat içindeki yakıt tankının aşırı ısınıp patlaması ve motoru kanattan koparması", "Tank, motordan fırlayan parçalarla delindi; patlama motorun içindeydi."],
      ["Son motor bakımında bir fan kanadının yanlış takılıp kalkışta kırılması", "Fan sağlamdı; arıza türbin bölümünde başladı."],
      ["Pistteki yabancı bir cismin kalkışta motora girmesi", "Arıza kalkıştan dakikalar sonra, motorun iç bölümünde başladı."],
      ["Gövdedeki bir yapısal çatlağın kabin basıncını bozması", "Kabin basıncı korundu; hasar motor kaynaklıydı."]
    ],
    factors: [
      ["Yağ borusundaki hizasız açılmış delik", 1, "Boru bir tarafta tasarlanandan inceydi."],
      ["İnce bölgede oluşan yorgunluk çatlağı ve yağ sızıntısı", 1, "Sızan yağ motorun içinde tutuştu."],
      ["Parçalanan diskin kanattaki kablo ve hidrolik hatları kesmesi", 1, "Ekip onlarca sistem arızasıyla uğraştı."],
      ["Kokpitte deneyimli pilotların iş yükünü paylaşması", 1, "Kurtuluşa katkıda bulunan bir faktördü."],
      ["Kuş çarpması", 0, "İz bulunmadı."],
      ["Pilot hatası", 0, "Ekip olağanüstü bir performans gösterdi."],
      ["Fırtına", 0, "Hava açıktı."],
      ["Yakıt kirliliği", 0, "Yakıtta sorun yoktu."]
    ],
    chain: ["Üretimde bir yağ borusu hizasız delinir ve bir tarafı ince kalır", "İnce bölgede çatlak oluşur, motorun içinde yağ yangını başlar", "Tırmanışta türbin diski parçalanır ve kanadı deler", "Kokpit ekranı onlarca uyarıyla dolar", "Ekip uyarıları işler ve aşırı ağır uçakla inişe karar verir", "Uçak pistin sonuna yakın durur; herkes kurtulur"],
    ident: ["Qantas 32", "Qantas 72", "Southwest 1380", "United 232", "British Airways 2276"],
    reveal: {
      name: "Qantas 32", when: "4 Kasım 2010 · Batam Adası üzeri ve Singapur Changi", toll: "Ölü yok · 469 kişinin hepsi kurtuldu",
      chapters: [
        ["Dünyanın En Büyüğü", "4 Kasım 2010 sabahı Qantas 32, Singapur'dan Sidney'e kalktı. Airbus A380'de 440 yolcu ve 29 ekip üyesi vardı. Kokpitte beş pilot bulunuyordu: kaptan Richard de Crespigny, yardımcı pilot Matt Hicks, ikinci yardımcı pilot Mark Johnson ve kaptanın denetim uçuşunu yürüten iki kıdemli kaptan, Harry Wubben ve David Evans."],
        ["İki Patlama", "Kalkıştan yaklaşık dört dakika sonra, Endonezya'nın Batam Adası üzerinde tırmanırken iç sol motor parçalandı. Rolls-Royce Trent 900 motorunun türbin diskinden kopan parçalar kanadı, yakıt tanklarını, kablo demetlerini ve hidrolik hatları deldi; bazı parçalar adadaki evlerin çatılarına düştü. Kokpit ekranında elliden fazla arıza ve uyarı mesajı belirdi."],
        ["Neyin Çalıştığı", "Ekip, yaklaşık bir saat boyunca uyarıları tek tek işledi. De Crespigny'nin sonradan anlattığına göre bir noktada neyin bozulduğunu değil, neyin çalıştığını düşünmeye başladılar. Kumanda kontrolleri ve iniş performansı hesapları yapıldı; uçak azami iniş ağırlığının çok üzerinde Changi'ye indi ve pistin sonuna yaklaşık 150 metre kala durdu. Bir dış motor kapatılamadı; itfaiye onu saatlerce köpükle boğdu. 469 kişinin hepsi kurtuldu."],
        ["Bir Boru", "Avustralya Ulaştırma Güvenliği Bürosu, motorun içindeki bir yağ besleme borusunun üretim sırasında hizasız delindiğini, ince kalan bölgede oluşan yorgunluk çatlağından sızan yağın tutuştuğunu belirledi. Yangın türbin diskini milinden ayırdı ve disk aşırı hızlanıp parçalandı. Rolls-Royce, benzer motorlardaki boruları denetledi ve gerekenleri değiştirdi."]
      ],
      lesson: "Motor üretiminde kalite denetimi ve parça izlenebilirliği sıkılaştırıldı. Kaza, çok sayıda eşzamanlı arıza karşısında ekip kaynak yönetiminin ve iş bölümünün ne kadar hayati olduğunu gösteren bir örnek olarak eğitimlere girdi.",
      v: { t: "plane", k: "a380", label: "Airbus A380-800" },
      swiss: ["Hizasız delinen boru", "Yorgunluk çatlağı", "Motor içi yağ yangını", "Parçalanan disk"]
    }
  },
  {
    id: "c40", era: "2000'ler", title: "Açık Kalan Tekerlekler", alt: ["Yakıt Tahmini", "Viyana'ya Süzülüş"], outcome: "survived",
    aircraft: "Çift motorlu geniş gövdeli yolcu uçağı", phase: "Seyir ve yaklaşma",
    prologue: "Temmuz, bir Akdeniz adasından Kuzey Avrupa'ya dönen tatilciler. Kalkıştan hemen sonra iniş takımları toplanmıyor. Ekip durumu değerlendiriyor: uçak takımlar açıkken de uçabilir, yalnızca daha yavaş ve daha çok yakıt harcayarak. Uçuş bilgisayarı yakıtın yeteceğini söylüyor. Ekip, adaya dönmek yerine yolculuğa devam etmeye ve yol üstünde bir yerde yakıt almaya karar veriyor. Bilgisayarın neyi bilmediğini kimse sormuyor.",
    clues: [
      { k: "belge", t: "Uçuş bilgisayarı notu", x: "Uçuş yönetim bilgisayarının yakıt tahmini, uçağın normal biçimde, yani iniş takımları toplu olarak uçtuğunu varsayar. Takımlar açıkken sürükleme ve yakıt tüketimi çok daha yüksektir. El kitabında bu durum belirtiliyordu." },
      { k: "fdr", t: "Yakıt verisi", x: "Gerçek yakıt tüketimi baştan itibaren bilgisayarın tahmininden belirgin biçimde yüksek. Kalan yakıt miktarı, saatler içinde tahminin çok altına iniyor.", v: { t: "fdr", series: [{ n: "Bilgisayar tahmini", c: "cyan", p: [[0, .9], [1, .35]] }, { n: "Gerçek yakıt", c: "red", p: [[0, .9], [.5, .45], [.9, .05], [1, 0]] }], marks: [[.92, "Motorlar durur"]] } },
      { k: "cvr", t: "Kokpit kaydı (özet)", l: [["", "Ekip takımların toplanmadığını fark eder; geri dönmek yerine devam etme kararı alınır."], ["", "Saatler sonra yakıt uyarıları belirir; ekip en yakın büyük havalimanına yönelir."], ["", "Son yaklaşmada motorlar birer birer durur."], ["", "Kaptan uçağı süzülerek pistin önündeki çimlere indirir."]] },
      { k: "bakim", t: "İniş takımı arızası", x: "İniş takımının toplanamamasının nedeni, toplama sistemindeki mekanik bir arızaydı. Soruşturmanın odağı ise arızanın kendisi değil, ekibin bu arızayla uzun bir yolculuğa devam etme kararı oldu." },
      { k: "radar", t: "Rota kaydı", x: "Uçak saatlerce takımlar açık, normalden daha alçakta ve yavaş uçtu. Yakıt uyarıları belirdiğinde ekip en yakın büyük havalimanına yöneldi; motorlar pistten birkaç kilometre önce durdu.", v: { t: "route", a: "Ada havalimanı", b: "Varılamayan hedef", p: 0.75, note: "Saatlerce takımlar açık" } },
      { k: "enkaz", t: "Uçak incelemesi", x: "Uçak pistin birkaç yüz metre önündeki çimlere indi ve kaydı; bir kanat ucu yere sürtündü. Tanklarda kullanılabilir yakıt kalmamıştı. Yangın çıkmadı." }
    ],
    key: [0, 1],
    interview: {
      who: "Kabin amiri", intro: "Ön kabinden sorumlu kabin amiri. Yolcuları hazırlamak için yalnızca birkaç dakikası olmuş.",
      qs: [
        ["Yolcular durumu biliyor muydu?", "Takımların toplanmadığını anons ettik, ama yolcular çok endişelenmedi. Uçuş saatlerce sakin geçti."],
        ["Ne zaman bir sorun olduğunu anladınız?", "Kaptan, hedefimize değil daha yakın bir havalimanına ineceğimizi söyledi. Sesi gergindi. Birkaç dakika sonra motor sesleri kesildi."],
        ["İniş nasıldı?", "Çok sessizdi. Sonra sert bir darbe ve uzun bir kayma. Uçak durunca herkesi tahliye ettik."],
        ["Yaralanan oldu mu?", "Birkaç hafif yaralı. Herkes kendi ayağıyla çıktı."]
      ]
    },
    cause: [
      ["Takımlar açıkken yanlış yakıt tahminine güvenilip uçuşa devam edilmesi", "Bilgisayar takımların yarattığı ek sürüklemeyi hesaba katmadı; yakıt hedefe varmadan bitti."],
      ["Yakıt tankındaki bir sızıntının yakıtı tüketmesi", "Sızıntı yoktu; yakıt fazla sürükleme nedeniyle tüketildi."],
      ["Yakıt ikmalinde yanlış birimle hesaplama yapılıp eksik yakıt alınması", "Uçak kalkışta doğru miktarda yakıt almıştı."],
      ["İki motorun yakıt pompalarının aynı anda arızalanması", "Pompalar çalışıyordu; tanklarda yakıt kalmamıştı."],
      ["Kontrolörün uçağı uzun bir bekleme paternine sokması", "Ekip yakıt uyarılarından sonra doğrudan havalimanına yönlendirildi."],
      ["Uçuş boyunca güçlü karşı rüzgârların yakıtı tüketmesi", "Rüzgâr belirleyici değildi; asıl etken açık takımların sürüklemesiydi."]
    ],
    factors: [
      ["Uçuş bilgisayarının yakıt tahmininin takımların sürüklemesini hesaba katmaması", 1, "Bilgisayar normal uçuş varsaydı."],
      ["Ekibin yakıt tüketimini elle hesaplayıp karşılaştırmaması", 1, "Fark baştan beri görülebilirdi."],
      ["Kalkış havalimanına dönmek yerine devam etme kararı", 1, "Güvenli seçenek geri dönmekti."],
      ["İniş takımı toplama sistemindeki arıza", 1, "Zinciri başlatan teknik sorundu."],
      ["Yakıt sızıntısı", 0, "Sızıntı yoktu."],
      ["Eksik yakıt ikmali", 0, "Yakıt doğru alınmıştı."],
      ["Kontrolör hatası", 0, "Uçak öncelikli yönlendirildi."],
      ["Fırtına", 0, "Hava açıktı."]
    ],
    chain: ["Kalkıştan sonra iniş takımları toplanamaz", "Uçuş bilgisayarı yakıtın hedefe yeteceğini tahmin eder", "Ekip geri dönmek yerine uçuşa devam eder", "Açık takımların sürüklemesi yakıtı hızla tüketir", "Yakıt uyarılarıyla en yakın büyük havalimanına yönelinir", "Motorlar durur, uçak pistin önündeki çimlere süzülür"],
    ident: ["Hapag-Lloyd 3378", "Air Transat 236", "Air Canada 143", "United 173", "LaMia 2933"],
    reveal: {
      name: "Hapag-Lloyd 3378", when: "12 Temmuz 2000 · Viyana Schwechat (Avusturya)", toll: "Ölü yok · birkaç hafif yaralı",
      chapters: [
        ["Girit'ten Dönüş", "12 Temmuz 2000'de Alman charter şirketi Hapag-Lloyd'un Airbus A310'u, Girit'in Hanya kentinden Hannover'e uçacaktı. Uçakta yaklaşık 150 kişi vardı; çoğu tatilden dönen Almanlardı. Kalkıştan hemen sonra iniş takımları toplanmadı. Takımlar açıkken uçak uçabiliyordu, ama daha yavaş ve çok daha fazla yakıt harcayarak."],
        ["Bilgisayarın Tahmini", "Ekip, uçuş yönetim bilgisayarının yakıt tahminine baktı; tahmin yakıtın yol üstünde bir havalimanına ulaşmaya yeteceğini gösteriyordu. Ancak bilgisayar, uçağın takımları toplu olarak uçtuğunu varsayıyordu ve açık takımların yarattığı büyük sürüklemeyi hesaba katmıyordu. Ekip adaya dönmek yerine devam etti ve yakıt tüketimini elle hesaplayıp karşılaştırmadı."],
        ["Süzülüş", "Saatler sonra yakıt uyarıları belirdi ve ekip Viyana'ya yöneldi. Son yaklaşmada motorlar birer birer durdu. Kaptan uçağı süzülerek pistin birkaç yüz metre önündeki çimlere indirdi; uçak kaydı, bir kanat ucu yere sürtündü. Yangın çıkmadı; birkaç hafif yaralı dışında herkes kurtuldu."],
        ["Karar", "Avusturya'nın soruşturması, kazanın asıl nedeninin iniş takımı arızası değil, ekibin bu arızayla uzun bir yolculuğa devam etme kararı ve bilgisayarın yakıt tahminine körü körüne güvenmesi olduğunu belirledi. Uçağın el kitabında bu sınırlama belirtilmişti. Kaza, otomasyonun neyi bilmediğini sorgulamanın önemine dair bir ders olarak eğitimlere girdi."]
      ],
      lesson: "Normal dışı yapılandırmalarda (açık takım, açık flap) uçuşta yakıt hesaplarının elle yapılması ve bilgisayar tahminleriyle karşılaştırılması vurgulandı; yakıt tahmin sistemlerinin sınırlamaları eğitimlere eklendi.",
      v: { t: "plane", k: "jet2", label: "Airbus A310" },
      swiss: ["Toplanmayan takım", "Eksik yakıt tahmini", "Devam etme kararı", "Elle kontrol yok"]
    }
  }
);
