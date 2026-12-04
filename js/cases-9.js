/* Kara Kutu — Kaza Kırım Masası dosyaları (9): yeni dosyalar. Biçim için cases-5.js başlığına bakın. */
(window.KK_CASES = window.KK_CASES || []).push(
  {
    id: "c33", era: "1990'lar", title: "Kör Göstergeler", alt: ["Okyanus Üzerinde Gece", "Bir Parça Bant"], outcome: "fatal",
    aircraft: "Çift motorlu dar gövdeli yolcu jeti", phase: "Tırmanış",
    prologue: "Ekim, gece yarısından hemen sonra. Pasifik kıyısındaki bir başkentten kalkan jet, okyanusun üzerinde tırmanmaya başlıyor. Dışarıda tek bir ışık yok: ne ufuk, ne kıyı, ne yıldız. Kalkıştan birkaç dakika sonra göstergeler birbiriyle çelişmeye başlıyor. Hız çok yüksek diyen bir uyarı ile hız çok düşük diyen bir başka uyarı aynı anda çalıyor. Pilotlar yerdeki kontrolörden yardım istiyor. Kontrolörün ekranındaki irtifa ise onlarınkiyle aynı.",
    clues: [
      { k: "cvr", t: "Kokpit kaydı (özet)", l: [["", "Kalkıştan kısa süre sonra irtifa ve hız göstergelerinin tuhaf davrandığı fark edilir."], ["", "Aşırı hız uyarısı ve stall uyarısı (lövye sarsıcısı) birbiri ardına, bazen aynı anda çalar."], ["", "Yere yakınlık sistemi 'çok alçak' uyarısı verir; göstergeler ise binlerce feet irtifa göstermektedir."], ["", "Pilotlar kontrolörden irtifalarını ve hızlarını sorar ve bir rehber uçak ister."]] },
      { k: "atc", t: "Kontrolör kaydı (özet)", l: [["KONTROLÖR", "Radar ekranında uçağın yaklaşık 9.700 feet'te olduğunu bildirir."], ["UÇAK", "Göstergelerin de benzer bir değer gösterdiğini söyler."], ["", "Kontrolörün ekranındaki irtifa, uçağın transponderinden gelmektedir."]] },
      { k: "enkaz", t: "Enkaz incelemesi", x: "Uçağın gövdesinin sol tarafındaki statik basınç deliklerinin üzerinde, gövdeyle aynı renkte yapışkan bir bant bulundu. Bu delikler hız, irtifa ve dikey hız göstergelerinin hepsini besliyor." },
      { k: "bakim", t: "Bakım kaydı", x: "Uçak, kalkıştan önceki gün yıkanmış ve parlatılmıştı. İşlem sırasında statik deliklerin üzeri, içine su ve cila kaçmasın diye bantla kapatılmıştı. Bandı söküp sökmediğini kontrol eden ikinci bir imza yok." },
      { k: "fdr", t: "Uçuş verisi", x: "Göstergelerdeki irtifa ve hız, uçağın gerçek durumundan giderek ayrılıyor. Radyo altimetresi ise uçağın denize çok yaklaştığını gösteriyor. Uçağın sol kanadı suya değiyor, uçak bir süre daha tırmanıyor ve sonra düşüyor.", v: { t: "fdr", series: [{ n: "Gösterilen irtifa", c: "cyan", p: [[0, .1], [.3, .5], [.6, .55], [.9, .55], [1, .55]] }, { n: "Gerçek irtifa", c: "red", p: [[0, .1], [.3, .4], [.6, .25], [.85, .05], [.9, 0], [.93, .1], [1, 0]] }], marks: [[.88, "Kanat suya değer"]] } },
      { k: "hava", t: "Meteoroloji", x: "Gece, ay yok, okyanus üzerinde hafif bulutlar. Görsel referans yok, ama hava kazayla doğrudan ilgili değil." }
    ],
    key: [2, 3],
    interview: {
      who: "Gece vardiyasındaki kontrolör", intro: "Uçakla yarım saat boyunca konuşan saha kontrolörü. O gece verdiği her bilgiyi tekrar tekrar düşünmüş.",
      qs: [
        ["Pilotlara ne söylediniz?", "Ekranımdaki irtifayı ve hızı. Onlar da kendi göstergeleriyle karşılaştırdı ve benzer çıktığını söylediler. Biraz rahatladılar."],
        ["Ekranınızdaki irtifa yanlış mıydı?", "Evet. Ekranımdaki irtifa uçağın kendi sisteminden geliyordu. Yani aynı kapalı deliklerden. Pilotlara kendi yanlış bilgilerini geri okumuşum."],
        ["Yardım gönderebildiniz mi?", "Bir rehber uçak hazırlanıyordu, kalkmak üzereydi. Yetişemedi."],
        ["Pilotlar neden radyo altimetresine güvenmedi?", "O kadar çok çelişen uyarı vardı ki hangisinin doğru olduğunu bilemediler. Gece, okyanusun üzerinde, dışarıya bakıp kontrol edemezsiniz."]
      ]
    },
    cause: [
      ["Bakımda statik deliklerin üzerine yapıştırılan bandın sökülmemesi", "Kapalı delikler hız ve irtifa göstergelerinin hepsini yanılttı; çelişen uyarılar arasında ekip uçağı denize indirdi."],
      ["Pitot tüplerinin buzlanmasının yalnızca hız göstergelerini bozması", "Sorun statik sistemdeydi ve irtifa dahil tüm göstergeleri etkiledi; o gece buzlanma koşulları da yoktu."],
      ["Uçuş bilgisayarındaki bir yazılım hatasının yanlış uyarılar üretmesi", "Bilgisayarlar kendilerine gelen yanlış basınç verisini doğru biçimde işledi."],
      ["Kontrolörün uçağı yanlış bir irtifaya yönlendirmesi", "Kontrolörün ekranındaki irtifa da aynı kapalı deliklerden geliyordu; yönlendirme değil, veri yanlıştı."],
      ["Motorlardan birinin güç kaybedip uçağı alçaltması", "Motorlar çalışıyordu."],
      ["Gece yaşanan yönelim bozukluğunun pilotları ters yöne çevirmesi", "Yönelim kaybı değil, yanlış irtifa ve hız bilgisi belirleyiciydi."]
    ],
    factors: [
      ["Bandın gövde rengiyle aynı olması ve dışarıdan zor görülmesi", 1, "Kalkış öncesi dış kontrolde fark edilmedi."],
      ["Bant sökme işleminin ikinci bir kişi tarafından kontrol edilmemesi", 1, "Bakım zincirinde doğrulama adımı yoktu."],
      ["Kontrolörün ekranındaki irtifanın da aynı sistemden gelmesi", 1, "Dışarıdan gelen bilgi bağımsız değildi."],
      ["Gece okyanus üzerinde görsel referans olmaması", 1, "Pilotlar göstergeleri dışarıyla karşılaştıramadı."],
      ["Pitot buzlanması", 0, "Sorun statik deliklerdeydi."],
      ["Motor arızası", 0, "Motorlar çalışıyordu."],
      ["Yakıt eksikliği", 0, "Yakıt yeterliydi."],
      ["Bomba", 0, "Patlayıcı izi yoktu."]
    ],
    chain: ["Yıkama sırasında statik deliklerin üzeri bantla kapatılır", "Bant sökülmez ve kalkış kontrolünde fark edilmez", "Tırmanışta hız ve irtifa göstergeleri saçmalamaya başlar", "Çelişen uyarılar ve kontrolörün aynı yanlış verisi ekibi yanıltır", "Uçak fark edilmeden okyanusa doğru alçalır", "Sol kanat suya değer ve uçak düşer"],
    ident: ["Aeroperú 603", "Birgenair 301", "Austral 2553", "Northwest 6231", "Air France 447"],
    reveal: {
      name: "Aeroperú 603", when: "2 Ekim 1996 · Pasifik Okyanusu, Lima açıkları (Peru)", toll: "70 ölü · kurtulan yok",
      chapters: [
        ["Gece Uçuşu", "2 Ekim 1996'da, gece yarısından hemen sonra Aeroperú 603 Lima'dan Santiago'ya kalktı. Boeing 757'de 61 yolcu ve 9 ekip üyesi vardı. Kaptan Eric Schreiber ve yardımcı pilot David Fernández deneyimli pilotlardı. Uçak bir önceki gün yıkanıp parlatılmıştı; bir bakım çalışanı, statik basınç deliklerinin üzerini içine su kaçmasın diye bantla kapatmış, sonra bandı sökmeyi unutmuştu."],
        ["Çelişen Uyarılar", "Kalkıştan kısa süre sonra göstergeler saçmalamaya başladı. Aşırı hız uyarısı ile lövye sarsıcısı birbiri ardına çaldı; hız ve irtifa göstergeleri gerçekle bağını kaybetti. Pilotlar Lima'daki kontrolörden yardım istedi. Kontrolörün ekranındaki irtifa ise uçağın transponderinden, yani aynı kapalı deliklerden geliyordu ve pilotların göstergeleriyle aynı yanlış değeri gösteriyordu."],
        ["Okyanus", "Yaklaşık yarım saat boyunca ekip, karanlıkta, birbirini tutmayan uyarılarla mücadele etti. Yere yakınlık sistemi 'çok alçak' diye uyarırken göstergeler binlerce feet irtifa gösteriyordu. Bir rehber uçak kalkmaya hazırlanırken 757'nin sol kanadı okyanusa değdi; uçak bir süre daha uçtu, sonra ters dönerek denize düştü. Uçaktaki 70 kişinin hepsi hayatını kaybetti."],
        ["Bir Parça Bant", "Peru'nun soruşturması, kazanın statik deliklerin üzerinde bırakılan banttan kaynaklandığını belirledi. Bandı unutan bakım çalışanı yargılandı; ama soruşturma, işin bir kişiden çok bir sistemin başarısızlığı olduğunu gösterdi: bandın gövdeyle aynı renkte olması, sökme işleminin doğrulanmaması ve kalkış öncesi kontrolün bunu yakalayamaması. Aeroperú kısa süre sonra iflas etti."]
      ],
      lesson: "Bakımda geçici kapakların ve bantların, uzaktan görülebilen kırmızı flamalı ve kayıt altına alınan parçalar olması yaygınlaştı. Çelişen hız ve irtifa bilgisi durumları için pilot eğitimi geliştirildi.",
      v: { t: "dia", n: "pitot", cap: "Hız ve irtifa göstergeleri pitot ve statik basınca dayanır; statik delikler kapanırsa ikisi birden yanılır." },
      swiss: ["Unutulan bant", "Doğrulanmayan bakım", "Aynı kaynaklı ATC verisi", "Gece, referans yok"]
    }
  },
  {
    id: "c34", era: "1990'lar", title: "Yirmi Gün Bekleyen Uçak", alt: ["Kaptanın Hız Göstergesi", "Karayip Gecesi"], outcome: "fatal",
    aircraft: "Çift motorlu dar gövdeli yolcu jeti", phase: "Tırmanış",
    prologue: "Şubat gecesi, Karayipler'de küçük bir tatil havalimanı. Avrupa'ya dönen turistlerle dolu bir charter jeti kalkmaya hazırlanıyor. Asıl uçak arızalanmış; yerine yirmi gündür bu havalimanında kapalı bekleyen bir yedek uçak getirilmiş. Kalkış koşusunda kaptan, kendi hız göstergesinin çalışmadığını fark ediyor. Yardımcı pilotunkiyse çalışıyor. Kaptan devam etmeye karar veriyor.",
    clues: [
      { k: "cvr", t: "Kokpit kaydı (özet)", l: [["KAPTAN", "Kalkış koşusunda kendi hız göstergesinin çalışmadığını söyler."], ["", "Kalkışa devam edilir; yardımcı pilotun göstergesi kullanılacaktır."], ["", "Tırmanışta kaptanın göstergesi hızla artan bir hız gösterir; aşırı hız uyarıları çalar."], ["", "Kısa süre sonra lövye sarsıcısı devreye girer."], ["", "Pilotlar uyarıların hangisine güveneceklerini tartışır; güç azaltılır."]] },
      { k: "fdr", t: "Uçuş verisi", x: "Otopilot, kaptanın tarafındaki hız verisini kullanıyor. Kaptanın göstergesi tırmandıkça artan bir hız gösterirken otopilot burnu kaldırıyor ve gerçek hız düşüyor. Ekip gücü azaltınca uçak stall'a giriyor ve dönerek düşüyor.", v: { t: "fdr", series: [{ n: "Kaptanın hız göst.", c: "red", p: [[0, .2], [.3, .45], [.6, .8], [.8, .95]] }, { n: "Gerçek hız", c: "amber", p: [[0, .2], [.3, .45], [.6, .4], [.8, .2], [1, .25]] }, { n: "İrtifa", c: "cyan", p: [[0, 0], [.6, .7], [.8, .75], [1, 0]] }], marks: [[.6, "Aşırı hız uyarısı"], [.78, "Lövye sarsıcısı"]] } },
      { k: "bakim", t: "Park kaydı", x: "Uçak kazadan önce yaklaşık 20 gün boyunca bu havalimanında uçmadan bekletilmişti. Bu sürede pitot tüplerinin üzerine koruyucu kılıf takılmadığı belirlendi. Kalkıştan önce pitot sistemi test edilmedi." },
      { k: "belge", t: "Yerel böcek uzmanı notu", x: "Bölgede yaygın olan bir eşek arısı türü, dar ve karanlık boşluklara çamurdan yuva yapar. Bu tür yuvaların pitot tüplerini kısa sürede tıkayabildiği biliniyor." },
      { k: "enkaz", t: "Enkaz incelemesi", x: "Uçak gece okyanusa düştü; enkazın büyük bölümü 2.000 metreden derin sularda. Kara kutular çıkarıldı, ama kaptan tarafındaki pitot tüpü bulunamadı." },
      { k: "belge", t: "Alternatif hız kaynağı", x: "Kokpitte, bir tarafın hız verisi bozulduğunda göstergeleri başka bir hava verisi kaynağına bağlayan bir anahtar var. Kayıtlarda bu anahtarın kullanıldığına dair bir iz yok." }
    ],
    key: [1, 2],
    interview: {
      who: "Havalimanında çalışan bir yer görevlisi", intro: "Uçağın beklediği haftalar boyunca apronda çalışan bir yer hizmetleri görevlisi.",
      qs: [
        ["Uçak neden bu kadar uzun süre bekledi?", "Yedek uçak olarak tutuluyordu. Başka bir uçak arızalanınca, aynı gece bu uçağı hazırladılar."],
        ["Pitot tüplerinin kılıfları takılı mıydı?", "Hatırladığım kadarıyla değildi. Burada her şeye arılar yuva yapar; tabelalara, borulara, her deliğe."],
        ["Kalkıştan önce bir şey fark ettiniz mi?", "Hayır. Uçak hazırlandı, yolcular bindi. Hız göstergesinin çalışmadığını sonradan kayıtlardan öğrendik."],
        ["Kalkıştan sonra ne gördünüz?", "Uçak denize doğru kalktı ve birkaç dakika sonra kontrol kulesiyle teması kesildi. Sabah kıyıya enkaz vurdu."]
      ]
    },
    cause: [
      ["Tıkalı pitot tüpünün verdiği sahte hız ve stall uyarısının tanınmaması", "Otopilot ve ekip yanlış veriye göre davrandı; gerçek hız düştü ve ekip stall uyarısına doğru tepki vermedi."],
      ["Statik deliklerin bakımda bantla kapatılması", "Statik deliklerde sorun yoktu; yalnızca kaptan tarafındaki hız göstergesi bozuktu."],
      ["Motorlardan birinin tırmanışta güç kaybetmesi", "Motorlar çalışıyordu; güç ekip tarafından azaltıldı."],
      ["Otopilot yazılımındaki bir hatanın uçağı kendiliğinden dik bir dalışa sokması", "Otopilot kendisine gelen yanlış hız verisine göre doğru davrandı."],
      ["Uçağın aşırı yüklü olması nedeniyle tırmanamaması", "Uçak sınırlar içindeydi ve normal tırmanıyordu."],
      ["Kalkıştan sonra bir kuş sürüsünün motorlara girmesi", "Kuş çarpması izi yoktu."]
    ],
    factors: [
      ["Uçağın günlerce pitot kılıfı takılmadan bekletilmesi", 1, "Arıların yuva yapmasına fırsat verdi."],
      ["Kalkış koşusunda hız göstergesi arızasına rağmen kalkışa devam edilmesi", 1, "Koşu henüz düşük hızdayken durdurulabilirdi."],
      ["Otopilotun bozuk taraftaki veriyi kullanması", 1, "Otopilot yanlış hıza göre burnu kaldırdı."],
      ["Aynı anda çalan aşırı hız ve stall uyarılarının ekibi şaşırtması", 1, "Ekip hangi uyarının doğru olduğunu ayırt edemedi."],
      ["Alternatif hava verisi anahtarının kullanılmaması", 1, "Göstergeler sağlam kaynağa bağlanabilirdi."],
      ["Statik deliklerin kapatılması", 0, "Statik sistemde sorun yoktu."],
      ["Motor arızası", 0, "Motorlar çalışıyordu."],
      ["Fırtına", 0, "Gece havası sakindi."],
      ["Aşırı yük", 0, "Uçak sınırlar içindeydi."]
    ],
    chain: ["Yedek uçak günlerce pitot kılıfı olmadan bekletilir", "Kalkış koşusunda kaptanın hız göstergesinin çalışmadığı fark edilir, kalkışa devam edilir", "Tırmanışta kaptanın göstergesi giderek artan yanlış bir hız gösterir", "Otopilot burnu kaldırır, aşırı hız ve stall uyarıları birlikte çalar", "Ekip gücü azaltır, uçak stall'a girer", "Uçak kalkıştan birkaç dakika sonra okyanusa düşer"],
    ident: ["Birgenair 301", "Aeroperú 603", "Northwest 6231", "Air France 447", "Austral 2553"],
    reveal: {
      name: "Birgenair 301", when: "6 Şubat 1996 · Puerto Plata açıkları (Dominik Cumhuriyeti)", toll: "189 ölü · kurtulan yok",
      chapters: [
        ["Yedek Uçak", "6 Şubat 1996 gecesi, Türk charter şirketi Birgenair'in kiraladığı bir Boeing 757, Dominik Cumhuriyeti'nin Puerto Plata kentinden Almanya'ya, Gander ve Berlin üzerinden Frankfurt'a uçacaktı. Yolcuların çoğu tatilden dönen Alman turistlerdi. Asıl uçak arızalanınca, yaklaşık 20 gündür Puerto Plata'da bekleyen TC-GEN tescilli uçak hazırlandı. Kokpitte kaptan Ahmet Erdem, yardımcı pilot Aykut Gergin ve yedek kaptan Muhlis Evrenesoğlu vardı."],
        ["Çalışmayan Gösterge", "Kalkış koşusunda kaptan Erdem kendi hız göstergesinin çalışmadığını fark etti, ama yardımcı pilotun göstergesi çalıştığı için kalkışa devam edildi. Tırmanışta kaptanın göstergesi, tıkalı pitot tüpü yüzünden irtifa arttıkça yükselen bir hız göstermeye başladı. Otopilot bu tarafın verisini kullanıyordu; aşırı hızı düzeltmek için burnu kaldırdı ve gerçek hız düştü."],
        ["İki Uyarı", "Kokpitte önce aşırı hız uyarıları, ardından lövye sarsıcısı çaldı. Ekip hangi uyarıya güveneceğini tartıştı; aşırı hız olduğunu düşünerek gücü azalttı. Uçak stall'a girdi, dönerek alçaldı ve kalkıştan yaklaşık beş dakika sonra Atlantik Okyanusu'na düştü. Uçaktaki 176 yolcu ve 13 ekip üyesinin hepsi hayatını kaybetti. Bu, Dominik Cumhuriyeti tarihinin en ölümcül uçak kazasıdır."],
        ["Arı Yuvası", "Soruşturma, kaptan tarafındaki pitot tüpünün büyük olasılıkla uçak beklerken bir eşek arısı yuvasıyla tıkandığını belirledi; tüp derin sulardan çıkarılamadığı için bu kesin olarak kanıtlanamadı. Asıl sebep, ekibin stall uyarısını tanıyıp doğru kurtarmayı yapamaması olarak tespit edildi. Birgenair kazanın ardından müşteri kaybetti ve aynı yıl kapandı."]
      ],
      lesson: "Yerde bekleyen uçaklarda pitot kılıflarının kullanımı ve kalkış öncesi hız göstergesi karşılaştırması vurgulandı. Çelişen hız bilgisi ve aynı anda çalan aşırı hız ve stall uyarıları için pilot eğitimleri geliştirildi.",
      v: { t: "dia", n: "pitot", cap: "Pitot tüpü tıkanınca hız göstergesi irtifa arttıkça yükselen sahte bir hız gösterebilir." },
      swiss: ["Kılıfsız pitot tüpü", "Devam edilen kalkış", "Yanlış veriyle otopilot", "Tanınmayan stall"]
    }
  },
  {
    id: "c35", era: "1980'ler", title: "Köprüdeki Trafik", alt: ["Bu Doğru Görünmüyor", "Kar Fırtınası"], outcome: "fatal",
    aircraft: "Çift motorlu dar gövdeli yolcu jeti", phase: "Kalkış",
    prologue: "Ocak, bir başkentte nadir görülen bir kar fırtınası. Havalimanı saatlerce kapalı kalmış, yeni açılmış. Güneye, sıcak bir sahil kentine gidecek bir jet buzdan arındırılıyor, sonra kalkış sırası için uzun bir kuyruğa giriyor. Kar yağmaya devam ediyor. Yardımcı pilot kalkış koşusunda göstergelerde bir şeyin tuhaf olduğunu söylüyor. Bir kez, iki kez, dört kez. Havalimanının yanındaki köprüde, işten erken çıkan insanlar evlerine dönmeye çalışıyor.",
    clues: [
      { k: "cvr", t: "Kokpit kaydı (özet)", l: [["", "Pilotlar sırada beklerken kanatlardaki karı konuşur; önlerindeki uçağın motor egzozuna yaklaşarak buzu eritmeyi denerler."], ["", "Motorların buz önleme sistemi kapalı kalır."], ["YARDIMCI PİLOT", "Kalkış koşusunda: 'Bu doğru görünmüyor, değil mi?'"], ["KAPTAN", "Göstergelerin doğru olduğunu söyler."], ["", "Uçak havalanır; lövye sarsıcısı çalar."]] },
      { k: "fdr", t: "Motor verisi", x: "Kokpitteki motor gücü göstergeleri kalkış gücünü gösteriyor. Ancak motorların gerçek dönüş hızları ve yakıt akışı, normal kalkış gücünün belirgin biçimde altında. Uçak çok uzun bir koşudan sonra güçlükle havalanıyor.", v: { t: "fdr", series: [{ n: "Göstergedeki güç", c: "cyan", p: [[0, .2], [.15, .9], [1, .9]] }, { n: "Gerçek güç", c: "red", p: [[0, .2], [.15, .7], [1, .7]] }, { n: "İrtifa", c: "amber", p: [[0, 0], [.7, 0], [.85, .15], [1, 0]] }], marks: [[.7, "Havalanma"]] } },
      { k: "belge", t: "Güç ölçüm sondası", x: "Bu motorlarda kalkış gücü, motor girişindeki bir basınç sondası kullanılarak ayarlanır. Sonda buzla tıkanırsa gösterge gerçekte olduğundan daha yüksek güç gösterir. Motor buz önleme sistemi açık olsaydı sonda ısıtılacaktı." },
      { k: "hava", t: "Meteoroloji", x: "Yoğun kar yağışı, sıcaklık donma noktasının biraz altında. Uçak buzdan arındırıldıktan sonra kalkışa kadar yaklaşık 50 dakika geçti; bu sürede kanatlara yeniden kar ve buz birikti." },
      { k: "tanik", t: "Görgü tanıkları", x: "Köprüdeki sürücüler uçağın burnu yukarıda, kuyruğu aşağıda, çok alçaktan geldiğini gördü. Uçak köprüdeki araçlara çarptı ve buzla kaplı nehre düştü." },
      { k: "belge", t: "Kurtarma kaydı", x: "Nehirdeki birkaç kurtulana bir polis helikopteri can simidi indirdi. Yolculardan biri ipi defalarca başkalarına uzattı ve sonra suya gömüldü. Kıyıdaki bir izleyici buzlu suya atlayarak bir yolcuyu kurtardı." }
    ],
    key: [1, 2],
    interview: {
      who: "Polis helikopteri pilotu", intro: "Nehirdeki kurtulanlara ulaşan polis helikopterinin pilotu.",
      qs: [
        ["Olay yerine vardığınızda ne gördünüz?", "Buzla kaplı bir nehir, kuyruk kısmı suyun üstünde bir uçak ve enkaza tutunan birkaç kişi. Su dondurucu soğuktu."],
        ["Kaç kişiyi kurtarabildiniz?", "Beş kişiyi kıyıya çıkardık. Bir adam, can simidini her seferinde başkasına uzattı. Döndüğümüzde artık orada değildi."],
        ["Uçak neden kalkamadı?", "Kanatlarında kar ve buz vardı, motorları da sandıklarından daha az güç veriyordu. İkisi birlikte uçağın tırmanmasına izin vermedi."],
        ["Köprüde ne oldu?", "Uçak köprüdeki araçlara çarptı. Dört sürücü hayatını kaybetti."]
      ]
    },
    cause: [
      ["Buzlanan güç sondası nedeniyle düşük güçle ve buzlu kanatlarla kalkış yapılması", "Göstergeler kalkış gücünü gösterse de motorlar daha az güç verdi; buzlu kanatlar da kaldırmayı azalttı."],
      ["Motorlardan birinin kalkış koşusunda kar yuttuğu için durması", "İki motor da çalışıyordu; sorun düşük güç ve kanatlardaki buzdu."],
      ["Pistteki karın uçağı yavaşlatıp kalkışı imkânsız kılması", "Pist temizlenmişti; uzun koşu düşük güç ve buzlu kanatların sonucuydu."],
      ["Kontrolörün iki uçak arasında yetersiz mesafe bırakıp türbülansa yol açması", "Önceki uçağın iz türbülansı belirleyici değildi."],
      ["Kanat flaplarının kalkış için açılmaması", "Flaplar kalkış konumundaydı."],
      ["Uçağın azami kalkış ağırlığını aşması", "Uçak sınırlar içindeydi."]
    ],
    factors: [
      ["Motor buz önleme sisteminin kapalı kalması", 1, "Güç ölçüm sondası buzlandı."],
      ["Buzdan arındırma ile kalkış arasında uzun bekleme", 1, "Kanatlara yeniden kar ve buz birikti."],
      ["Yardımcı pilotun uyarılarının dikkate alınmaması", 1, "Dört kez dile getirilen şüphe kalkışı durdurmadı."],
      ["Önceki uçağın egzozuyla buz eritmeye çalışılması", 1, "Kar eriyip motor girişlerinde ve kanatlarda yeniden donmuş olabilir."],
      ["Ekibin karlı hava operasyonlarındaki sınırlı deneyimi", 1, "Ekip ağırlıklı olarak sıcak iklimde uçmuştu."],
      ["Motor arızası", 0, "Motorlar çalışıyordu."],
      ["Kapalı flaplar", 0, "Flaplar doğru konumdaydı."],
      ["Kontrolör hatası", 0, "Ayırma mesafeleri uygundu."],
      ["Aşırı yük", 0, "Uçak sınırlar içindeydi."]
    ],
    chain: ["Uçak buzdan arındırılır ve kalkış sırasında uzun süre bekler", "Kanatlara yeniden kar ve buz birikir, motor buz önleme kapalı kalır", "Güç ölçüm sondası buzlanır, göstergeler yanlış güç gösterir", "Yardımcı pilotun şüphelerine rağmen kalkışa devam edilir", "Uçak güçlükle havalanır ve tırmanamaz", "Uçak köprüye çarpıp buzlu nehre düşer"],
    ident: ["Air Florida 90", "USAir 405", "Arrow Air 1285", "Air Ontario 1363", "Scandinavian 751"],
    reveal: {
      name: "Air Florida 90 (Potomac)", when: "13 Ocak 1982 · Washington, D.C. (ABD)", toll: "78 ölü (yerde 4) · 5 kurtulan",
      chapters: [
        ["Kar Fırtınası", "13 Ocak 1982'de Washington'da nadir görülen bir kar fırtınası vardı. Washington National Havalimanı bir süre kapalı kaldıktan sonra yeniden açıldı. Air Florida 90, Florida'ya gidecekti; Boeing 737'de 74 yolcu ve 5 ekip üyesi vardı. Kaptan Larry Wheaton ve yardımcı pilot Roger Pettit ağırlıklı olarak sıcak iklimde uçmuştu. Uçak buzdan arındırıldı, sonra kalkış sırasında yaklaşık 50 dakika bekledi."],
        ["Bu Doğru Görünmüyor", "Beklerken kanatlara yeniden kar ve buz birikti. Motorların buz önleme sistemi kapalıydı; motor girişindeki güç ölçüm sondası buzlandı ve göstergeler gerçekte olduğundan daha yüksek güç gösterdi. Kalkış koşusunda yardımcı pilot Pettit dört kez bir şeylerin yanlış olduğunu söyledi: 'Bu doğru görünmüyor, değil mi?' Kaptan kalkışa devam etti."],
        ["14. Cadde Köprüsü", "Uçak çok uzun bir koşudan sonra güçlükle havalandı, ama tırmanamadı. Akşam trafiğiyle dolu 14. Cadde Köprüsü'ndeki araçlara çarptı ve buzla kaplı Potomac Nehri'ne düştü. Uçaktaki 79 kişiden 74'ü ve köprüde 4 kişi hayatını kaybetti. Nehirde enkaza tutunan altı kişiden beşi kurtarıldı."],
        ["Altıncı Yolcu", "Kurtarma helikopteri can simidini indirdiğinde, yolculardan Arland Williams ipi defalarca başkalarına uzattı ve sonunda suya gömüldü; köprü sonradan onun adını aldı. Kıyıdaki bir devlet memuru, Lenny Skutnik, buzlu suya atlayarak gücü tükenen bir yolcuyu kurtardı. NTSB, motor buz önleme sisteminin kullanılmamasını, buzlu kanatlarla kalkışı ve kaptanın yardımcı pilotun uyarılarına kulak vermemesini kazanın nedenleri olarak belirledi."]
      ],
      lesson: "Buzdan arındırma sonrası bekleme süreleri, motor buz önleme kullanımı ve kışın kalkış öncesi kanat kontrolü kuralları sıkılaştırıldı. Kaza, yardımcı pilotların şüphelerini açıkça dile getirmesini öne çıkaran ekip kaynak yönetimi eğitiminin gelişmesine katkıda bulundu.",
      v: { t: "plane", k: "jet2", label: "Boeing 737-200" },
      swiss: ["Uzun bekleme", "Kapalı buz önleme", "Yanıltıcı güç göstergesi", "Dinlenmeyen yardımcı pilot"]
    }
  },
  {
    id: "c36", era: "2000'ler", title: "Eksi Sekiz Feet", alt: ["Tarlaya Düşen Jet", "Sessiz Rölanti"], outcome: "fatal",
    aircraft: "Çift motorlu dar gövdeli yolcu jeti", phase: "Yaklaşma",
    prologue: "Şubat sabahı, Kuzey Avrupa'da büyük bir havalimanı. Sisli ve serin bir gün. Kokpitte üç pilot var: uçağı kullanan, hat eğitimindeki bir yardımcı pilot; yanında eğitmen kaptan; arkada gözlemci olarak oturan bir başka pilot. Yaklaşma kontrolörü uçağı pistin eksenine yakın ve yüksek bir noktadan yönlendiriyor; ekibin yapacak çok işi var. Bir uyarı sesi birkaç kez çalıyor; kimse önemsemiyor, çünkü uçak hâlâ yaklaşık 2.000 feet'te.",
    clues: [
      { k: "fdr", t: "Radyo altimetresi kaydı", x: "Uçak 2.000 feet civarındayken kaptan tarafındaki radyo altimetresi aniden eksi 8 feet gösteriyor; yardımcı pilot tarafındaki doğru değeri gösteriyor. Hemen ardından otomatik gaz sistemi 'iniş öncesi gaz kesme' moduna geçiyor ve motorlar rölantiye iniyor.", v: { t: "fdr", series: [{ n: "Sol radyo alt.", c: "red", p: [[0, .8], [.15, .8], [.17, 0], [1, 0]] }, { n: "Gerçek yükseklik", c: "cyan", p: [[0, .8], [.6, .5], [.9, .2], [1, 0]] }, { n: "Hız", c: "amber", p: [[0, .6], [.3, .55], [.7, .35], [.9, .2], [1, .2]] }], marks: [[.17, "Otomatik gaz rölantide"], [.88, "Lövye sarsıcısı"]] } },
      { k: "cvr", t: "Kokpit kaydı (özet)", l: [["", "İniş takımı uyarısı birkaç kez çalar; ekip bunu arızalı radyo altimetresine bağlar."], ["", "Ekip, yüksek başlayan yaklaşmayı yakalamak ve iniş kontrol listesini tamamlamakla meşguldür."], ["", "Ekranda otomatik gazın modunu gösteren yazı değişir; kimse bunu sesli olarak belirtmez."], ["", "Yaklaşık 460 feet'te lövye sarsıcısı çalar."], ["", "Yardımcı pilot gaz kollarını ileri iter; kaptan kumandayı devralır. Gaz kolları yeniden rölantiye çekilir."]] },
      { k: "bakim", t: "Arıza geçmişi", x: "Bu uçağın sol radyo altimetresi, kazadan önceki aylarda en az iki kez benzer hatalı değerler göstermişti. Üretici bu sorunun başka uçaklarda da görüldüğünü biliyordu." },
      { k: "belge", t: "Otomatik gaz tasarımı", x: "Bu uçak tipinde otomatik gaz sistemi, iki radyo altimetresinden yalnızca birinin verisini kullanıyordu ve ikisini karşılaştırmıyordu. Pilotlara verilen eğitim bu bağlantıyı açıkça anlatmıyordu." },
      { k: "atc", t: "Yaklaşma kontrolü", x: "Kontrolör uçağı pistin eksenine, pistten yaklaşık 5,5 deniz mili uzakta ve süzülüş yolunun üstünde bir noktada yönlendirdi. Bu yoğun saatlerde yaygın bir uygulamaydı, ama ekibin süzülüş yolunu yukarıdan yakalamasını ve iş yükünün artmasını gerektirdi." },
      { k: "tanik", t: "Görgü tanıkları", x: "Havalimanının yanındaki yolda bekleyen sürücüler uçağın alçaktan, burnu yukarıda geldiğini ve pistten yaklaşık 1,5 kilometre önce bir tarlaya kuyruk üstü indiğini anlattı. Gövde üç parçaya ayrıldı, yangın çıkmadı." }
    ],
    key: [0, 3],
    interview: {
      who: "Kaza yerine ilk ulaşan çiftçi", intro: "Tarlası kazanın hemen yanında olan bir çiftçi. O sabah ilk koşanlardan biri.",
      qs: [
        ["Ne gördünüz?", "Uçak çok alçaktan, burnu yukarıda geldi ve tarlaya sertçe oturdu. Gövde üç parçaya ayrıldı. Yangın çıkmaması bir mucizeydi."],
        ["Yolculara nasıl yardım ettiniz?", "Kırık gövdeden çıkanlara tutunduk, yaralıları çamurdan uzaklaştırdık. Kısa sürede ambulanslar ve itfaiye geldi."],
        ["Kayıp oldu mu?", "Ön bölüm çok ağır hasar görmüştü. Kokpitteki üç pilot ve birkaç yolcu hayatını kaybetti. Ama yüzden fazla kişi kurtuldu."],
        ["Uçak neden düştü, öğrendiniz mi?", "Sonradan okudum: bir altimetre uçağın yere indiğini sanmış, motorlar rölantiye düşmüş ve kimse hızın azaldığını zamanında fark etmemiş."]
      ]
    },
    cause: [
      ["Hatalı radyo altimetresinin motorları rölantiye indirmesi ve hızın izlenmemesi", "Motorlar yaklaşık 100 saniye rölantide kaldı; hız düştü ve uçak stall'a girdi."],
      ["Motorlara giden yakıtın bitmesi", "Tanklarda yeterli yakıt vardı; motorlar rölantide çalışıyordu."],
      ["Yaklaşmada rüzgâr kesmesinin uçağı aşağı bastırması", "Rüzgâr hafifti, rüzgâr kesmesi yoktu."],
      ["Kontrolörün uçağı yanlış piste yönlendirmesi", "Uçak doğru piste yaklaşıyordu."],
      ["Kanatlardaki buzun kaldırmayı yok etmesi", "Buzlanma koşulları yoktu."],
      ["Gözlemci pilotun koltuğunu ayarlarken yanlışlıkla gaz kollarını geri çekmesi", "Gaz kollarını otomatik gaz sistemi geri çekti."]
    ],
    factors: [
      ["Sol radyo altimetresinin eksi 8 feet göstermesi", 1, "Otomatik gaz uçağın piste indiğini sandı."],
      ["Otomatik gazın iki radyo altimetresini karşılaştırmaması", 1, "Tek bir arızalı sensör sistemi yanılttı."],
      ["Yüksekten başlayan yaklaşmanın artırdığı iş yükü", 1, "Ekibin dikkati süzülüş yolunu yakalamaya ve kontrol listesine kaydı."],
      ["Mod değişikliğinin fark edilmemesi ve hızın izlenmemesi", 1, "Hız yaklaşık 100 saniye boyunca düştü."],
      ["Kaptanın kumandayı devralırken otomatik gazı ayırmaması", 1, "Gaz kolları yeniden rölantiye çekildi; kurtarma geç kaldı."],
      ["Yakıt eksikliği", 0, "Yakıt yeterliydi."],
      ["Rüzgâr kesmesi", 0, "Hava sakindi."],
      ["Buzlanma", 0, "Buzlanma koşulları yoktu."]
    ],
    chain: ["Sol radyo altimetresi aniden eksi 8 feet göstermeye başlar", "Kontrolör uçağı yüksekten ve pistin yakınından yaklaşmaya yönlendirir", "Otomatik gaz 'gaz kesme' moduna geçer, motorlar rölantiye iner", "Yoğun iş yükü içinde hızın düştüğü fark edilmez", "Lövye sarsıcısı çalar, kurtarma girişimi geç kalır", "Uçak pistin önündeki tarlaya düşer ve üç parçaya ayrılır"],
    ident: ["Turkish Airlines 1951", "Asiana 214", "Turkish Airlines 6491", "Air France 358", "Pegasus 2193"],
    reveal: {
      name: "Turkish Airlines 1951 (Amsterdam)", when: "25 Şubat 2009 · Amsterdam Schiphol (Hollanda)", toll: "9 ölü · 126 kurtulan",
      chapters: [
        ["İstanbul'dan Amsterdam'a", "25 Şubat 2009 sabahı Türk Hava Yolları'nın 1951 sefer sayılı Boeing 737-800'ü, İstanbul Atatürk Havalimanı'ndan Amsterdam'a uçuyordu. Uçakta 128 yolcu ve 7 ekip üyesi vardı. Kokpitte üç pilot bulunuyordu: uçağı kullanan, hat eğitimindeki yardımcı pilot Murat Sezer; eğitmen kaptan Hasan Tahsin Arısan; ve gözlemci olarak oturan yardımcı pilot Olgay Özgür."],
        ["Eksi Sekiz", "Yaklaşmada, uçak yaklaşık 2.000 feet'teyken kaptan tarafındaki radyo altimetresi aniden eksi 8 feet göstermeye başladı. Otomatik gaz sistemi bu tek sensöre güveniyordu; uçağın piste inmek üzere olduğunu sanarak motorları rölantiye indirdi. Kontrolör uçağı pistin yakınından ve süzülüş yolunun üstünden yönlendirmişti; ekip yaklaşmayı yakalamak ve iniş kontrol listesini tamamlamakla meşguldü. Ekrandaki mod değişikliği fark edilmedi."],
        ["Yüz Saniye", "Motorlar yaklaşık 100 saniye rölantide kaldı ve hız giderek düştü. Yaklaşık 460 feet'te lövye sarsıcısı çaldı. Yardımcı pilot gaz kollarını ileri itti; kaptan kumandayı devraldı, ama otomatik gaz hâlâ devredeydi ve kolları yeniden rölantiye çekti. Tam güç verildiğinde çok geçti. Uçak, pistten yaklaşık 1,5 kilometre önce bir tarlaya kuyruk üstü düştü ve üç parçaya ayrıldı. Üç pilot dahil 9 kişi hayatını kaybetti; 126 kişi kurtuldu."],
        ["Hollanda Raporu", "Hollanda Güvenlik Kurulu, kazanın hatalı radyo altimetresinin tetiklediği otomatik gaz davranışı ve hızın izlenmemesi sonucunda yaşandığını belirledi. Rapor, aynı arızanın bu uçakta ve başka uçaklarda daha önce görüldüğünü, üreticinin bundan haberdar olduğunu ve pilot eğitiminin otomatik gaz ile radyo altimetresi arasındaki bağlantıyı yeterince anlatmadığını vurguladı. Kurul ayrıca kontrolörlerin yaklaşma yönlendirmelerinin ekiplerin iş yükünü artırdığına dikkat çekti."]
      ],
      lesson: "Üretici otomatik gaz sisteminin radyo altimetresi verisini kullanma biçimini değiştirdi ve iki altimetrenin karşılaştırılmasını sağladı. Hız izleme, mod değişikliklerinin sesli bildirilmesi ve kararsız yaklaşmalarda pas geçme vurgulandı.",
      v: { t: "dia", n: "radioalt", cap: "Radyo altimetresi yerden yüksekliği ölçer; yanlış bir okuma otomatik sistemleri yanıltabilir." },
      swiss: ["Hatalı radyo altimetresi", "Tek sensörlü otomatik gaz", "Yüksekten yaklaşma", "İzlenmeyen hız"]
    }
  }
);
