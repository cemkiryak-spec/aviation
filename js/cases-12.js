/* Kara Kutu — Kaza Kırım Masası dosyaları (12): yeni dosyalar. Biçim için cases-5.js başlığına bakın. */
(window.KK_CASES = window.KK_CASES || []).push(
  {
    id: "c45", era: "1980'ler", title: "Durdurulan Kalkış", alt: ["Dar Geçit", "Ağustos Sabahı"], outcome: "fatal",
    aircraft: "Çift motorlu dar gövdeli yolcu jeti", phase: "Kalkış koşusu",
    prologue: "Ağustos sabahı, bir sanayi kentinin havalimanı. Bir Yunan adasına giden tatil uçağı tam dolu; aileler, çiftler, yaz izni başlamış işçiler. Kalkış koşusu başladıktan kısa süre sonra kokpitte bir gümbürtü duyuluyor. Pilotlar bunu patlayan bir lastik sanıyor ve kalkışı durduruyor. Uçak yavaşlıyor ve pistten bir bağlantı yoluna dönüyor. Kabinin sol tarafındaki yolcular pencerelerde turuncu bir ışık görüyor. Uçak durduğunda, kapıların açılması için yalnızca birkaç dakika var.",
    clues: [
      { k: "enkaz", t: "Motor incelemesi", x: "Sol motorun yanma odalarından birinde bir yarık bulundu. Kopan parça motor kaportasını delip kanadın altındaki bir yakıt tankı erişim kapağına çarpmış; kapak kırılmış ve yakıt yanan motorun üzerine akmış." },
      { k: "bakim", t: "Bakım kaydı", x: "Yarılan yanma odası daha önce çatlaklar nedeniyle kaynakla onarılmıştı. Onarım sonrası denetimler yarığın oluşacağı bölgedeki ilerleyen çatlağı yakalayamadı." },
      { k: "atc", t: "Kule kaydı (özet)", l: [["", "Ekip kalkışı durdurur."], ["KULE", "Sol motorda yangın olduğunu bildirir ve yolcuların sağ taraftan tahliye edilmesini önerir."], ["", "Uçak bir bağlantı yoluna döner ve durur; hafif rüzgâr, alevleri gövdeye doğru taşır."]] },
      { k: "tanik", t: "Kurtulan ifadesi", x: "Kurtulanlar kabinin saniyeler içinde kalın, siyah ve zehirli bir dumanla dolduğunu anlattı. Sağ ön kapı bir süre açılamadı. Kanat üstü çıkışlara giden geçit, iki koltuk sırası arasındaki dar bir aralıktı ve yolcular burada sıkıştı." },
      { k: "belge", t: "Otopsi raporları", x: "Hayatını kaybedenlerin büyük çoğunluğu yanıktan değil, kabin malzemelerinin yanmasından çıkan zehirli gazları solumaktan öldü. Bu gazlar birkaç nefeste bilinç kaybına yol açabiliyordu." },
      { k: "fdr", t: "Kalkış verisi", x: "Kalkış koşusunda sol motorun göstergeleri aniden düşüyor; ekip birkaç saniye içinde kalkışı durduruyor. Uçak yaklaşık yarım dakika sonra bağlantı yolunda duruyor.", v: { t: "fdr", series: [{ n: "Sol motor", c: "red", p: [[0, .2], [.25, .9], [.3, .2], [1, 0]] }, { n: "Sağ motor", c: "cyan", p: [[0, .2], [.25, .9], [.32, .2], [1, .1]] }, { n: "Hız", c: "amber", p: [[0, 0], [.3, .6], [.8, 0], [1, 0]] }], marks: [[.3, "Kalkış durdurulur"], [.8, "Uçak durur"]] } }
    ],
    key: [0, 4],
    interview: {
      who: "İtfaiye ekip şefi", intro: "Havalimanı itfaiyesinden, uçağa ilk ulaşan ekibin şefi.",
      qs: [
        ["Vardığınızda durum nasıldı?", "Sol kanat ve gövdenin arka kısmı alevler içindeydi. Rüzgâr yangını gövdeye doğru itiyordu. Birkaç dakika içinde alevler kabine girdi."],
        ["İnsanlar neden çıkamadı?", "Duman. Kabin malzemeleri yanınca çok zehirli gazlar çıkıyor. Birkaç nefes yeterli. Kanat üstü çıkışlara giden geçit çok dardı; insanlar orada sıkıştı."],
        ["Kaç kişi kurtuldu?", "137 kişiden 82'si. Kaybedilen 55 kişinin çoğu dumandan öldü."],
        ["Bu kazadan sonra ne değişti?", "Çok şey: tabanda yanan acil çıkış yolu ışıkları, yanmaya dayanıklı koltuk kılıfları, kanat üstü çıkışlara daha geniş geçitler."]
      ]
    },
    cause: [
      ["Yarılan yanma odasının yakıt tankını delmesi ve kabinin zehirli dumanla dolması", "Sızan yakıt tutuştu; rüzgâr alevleri gövdeye taşıdı ve çoğu kişi dumandan öldü."],
      ["Patlayan bir lastiğin kanadı delip yakıtı tutuşturması", "Pilotlar böyle sandı, ama gümbürtü motordan geliyordu."],
      ["Kalkışın durdurulmasının ardından aşırı ısınan frenlerin lastikleri tutuşturması", "Yangın frenlerde değil, sol motorda ve kanattan sızan yakıtta başladı."],
      ["Kabin içindeki bir elektrik arızasının yangın çıkarması", "Yangın dışarıda başladı ve kabine sonradan girdi."],
      ["Kalkış öncesi yakıt ikmalinde taşan yakıtın tutuşması", "Yakıt ikmali normaldi; sızıntı motor parçasının çarpmasıyla oluştu."],
      ["Kuş sürüsünün motoru parçalaması", "Kuş izi yoktu; yanma odası eski bir çatlaktan yarıldı."]
    ],
    factors: [
      ["Kaynakla onarılmış yanma odasındaki çatlağın denetimlerde yakalanmaması", 1, "Zinciri başlatan teknik arıza buydu."],
      ["Rüzgârın alevleri gövdeye doğru taşıması", 1, "Uçağın durduğu yön yangını kabine yöneltti."],
      ["Kanat üstü çıkışlara giden geçidin çok dar olması", 1, "Yolcular bu noktada sıkıştı."],
      ["Kabin malzemelerinin yanarken zehirli gaz çıkarması", 1, "Ölümlerin çoğu dumandan oldu."],
      ["Sağ ön kapının bir süre açılamaması", 1, "Tahliyenin ilk kritik saniyeleri kaybedildi."],
      ["Pilotların kalkışı durdurması", 0, "Kalkışı durdurmak doğru karardı; uçak henüz düşük hızdaydı."],
      ["Lastik patlaması", 0, "Gümbürtünün kaynağı motordu."],
      ["Fren yangını", 0, "Yangın frenlerde başlamadı."]
    ],
    chain: ["Kaynakla onarılmış bir yanma odasındaki çatlak büyür", "Kalkış koşusunda yanma odası yarılır ve yakıt tankı kapağını kırar", "Ekip kalkışı durdurur, sızan yakıt tutuşur", "Uçak durduğunda rüzgâr alevleri gövdeye taşır", "Kabin zehirli dumanla dolar, dar geçitte yolcular sıkışır", "137 kişiden 55'i hayatını kaybeder"],
    ident: ["British Airtours 28M", "Saudia 163", "Air Canada 797", "Aeroflot 1492", "Air France 4590"],
    reveal: {
      name: "British Airtours 28M (Manchester)", when: "22 Ağustos 1985 · Manchester (Birleşik Krallık)", toll: "55 ölü · 82 kurtulan",
      chapters: [
        ["Korfu'ya", "22 Ağustos 1985 sabahı British Airtours 28M, Manchester'dan Yunanistan'ın Korfu adasına kalkacaktı. Boeing 737'de 131 yolcu ve 6 ekip üyesi vardı; çoğu yaz tatiline giden ailelerdi. Kalkış koşusunun başında kokpitte bir gümbürtü duyuldu. Pilotlar bunu patlayan bir lastik sandı ve kalkışı durdurdu."],
        ["Bir Yanma Odası", "Gümbürtü aslında sol motordan geliyordu. Daha önce kaynakla onarılmış bir yanma odası yarılmış, kopan parça kanadın altındaki bir yakıt tankı erişim kapağına çarpmıştı. Sızan yakıt yanan motorun üzerine aktı. Kule yangını bildirdi; uçak pistten bir bağlantı yoluna döndü ve durdu. Hafif rüzgâr alevleri doğrudan gövdeye taşıdı."],
        ["Duman", "Kabin saniyeler içinde kalın, siyah ve zehirli bir dumanla doldu. Sağ ön kapı bir süre açılamadı; kanat üstü çıkışlara giden geçit, iki koltuk sırası arasındaki dar bir aralıktı. 137 kişiden 55'i hayatını kaybetti; çoğu yanıktan değil, kabin malzemelerinin yanmasından çıkan gazları solumaktan öldü. 82 kişi kurtuldu."],
        ["Kabin Güvenliğinin Dönüm Noktası", "İngiltere'nin soruşturması, motorun eski bir onarımdaki çatlaktan yarıldığını belirledi; ama kazanın asıl dersleri tahliyeyle ilgiliydi. Manchester kazası kabin güvenliğinde bir dönüm noktası oldu: tabanda yanan acil çıkış yolu ışıkları, yanmaya dayanıklı koltuk kılıfları ve kabin malzemeleri, kanat üstü çıkışlara daha geniş geçitler ve tahliye standartlarının yeniden yazılması bu kazanın mirasıdır."]
      ],
      lesson: "Yanmaya dayanıklı koltuk kılıfları ve kabin malzemeleri, tabanda yanan çıkış yolu ışıkları ve kanat üstü çıkışlara daha geniş geçitler zorunlu hale geldi. Tahliye ve yangın sırasında uçağın rüzgâra göre konumu eğitimlere girdi.",
      v: { t: "dia", n: "window", cap: "Kanat üstü çıkışlar ve geçitler, tahliye süresini doğrudan belirler." },
      swiss: ["Onarılmış yanma odası", "Rüzgârın yönü", "Dar çıkış geçidi", "Zehirli kabin dumanı"]
    }
  },
  {
    id: "c46", era: "1990'lar", title: "Eksi Üç Nokta Üç", alt: ["Bir Düğme, İki Anlam", "Vosges Dağlarında Gece"], outcome: "fatal",
    aircraft: "Çift motorlu dar gövdeli yolcu jeti", phase: "Yaklaşma",
    prologue: "Ocak akşamı, Fransa'nın doğusu. Yeni nesil, ekranlı kokpitli bir jet, dağların arasındaki bir şehre yaklaşıyor. Kontrolör son anda farklı bir yaklaşma öneriyor; pilotlar kabul ediyor ve hızla alçalmaya hazırlanıyor. Kaptan, otomatik uçuş panelindeki bir düğmeyi çevirip ekrana iki rakam yazdırıyor: üç ve üç. Pilotların aklındaki, yumuşak bir alçalma açısı. Uçağın anladığı ise bambaşka bir şey.",
    clues: [
      { k: "fdr", t: "Alçalma verisi", x: "Pilotların amaçladığı alçalma açısı yaklaşık 3,3 derece, yani dakikada 800 feet civarında bir alçalma. Kayıtlarda ise uçak dakikada yaklaşık 3.300 feet hızla alçalıyor; yaklaşık dört kat daha hızlı.", v: { t: "fdr", series: [{ n: "Amaçlanan profil", c: "cyan", p: [[0, .8], [1, .55]] }, { n: "Gerçek profil", c: "red", p: [[0, .8], [.8, .1], [.85, 0]] }], marks: [[.83, "Çarpma"]] } },
      { k: "belge", t: "Otomatik uçuş paneli", x: "Paneldeki aynı düğme, seçilen moda göre ya alçalma açısını ya da dikey hızı ayarlıyordu. Ekranda '-3.3' (açı) ile '-33' (dakikada 3.300 feet) birbirine çok benziyordu. Modu değiştiren tuşa yanlışlıkla basmak ya da modu kontrol etmemek kolaydı." },
      { k: "cvr", t: "Kokpit kaydı (özet)", l: [["", "Kontrolör daha kısa bir yaklaşma önerir; ekip kabul eder ve hazırlık yapar."], ["", "Kaptan alçalma değerini seçer; mod hakkında bir çağrı yapılmaz."], ["", "Ekip yaklaşma noktalarını ve mesafeleri konuşur; alçalma hızı yorumlanmaz."], ["", "Çarpmadan önce kokpitte herhangi bir yere yakınlık uyarısı duyulmaz."]] },
      { k: "bakim", t: "Ekipman kaydı", x: "Uçakta yere yakınlık uyarı sistemi yoktu. Havayolu, yanlış alarmların fazla olduğunu düşünerek bu sistemi filosuna takmamıştı; o dönem Fransa'da zorunlu değildi." },
      { k: "enkaz", t: "Enkaz ve kurtarma", x: "Uçak bir dağın sırtındaki ormanlık alana çarptı. Acil yer belirleme vericisi çarpmada zarar gördü. Kurtarma ekipleri enkazı ancak saatler sonra, karlı ve sisli bir gecede bulabildi; bazı yaralılar bu bekleyişte hayatını kaybetti." },
      { k: "hava", t: "Meteoroloji", x: "Alçak bulut, hafif kar, gece. Pilotlar dağları göremiyordu; ama hava koşulları uçuş için uygundu." }
    ],
    key: [0, 1],
    interview: {
      who: "Kurtulan bir yolcu", intro: "Uçağın arka bölümünde oturan ve saatlerce karın içinde yardım bekleyen kurtulanlardan biri.",
      qs: [
        ["Çarpmadan önce bir şey hissettiniz mi?", "Hayır. Kabinde her şey normaldi. Hiçbir anons, hiçbir uyarı yoktu. Sonra ağaçlar ve büyük bir sarsıntı."],
        ["Çarpmadan sonra ne oldu?", "Gece, kar ve sis. Enkazın bir kısmı yanıyordu. Hayatta kalanlar birbirine sokuldu. Kurtarıcıların gelmesi saatler sürdü."],
        ["Kurtarma neden bu kadar uzun sürdü?", "Uçağın yerini bildiren verici çarpmada bozulmuş. Ekipler yanlış yerlerde aradı. Sonunda yerel halk ve gazeteciler de aramaya katıldı."],
        ["Uçağın neden düştüğünü öğrendiniz mi?", "Pilotlar uçağa yumuşak bir alçalma söylemek istemiş. Uçak ise çok daha hızlı bir alçalma anlamış. Ekranda yalnızca bir nokta farkı varmış."]
      ]
    },
    cause: [
      ["Alçalma açısı yerine çok yüksek bir dikey hızın seçilmesi", "Uçak amaçlanandan dört kat hızlı alçaldı ve dağın sırtına çarptı."],
      ["Otomatik pilotun arızalanıp uçağı kendiliğinden dalışa sokması", "Otomatik pilot kendisine verilen dikey hızı doğru biçimde uyguladı."],
      ["Uçuş bilgisayarındaki bir harita hatasının uçağı dağa yöneltmesi", "Yanal rota doğruydu; sorun alçalma hızındaydı."],
      ["Kanatlardaki buzun uçağın irtifa kaybetmesine yol açması", "Buzlanma belirleyici değildi."],
      ["Kontrolörün uçağı çok alçak bir irtifaya izinlendirmesi", "İzinler uygundu; uçak izin verilen profilden çok daha hızlı alçaldı."],
      ["Motorlardan birinin yaklaşmada durması", "İki motor da çalışıyordu."]
    ],
    factors: [
      ["Aynı düğmenin iki farklı anlam taşıması ve ekranda benzer görünmesi", 1, "Açı ile dikey hız birbirine karıştı."],
      ["Mod seçiminin sesli olarak teyit edilmemesi", 1, "Ekip hatayı fark edemedi."],
      ["Son anda değiştirilen yaklaşmanın iş yükünü artırması", 1, "Ekip hızla hazırlık yapmak zorunda kaldı."],
      ["Yere yakınlık uyarı sisteminin olmaması", 1, "Son savunma hattı yoktu."],
      ["Otomatik pilot arızası", 0, "Sistem doğru çalıştı."],
      ["Motor arızası", 0, "Motorlar çalışıyordu."],
      ["Harita hatası", 0, "Rota doğruydu."],
      ["Yakıt eksikliği", 0, "Yakıt yeterliydi."]
    ],
    chain: ["Kontrolör son anda farklı bir yaklaşma önerir", "Ekip hızla alçalma hazırlığı yapar", "Kaptan açı yerine dikey hız modunda '33' seçer", "Uçak dakikada yaklaşık 3.300 feet hızla alçalır", "Yere yakınlık uyarısı olmadığı için kimse fark etmez", "Uçak dağın sırtına çarpar; kurtarma saatler sürer"],
    ident: ["Air Inter 148", "Air New Zealand 901", "American 965", "Indian Airlines 605", "China Airlines 140"],
    reveal: {
      name: "Air Inter 148 (Mont Sainte-Odile)", when: "20 Ocak 1992 · Mont Sainte-Odile, Vosges (Fransa)", toll: "87 ölü · 9 kurtulan",
      chapters: [
        ["Lyon'dan Strazburg'a", "20 Ocak 1992 akşamı Fransız iç hat havayolu Air Inter'in 148 sefer sayılı Airbus A320'si Lyon'dan Strazburg'a uçuyordu. Uçakta 90 yolcu ve 6 ekip üyesi vardı. A320, ekranlı kokpiti ve elektronik kumandalarıyla o dönemin en yeni uçaklarından biriydi. Strazburg'a yaklaşırken kontrolör daha kısa bir yaklaşma önerdi; ekip kabul etti ve hızla alçalmaya hazırlandı."],
        ["Bir Nokta", "Kaptan, otomatik uçuş panelinde 3,3 derecelik bir alçalma açısı seçmek istedi. Ancak panel dikey hız modundaydı ve ekrana yazılan '33', dakikada 3.300 feet'lik bir alçalma anlamına geliyordu. Ekranda iki değer arasındaki fark yalnızca bir noktaydı. Uçak amaçlanandan yaklaşık dört kat hızlı alçaldı. Havayolu, uçaklarına yere yakınlık uyarı sistemi takmamıştı."],
        ["Kar ve Sis", "Uçak gece, Vosges dağlarındaki Mont Sainte-Odile'nin yakınında ormanlık bir sırta çarptı. Acil yer belirleme vericisi çarpmada zarar gördü; kurtarma ekipleri enkazı ancak saatler sonra, karlı ve sisli bir gecede bulabildi. Uçaktaki 96 kişiden 87'si hayatını kaybetti; bazı yaralılar yardım beklerken öldü. 9 kişi kurtuldu."],
        ["Tasarım Dersi", "Fransız soruşturması, kazanın büyük olasılıkla mod karışıklığından kaynaklandığını belirledi ve kokpit tasarımının bu hataya zemin hazırladığını vurguladı. Airbus paneli değiştirdi: dikey hız artık dört haneli olarak, örneğin '-3300' biçiminde gösteriliyor ve açıdan kolayca ayırt ediliyor. Fransa'da yolcu uçaklarına yere yakınlık uyarı sistemi zorunlu hale geldi."]
      ],
      lesson: "Otomatik uçuş panellerinde modların ve değerlerin birbirinden açıkça ayırt edilecek şekilde gösterilmesi bir tasarım ilkesi oldu. Yere yakınlık uyarı sistemleri zorunlu hale geldi; mod seçimlerinin sesli teyidi standart prosedürlere girdi.",
      v: { t: "plane", k: "jet2", label: "Airbus A320" },
      swiss: ["Son anda değişen yaklaşma", "İki anlamlı düğme", "Teyitsiz mod seçimi", "Yere yakınlık uyarısı yok"]
    }
  },
  {
    id: "c47", era: "1980'ler", title: "Kuzey Denizi Üzerinde Titreşim", alt: ["Sahte Cıvatalar", "Bir Şirket Gezisi"], outcome: "fatal",
    aircraft: "Çift motorlu turboprop yolcu uçağı", phase: "Seyir",
    prologue: "Eylül akşamı, İskandinavya. Bir denizcilik şirketi, yöneticilerini ve çalışanlarını bir gemi töreni için Almanya'ya götürmek üzere eski bir turboprop uçak kiralıyor. Uçuş sakin başlıyor. Uçak deniz üzerinde seyir irtifasına ulaştıktan bir süre sonra kuyruktan alışılmadık bir titreşim yükseliyor. Birkaç saniye içinde uçak radardan kayboluyor. İlk haberlerde herkes aynı kelimeyi kullanıyor: bomba.",
    clues: [
      { k: "enkaz", t: "Kuyruk incelemesi", x: "Dikey stabilizeyi gövdeye bağlayan cıvataların bazıları, uçak parçası standartlarını karşılamayan, daha düşük dayanımlı sahte parçalardı. Bu cıvataların yuvalarında aşınma ve boşluk izleri bulundu." },
      { k: "radar", t: "Radar kaydı", x: "Uçak seyir irtifasında düz uçarken radar izi aniden bozuluyor; uçak saniyeler içinde parçalanıyor. Parçalar denizin geniş bir alanına dağıldı." },
      { k: "belge", t: "Titreşim analizi", x: "Testler, kuyruktaki boşluklu bağlantının, yardımcı güç ünitesinin aşınmış bağlantılarından gelen titreşimle birleşerek istikamet dümeninde çırpınmaya (flutter) yol açabileceğini gösterdi. Çırpınma, dakikalar ya da saniyeler içinde yapıyı parçalayabilir." },
      { k: "bakim", t: "Yardımcı güç ünitesi", x: "Kuyruktaki yardımcı güç ünitesi uçuş sırasında çalıştırılıyordu. Ünitenin bağlantıları aşınmıştı ve normalden fazla titreşim üretiyordu." },
      { k: "enkaz", t: "Patlayıcı araması", x: "Denizden çıkarılan parçalarda patlayıcı kalıntısı ya da patlama hasarı bulunmadı. Kuyruk bölümü, gövdenin geri kalanından ayrı ve ilk kopan parça olarak görünüyor." },
      { k: "belge", t: "Parça tedarik zinciri", x: "Soruşturma, sahte cıvataların sahte belgelerle dolaşıma giren ve uçak bakım tedarik zincirine sızan parçalar olduğunu ortaya koydu. Bu parçalar gerçeklerinden görünüşte ayırt edilemiyordu." }
    ],
    key: [0, 2],
    interview: {
      who: "Kazayı araştıran bir mühendis", intro: "Kuyruk parçalarını aylarca inceleyen soruşturma ekibindeki bir yapı mühendisi.",
      qs: [
        ["Neden önce bomba düşünüldü?", "Uçak seyir irtifasında, hiçbir uyarı olmadan parçalandı. Yolcular tanınmış bir şirketin çalışanlarıydı. Ama hiçbir parçada patlama izi yoktu."],
        ["Cıvatalarda ne buldunuz?", "Bazıları sahteydi. Görünüşte gerçeğinden farksız, ama metali daha zayıf. Zamanla aşındılar ve kuyrukta bir boşluk oluştu."],
        ["Çırpınma nedir?", "Bir kumanda yüzeyinin hava akımıyla giderek büyüyen bir titreşime girmesi. Boşluklu bir bağlantı ve dışarıdan gelen bir titreşim bunu başlatabilir. Başladığında çok hızlı ilerler."],
        ["Bu kazanın etkisi ne oldu?", "Sahte uçak parçaları ilk kez bu kadar açık biçimde bir kazayla ilişkilendirildi. Dünya genelinde parça izlenebilirliği ciddiye alınmaya başlandı."]
      ]
    },
    cause: [
      ["Sahte kuyruk cıvatalarının gevşemesiyle dümende başlayan çırpınma", "Zayıf cıvatalar aşındı; titreşimle başlayan çırpınma kuyruğu parçaladı."],
      ["Yolcu bagajındaki bir bombanın uçağı parçalaması", "Patlayıcı izi bulunmadı."],
      ["Motorlardan birinin pervanesinin kopup gövdeyi kesmesi", "Pervaneler sağlamdı; ilk kopan parça kuyruktu."],
      ["Fırtınadaki şiddetli türbülansın kuyruğu koparması", "Hava sakindi."],
      ["Pilotların ani bir manevrayla uçağı aşırı yüklemesi", "Uçak düz uçuşta parçalandı."],
      ["Kanattaki metal yorgunluğunun bir kanadı seyir sırasında gövdeden koparması", "Kanatlar sağlamdı; parçalanma kuyrukta başladı."]
    ],
    factors: [
      ["Kuyruk bağlantısındaki sahte, düşük dayanımlı cıvatalar", 1, "Bağlantıda boşluk oluştu."],
      ["Yardımcı güç ünitesinin aşınmış bağlantılarından gelen titreşim", 1, "Çırpınmayı tetikleyen titreşim kaynağı."],
      ["Sahte parçaların sahte belgelerle tedarik zincirine sızması", 1, "Bakımda gerçeklerinden ayırt edilemedi."],
      ["Bakımda kuyruk bağlantısındaki aşınmanın fark edilmemesi", 1, "Boşluk büyürken müdahale edilmedi."],
      ["Bomba", 0, "Patlayıcı izi yoktu."],
      ["Fırtına", 0, "Hava sakindi."],
      ["Pilot hatası", 0, "Uçak düz uçuştaydı."],
      ["Yakıt eksikliği", 0, "Yakıt yeterliydi."]
    ],
    chain: ["Sahte cıvatalar sahte belgelerle bakım tedarik zincirine girer", "Cıvatalar kuyruk bağlantısına takılır ve zamanla aşınır", "Uçuşta çalışan yardımcı güç ünitesi titreşim üretir", "Boşluklu kuyrukta istikamet dümeni çırpınmaya başlar", "Kuyruk kopar ve uçak saniyeler içinde parçalanır", "Bomba şüphesi yerini sahte parça gerçeğine bırakır"],
    ident: ["Partnair 394", "China Airlines 611", "Japan Airlines 123", "Air Midwest 5481", "Alaska 261"],
    reveal: {
      name: "Partnair 394 (Skagerrak)", when: "8 Eylül 1989 · Hirtshals açıkları, Skagerrak (Danimarka)", toll: "55 ölü · kurtulan yok",
      chapters: [
        ["Bir Gemi Töreni", "8 Eylül 1989'da Norveçli charter şirketi Partnair'in Convair CV-580'i, Oslo'dan Hamburg'a uçuyordu. Uçağı Norveç'in büyük denizcilik şirketlerinden Wilhelmsen kiralamıştı; yolcular, Almanya'daki bir gemi törenine giden şirket çalışanlarıydı. Uçakta 50 yolcu ve 5 ekip üyesi vardı. Uçak, Danimarka'nın kuzey ucundaki Hirtshals açıklarında, seyir irtifasında aniden parçalandı."],
        ["Bomba Şüphesi", "Uçağın hiçbir uyarı olmadan parçalanması ve yolcuların tanınmış bir şirketin çalışanları olması, ilk günlerde bomba şüphesini güçlendirdi. Ancak denizden çıkarılan parçalarda patlayıcı izi bulunamadı. Soruşturmacılar dikkati, ilk kopan parça olarak görünen kuyruk bölümüne çevirdi."],
        ["Sahte Cıvatalar", "Norveç soruşturması, dikey stabilizeyi gövdeye bağlayan cıvataların bazılarının uçak standartlarını karşılamayan sahte parçalar olduğunu buldu. Cıvatalar zamanla aşınmış, bağlantıda boşluk oluşmuştu. Uçuş sırasında çalıştırılan ve bağlantıları aşınmış yardımcı güç ünitesinin titreşimi, bu boşluklu kuyrukta istikamet dümeninde çırpınmayı başlattı. Kuyruk koptu ve uçak saniyeler içinde parçalandı."],
        ["İzlenebilirlik", "Kaza, sahte uçak parçalarının ölümcül bir kazayla açıkça ilişkilendirildiği ilk örneklerden biri oldu. Soruşturma, bu parçaların sahte belgelerle tedarik zincirine sızdığını ortaya koydu. Dünya genelinde havacılık otoriteleri parça izlenebilirliğini, tedarikçi denetimlerini ve onaylanmamış parçalara karşı önlemleri sıkılaştırdı."]
      ],
      lesson: "Uçak parçalarının kaynağının belgelenmesi ve izlenebilirliği, onaylanmamış ve sahte parçalara karşı denetimler sıkılaştırıldı. Yapısal bağlantılardaki aşınma ve boşlukların bakımda denetlenmesi vurgulandı.",
      v: { t: "plane", k: "prop", label: "Convair CV-580" },
      swiss: ["Sahte belgeli cıvatalar", "Fark edilmeyen aşınma", "Titreşen güç ünitesi", "Dümen çırpınması"]
    }
  },
  {
    id: "c48", era: "2000'ler", title: "Dere Yatağındaki Jet", alt: ["Toronto Mucizesi", "Fırtınada İniş"], outcome: "survived",
    aircraft: "Dört motorlu geniş gövdeli yolcu uçağı", phase: "İniş",
    prologue: "Ağustos öğleden sonrası, Kuzey Amerika'nın büyük bir havalimanı. Avrupa'dan gelen dört motorlu bir jet yaklaşıyor; havalimanının üzerinde şiddetli bir gök gürültülü fırtına var. Yıldırım düşme riski nedeniyle yer ekipleri apronu boşaltmış. Ön camda yağmur o kadar yoğun ki pist ışıkları yalnızca birkaç saniye görünüyor. Uçak teker koyuyor, ama pistin çok ilerisinde. Pistin sonunun ötesinde, derin bir dere yatağı var.",
    clues: [
      { k: "fdr", t: "İniş verisi", x: "Uçak yaklaşmanın son bölümünde süzülüş yolunun üzerine çıkıyor ve pistin yaklaşık 1.200 metre ilerisinde teker koyuyor. Rüzgâr son anda arkadan esmeye başlıyor. Ters itki birkaç saniye geç ve tam güçte olmayan biçimde kullanılıyor.", v: { t: "fdr", series: [{ n: "Hız", c: "amber", p: [[0, .7], [.4, .7], [.5, .65], [.9, .25], [1, .2]] }, { n: "Ters itki", c: "magenta", p: [[0, 0], [.6, 0], [.65, .5], [1, .5]] }, { n: "Yükseklik", c: "cyan", p: [[0, .4], [.45, .05], [.5, 0], [1, 0]] }], marks: [[.5, "Teker koyma"], [.9, "Pistin sonu"]] } },
      { k: "hava", t: "Meteoroloji", x: "Havalimanında şiddetli gök gürültülü fırtına, yoğun yağmur ve değişken rüzgâr. Pistin üzerinde su birikmiş. Fırtına hücresi iniş sırasında tam pistin üzerindeydi." },
      { k: "cvr", t: "Kokpit kaydı (özet)", l: [["", "Ekip yaklaşmada fırtına hücresini konuşur; inişe devam edilir."], ["", "Son yüz feet'te yağmur yoğunlaşır, görüş aniden düşer."], ["", "Uçak teker koyar; ekip frenlere ve ters itkiye yüklenir."], ["", "Uçak pistin sonunu geçer."]] },
      { k: "enkaz", t: "Uçak incelemesi", x: "Uçak pistin sonunu yaklaşık 80 knot hızla geçti ve pistin ötesindeki dere yatağına düştü; gövde parçalandı ve yangın çıktı. Tahliye kaydıraklarından bazıları açılmadı ya da kullanılamadı." },
      { k: "belge", t: "Pist sonu güvenlik alanı", x: "Pistin sonu ile dere yatağı arasındaki güvenlik alanı, uluslararası önerilen uzunluğun altındaydı. Uçağı durduracak ek bir zemin ya da sistem yoktu." },
      { k: "tanik", t: "Tahliye", x: "Kabin ekibi, yangın büyümeden uçağı yaklaşık iki dakika içinde boşalttı. Yolcuların bir kısmı kullanılamayan kaydıraklar nedeniyle yüksek kapılardan atladı; bazıları dere yatağının yamacını tırmanıp otoyola ulaştı." }
    ],
    key: [0, 1],
    interview: {
      who: "Kabin görevlisi", intro: "Arka kabinde görevli, tahliyeyi yöneten kabin ekibinden biri.",
      qs: [
        ["Uçak durduğunda ne oldu?", "Kabinde duman ve dışarıda alevler vardı. Kapıları açmaya başladık. Bazı kaydıraklar açılmadı; açılanlara yolcuları yönlendirdik."],
        ["Tahliye ne kadar sürdü?", "Yaklaşık iki dakika. Herkes çıktıktan sonra yangın kabini sardı."],
        ["Yolcular nasıl davrandı?", "Bazıları el bagajlarını almak istedi, buna izin vermedik. Çoğu talimatlara uydu. Bu, hayat kurtardı."],
        ["Kaç kişi yaralandı?", "Birkaç düzine kişi yaralandı, bazıları ağır. Ama 309 kişinin hepsi kurtuldu."]
      ]
    },
    cause: [
      ["Fırtınada inişe devam edilip pistin çok ilerisinde teker konulması", "Islak pistte, arka rüzgârla ve geç kullanılan ters itkiyle kalan mesafe uçağı durdurmaya yetmedi."],
      ["Frenlerin hidrolik arıza nedeniyle çalışmaması", "Frenler çalışıyordu; kalan pist uzunluğu yetersizdi."],
      ["Yıldırımın uçağın elektrik sistemini çökertmesi", "Uçağın sistemleri çalışıyordu."],
      ["Kontrolörün uçağı kapalı bir piste yönlendirmesi", "Pist açıktı ve uygun yönlendirme yapıldı."],
      ["Ters itki sistemlerinden birinin ters yönde açılıp uçağı hızlandırması", "Ters itki geç ve tam güçte olmayan biçimde kullanıldı, ama ters çalışmadı."],
      ["Uçağın azami iniş ağırlığının çok üzerinde olması", "Uçak sınırlar içindeydi."]
    ],
    factors: [
      ["Şiddetli fırtına hücresinin içine iniş yapılması", 1, "Görüş, rüzgâr ve pist koşulları hızla kötüleşti."],
      ["Pistin çok ilerisinde teker konulması", 1, "Kalan pist uzunluğu yetersiz kaldı."],
      ["Ters itkinin geç ve tam güçte olmadan kullanılması", 1, "Yavaşlama gecikti."],
      ["Pist sonu güvenlik alanının kısa olması", 1, "Uçak doğrudan dere yatağına düştü."],
      ["Fren arızası", 0, "Frenler çalışıyordu."],
      ["Yıldırımla elektrik kaybı", 0, "Sistemler çalışıyordu."],
      ["Kontrolör hatası", 0, "Yönlendirme uygundu."],
      ["Aşırı iniş ağırlığı", 0, "Uçak sınırlar içindeydi."]
    ],
    chain: ["Havalimanının üzerinde şiddetli bir fırtına hücresi oluşur", "Ekip fırtınaya rağmen inişe devam eder", "Son metrelerde görüş düşer, rüzgâr arkadan eser", "Uçak pistin çok ilerisinde teker koyar", "Islak pistte uçak durdurulamaz ve dere yatağına düşer", "Ekip uçağı iki dakikada boşaltır; herkes kurtulur"],
    ident: ["Air France 358", "American 1420", "Southwest 1248", "TAM 3054", "Pegasus 2193"],
    reveal: {
      name: "Air France 358 (Toronto)", when: "2 Ağustos 2005 · Toronto Pearson (Kanada)", toll: "Ölü yok · 309 kişinin hepsi kurtuldu",
      chapters: [
        ["Paris'ten Toronto'ya", "2 Ağustos 2005'te Air France 358, Paris Charles de Gaulle'den Toronto'ya yaklaşıyordu. Airbus A340'ta 297 yolcu ve 12 ekip üyesi vardı. Toronto Pearson Havalimanı'nın üzerinde şiddetli bir gök gürültülü fırtına vardı; yıldırım riski nedeniyle yer ekipleri apronu boşaltmıştı. Ekip, fırtınaya rağmen inişe devam etti."],
        ["Pistin Ortası", "Son yüz feet'te yağmur yoğunlaştı, görüş aniden düştü ve rüzgâr arkadan esmeye başladı. Uçak süzülüş yolunun üzerine çıktı ve pistin yaklaşık 1.200 metre ilerisinde teker koydu. Ters itki birkaç saniye geç ve tam güçte olmayan biçimde kullanıldı. Islak pistte kalan mesafe uçağı durdurmaya yetmedi."],
        ["Etobicoke Deresi", "Uçak pistin sonunu yaklaşık 80 knot hızla geçti ve pistin ötesindeki Etobicoke Deresi'nin yatağına düştü; gövde parçalandı ve yangın çıktı. Kabin ekibi, bazı kaydıraklar açılmamasına rağmen uçağı yaklaşık iki dakika içinde boşalttı. Yangın kısa süre sonra kabini sardı. 309 kişinin hepsi kurtuldu; birkaç düzine kişi yaralandı. Basın olayı 'Toronto mucizesi' olarak andı."],
        ["Fırtına Kararları", "Kanada Ulaştırma Güvenliği Kurulu, ekibin fırtına hücresinin içine iniş yapmasını, pistin çok ilerisinde teker koymasını ve ters itkinin geç kullanılmasını kazanın nedenleri olarak belirledi. Kurul, gök gürültülü fırtınalarda iniş için net kurallar konulmasını ve pist sonu güvenlik alanlarının uluslararası önerilere uygun uzunlukta olmasını önerdi."]
      ],
      lesson: "Gök gürültülü fırtınalarda yaklaşma ve iniş kararları için daha net kurallar ve pas geçme kültürü vurgulandı. Pist sonu güvenlik alanlarının uzatılması ve gerektiğinde uçağı durduran ezilebilir beton sistemlerin kurulması gündeme geldi.",
      v: { t: "plane", k: "jet4", label: "Airbus A340-300" },
      swiss: ["Fırtınaya iniş", "Geç teker koyma", "Geç ters itki", "Kısa güvenlik alanı"]
    }
  }
);
