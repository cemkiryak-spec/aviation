/* Kara Kutu — Kaza Kırım Masası dosyaları (7): yeni dosyalar. Biçim için cases-5.js başlığına bakın. */
(window.KK_CASES = window.KK_CASES || []).push(
  {
    id: "c25", era: "2000'ler", title: "Pistteki Metal Şerit", alt: ["Alevden Kuyruk", "Bir Temmuz Öğleden Sonrası"], outcome: "fatal",
    aircraft: "Dört motorlu, delta kanatlı yolcu uçağı", phase: "Kalkış",
    prologue: "Sıcak bir temmuz öğleden sonrası, büyük bir Avrupa havalimanı. Bir gemi turuna katılacak yüz yolcu, okyanusu birkaç saatte geçecek bir uçağa biniyor. Birkaç dakika önce aynı pistten başka bir jet kalkmış; arkasında kimsenin fark etmediği bir şey bırakmış. Kalkış koşusu başlıyor. Tekerlekler hızlanıyor, burun kalkmak üzere. Kuledeki kontrolör, telsize eğilip pilotlara arkalarında bir şey olduğunu söylüyor.",
    clues: [
      { k: "enkaz", t: "Pist taraması", x: "Pistte, kalkış noktasından birkaç yüz metre ileride, yaklaşık 43 santim uzunluğunda bükülmüş bir metal şerit bulundu. Şeridin üzerinde lastik izleri var. Şerit bu uçağa ait değil." },
      { k: "enkaz", t: "Lastik parçaları", x: "Sol ana iniş takımındaki bir lastiğin parçaları pist boyunca dağılmış. Parçalardan biri yaklaşık 4,5 kilogram. Pistte ayrıca kanat altındaki bir yakıt tankına ait parçalar ve geniş bir yakıt izi var." },
      { k: "atc", t: "Kule kaydı (özet)", l: [["KULE", "Kalkış koşusu sırasında uçağa arkasında alevler olduğunu bildirir."], ["UÇAK", "Alındı."], ["", "Kokpitte bir motor için yangın alarmı çalar; motorlardan biri kapatılır."], ["UÇAK", "İniş takımlarının toplanamadığını bildirir."]] },
      { k: "fdr", t: "Motor verileri", x: "Sol taraftaki iki motor havalanmadan hemen önce ve sonra ciddi güç kaybediyor. Uçak düşük hızda ve düşük irtifada kalıyor; iniş takımı yukarı konuma geçmiyor.", v: { t: "fdr", series: [{ n: "Motor 1-2 itkisi", c: "red", p: [[0, .9], [.35, .9], [.42, .45], [.6, .5], [.85, .2], [1, .1]] }, { n: "Motor 3-4 itkisi", c: "cyan", p: [[0, .9], [.85, .9], [.95, .6], [1, .3]] }, { n: "İrtifa", c: "amber", p: [[0, 0], [.4, 0], [.6, .15], [.85, .18], [1, 0]] }], marks: [[.38, "Lastik patlar"], [.5, "Havalanma"]] } },
      { k: "belge", t: "Önceki olaylar", x: "Bu uçak tipinde daha önce de lastik patlamaları ve bunlara bağlı kanat hasarları yaşanmıştı. İnce kanat yüzeyi, ağır bir parçanın çarpmasına karşı korumasızdı." },
      { k: "tanik", t: "Görgü tanıkları", x: "Tanıklar uçağın arkasında onlarca metre uzunluğunda bir alev bulutu gördüğünü anlattı. Uçak sola yatarak yaklaşık bir dakika sonra yakındaki bir otelin üzerine düştü." },
      { k: "bakim", t: "Bakım kaydı", x: "Uçağın sol ana iniş takımında bir ara parçanın son bakımda takılmadığı belirlendi. Soruşturma bu eksikliğin kazaya etkisinin olmadığı sonucuna vardı." }
    ],
    key: [0, 1],
    interview: {
      who: "Pist bakım ekibinden bir görevli", intro: "Pisti düzenli aralıklarla tarayan ekipten biri. Kazadan sonra pistte yürüyüp parça toplayanlardan.",
      qs: [
        ["Pist o gün ne zaman taranmıştı?", "Pisti düzenli aralıklarla tarıyoruz, ama metal şerit önceki uçaktan yalnızca dakikalar önce düşmüş olmalı. Aradaki boşlukta kimse görmedi."],
        ["Metal şeridin kaynağı belli oldu mu?", "Birkaç dakika önce aynı pistten kalkan başka bir yolcu jetinin motor kaportasından düştüğü anlaşıldı. O uçakta yakın zamanda değiştirilmiş, standart dışı bir parçaydı."],
        ["Pistte başka ne buldunuz?", "Lastik parçaları, kanadın altından kopmuş bir panel ve çok büyük bir yakıt izi."],
        ["Lastik tek başına bu kadar hasar verebilir mi?", "Ağır bir parça çok yüksek hızla kanadın altına vurursa, tankın içinde bir basınç dalgası oluşturabiliyor. Tank içeriden yırtıldı."]
      ]
    },
    cause: [
      ["Pistteki metal parçanın patlattığı lastiğin yakıt tankını yırtması", "Lastik parçasının darbesi tankta bir basınç dalgası yarattı; sızan yakıt tutuştu ve iki motor güç kaybetti."],
      ["Motorlardan birinde kalkış sırasında başlayan yangının kanada yayılıp yakıt tankını yakması", "Yangın motordan başlamadı; motorlar yangının ve yutulan gazların sonucu güç kaybetti."],
      ["Uçağın aşırı yüklü olması nedeniyle yeterli hızlanamaması", "Uçak sınıra çok yakındı ama kazanın nedeni bu değildi."],
      ["Eksik takılan iniş takımı parçasının uçağı pistte yana çekmesi", "Soruşturma, eksik parçanın kazaya etkisi olmadığını belirledi."],
      ["Uçuş mühendisinin yanlış motoru kapatması", "Kapatılan motor zaten ciddi güç kaybediyordu; asıl sorun yangındı."],
      ["Kuyruk rüzgârının kalkış mesafesini uzatıp uçağı yavaşlatması", "Hafif bir kuyruk rüzgârı vardı, ama kazayı başlatan pistteki parçaydı."]
    ],
    factors: [
      ["Başka bir uçaktan düşen metal şeridin pistte kalması", 1, "Zinciri başlatan nesne buydu."],
      ["Ağır bir lastik parçasının kanat altındaki tanka çarpması", 1, "Darbe tankı içeriden yırttı."],
      ["Kanat altı yakıt tanklarının darbeye karşı korumasız olması", 1, "Sonradan tanklara Kevlar astar eklendi."],
      ["İniş takımının hasar nedeniyle toplanamaması", 1, "Açık kalan takım sürüklemeyi artırdı, hız ve irtifa kazanılamadı."],
      ["Pilotun kalkışı durdurmaması", 0, "Uçak durdurma hızını geçmişti; kalkışa devam etmek kurallara uygundu."],
      ["Eksik iniş takımı ara parçası", 0, "Etkisi olmadığı belirlendi."],
      ["Yakıt kirliliği", 0, "Yakıtta sorun yoktu."],
      ["Kuşların motora girmesi", 0, "Kuş çarpması yoktu."]
    ],
    chain: ["Önceki bir uçaktan düşen metal şerit pistte kalır", "Kalkış koşusunda bir lastik şeride basıp patlar", "Lastik parçası kanat altındaki tankı yırtar, yakıt tutuşur", "Sol taraftaki iki motor güç kaybeder, takım toplanamaz", "Uçak hız ve irtifa kazanamadan sola yatar", "Uçak yakındaki bir otelin üzerine düşer"],
    ident: ["Air France 4590", "Air France 007", "British Airtours 28M", "Aeroflot 1492", "Continental 1404"],
    reveal: {
      name: "Air France 4590 (Concorde)", when: "25 Temmuz 2000 · Gonesse, Fransa", toll: "113 ölü (yerde 4) · kurtulan yok",
      chapters: [
        ["Bir Gemi Turu", "25 Temmuz 2000'de Air France'ın Concorde'u Paris Charles de Gaulle'den New York'a özel bir sefer yapacaktı. Yolcuların çoğu, New York'tan Karayipler'e bir gemi turuna katılacak Alman turistlerdi. Uçakta 100 yolcu ve 9 ekip üyesi vardı. Kaptan Christian Marty deneyimli bir pilottu; Concorde, 24 yıldır tek bir ölümcül kaza yaşamamıştı."],
        ["Metal Şerit", "Birkaç dakika önce aynı pistten kalkan bir Continental Airlines DC-10'unun motor kaportasından, yakın zamanda takılmış ve standarda uymayan titanyum bir şerit düşmüştü. Concorde'un sol ana iniş takımındaki bir lastik bu şeride bastı ve patladı. Yaklaşık 4,5 kilogramlık bir lastik parçası kanadın altına çarptı; darbenin yarattığı basınç dalgası 5 numaralı yakıt tankını içeriden yırttı."],
        ["Alev", "Sızan yakıt tutuştu ve uçağın arkasında dev bir alev bulutu oluştu. Sol taraftaki iki motor yutulan sıcak gazlar ve hasar nedeniyle güç kaybetti; kule ekibe arkalarında alevler olduğunu bildirdi. Uçak durdurma hızını çoktan geçmişti. Havalandı, ama iniş takımı toplanamadı ve uçak yeterli hız ve irtifa kazanamadı. Yaklaşık bir dakika sonra sola yatarak Gonesse'de bir otelin üzerine düştü. Uçaktaki 109 kişi ve yerde 4 kişi hayatını kaybetti."],
        ["Son Uçuşlar", "Concorde'ların uçuş sertifikası askıya alındı. Yakıt tanklarına Kevlar astarlar takıldı, patladığında büyük parçalara ayrılmayan yeni lastikler geliştirildi. Concorde 2001'de yeniden uçmaya başladı, ama yolcu talebinin düşmesi ve artan bakım maliyetleri nedeniyle 2003'te emekliye ayrıldı. Bir Fransız mahkemesi 2010'da Continental'i sorumlu tuttu; ceza davası sonradan temyizde düştü."]
      ],
      lesson: "Pistlerdeki yabancı cisimlerin (FOD) taranması daha sık ve sistemli hale geldi; lastik patlamalarının yakıt tanklarına etkisi sertifikasyonda yeniden ele alındı.",
      v: { t: "plane", k: "concorde", label: "Aérospatiale-BAC Concorde" },
      swiss: ["Standart dışı motor parçası", "Pistte kalan metal şerit", "Korumasız yakıt tankı", "Toplanamayan takım"]
    }
  },
  {
    id: "c26", era: "1990'lar", title: "Tavanın Üstündeki Duman", alt: ["Okyanusa Dönüş", "Bir Eylül Gecesi"], outcome: "fatal",
    aircraft: "Üç motorlu geniş gövdeli yolcu uçağı", phase: "Seyir",
    prologue: "Eylül gecesi, Atlantik'in kıyısında. New York'tan Avrupa'ya giden bir geniş gövdeli jet, kalkışından yaklaşık bir saat sonra okyanusa açılmak üzere. Birinci sınıfta yolcular, koltuklarındaki yeni eğlence ekranlarında film izliyor. Kokpitte pilotlar hafif bir koku alıyor; klima kanallarından gelen alışıldık bir duman gibi. Yakında bir havalimanı var. Pilotlar oraya dönmeye karar veriyor, ama önce kabini hazırlamak ve yakıtı boşaltmak istiyorlar. Saat işliyor.",
    clues: [
      { k: "cvr", t: "Kokpit kaydı (özet)", l: [["", "Pilotlar kokpitte bir koku ve hafif duman fark eder; kaynağın klima sistemi olduğunu düşünürler."], ["", "Bir 'pan-pan' çağrısı yapılır ve en yakın büyük havalimanına dönüş istenir."], ["", "Kontrolör daha kısa bir rota önerir; ekip önce alçalmak, yakıt boşaltmak ve kabini hazırlamak ister."], ["", "Duman kontrol listesi uygulanır; liste bazı elektrik devrelerinin kapatılmasını içerir."], ["", "Birkaç dakika içinde ekranlar ve sistemler birer birer kararır. Kayıt sona erer."]] },
      { k: "enkaz", t: "Enkaz incelemesi", x: "Enkaz denizden parça parça çıkarıldı. Kokpitin tavanının üstünde ve arkasında yoğun ısı hasarı var. Bu bölgedeki kablo demetlerinden birinde ark izi bulundu. Isı hasarı, ses yalıtım örtülerinin bulunduğu alan boyunca yayılmış." },
      { k: "belge", t: "Yalıtım malzemesi testleri", x: "Gövdedeki ses ve ısı yalıtım örtülerinin dış kılıfı, metal kaplı bir plastik filmden yapılmış. Laboratuvar testlerinde bu kılıf küçük bir alevle tutuşup yangını yayabildi. Sertifikasyon testleri bu senaryoyu yakalamıyordu." },
      { k: "bakim", t: "Kabin eğlence sistemi", x: "Birinci ve business sınıfa yeni bir kabin eğlence sistemi eklenmişti. Sistemin güç kabloları kokpitin arkasındaki tavan bölgesinden geçiyordu ve uçuş sırasında kapatılabilecek ayrı bir şalteri yoktu." },
      { k: "radar", t: "Rota ve zaman", x: "Duman fark edildiğinde uçak en yakın havalimanına yaklaşık 60 deniz mili uzaklıktaydı. Ekip yakıt boşaltmak için denize doğru bir tur attı. Dumanın fark edilmesinden çarpmaya kadar yaklaşık 20 dakika geçti.", v: { t: "route", a: "Duman fark edilir", b: "Denize düşüş", p: 0.8, note: "Yaklaşık 20 dakika" } },
      { k: "hava", t: "Meteoroloji", x: "Gece, rota üzerinde hafif bulutlar. Hava koşullarının kazayla ilgisi bulunmadı." }
    ],
    key: [1, 2],
    interview: {
      who: "Kurtarma çalışmalarına katılan bir balıkçı", intro: "Kıyı köyünden, gece teknesini denize indirip enkaz alanına giden bir balıkçı.",
      qs: [
        ["O gece ne duydunuz?", "Alçaktan geçen bir uçağın sesini duyduk, motorları alışılmadık derecede gürültülüydü. Birkaç dakika sonra büyük bir patlama sesi geldi."],
        ["Enkaz alanında ne buldunuz?", "Yalnızca küçük parçalar. Uçak suya çok hızlı çarpmıştı. Kurtarılacak kimse yoktu."],
        ["Uçak neden denize düştü, havalimanı yakın değil miydi?", "Havalimanı yakındı. Duyduğumuza göre pilotlar inmeden önce yakıt boşaltmak için denize doğru dönmüş. O sırada kokpitte yangın büyümüş."],
        ["Kokpitte ne olduğunu sonra öğrendiniz mi?", "Kablolardan çıkan bir ark, tavandaki yalıtım malzemesini tutuşturmuş. Yangın görünmeyen bir yerde, tavanın üstünde ilerlemiş."]
      ]
    },
    cause: [
      ["Tavan üstündeki kablolarda başlayan arkın yalıtım örtülerini tutuşturması", "Yangın kokpitin tavanının üstünde, görünmeyen bir bölgede yayıldı ve sistemleri birer birer kararttı."],
      ["Klima sisteminden gelen yağ dumanının pilotları zehirleyip bilinçlerini kaybettirmesi", "Duman klima kaynaklı değildi; kaynağı tavandaki elektrik yangınıydı."],
      ["Kargo bölmesindeki tehlikeli maddelerin tutuşup kabine yayılması", "Yangının merkezi kokpitin arkasındaki tavan bölgesiydi, kargo değil."],
      ["Yakıt boşaltma sırasında kanattan sızan yakıtın tutuşması", "Yakıt boşaltma sistemi normal çalıştı; yangın tavanda başlamıştı."],
      ["Bir motorun parçalanıp gövdeye zarar vermesi", "Motorlar sağlamdı."],
      ["Gövdeye yerleştirilmiş bir bombanın patlaması", "Patlayıcı izi bulunmadı."]
    ],
    factors: [
      ["Kolay tutuşan yalıtım örtüsü kılıfı", 1, "Yangının yayılmasını sağlayan yakıt buydu."],
      ["Eğlence sistemi kablolarının tavan bölgesinden geçmesi", 1, "Ark izi bu bölgedeki kablolarda bulundu."],
      ["Tavan üstü gibi gizli alanlarda yangın algılama olmaması", 1, "Ekip dumanın gerçek kaynağını göremedi."],
      ["Duman kontrol listesinin önce kaynağı aramaya odaklanması", 1, "Liste, hızla inmeyi değil arızayı bulmayı öne alıyordu."],
      ["Pilotların yakıt boşaltmaya karar vermesi", 0, "Soruşturma, hemen inmeye çalışsalar bile yangının uçağı daha önce kontrol edilemez hale getireceğini belirledi."],
      ["Bomba", 0, "Patlayıcı izi yoktu."],
      ["Motor arızası", 0, "Motorlar sağlamdı."],
      ["Fırtına", 0, "Hava sakindi."]
    ],
    chain: ["Tavan üstündeki bir kabloda ark oluşur", "Yalıtım örtüsü tutuşur, yangın görünmeden yayılır", "Pilotlar dumanı klima kaynaklı sanar", "Ekip yakın bir havalimanına dönmeye ve yakıt boşaltmaya karar verir", "Yangın kokpit sistemlerini birer birer devre dışı bırakır", "Uçak gece denize düşer"],
    ident: ["Swissair 111", "Swissair 330", "Air Canada 797", "Saudia 163", "UPS 6"],
    reveal: {
      name: "Swissair 111", when: "2 Eylül 1998 · Peggy's Cove açıkları, Nova Scotia (Kanada)", toll: "229 ölü · kurtulan yok",
      chapters: [
        ["New York'tan Cenevre'ye", "2 Eylül 1998 akşamı Swissair 111, New York JFK'den Cenevre'ye kalktı. MD-11'de 215 yolcu ve 14 ekip üyesi vardı; aralarında bilim insanları, diplomatlar ve Birleşmiş Milletler çalışanları bulunuyordu. Uçağa birkaç ay önce, birinci ve business sınıf koltuklarına film ve oyun sunan yeni bir eğlence sistemi eklenmişti."],
        ["Koku", "Kalkıştan yaklaşık 53 dakika sonra, Nova Scotia kıyısının açıklarında pilotlar kokpitte bir koku ve hafif duman fark etti. Kaynağın klima olduğunu düşündüler ve Halifax'a dönüş istediler. Uçak ağırdı; ekip alçalmaya başladı, kabini hazırladı ve inişten önce yakıt boşaltmak için denize doğru bir tur atmaya karar verdi. Bu sırada kokpitin tavanının üstünde, kablolardan çıkan bir ark yalıtım örtülerini tutuşturmuştu."],
        ["Kararan Ekranlar", "Yangın görünmeyen bir bölgede, metal kaplı plastik yalıtım kılıfları boyunca hızla ilerledi. Ekranlar, otopilot ve telsiz birer birer devre dışı kaldı. Pilotların acil durum çağrısından birkaç dakika sonra uçak, Peggy's Cove açıklarında saatte 500 kilometreyi aşan bir hızla denize çarptı. Uçaktaki 229 kişinin hepsi hayatını kaybetti."],
        ["Dört Buçuk Yıl", "Kanada Ulaştırma Güvenliği Kurulu'nun soruşturması dört buçuk yıl sürdü; denizden çıkarılan iki milyondan fazla parça incelendi. Rapor yangının büyük olasılıkla eğlence sisteminin kablolarında başlayan bir arkla çıktığını, kolay tutuşan yalıtım malzemesinin yangını yaydığını belirledi. Kurul, ekibin dumanı fark ettiği anda inmeye çalışsa bile havalimanına yetişemeyeceği sonucuna vardı."]
      ],
      lesson: "Kolay tutuşan yalıtım malzemeleri binlerce uçakta değiştirildi; yangın testleri sıkılaştırıldı. Duman ve yangın kontrol listeleri, kaynağı aramaktan önce hızla inmeyi öne alacak şekilde yeniden düzenlendi.",
      v: { t: "plane", k: "trijet", label: "McDonnell Douglas MD-11" },
      swiss: ["Tavandan geçen kablolar", "Kolay tutuşan yalıtım", "Gizli alanda algılama yok", "Kaynak arayan liste"]
    }
  },
  {
    id: "c27", era: "1990'lar", title: "Bataklığa Düşen Uçak", alt: ["Boş Diye Etiketlenen Kutular", "Ön Kargo Bölmesi"], outcome: "fatal",
    aircraft: "Motorları kuyrukta, çift motorlu dar gövdeli jet", phase: "Tırmanış",
    prologue: "Mayıs, sıcak ve nemli bir öğleden sonra. Ucuz bilet satan genç bir havayolunun eski bir jeti, bir saat gecikmeyle kalkmaya hazırlanıyor. Yolcular kabine yerleşirken ön kargo bölmesine birkaç karton kutu yükleniyor. Kutuların üstünde bir bakım şirketinin etiketi ve 'boş' yazısı var. Kalkıştan altı dakika sonra kabinde yolcular yanık kokusu alıyor ve koltukların altından sıcaklık yükseliyor.",
    clues: [
      { k: "cvr", t: "Kokpit kaydı (özet)", l: [["", "Tırmanışta yüksek bir patlama sesi duyulur."], ["KAPTAN", "Bir elektrik sorunu olduğunu söyler."], ["", "Kabinden bağırışlar gelir; kabin ekibi kabinde yangın olduğunu bildirir."], ["", "Ekip geri dönüş ister. Kayıt birkaç dakika sonra kesilir."]] },
      { k: "belge", t: "Kargo manifestosu", x: "Ön kargo bölmesinde 'boş' olarak işaretlenmiş beş karton kutu oksijen jeneratörü, ayrıca üç uçak lastiği taşınıyordu. Jeneratörlerin çoğunun emniyet kapağı takılı değildi." },
      { k: "belge", t: "Oksijen jeneratörü", x: "Kimyasal oksijen jeneratörleri, yolcuların üstüne düşen maskelere oksijen sağlar. Tetiklendiklerinde yüzlerce dereceye kadar ısınırlar ve saf oksijen üretirler; bu da yakınlarındaki her şeyin çok şiddetli yanmasına yol açar." },
      { k: "enkaz", t: "Enkaz incelemesi", x: "Uçak bataklığa neredeyse dikey olarak, yüksek hızla çarpmış; enkaz suyun ve çamurun altına gömülmüş. Ön kargo bölmesinin tavanında ve çevresinde yoğun yangın hasarı bulundu." },
      { k: "bakim", t: "Kargo bölmesi sınıfı", x: "Bu kargo bölmesi, oksijen yetersizliğinde yangının kendi kendine söneceği varsayımıyla tasarlanmıştı. Duman dedektörü ya da yangın söndürme sistemi yoktu. Kurul yıllar önce bunların zorunlu kılınmasını önermişti." },
      { k: "tanik", t: "Görgü tanıkları", x: "Bataklıkta balık tutan iki kişi uçağın sağa yatarak burun aşağı hızla düştüğünü gördü. Çarpma noktası timsahların yaşadığı, yalnızca hava botuyla ulaşılabilen bir alandı." }
    ],
    key: [1, 4],
    interview: {
      who: "Bakım şirketinde çalışan bir depo görevlisi", intro: "Kutuları paketleyen ekipten biri. Yüzüne bakınca o günü kaç kez düşündüğü anlaşılıyor.",
      qs: [
        ["Kutularda ne vardı?", "Başka uçaklardan sökülmüş, süresi dolmuş oksijen jeneratörleri. Bize bunların 'boş' olduğu söylendi; biz de öyle etiketledik."],
        ["Emniyet kapakları neden takılı değildi?", "Elimizde kapak yoktu. İş kartında 'kapakları takın' yazıyordu, ama kimse nedenini anlatmamıştı."],
        ["Kutular neden o uçağa yüklendi?", "Şirketin merkezine geri gönderilecekti. Havayolunun kendi uçağıyla taşınması pratik görünüyordu."],
        ["Sonra ne değişti?", "Tehlikeli madde kuralları sıkılaştırıldı; bu tür jeneratörlerin yolcu uçağının kargo bölmesinde taşınması yasaklandı."]
      ]
    },
    cause: [
      ["Kargo bölmesindeki etkin oksijen jeneratörlerinin yangın çıkarması", "Bir jeneratör tetiklendi; ürettiği ısı ve saf oksijen, yanındaki lastikleri ve kutuları tutuşturdu."],
      ["Kokpitin altındaki elektrik kablolarında başlayan kısa devrenin kabine yayılması", "Kaptan önce bir elektrik sorunu sandı, ama yangın kargo bölmesinde başladı."],
      ["Bir motorun parçalanıp sıcak metal parçalarını gövdeye fırlatması", "Motorlar sağlamdı."],
      ["Tuvaletteki atık kutusunda başlayan yangının kabine yayılması", "Yangın kabinin altındaki kargo bölmesinde başladı."],
      ["Pilotların duman yüzünden yönelimlerini kaybedip uçağı dalışa sokması", "Kontrol kaybı yangının uçağın sistemlerine zarar vermesinin sonucuydu."],
      ["Yolcu bagajındaki bir lityum bataryanın aşırı ısınıp tutuşması", "Yangının kaynağı bakım şirketinin gönderdiği oksijen jeneratörleriydi."]
    ],
    factors: [
      ["Jeneratörlerin 'boş' diye yanlış etiketlenmesi", 1, "Kimse kutuların tehlikeli olduğunu bilmiyordu."],
      ["Emniyet kapaklarının takılmaması", 1, "Kapaklar, jeneratörlerin yanlışlıkla tetiklenmesini önlüyordu."],
      ["Kargo bölmesinde yangın algılama ve söndürme sistemi olmaması", 1, "Ekip yangından ancak çok geç haberdar oldu."],
      ["Havayolunun bakımı alt yüklenicilere devretmesi ve gözetim eksikliği", 1, "Kontrol zinciri parçalanmıştı."],
      ["Uçağın yaşı", 0, "Uçak eskiydi ama yangınla ilgisi yoktu."],
      ["Motor arızası", 0, "Motorlar normal çalışıyordu."],
      ["Bomba", 0, "Patlayıcı izi yoktu."],
      ["Fırtına", 0, "Hava açıktı."]
    ],
    chain: ["Süresi dolmuş oksijen jeneratörleri 'boş' etiketiyle paketlenir", "Kutular yolcu uçağının ön kargo bölmesine yüklenir", "Kalkıştan sonra bir jeneratör tetiklenir ve yangın başlar", "Saf oksijenle beslenen yangın kabin tabanına ve kumandalara ulaşır", "Ekip geri dönmeye çalışırken kontrolü kaybeder", "Uçak bataklığa dikey olarak çarpar"],
    ident: ["ValuJet 592", "Southern Airways 242", "Eastern 401", "UPS 6", "Air Florida 90"],
    reveal: {
      name: "ValuJet 592", when: "11 Mayıs 1996 · Everglades, Florida (ABD)", toll: "110 ölü · kurtulan yok",
      chapters: [
        ["Ucuz Bilet", "ValuJet, 1990'ların ortasında ABD'nin en hızlı büyüyen düşük maliyetli havayollarından biriydi; eski uçaklar kullanıyor, bakımın büyük bölümünü dışarıdaki şirketlere yaptırıyordu. 11 Mayıs 1996'da ValuJet 592, Miami'den Atlanta'ya kalkacaktı. DC-9'da 105 yolcu ve 5 ekip üyesi vardı; kaptan, havayolunun ilk kadın kaptanlarından Candalyn Kubeck'ti."],
        ["Beş Kutu", "Bakım şirketi SabreTech, başka uçaklardan söktüğü süresi dolmuş kimyasal oksijen jeneratörlerini karton kutulara koymuş, 'boş' etiketiyle göndermişti. Jeneratörlerin çoğunun emniyet kapağı takılı değildi. Kutular, üç uçak lastiğiyle birlikte ön kargo bölmesine yüklendi."],
        ["Altı Dakika", "Kalkıştan yaklaşık altı dakika sonra kokpitte bir patlama sesi duyuldu. Tetiklenen bir jeneratörün ürettiği ısı ve saf oksijen, yanındaki lastikleri ve kutuları tutuşturmuştu. Kabinden 'yangın' bağırışları geldi. Ekip Miami'ye dönmeye çalıştı, ama yangın kabin tabanını ve kumanda kablolarını yaktı. Uçak Everglades bataklığına neredeyse dikey olarak çarptı; 110 kişinin hepsi hayatını kaybetti."],
        ["Bataklıktan Çıkanlar", "Kurtarma ekipleri haftalarca timsahlarla dolu çamurlu suda çalıştı. NTSB, kazayı SabreTech'in jeneratörleri yanlış paketlemesine, ValuJet'in bakım yüklenicilerini denetlememesine ve FAA'nın kargo bölmelerine yangın algılama ve söndürme sistemi zorunluluğu getirmemesine bağladı. ValuJet bir süre uçuştan men edildi ve sonradan AirTran ile birleşti."]
      ],
      lesson: "Yolcu uçaklarının kargo bölmelerine duman dedektörü ve yangın söndürme sistemi zorunlu hale getirildi; tehlikeli madde taşımacılığı ve bakım yüklenicilerinin denetimi sıkılaştırıldı.",
      v: { t: "plane", k: "ttail", label: "McDonnell Douglas DC-9-32" },
      swiss: ["Yanlış etiketlenen kutular", "Takılmayan emniyet kapakları", "Algılamasız kargo bölmesi", "Zayıf yüklenici denetimi"]
    }
  },
  {
    id: "c28", era: "1990'lar", title: "Long Island Üzerinde Işık", alt: ["Boş Tank", "Bir Yaz Akşamı Patlaması"], outcome: "fatal",
    aircraft: "Dört motorlu, iki katlı geniş gövdeli jet", phase: "Tırmanış",
    prologue: "Temmuz akşamı, kalabalık bir havalimanı. Avrupa'ya gidecek dev bir jet kapıda bir saatten fazla bekliyor; klima sistemleri tam güçte çalışıyor. Uçak sonunda kalkıyor ve okyanusun üzerinde tırmanmaya başlıyor. On iki dakika sonra kıyıdaki onlarca kişi gökyüzünde bir ışık görüyor: önce yükselen bir çizgi, sonra büyük bir ateş topu. Birkaç gün içinde herkesin bir teorisi var.",
    clues: [
      { k: "tanik", t: "Görgü tanıkları", x: "Kıyıdaki yüzlerce tanık gökyüzünde yukarı doğru yükselen bir ışık çizgisi gördüğünü söyledi. Bazıları bunun bir füze olduğunu düşündü. Soruşturma, bu çizginin patlamadan sonra burnunu kaybedip tırmanmaya devam eden gövde olduğunu belirledi." },
      { k: "enkaz", t: "Enkaz yeniden kurulumu", x: "Denizden çıkarılan parçalarla gövdenin büyük bir kısmı bir hangarda yeniden kuruldu. Patlamanın merkezi, kanatlar arasındaki orta yakıt tankında. Bomba ya da füze izi yok." },
      { k: "belge", t: "Yakıt tankı testleri", x: "Orta tank neredeyse boştu; içinde yalnızca birkaç yüz litre yakıt ve bol miktarda yakıt buharı vardı. Tankın hemen altındaki klima üniteleri, yerde uzun süre çalışırken tankı ısıtıyordu. Testler, bu sıcaklıkta tank içindeki buharın küçük bir kıvılcımla tutuşabileceğini gösterdi." },
      { k: "bakim", t: "Kablo incelemesi", x: "Tanka giden yakıt göstergesi kabloları başka kablolarla aynı demette ilerliyordu. Eski ve yıpranmış kablolarda, yüksek gerilimin göstergenin kablolarına sızabileceği hasarlar bulundu." },
      { k: "fdr", t: "Uçuş verisi", x: "Tırmanış normal. Kayıtlar yaklaşık 13.800 feet'te, hiçbir uyarı olmadan aniden kesiliyor.", v: { t: "fdr", series: [{ n: "İrtifa", c: "cyan", p: [[0, .1], [.5, .55], [.92, .9]] }, { n: "Hız", c: "amber", p: [[0, .35], [.5, .6], [.92, .7]] }], marks: [[.92, "Kayıt kesilir"]] } },
      { k: "cvr", t: "Kokpit kaydı (özet)", l: [["", "Pilotlar tırmanışta rutin konuşmalar yapar."], ["KAPTAN", "Yakıt göstergelerinden birinde garip bir değer olduğunu söyler."], ["", "Kısa, yüksek bir ses. Kayıt sona erer."]] }
    ],
    key: [1, 2],
    interview: {
      who: "Enkazı yeniden kuran mühendis", intro: "Bir hangarda gövdeyi parça parça yeniden kuran ekibin başındaki mühendis.",
      qs: [
        ["Füze teorisini neden reddettiniz?", "Bir füze, gövdede dışarıdan içeri doğru delikler ve patlayıcı kalıntıları bırakır. Hiçbir parçada bunları bulamadık. Hasar tankın içinden dışarıya doğruydu."],
        ["Tank boşsa nasıl patladı?", "Boş tank, dolu tanktan daha tehlikelidir. İçinde sıvı yakıt değil, havayla karışmış yakıt buharı vardır. Isınınca tutuşmaya hazır hale gelir."],
        ["Kıvılcım nereden geldi?", "Kesin olarak bilemiyoruz. En olası açıklama, yıpranmış kablolardaki bir kısa devrenin yakıt göstergesinin kablolarına yüksek gerilim sızdırması."],
        ["Bundan sonra ne değişti?", "Tanklara, buharı tutuşamaz hale getiren azot zenginleştirilmiş hava pompalayan sistemler zorunlu oldu. Ama bu yıllar sürdü."]
      ]
    },
    cause: [
      ["Orta yakıt tankındaki buharın bir kıvılcımla tutuşması", "Isınmış, neredeyse boş tanktaki yakıt buharı tutuştu ve tank patladı."],
      ["Gemiden ya da kıyıdan atılan bir füzenin uçağa isabet etmesi", "Gövdede füze ya da patlayıcı izi bulunmadı; tanıkların gördüğü çizgi, patlamadan sonra tırmanan gövdeydi."],
      ["Ön kargo bölmesine yerleştirilmiş bir bombanın patlaması", "Patlayıcı kalıntısı bulunmadı; patlama merkezi orta tanktı."],
      ["Kargo kapısının açılıp gövdenin parçalanması", "Kapı kilitli bulundu; parçalanma tanktaki patlamayla başladı."],
      ["Motorlardan birinin parçalanıp kanadı delmesi", "Motorlar sağlamdı."],
      ["Gövdedeki metal yorgunluğunun ani bir çatlağa dönüşmesi", "Yorgunluk izi yoktu; hasar tankın içinden dışarıya doğruydu."]
    ],
    factors: [
      ["Neredeyse boş tankta bol miktarda yakıt buharı bulunması", 1, "Buhar, sıvı yakıttan çok daha kolay tutuşur."],
      ["Tankın altındaki klima ünitelerinin tankı ısıtması", 1, "Uçak yerde uzun süre beklerken tank ısındı."],
      ["Yıpranmış kabloların gösterge devresine gerilim sızdırabilmesi", 1, "Tank içinde kıvılcıma yol açabilecek tek gerçekçi kaynak buydu."],
      ["Tankları eylemsiz hale getiren bir sistemin olmaması", 1, "Sonradan azotla eylemsizleştirme zorunlu oldu."],
      ["Füze", 0, "İz bulunmadı."],
      ["Bomba", 0, "Patlayıcı kalıntısı yoktu."],
      ["Fırtına", 0, "Akşam havası açıktı."],
      ["Pilot hatası", 0, "Pilotlar normal bir tırmanış yapıyordu."]
    ],
    chain: ["Uçak kapıda uzun süre beklerken klima üniteleri tankı ısıtır", "Neredeyse boş orta tank yakıt buharıyla dolar", "Tırmanışta bir kısa devre tank içinde kıvılcım oluşturur", "Orta tank patlar, uçağın burun bölümü kopar", "Burunsuz gövde bir süre tırmanır ve alev alır", "Parçalar okyanusa düşer; tanıklar gökyüzünde bir ışık görür"],
    ident: ["TWA 800", "Pan Am 103", "Air India 182", "Philippine Airlines 434", "Thai Airways 114"],
    reveal: {
      name: "TWA 800", when: "17 Temmuz 1996 · Long Island açıkları, New York (ABD)", toll: "230 ölü · kurtulan yok",
      chapters: [
        ["Paris'e Gece Uçuşu", "17 Temmuz 1996 akşamı TWA 800, New York JFK'den Paris'e kalkacaktı. 25 yaşındaki Boeing 747'de 212 yolcu ve 18 ekip üyesi vardı; aralarında Fransa'ya değişim programına giden lise öğrencileri de bulunuyordu. Uçak kapıda bir saatten fazla bekledi; bu sırada orta yakıt tankının hemen altındaki klima üniteleri tam güçte çalıştı."],
        ["Gökyüzündeki Işık", "Kalkıştan yaklaşık 12 dakika sonra, Long Island'ın güneyinde 13.800 feet'te orta yakıt tankı patladı. Uçağın burun bölümü koptu; gövdenin geri kalanı bir süre tırmanmaya devam etti, sonra alev alarak okyanusa düştü. Kıyıdaki yüzlerce tanık gökyüzünde yükselen bir ışık çizgisi gördü. Uçaktaki 230 kişinin hepsi hayatını kaybetti."],
        ["Teoriler", "Kaza, Atlanta Olimpiyatları'ndan birkaç gün önce yaşandığı için ilk akla gelen terördü. Füze teorisi yıllarca konuşuldu. FBI ve NTSB ortak bir soruşturma yürüttü; denizden çıkarılan parçalarla gövdenin büyük bir kısmı bir hangarda yeniden kuruldu. Ne bomba ne de füze izi bulundu: hasar, tankın içinden dışarıya doğruydu."],
        ["Boş Tank", "NTSB, ısınmış ve neredeyse boş tanktaki yakıt buharının tutuştuğunu belirledi. En olası kıvılcım kaynağı, yıpranmış kablolardaki bir kısa devrenin yakıt göstergesinin kablolarına yüksek gerilim sızdırmasıydı. Kaza, uçak kablolarının yaşlanmasına ve yakıt tanklarının güvenliğine bakışı kökten değiştirdi."]
      ],
      lesson: "Yakıt tanklarına buharı tutuşamaz hale getiren azotla eylemsizleştirme sistemleri zorunlu kılındı; eski uçaklarda kablo incelemeleri ve tank içi kıvılcım kaynaklarına karşı tasarım kuralları sıkılaştırıldı.",
      v: { t: "plane", k: "b747", label: "Boeing 747-100" },
      swiss: ["Klimayla ısınan tank", "Buharla dolu boş tank", "Yıpranmış kablolar", "Eylemsizleştirme yok"]
    }
  }
);
