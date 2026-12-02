/* Kara Kutu — Kaza Kırım Masası dosyaları (3/4). Biçim için cases-1.js başlığına bakın. */
(window.KK_CASES = window.KK_CASES || []).push(
  {
    id: 'c09', era: '2000\'ler', title: 'Gecenin İçinde İki Ses', outcome: 'fatal',
    aircraft: 'Bir yolcu uçağı ve bir kargo uçağı', phase: 'Seyir',
    prologue: 'Bir yaz gecesi, büyük bir gölün üzerindeki gökyüzü. Bir yolcu uçağı, okulda başarılı oldukları için ödül olarak tatile gönderilen çocukları taşıyor; çoğu uyumuş. Aynı irtifada, ona dik bir rotada, bir kargo uçağı ilerliyor; kokpitinde iki pilot, arkasında paketler. Yerde, bir kontrol merkezinin loş odasında tek bir kontrolör iki ekranın arasında gidip geliyor; meslektaşı molada, bazı sistemler bakımda. İki uçak birbirine yaklaşırken iki kokpitte aynı anda bir ses konuşmaya başlıyor. Ama bu ses, yerdeki insanla aynı şeyi söylemiyor.',
    clues: [
      { k: 'atc', t: 'Kontrol merkezinin durumu', x: 'Kontrolörün meslektaşı moladaydı. Ana telefon hatları ve kısa vadeli çatışma uyarı sisteminin bir kısmı bakım nedeniyle devre dışıydı. Kontrolör aynı anda başka bir frekansta, geciken bir uçağın yaklaşmasıyla uğraşıyordu.' },
      { k: 'cvr', t: 'Yolcu uçağının kokpit kaydı (özet)', l: [['KONTROLÖR', 'Acele alçalmalarını ve kesişen trafik olduğunu söyler.'], ['TCAS', '"CLIMB, CLIMB" (Tırman!)'], ['YARDIMCI PİLOT', 'Sistemin tırman dediğini hatırlatır.'], ['', 'Ekip kısa bir tartışmanın ardından kontrolöre uyar ve alçalmayı sürdürür.'], ['KONTROLÖR', 'Alçalma talimatını tekrarlar ve trafiği yanlış yönde tarif eder.']] },
      { k: 'radar', t: 'Kargo uçağının kaydı', x: 'Kargo uçağının çarpışma önleme sistemi "alçal" dedi. Ekip tavsiyeye hemen uydu ve bunu kontrolöre bildirmeye çalıştı; kontrolör o sırada diğer uçakla konuşuyordu.' },
      { k: 'belge', t: 'Eğitim belgeleri', x: 'Yolcu uçağı ekibinin ülkesindeki bazı eğitim materyalleri, çarpışma önleme sistemi ile kontrolör çeliştiğinde kontrolöre öncelik verilebileceğini ima ediyordu. Uluslararası kurallar ise bu konuda yeterince net değildi.' },
      { k: 'hava', t: 'Meteoroloji ve sistemler', x: 'Gece açık ve sakin. İki uçağın transponderı ve irtifa bildirimleri doğru çalışıyor; iki uçağın da çarpışma önleme sistemi uyarı verdi.' }
    ],
    key: [1, 2],
    cause: [
      ['Ekibin TCAS\'ın "tırman" komutu yerine kontrolörün "alçal" talimatına uyması', 'İki TCAS koordineli tavsiye verdi; biri uyulsa çarpışma olmazdı. Yolcu uçağı kontrolöre uydu.'],
      ['Kargo uçağı ekibinin TCAS komutuna uymayıp kontrolörü de dinlemeden alçalması', 'Kargo uçağı TCAS\'a uydu; TCAS ona alçalmasını söylemişti.'],
      ['Uçaklardan birinin TCAS sisteminin arızalanıp hiç uyarı vermemesi', 'İki uçağın TCAS\'ı da çalıştı ve zıt yönlü tavsiyeler verdi.'],
      ['Kontrolörün alçalma talimatını yanlışlıkla diğer uçağa vermesi', 'Kontrolör doğru uçakla konuşuyordu; ancak talimatı geç geldi ve TCAS\'ın tersiydi.']
    ],
    factors: [
      ['Gece vardiyasında tek kontrolör ve bakımdaki sistemler', 1, 'Kontrolör iki frekansı tek başına yönetiyordu ve uyarı sistemlerinin bir kısmı kapalıydı.'],
      ['TCAS ile kontrolör çeliştiğinde ne yapılacağına dair belirsizlik', 1, 'Kurallar ve eğitim materyalleri bu konuda net değildi.'],
      ['Kontrolörün çatışmayı geç fark etmesi', 1, 'Talimat çarpışmaya bir dakikadan az kala geldi.'],
      ['Yolcu uçağının yanlış altimetre ayarıyla uçması', 0, 'İki uçağın irtifa bilgisi doğruydu.'],
      ['Kargo uçağının transponderinin kapalı olması', 0, 'Transponderler açıktı; TCAS\'ın çalışabilmesi de bu yüzdendi.'],
      ['Kötü hava ve türbülans', 0, 'Gece açıktı.']
    ],
    chain: ['Gece tek kontrolör iki sektörü izler', 'İki uçak aynı irtifada kesişen rotalara girer', 'Kontrolör çatışmayı geç fark eder', 'Kontrolör yolcu uçağına "alçal" der', 'TCAS yolcu uçağına "tırman" der, ekip kontrolöre uyar', 'İki uçak birlikte alçalır ve çarpışır'],
    ident: ['Überlingen çarpışması', 'Charkhi Dadri çarpışması', 'Gol 1907', 'Zagreb çarpışması'],
    reveal: {
      name: 'Überlingen Havada Çarpışması: Bashkirian 2937 ve DHL 611', when: '1 Temmuz 2002 · Überlingen, Almanya', toll: '71 ölü · kurtulan yok',
      chapters: [
        ['Okul Gezisi', '1 Temmuz 2002 gecesi Bashkirian Airlines\'ın Tu-154\'ü, Rusya\'nın Başkurdistan bölgesinden okul başarılarıyla ödüllendirilmiş çocukları İspanya\'ya tatile götürüyordu; yolcuların büyük çoğunluğu çocuktu. Aynı saatlerde DHL\'in bir Boeing 757 kargo uçağı Bergamo\'dan Brüksel\'e gidiyordu. İki uçak, Almanya-İsviçre sınırındaki Konstanz Gölü üzerinde aynı irtifada birbirine yaklaşıyordu.'],
        ['Tek Kontrolör', 'Bölgeyi İsviçreli Skyguide şirketi kontrol ediyordu. O gece Zürih\'teki merkezde iki kontrolörden biri moladaydı; Peter Nielsen iki ekranı ve iki frekansı tek başına izliyordu. Telefon hatları ve çatışma uyarı sisteminin bir kısmı bakımdaydı. Nielsen, gecikmeli gelen başka bir uçakla uğraşırken iki uçağın aynı irtifada kesiştiğini geç fark etti.'],
        ['İki Ses', 'Çarpışmaya bir dakikadan az kala Nielsen Tu-154\'e alçalmasını söyledi. Saniyeler sonra Tu-154\'ün TCAS\'ı "tırman", DHL\'in TCAS\'ı "alçal" dedi. Rus ekip kısa bir tartışmanın ardından kontrolöre uydu. Nielsen, TCAS\'tan habersiz, talimatını tekrarladı ve trafiği yanlış yönde tarif etti. İki uçak birlikte alçaldı ve yaklaşık 35.000 feet\'te çarpıştı. 71 kişinin hepsi hayatını kaybetti.'],
        ['Sonrası', 'Soruşturma, sorumluluğun tek bir kişiye yüklenemeyeceğini; kurumsal eksiklerin, belirsiz kuralların ve talihsiz bir zamanlamanın birleştiğini gösterdi. Trajedi burada da bitmedi: 2004\'te, karısını ve iki çocuğunu kazada kaybeden Vitaly Kaloyev, kontrolör Peter Nielsen\'i evinin önünde öldürdü.']
      ],
      lesson: 'ICAO kuralları netleşti: TCAS çözüm tavsiyesi ile kontrolör talimatı çeliştiğinde her zaman TCAS\'a uyulur. TCAS\'ın verdiği tavsiyeyi kontrolörlere iletebilmesi için geliştirmeler yapıldı; gece tek kişilik vardiyalar sorgulandı.',
      v: { t: 'dia', n: 'tcas' },
      swiss: ['Tek kontrolör, bakımda sistemler', 'Belirsiz kural: TCAS mı kontrolör mü?', 'Geç gelen talimat', 'Kontrolöre uyma kararı']
    }
  },
  {
    id: 'c10', era: '1970\'ler', title: 'Bir Ampul', outcome: 'fatal',
    aircraft: 'Üç motorlu, yeni geniş gövdeli yolcu uçağı', phase: 'Yaklaşma',
    prologue: 'Yılbaşından önceki son günler. Yepyeni, geniş gövdeli bir jet; kabin tatile giden ailelerle dolu. Gece, sıcak bir şehre yaklaşıyorlar. İniş takımları indiriliyor ama kokpitteki küçük yeşil lambalardan biri yanmıyor: burun takımı indi mi, inmedi mi? Ekip yaklaşmayı kesiyor ve karanlık, uçsuz bucaksız bir bataklığın üzerinde turlamaya başlıyor. Üç deneyimli insan, küçük bir ampulün başına toplanıyor. Aşağıda tek bir ışık yok. Kimse fark etmiyor ama uçak, çok yavaş, alçalmaya başladı.',
    clues: [
      { k: 'cvr', t: 'Kokpit ses kaydı', l: [['', 'Ekip lambanın yuvasıyla uğraşıyor; ampul sıkışmış.'], ['', 'Bir ara kokpitte kısa bir irtifa uyarı sesi duyulur; kimse tepki vermez.'], ['YARDIMCI PİLOT', 'İrtifaya bir şey yaptık.'], ['KAPTAN', 'Ne?'], ['YARDIMCI PİLOT', 'Hâlâ iki bindeyiz, değil mi?'], ['KAPTAN', 'Hey, ne oluyor burada?']] },
      { k: 'fdr', t: 'İrtifa ve kumanda verisi', x: 'Uçak dakikalarca, neredeyse fark edilmeyecek kadar yavaş alçalıyor. Alçalma başlamadan hemen önce kumanda koluna kısa ve hafif bir kuvvet uygulanmış. Otopilot bağlı kalıyor, ama irtifa tutma modu kapanmış.', v: { t: 'fdr', series: [{ n: 'İrtifa', c: 'cyan', p: [[0, .62], [.3, .62], [.38, .6], [.6, .45], [.8, .28], [.95, .08], [1, 0]] }, { n: 'Kumanda kuvveti', c: 'amber', p: [[0, .5], [.33, .5], [.34, .58], [.35, .5], [1, .5]] }], marks: [[.34, 'Kısa kuvvet']] } },
      { k: 'belge', t: 'Kokpit görev dağılımı', x: 'Uçuş mühendisi lambayı kontrol etmek için kokpitin altındaki gözlem bölmesine indi. İki pilot da lambanın yuvasıyla uğraşıyordu. Uçağı izlemekle açıkça görevlendirilmiş kimse yoktu.' },
      { k: 'atc', t: 'Radar kaydı', x: 'Yaklaşma kontrolörü radarda uçağın irtifasının azaldığını gördü ve "Orada işler nasıl gidiyor?" diye sordu. Ekip sorun olmadığını düşünerek yeniden yaklaşma için dönüş istedi. Kontrolör daha fazlasını sormadı.' },
      { k: 'enkaz', t: 'Enkaz incelemesi', x: 'Burun iniş takımının aslında inmiş ve kilitlenmiş olduğu anlaşıldı. Arızalı olan yalnızca gösterge lambasının ampulüydü. Altimetreler ve otopilot sisteminde arıza bulunmadı.' }
    ],
    key: [1, 0],
    cause: [
      ['Lambaya odaklanan ekibin, fark edilmeden kapanan irtifa tutma modunu kaçırması', 'Otopilot arızalı değildi; irtifa tutma modu bir dokunuşla kapandı ve kimse uçağı izlemiyordu.'],
      ['Otopilotun bir arıza nedeniyle irtifa tutmayı bırakıp uçağı kendi kendine alçaltması', 'Otopilotta arıza bulunmadı; mod kumandaya uygulanan hafif bir kuvvetle kapandı.'],
      ['Altimetrenin yanlış ayarlanması nedeniyle ekibin irtifayı yanlış okuması', 'Altimetreler doğru çalışıyordu; sorun, ekibin onlara bakmamasıydı.'],
      ['Burun iniş takımının arızalanıp uçağın gövde üzerine inmeye çalışması', 'İniş takımı inmiş ve kilitlenmişti; arızalı olan yalnızca ampuldü.']
    ],
    factors: [
      ['Kimin uçağı uçurduğunun belirsizleşmesi', 1, 'Üç kişi de lambayla meşguldü.'],
      ['İrtifa uyarısının duyulmaması ya da önemsenmemesi', 1, 'Kısa uyarı sesi mühendisin bölümünde çaldı ve kimse tepki vermedi.'],
      ['Karanlık bataklık üzerinde görsel referansın olmaması', 1, 'Aşağıda ışık yoktu; alçalış gözle fark edilemezdi.'],
      ['Kontrolörün uçağa yanlış irtifa vermesi', 0, 'Uçağa 2.000 feet verilmişti; uçak bu irtifadan fark edilmeden ayrıldı.'],
      ['Motorlardan birinin durması', 0, 'Üç motor da sonuna kadar çalıştı.'],
      ['Kötü hava', 0, 'Gece açıktı.']
    ],
    chain: ['Burun takımı lambası yanmaz', 'Uçak 2.000 feet\'te otopilota bağlanır', 'Mühendis gözlem bölmesine iner, pilotlar ampulle uğraşır', 'Hafif bir dokunuşla irtifa tutma modu kapanır', 'Kontrolör durumu sorar, ekip sorun görmez', 'Uçak bataklığa düşer'],
    ident: ['Eastern Air Lines 401', 'United 173', 'Eastern 212', 'Northwest 255'],
    reveal: {
      name: 'Eastern Air Lines 401', when: '29 Aralık 1972 · Everglades, Florida (ABD)', toll: '101 ölü · 75 kurtulan',
      chapters: [
        ['Yeni Jet', '29 Aralık 1972 gecesi Eastern Air Lines 401, New York\'tan Miami\'ye uçuyordu. Lockheed L-1011 TriStar, birkaç aylık yepyeni bir uçaktı. Kokpitte deneyimli üç kişi vardı: kaptan Robert Loft, yardımcı pilot Albert Stockstill ve uçuş mühendisi Donald Repo. Uçakta 163 yolcu ve 13 ekip üyesi vardı.'],
        ['Yeşil Işık', 'Miami\'ye yaklaşırken iniş takımı indirildi, ama burun takımının yeşil lambası yanmadı. Ekip yaklaşmayı kesti; kontrolör onları batıya, Everglades bataklığının üzerine, 2.000 feet\'te beklemeye gönderdi. Otopilot bağlandı. Ampul yuvasında sıkıştı; Repo, takımı gözle kontrol etmek için kokpitin altındaki gözlem bölmesine indi. Bir ara birinin kumandaya yaslanması, otopilotun irtifa tutma modunu sessizce kapattı.'],
        ['Sessiz Alçalış', 'Uçak neredeyse hissedilmeyecek kadar yavaş alçalmaya başladı. Kısa bir irtifa uyarısı çaldı; kimse duymadı. Radar ekranında irtifanın 900 feet\'e indiğini gören kontrolör "Orada işler nasıl gidiyor?" diye sordu; ekip her şeyin yolunda olduğunu sanarak dönüş istedi. Birkaç saniye sonra Stockstill fark etti: "İrtifaya bir şey yaptık." Loft: "Ne?" Stockstill: "Hâlâ iki bindeyiz, değil mi?" Loft: "Hey, ne oluyor burada?" Uçak karanlık bataklığa çarptı.'],
        ['Bataklıktaki Kurtarıcı', 'Yakınlarda hava botuyla avlanan Robert "Bud" Marquis, ışıkları ve sesi fark edip enkaza ilk ulaşan kişi oldu ve kurtarma helikopterlerine yol gösterdi. Yumuşak bataklık darbenin bir kısmını emdi; 75 kişi kurtuldu, 101 kişi hayatını kaybetti. Burun takımının aslında inip kilitlendiği anlaşıldı. Arızalı olan, yanmış bir ampuldü.']
      ],
      lesson: 'Kokpitte her an birinin yalnızca uçağı uçurmakla görevli olması kuralı yerleşti; Ekip Kaynak Yönetimi (CRM) eğitimlerine giden yolun taşlarından biri oldu. İrtifa uyarılarının daha belirgin olması istendi.',
      v: { t: 'big', val: '1 ampul', lbl: 'ARIZALI OLAN TEK PARÇA', sub: 'İniş takımı aslında inmiş ve kilitlenmişti', color: 'amber' },
      swiss: ['Belirsiz görev dağılımı', 'Fark edilmeyen otopilot modu', 'Karanlık: görsel ipucu yok', 'Dikkatin tek bir lambaya kilitlenmesi']
    }
  },
  {
    id: 'c11', era: '2000\'ler', title: 'Hayalet Uçak', outcome: 'fatal',
    aircraft: 'Çift motorlu dar gövdeli yolcu uçağı', phase: 'Tırmanış ve seyir',
    prologue: 'Bir yaz sabahı, Akdeniz\'deki bir adadan tatilcileri taşıyan bir jet kalkıyor. Gece bakımda teknisyenler bir kapı sızıntısını incelemiş, kabin basıncını test etmiş. Uçak tırmanırken kokpitte kesik kesik bir korna çalıyor. Pilotlar birbirine bakıyor: bu korna normalde yerde, uçak kalkışa yanlış ayarlandığında çalar. Havadayken ne anlama geliyor olabilir? Kaptan şirketin teknik ekibini arıyor. Konuşma uzuyor. Sesler yavaşlıyor. Bir süre sonra telsiz susuyor ve uçak, kimsenin elinde olmadan, gökyüzünde daireler çizmeye başlıyor.',
    clues: [
      { k: 'bakim', t: 'Bakım kartı', x: 'Gece yapılan basınç testinden sonra basınçlandırma mod seçicisi "AUTO" yerine "MAN" konumunda bırakılmış. Kalkış öncesi kontrollerde de fark edilmemiş.' },
      { k: 'atc', t: 'Şirketle telsiz görüşmesi', x: 'Kaptan, şirketin teknik ekibiyle bir uyarı kornası ve soğutma fanı ışıkları hakkında konuşuyor. Cevapları giderek yavaşlıyor ve tutarsızlaşıyor; bir süre sonra telsiz tamamen susuyor.' },
      { k: 'radar', t: 'Önleme uçaklarının raporu', x: 'Savaş uçakları yolcu uçağının yanına geldi: kaptan koltuğu boş, yardımcı pilot koltuğunda hareketsiz biri, kabinde sarkan oksijen maskeleri. Kapı zorlanmamış, kokpitte yabancı biri yok.' },
      { k: 'fdr', t: 'Kabin ve uçak irtifası', x: 'Uçak tırmandıkça kabin irtifası da onunla birlikte, sarsıntısız ve kesintisiz yükseliyor. Ani bir basınç düşüşü yok. Uçak saatlerce otopilotla bekleme paterninde dönüyor.', v: { t: 'fdr', series: [{ n: 'Uçak irtifası', c: 'cyan', p: [[0, 0], [.25, .85], [.92, .85], [1, 0]] }, { n: 'Kabin irtifası', c: 'red', p: [[0, 0], [.27, .8], [.92, .8], [1, 0]] }], marks: [[.12, 'Uyarı kornası'], [.92, 'Yakıt biter']] } },
      { k: 'belge', t: 'Uyarı sistemi notu', x: 'Bu uçak tipinde kabin basınç uyarısı, yerde kalkış ayarı yanlışken çalan uyarıyla aynı kesik kesik korna sesini kullanıyor. Pilotlar korna çaldığında genellikle kalkış ayarını düşünüyor.' },
      { k: 'tanik', t: 'Kabin ekibi kayıtları', x: 'Kabin görevlilerinden biri ticari pilot lisansına sahipti. Son dakikalarda taşınabilir oksijen kullanarak kokpite girdiği ve uçağı kurtarmaya çalıştığı düşünülüyor.' }
    ],
    key: [0, 3],
    cause: [
      ['Kabinin hiç basınçlanmaması ve ekibin fark etmeden hipoksiye girmesi', 'Kabin uçakla birlikte yükseldi; ekip oksijen eksikliğiyle yavaş yavaş bilincini kaybetti.'],
      ['Uçuşta bir kapı contasının yırtılmasıyla ani dekompresyon yaşanması', 'Ani bir basınç düşüşü olmadı; kabin baştan beri basınçlanmamıştı.'],
      ['Kokpit oksijen sisteminin arızalanıp pilotların maske kullanamaması', 'Pilotlar maske takmadı, çünkü sorunun basınç olduğunu hiç anlamadılar.'],
      ['Klima sisteminden kabine zehirli gaz sızıp ekibin zehirlenmesi', 'Belirtiler, yükseklikle artan oksijen eksikliğine uyuyordu; zehirlenme bulgusu yoktu.']
    ],
    factors: [
      ['Kalkış öncesi kontrolde seçicinin fark edilmemesi', 1, 'Üç ayrı kontrol listesi adımında gözden kaçtı.'],
      ['Basınç uyarısının başka bir uyarıyla aynı sesi kullanması', 1, 'Ekip korna sesini kalkış ayarı uyarısı sandı.'],
      ['Hipoksinin kişinin kendi durumunu fark etmesini engellemesi', 1, 'Oksijen eksikliği önce muhakemeyi bozar; kişi bir şeylerin ters gittiğini anlayamaz.'],
      ['Uçağın kaçırılmış olması', 0, 'Önleme pilotları kokpitte kaçırıcı değil, hareketsiz bir pilot gördü.'],
      ['Otopilotun uçağı yanlış rotaya götürmesi', 0, 'Otopilot uçağı programlanan bekleme paterninde tuttu.'],
      ['Uçağın eksik yakıtla kalkması', 0, 'Yakıt planlanan uçuş için yeterliydi; uçak saatlerce turladığı için bitti.']
    ],
    chain: ['Bakımda basınç seçicisi manuel konumda unutulur', 'Kalkış öncesi kontrolde fark edilmez', 'Tırmanışta uyarı kornası çalar, yanlış yorumlanır', 'Ekip teknik ekiple konuşurken bilincini kaybeder', 'Uçak otopilotta saatlerce tur atar', 'Yakıt biter, uçak tepelere düşer'],
    ident: ['Helios Airways 522', 'Payne Stewart\'ın Learjet\'i', 'West Caribbean 708', 'Germanwings 9525'],
    reveal: {
      name: 'Helios Airways 522: "Hayalet Uçak"', when: '14 Ağustos 2005 · Grammatiko, Yunanistan', toll: '121 ölü · kurtulan yok',
      chapters: [
        ['Gece Testi', '14 Ağustos 2005 sabahı Helios Airways\'in Boeing 737\'si Larnaka\'dan Atina üzerinden Prag\'a gidecekti; uçakta 115 yolcu ve 6 ekip üyesi vardı. Gece, arka kapıdaki bir sızıntı şikâyeti üzerine teknisyenler kabin basıncını test etmiş ve basınçlandırma seçicisini "manuel" konumuna almıştı. Test bitti, seçici "otomatik"e geri alınmadı. Sabah kokpit kontrollerinde de kimse fark etmedi.'],
        ['Korna', 'Uçak tırmanırken kabin basınçlanmıyordu. Bir süre sonra kesik kesik bir korna çaldı. 737\'de aynı korna, yerde kalkış ayarı yanlışken de çalıyordu; pilotlar bunun bir arıza olduğunu düşündü. Kaptan, şirketin teknik ekibiyle soğutma fanı ışıkları hakkında konuşmaya başladı. Konuşma uzadıkça cevapları yavaşladı, sonra telsiz sustu. Uçak otopilotla tırmanmaya, sonra Atina yakınlarında bekleme paterninde dönmeye devam etti.'],
        ['Hayalet Uçak', 'Telsize cevap vermeyen uçağın yanına iki Yunan F-16\'sı geldi. Pilotlar kaptan koltuğunun boş olduğunu, yardımcı pilotun hareketsiz olduğunu ve kabinde oksijen maskelerinin sarktığını gördü. Bir süre sonra kokpite biri girdi: ticari pilot lisansı olan kabin görevlisi Andreas Prodromou, taşınabilir oksijenle bilinçli kalmıştı ve uçağı kurtarmaya çalışıyordu. O sırada motorlar yakıtsızlıktan duruyordu.'],
        ['Grammatiko', 'Uçak Atina\'nın kuzeyindeki Grammatiko yakınlarında tepelere düştü; 121 kişinin hepsi hayatını kaybetti. Soruşturma, bakım, kontrol listeleri, uyarı tasarımı ve eğitimdeki küçük boşlukların aynı sabah, aynı uçakta hizalandığını ortaya koydu. Hipoksinin en sinsi yanı göz önündeydi: oksijensiz kalan beyin, bir şeylerin ters gittiğini anlama yeteneğini ilk önce kaybeder.']
      ],
      lesson: 'Kabin basınç uyarısının diğer uyarılardan kolayca ayırt edilebilmesi için değişiklikler yapıldı. Kalkış öncesi basınçlandırma ayarının teyidi ve hipoksi belirtilerini tanıma eğitimleri güçlendirildi.',
      v: { t: 'big', val: '≈ 34.000 ft', lbl: 'BASINÇLANMAMIŞ KABİN', sub: 'Bu irtifada oksijensiz bilinçli kalma süresi bir dakikanın altındadır', color: 'red' },
      swiss: ['Bakımda unutulan seçici', 'Kontrol listesinde gözden kaçma', 'Aynı sesi kullanan uyarılar', 'Hipoksinin sinsi belirtileri']
    }
  },
  {
    id: 'c12', era: '1980\'ler', title: 'Kumandasız Mısır Tarlası', outcome: 'fatal',
    aircraft: 'Üç motorlu geniş gövdeli yolcu uçağı', phase: 'Seyir',
    prologue: 'Bir yaz öğleden sonrası, ülkenin ortasındaki uçsuz bucaksız tarlaların üzerinde. Üç motorlu bir jet 37.000 feet\'te sakin sakin seyrediyor; kabin hostesleri ikram dağıtıyor. Kuyruktan bir patlama sesi geliyor, uçak sarsılıyor ve kuyruk motoru susuyor. Bu, kötü ama yönetilebilir bir durum: iki motorla uçmak mümkün. Sonra kokpitteki iki pilot, korkunç bir şeyin farkına varıyor. Lövyeyi çeviriyorlar, pedallara basıyorlar. Hiçbir şey olmuyor. Uçak kendi kendine sağa dönüyor ve bir yükselip bir alçalıyor.',
    clues: [
      { k: 'enkaz', t: 'Motor parçaları', x: 'Kuyruk motorunun fan diski parçalanmış. Disk aylar sonra bir mısır tarlasında bulundu; kırık yüzeyinde, titanyumun üretimi sırasında oluşmuş küçük bir kusurdan başlayan bir yorgunluk çatlağı vardı. Motorda yangın izi yok.' },
      { k: 'belge', t: 'Hidrolik şeması', x: 'Uçağın üç bağımsız hidrolik sistemi var. Ancak üç sistemin hatları da kuyrukta, motorun hemen yakınındaki aynı bölgeden geçiyor. Hatlarda sıvı kaybını sınırlayacak bir valf yok.' },
      { k: 'bakim', t: 'Muayene kayıtları', x: 'Disk bir yıl kadar önce, çatlakları ortaya çıkaran boyalı sıvıyla muayene edilmişti. Kurul, çatlağın o sırada da var olduğunu ve fark edilmesi gerektiğini belirledi.' },
      { k: 'tanik', t: 'Kabindeki yardım', x: 'Yolcular arasında bulunan izinli bir eğitim pilotu kokpite gelip gaz kollarını yönetmeyi üstlendi. Pilotlar uçağı yalnızca sol ve sağ motorun gücünü değiştirerek döndürmeye ve dalgalanmayı sönümlemeye çalıştı.' },
      { k: 'fdr', t: 'Uçuş verisi', x: 'Hidrolik basınçlar birkaç dakika içinde sıfırlanıyor. Uçak sağa dönme eğiliminde ve burnu düzenli aralıklarla inip kalkıyor.', v: { t: 'fdr', series: [{ n: 'İrtifa', c: 'cyan', p: [[0, .9], [.1, .9], [.2, .72], [.3, .8], [.4, .6], [.5, .66], [.6, .46], [.7, .5], [.8, .3], [.9, .24], [1, 0]] }, { n: 'Hidrolik basınç', c: 'magenta', p: [[0, .8], [.1, .8], [.15, .02], [1, .02]] }], marks: [[.1, 'Patlama'], [1, 'İniş']] } }
    ],
    key: [0, 1],
    cause: [
      ['Kusurlu fan diskinin parçalanıp şarapnelin üç hidrolik hattı birden kesmesi', 'Fırlayan parçalar, üç sistemin de geçtiği tek bölgeyi deldi; sıvı boşaldı.'],
      ['Kuyruk motorundaki yangının hidrolik sıvısını tutuşturup sistemleri yakması', 'Motorda yangın izi yoktu; şarapnel hatları kesti.'],
      ['Kuyruk motorunun bakımda yanlış monte edilip uçuşta yerinden kopması ve hatları koparması', 'Motor yerindeydi; parçalanan, motorun içindeki fan diskiydi.'],
      ['Hidrolik pompalarının aynı anda arızalanıp basıncı kaybetmesi', 'Pompalar çalışıyordu; hatlar kesildiği için sıvı dışarı boşaldı.']
    ],
    factors: [
      ['Titanyumdaki kusurun muayenede fark edilmemesi', 1, 'Çatlak bir önceki muayenede de vardı.'],
      ['Üç hidrolik hattın da kuyrukta aynı bölgeden geçmesi', 1, 'Bağımsız sistemler, tek bir hasara karşı korumasızdı.'],
      ['Hidrolik sıvı kaybını sınırlayan valflerin olmaması', 1, 'Sıvı, kesilen hatlardan tamamen boşaldı.'],
      ['Pilotların hidrolik sistemleri yanlışlıkla kapatması', 0, 'Pilotlar sistemlere dokunmadı; sıvı kesilen hatlardan aktı.'],
      ['Ekibin yakıt boşaltmayı unutması', 0, 'Ekip ağırlığı azaltmak için yakıt boşalttı.'],
      ['Kötü hava nedeniyle havalimanının görülmemesi', 0, 'Hava açıktı; sorun hızı ve alçalmayı kontrol edememekti.']
    ],
    chain: ['Titanyumda üretim sırasında bir kusur oluşur', 'Muayenede çatlak fark edilmez', 'Seyirde disk parçalanır, üç hidrolik hat kesilir', 'İzinli bir eğitim pilotu gaz kollarını devralır', 'Uçak yalnızca motorlarla havalimanına yönlendirilir', 'Uçak pistte parçalanır, yolcuların çoğu kurtulur'],
    ident: ['United Airlines 232', 'Japan Airlines 123', 'DHL Bağdat olayı', 'Delta 1288'],
    reveal: {
      name: 'United Airlines 232', when: '19 Temmuz 1989 · Sioux City, Iowa (ABD)', toll: '112 ölü · 184 kurtulan',
      chapters: [
        ['Seyir', '19 Temmuz 1989, Denver\'dan Chicago\'ya giden United 232\'de 285 yolcu ve 11 ekip üyesi vardı. DC-10 37.000 feet\'te seyrediyordu. Kaptan Al Haynes, yardımcı pilot William Records ve uçuş mühendisi Dudley Dvorak kokpitteydi. Yolcular arasında United\'ın DC-10 eğitim pilotlarından Denny Fitch de vardı.'],
        ['Patlama', 'Öğleden sonra kuyruktan bir patlama sesi geldi ve kuyruk motoru durdu. Fan diski, yıllar önce üretilirken titanyumda oluşmuş küçük bir kusurdan başlayan çatlakla parçalanmıştı. Fırlayan parçalar, üç bağımsız hidrolik sistemin hepsinin geçtiği bölgeyi delip geçti. Birkaç dakika içinde hidrolik sıvısı tamamen boşaldı. Uçak sağa dönüyor, kumandalar hiçbir şey yapmıyordu.'],
        ['Dört Pilot', 'Fitch kokpite geldi ve gaz kollarının başına geçti. Sol ve sağ motorun gücünü farklı ayarlayarak uçağı döndürmeye, burnun inip kalkmasını sönümlemeye çalıştılar. Kontrolör Kevin Bachman onları Sioux City\'ye yönlendirdi. Herhangi bir piste inebileceklerini söylediğinde Haynes, "Bir piste inmemizi istiyorsun, öyle mi?" diye espri yaptı. Kokpitteki sakinlik, kayıtları dinleyen herkesi şaşırtacaktı.'],
        ['Sioux City', 'Uçak patlamadan yaklaşık 44 dakika sonra piste ulaştı, ama çok hızlı alçalıyordu. Sağ kanat yere değdi, uçak takla atarak parçalandı ve alev aldı. 112 kişi hayatını kaybetti; 184 kişi kurtuldu. Ulusal Muhafız birliğinin o gün havalimanında görevde olması ve hastanelerin hazır beklemesi pek çok hayatı kurtardı. Simülatörde aynı senaryoyu deneyen pilotlar uçağı piste kadar getirmeyi bile çoğunlukla başaramadı.']
      ],
      lesson: 'Titanyum disk üretimi ve muayenesi için yeni yöntemler getirildi; DC-10\'lara hidrolik sıvı kaybını sınırlayan valfler eklendi. Kaptan Al Haynes, ekipteki herkesin fikrini almanın, yani Ekip Kaynak Yönetiminin hayat kurtardığını yıllarca anlattı.',
      v: { t: 'dia', n: 'hydraulics' },
      swiss: ['Gözden kaçan üretim kusuru', 'Muayenede görülmeyen çatlak', 'Üç hattın aynı bölgeden geçmesi', 'Sıvı kaybını durduracak valf yok']
    }
  }
);
