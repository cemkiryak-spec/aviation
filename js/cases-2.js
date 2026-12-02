/* Kara Kutu — Kaza Kırım Masası dosyaları (2/4). Biçim için cases-1.js başlığına bakın. */
(window.KK_CASES = window.KK_CASES || []).push(
  {
    id: 'c05', era: '1980\'ler', title: 'Dört Motorun Sessizliği', outcome: 'survived',
    aircraft: 'Dört motorlu geniş gövdeli "jumbo" jet', phase: 'Seyir',
    prologue: 'Gece, Hint Okyanusu\'nun üzerinde, yıldızlı ve sakin bir gökyüzü. Uzun bir yolculuğun bir ayağını uçan dev bir jet, 37.000 feet\'te ilerliyor. Hava radarı tertemiz. Kaptan kısa bir süre için kokpitten çıkmışken çağrılıyor: ön camlarda mavi ve beyaz kıvılcımlar dans ediyor. Kabine ince bir duman, burnu yakan bir koku yayılıyor. Pencere kenarındaki yolcular motorların içinin parladığını görüyor. Sonra kokpitte bir ses yükseliyor: motorlardan biri durdu. Bir dakika sonra bir diğeri. Sonra hepsi.',
    clues: [
      { k: 'tanik', t: 'Yolcu ifadeleri', x: 'Yolcular motorların ön tarafında ışıklı halkalar ve kanatların üzerinde gezinen parıltılar gördü. Kabinde ince bir duman tabakası ve kükürde benzeyen bir koku vardı.' },
      { k: 'cvr', t: 'Kaptanın kabin anonsu', l: [['KAPTAN (anons)', 'Bayanlar baylar, kaptanınız konuşuyor. Küçük bir sorunumuz var: dört motorun dördü de durdu.'], ['KAPTAN (anons)', 'Onları yeniden çalıştırmak için elimizden geleni yapıyoruz. Umarım çok endişelenmiyorsunuzdur.']] },
      { k: 'hava', t: 'Meteoroloji', x: 'Bölge için fırtına bildirimi yok; kokpitteki hava radarı temiz. Uydu kayıtları o akşam rotanın rüzgâr üstü tarafında çok yükseğe çıkan bir bulut sütunu gösteriyor. O saatte bu görüntülere bakan kimse yoktu.' },
      { k: 'fdr', t: 'Motor ve irtifa verisi', x: 'Dört motorun itkisi birkaç dakika içinde sıfırlanıyor. Uçak uzun bir süzülüşle binlerce metre alçalıyor; çok daha alçakta motorlar birer birer yeniden çalışıyor. Bu arada kabin basıncı düşüyor ve oksijen maskeleri iniyor.', v: { t: 'fdr', series: [{ n: 'Motor itkisi', c: 'amber', p: [[0, .85], [.2, .85], [.26, .02], [.6, .02], [.66, .55], [1, .6]] }, { n: 'İrtifa', c: 'cyan', p: [[0, .9], [.26, .9], [.62, .38], [1, .4]] }], marks: [[.24, 'Motorlar durur'], [.63, 'Yeniden çalışır']] } },
      { k: 'enkaz', t: 'Uçak ve motor incelemesi', x: 'Motorların sıcak bölümlerinde erimiş ve camlaşmış, ince bir toz tabakası bulundu. Kokpit camları kumlanmış gibi matlaşmıştı. Yakıtta su ya da kirlilik yoktu.' }
    ],
    key: [4, 2],
    cause: [
      ['Radarda görünmeyen bir kül bulutunun motorların sıcak bölümünde erimesi', 'Motorlarda camlaşmış toz bulundu; külden çıkınca motorlar yeniden çalıştı.'],
      ['Yoğun buz kristallerinin dört motorun girişinde birikip alevi söndürmesi', 'Ortamda fırtına yoktu; motorlarda buz değil, camlaşmış toz vardı.'],
      ['Yakıta karışan suyun dört motoru aynı anda durdurması', 'Yakıt temizdi. Ortak sebep yakıt olsaydı motorlar alçalınca da çalışmazdı.'],
      ['Elektriksel bir arızanın motorların yakıt kontrolünü kesmesi', 'Bu kuşağın motorları mekanik kumandalıydı; kabin camlarındaki kıvılcımlar elektrik arızası değil, doğal bir parıltıydı.']
    ],
    factors: [
      ['Kül bulutlarının hava radarında görünmemesi', 1, 'Kuru kül, radarın gördüğü su damlacıklarını içermez.'],
      ['Volkanik kül için bir uyarı ve raporlama sisteminin olmaması', 1, 'O dönemde kül bulutlarını izleyip pilotlara bildiren bir düzen yoktu.'],
      ['Gece uçuşu nedeniyle bulutun gözle seçilememesi', 1, 'Karanlıkta kül bulutu sıradan bir pus gibi görünmezdi bile.'],
      ['Ekibin motorları yeniden çalıştırma prosedürünü bilmemesi', 0, 'Ekip prosedürü defalarca uyguladı; motorlar külden çıkınca çalıştı.'],
      ['Kabin basıncının kaybedilmesinin motorları durdurması', 0, 'Basınç kaybı motorların durmasının sonucuydu, sebebi değil.'],
      ['Uçağın eksik yakıtla kalkması', 0, 'Yakıt yeterliydi.']
    ],
    chain: ['Uçak gece okyanus üzerinde seyreder', 'Camlarda kıvılcımlar, kabinde duman görülür', 'Dört motor birer birer durur', 'Uçak süzülerek binlerce metre alçalır', 'Buluttan çıkınca motorlar yeniden çalışır', 'Uçak matlaşmış camlarla iniş yapar'],
    ident: ['British Airways 9', 'KLM 867', 'Qantas 32', 'Air Transat 236'],
    reveal: {
      name: 'British Airways 9: "Jakarta Olayı"', when: '24 Haziran 1982 · Galunggung Yanardağı yakınları, Endonezya', toll: '263 kişinin tamamı kurtuldu',
      chapters: [
        ['Gece Uçuşu', '24 Haziran 1982. British Airways 9, Londra\'dan Auckland\'a giden uzun yolculuğun Kuala Lumpur–Perth ayağındaydı. Boeing 747\'de 248 yolcu ve 15 ekip üyesi vardı. Cava\'nın güneyinde, gece, 37.000 feet\'te uçuyorlardı. Kaptan Eric Moody kısa bir süreliğine kokpitten çıkmıştı ki çağrıldı: camlarda tuhaf ışıklar vardı.'],
        ['Aziz Elmo Ateşi', 'Ön camda mavi ve beyaz kıvılcımlar dans ediyordu: Aziz Elmo ateşi denen elektriksel bir parıltı. Kabine ince bir duman ve kükürt kokusu yayıldı; yolcular motorların içinin parladığını gördü. Sonra dördüncü motor durdu. Bir dakika içinde diğer üçü de. Dünyanın en büyük yolcu uçağı artık sessiz bir planördü.'],
        ['Küçük Bir Sorun', 'Moody\'nin anonsu havacılık tarihine geçti: "Küçük bir sorunumuz var. Dört motorun dördü de durdu. Hepimiz onları yeniden çalıştırmak için elimizden geleni yapıyoruz. Umarım çok endişelenmiyorsunuzdur." Ekip defalarca yeniden çalıştırma denedi. Kabin basıncı düştü, maskeler indi. Yaklaşık 13.000 feet\'e inildiğinde bir motor öksürerek canlandı, ardından diğerleri.'],
        ['Kumlanmış Camlar', 'Cakarta\'ya yaklaşırken motorlardan biri yeniden sorun çıkarıp kapatıldı. Ön camlar kül tarafından kumlanmış gibi matlaşmıştı; Moody pisti ancak camların kenarındaki dar bir şeritten görerek uçağı indirdi. Kimse yaralanmadı. Uçağın, Galunggung Yanardağı\'nın o akşam yükselttiği kül bulutundan geçtiği anlaşıldı. Birkaç hafta sonra bir Singapore Airlines 747\'si de aynı bölgede motor kaybetti.']
      ],
      lesson: 'Dünya genelinde Volkanik Kül Uyarı Merkezleri kuruldu. Kül bulutları artık havacılık hava raporlarında izleniyor; gerektiğinde hava sahaları kapatılıyor (2010 İzlanda patlaması gibi).',
      v: { t: 'dia', n: 'volcano' },
      swiss: ['Volkanik kül için uyarı sistemi yok', 'Kül radar ekranında görünmüyor', 'Gece: bulut gözle seçilemiyor', 'Uçak bulutun içine giriyor']
    }
  },
  {
    id: 'c06', era: '1980\'ler', title: 'Üstü Açık Uçuş', outcome: 'fatal',
    aircraft: 'Çift motorlu dar gövdeli yolcu uçağı, 19 yaşında', phase: 'Tırmanış',
    prologue: 'Tropik adalar arasında mekik dokuyan yaşlı bir jet. Uçuşları çoğu zaman yarım saatten kısa; her gün defalarca kalkıyor, iniyor, her seferinde gövdesi basınçla şişip sönüyor. O sabah bir yolcu uçağa binerken kapının yanındaki gövdede ince bir çizgi görüyor, ama bunun önemli bir şey olduğunu düşünmüyor. Uçak kalkıyor, okyanusun üzerinde tırmanıyor. 24.000 feet\'te kokpitin hemen arkasından kulakları sağır eden bir patlama sesi geliyor. Pilotlar geriye döndüğünde, kokpit kapısının olması gereken yerde mavi gökyüzü görüyor.',
    clues: [
      { k: 'bakim', t: 'Bakım kayıtları', x: 'Uçak, kendi tipinde dünyada en çok kalkış-iniş döngüsü yapmış ikinci uçak: 89.000\'den fazla döngü. Muayeneler çoğunlukla gece, sınırlı ışıkta yapılıyor. Kayıtlarda yapısal bir uyarı yok.' },
      { k: 'tanik', t: 'Yolcu ifadesi', x: 'Bir yolcu, uçağa binerken kapı yakınındaki gövde kaplamasında bir çatlak fark ettiğini, ancak kimseye söylemediğini anlattı.' },
      { k: 'enkaz', t: 'Kalan gövdenin incelemesi', x: 'Kopma kenarı boyunca perçin deliklerinden yayılan çok sayıda küçük yorgunluk çatlağı ve korozyon izi var. Kaplama levhalarını birleştiren yapıştırıcı bağ yer yer ayrılmış. Patlayıcı izi yok; kargo kapıları kapalı ve sağlam.' },
      { k: 'belge', t: 'Üretici bülteni', x: 'Üretici yıllar önce, bu tipin eski gövdelerinde kaplama levhalarını birleştiren yapıştırıcının nem nedeniyle ayrılabildiğini bildirmiş ve ek muayeneler önermişti.' },
      { k: 'fdr', t: 'Basınç ve irtifa verisi', x: 'Kabin basınç farkı tırmanış boyunca normal değerlerde artıyor ve 24.000 feet civarında bir anda sıfıra iniyor. Tasarım sınırını aşan bir basınç görülmüyor.', v: { t: 'fdr', series: [{ n: 'Kabin basınç farkı', c: 'amber', p: [[0, .05], [.5, .6], [.52, .02], [1, .02]] }, { n: 'İrtifa', c: 'cyan', p: [[0, .05], [.5, .55], [.6, .4], [.85, .1], [1, 0]] }], marks: [[.51, 'Patlama sesi'], [1, 'İniş']] } }
    ],
    key: [2, 0],
    cause: [
      ['Perçin hattında birleşen çok sayıda yorgunluk çatlağının gövdeyi yarması', 'Kopma kenarı yorgunluk ve korozyon izleriyle doluydu; gövde normal basınçta, zaten zayıflamış olduğu için koptu.'],
      ['Kabin basıncının bir ayar hatasıyla tasarım sınırını aşıp gövdeyi patlatması', 'FDR basıncın normal değerlerde kaldığını gösteriyor.'],
      ['Arka kargo kapısının açılıp gövdede yırtılma başlatması', 'Kargo kapıları kapalı ve sağlamdı; kopma üst gövdede başladı.'],
      ['Kabinde patlayan bir cismin gövdeyi delmesi', 'Patlayıcı izi bulunmadı.']
    ],
    factors: [
      ['Çok sayıda kısa uçuşun biriktirdiği basınç döngüleri', 1, 'Her kalkış-iniş, gövdeyi bir kez daha şişirip söndürür.'],
      ['Muayenelerin gece, zor koşullarda yapılması', 1, 'Küçük çatlaklar, sınırlı ışıkta yüzlerce perçinin arasında gözden kaçtı.'],
      ['Tuzlu ve nemli havanın hızlandırdığı korozyon', 1, 'Nem, yapıştırıcı bağı zayıflattı ve korozyonu hızlandırdı.'],
      ['Pilotların uçağı azami hızın üzerinde uçurması', 0, 'Uçak normal tırmanış hızındaydı.'],
      ['Uçağın türbülansa girmesi', 0, 'Hava sakindi; kopma türbülans olmadan oldu.'],
      ['Uçağın aşırı yüklenmesi', 0, 'Uçak sınırlar içindeydi.']
    ],
    chain: ['Uçak yıllarca adalar arasında kısa seferler yapar', 'Perçin hattındaki yapıştırıcı bağ ayrılır, korozyon başlar', 'Küçük çatlaklar muayenelerde fark edilmez', 'Bir yolcu binişte çatlağı görür ama söylemez', 'Tırmanışta gövde üst kaplaması kopar', 'Ekip uçağı en yakın adaya indirir'],
    ident: ['Aloha Airlines 243', 'Southwest 812', 'China Airlines 611', 'United 811'],
    reveal: {
      name: 'Aloha Airlines 243', when: '28 Nisan 1988 · Maui yakınları, Hawaii', toll: '1 ölü (kabin görevlisi) · 94 kurtulan',
      chapters: [
        ['Ada Atlamacı', 'Aloha Airlines\'ın "Queen Liliuokalani" adlı Boeing 737-200\'ü 1969\'dan beri Hawaii adaları arasında uçuyordu. Seferler çoğu zaman yarım saatten kısaydı; uçak her gün defalarca basınçlanıp boşalıyordu. 28 Nisan 1988\'de Hilo\'dan Honolulu\'ya kalkacaktı. Bir yolcu, binerken kapının yanındaki gövdede bir çatlak gördü; önemli bir şey sanmadı ve kimseye söylemedi.'],
        ['24.000 Feet', 'Uçak 24.000 feet\'e ulaştığında kokpitin arkasında bir patlama sesi duyuldu. Gövdenin üst kısmı, ön kabinden kanatlara doğru yaklaşık 5,5 metre boyunca koptu. Koridorda olan kıdemli kabin görevlisi Clarabelle Lansing rüzgâra kapılarak uçaktan dışarı savruldu. Yolcular kemerleri bağlı olduğu için yerlerinde kaldı; başlarının üstünde artık gökyüzü vardı.'],
        ['İniş', 'Kaptan Robert Schornstheimer ve yardımcı pilot Madeline "Mimi" Tompkins uçağı en yakın havalimanı olan Maui\'deki Kahului\'ye çevirdi. Rüzgâr sesi o kadar yüksekti ki birbirleriyle el işaretleriyle anlaştılar. Uçak dakikalar sonra güvenle indi. Lansing dışında kimse hayatını kaybetmedi; onun cesedi hiç bulunamadı.'],
        ['Yaşlanan Uçaklar', 'NTSB, uçağın 89.000\'den fazla döngüyle tipinin en yaşlılarından biri olduğunu, perçin hattındaki yapıştırıcı bağın nemle ayrıldığını ve onlarca küçük çatlağın birleşerek gövdeyi yardığını belirledi. Muayeneler çoğunlukla gece yapılıyordu ve çatlaklar gözden kaçmıştı. Olay, ABD\'de "yaşlanan uçaklar" üzerine geniş bir güvenlik programının başlangıcı oldu.']
      ],
      lesson: 'Yüksek döngülü gövdeler için ek muayeneler ve yapısal değişiklikler zorunlu oldu. Olay, yolcuların oturdukları sürece kemerlerini bağlı tutmaları tavsiyesinin en güçlü örneklerinden biri olarak hâlâ anlatılır.',
      v: { t: 'plane', k: 'roof', label: 'Boeing 737-200' },
      swiss: ['Yüksek döngü sayısı ve tuzlu hava', 'Gece yapılan, zor görülen muayeneler', 'Bilinen yapıştırıcı sorunu', 'Fark edilen çatlağın bildirilmemesi']
    }
  },
  {
    id: 'c07', era: '1970\'ler', title: 'Kilitli Görünen Kapı', outcome: 'fatal',
    aircraft: 'Üç motorlu geniş gövdeli yolcu uçağı', phase: 'Tırmanış',
    prologue: 'Bir pazar günü, Avrupa\'nın büyük bir havalimanı. Başka bir havayolunda grev var ve mahsur kalan yüzlerce yolcu, aktarmalı gelen bir geniş gövdeli jete doluşuyor. Bavullar yükleniyor; arka kargo kapısını kapatan görevli, kilit kolunu her zamankinden biraz daha zor indiriyor. Kapı kapalı görünüyor. Kokpitteki uyarı ışığı sönüyor. Uçak kalkıyor ve şehrin kuzeyindeki ormanların üzerinde tırmanmaya başlıyor. Kalkıştan dakikalar sonra kokpitte bir basınç uyarısı yanıyor ve uçağın burnu sertçe aşağı dönüyor.',
    clues: [
      { k: 'belge', t: 'Üreticinin dosyaları', x: 'İki yıl önce aynı tip bir uçakta arka kargo kapısı uçuşta açılmış, pilotlar uçağı zorlukla da olsa indirebilmişti. Kapı kilidinde değişiklik önerilmiş, ancak bu değişiklik zorunlu hale getirilmemişti.' },
      { k: 'tanik', t: 'Yer görevlisinin ifadesi', x: 'Kapıyı kapatan görevli, kolu zorlayarak indirdiğini ve kapının kapalı göründüğünü söyledi. Kilit mekanizması, pimleri tam yerine oturmamış olsa bile kilitli izlenimi verebiliyordu.' },
      { k: 'enkaz', t: 'Enkaz dağılımı', x: 'Arka kargo kapısı ve altı yolcu koltuğu, ana enkazdan kilometrelerce uzakta, uçuş rotasının altında bulundu. Kapının kilit pimlerinde zorlanma izleri var; patlayıcı izi yok. Motorlar çarpışmaya kadar çalışıyor.' },
      { k: 'fdr', t: 'Basınç ve irtifa verisi', x: 'Tırmanış sırasında kabin basıncı bir anda dış basınca iniyor. Hemen ardından kuyruktaki kumanda yüzeylerinin hareketleri pilot girdileriyle uyuşmamaya başlıyor.', v: { t: 'fdr', series: [{ n: 'Kabin basınç farkı', c: 'amber', p: [[0, .1], [.55, .7], [.57, .02], [1, .02]] }, { n: 'İrtifa', c: 'cyan', p: [[0, .05], [.55, .45], [.62, .47], [.8, .2], [1, 0]] }], marks: [[.56, 'Ani dekompresyon']] } },
      { k: 'belge', t: 'Tasarım notu', x: 'Kabin zemininin altından kuyruktaki kumanda yüzeylerine giden kablolar geçiyor. Zemin, alttaki bölmenin aniden basınç kaybetmesine dayanacak havalandırma açıklıklarına sahip değil.' },
      { k: 'bakim', t: 'Değişiklik kaydı', x: 'Bu uçağın kayıtlarında, önceki olaydan sonra önerilen kapı değişikliğinin yapıldığı yazıyor. Enkaz incelemesi, değişikliğin eksik ve hatalı uygulandığını gösterdi.' }
    ],
    key: [2, 4],
    cause: [
      ['Kilitlenmemiş kargo kapısının açılıp çöken zeminin kumanda kablolarını koparması', 'Kapının açılması tek başına yetmezdi; uçağı düşüren, zeminin çöküp kuyruğa giden kabloları koparmasıydı.'],
      ['Kargo kapısının açılması ve ani basınç kaybıyla ekibin hızla bilincini kaybetmesi', 'Ekip bilinçliydi ve son ana kadar mücadele etti; kumandalar zeminle birlikte gitmişti.'],
      ['Kargo bölmesinde patlayan bir cismin kapıyı ve zemini parçalaması', 'Patlayıcı izi yoktu; kapının kilit pimlerinin yerine oturmadığı anlaşıldı.'],
      ['Kuyruk motorunun parçalanıp kumanda kablolarını kesmesi', 'Motorlar sağlamdı ve çalışıyordu.']
    ],
    factors: [
      ['Önceki olaydan sonra düzeltmenin zorunlu kılınmaması', 1, 'Sorun iki yıl önce görülmüştü; çözüm "tavsiye" düzeyinde kaldı.'],
      ['Kilidin kilitli olmadığı halde kilitli görünebilmesi', 1, 'Ne görevli ne de kokpit, pimlerin oturmadığını anlayabildi.'],
      ['Zeminde ani basınç farkını dengeleyecek açıklıkların olmaması', 1, 'Basınç farkı zemini çökertti.'],
      ['Ekibin kalkış öncesi kontrolleri atlaması', 0, 'Kapı uyarı ışığı sönmüştü; ekibin görebileceği bir işaret yoktu.'],
      ['Uçağın azami ağırlığı aşması', 0, 'Uçak doluydu ama sınırlar içindeydi.'],
      ['Pilotların uçağı aşırı hızla tırmandırması', 0, 'Tırmanış normaldi.']
    ],
    chain: ['Daha önceki bir olayda kapı sorunu görülür', 'Düzeltme yalnızca tavsiye edilir, eksik uygulanır', 'Kapı zorlanarak kapatılır, kilitli görünür', 'Tırmanışta kapı açılır, ani dekompresyon olur', 'Kabin zemini çöker, kumanda kabloları kopar', 'Uçak ormana düşer'],
    ident: ['THY 981', 'American Airlines 96', 'United 811', 'El Al 1862'],
    reveal: {
      name: 'Türk Hava Yolları 981', when: '3 Mart 1974 · Ermenonville Ormanı, Fransa', toll: '346 ölü · kurtulan yok',
      chapters: [
        ['Grev Günü', '3 Mart 1974, pazar. Londra\'da British European Airways çalışanları greve gitmişti; Paris\'te mahsur kalan yüzlerce yolcu, İstanbul\'dan gelip Londra\'ya devam edecek THY\'nin DC-10\'una aktarıldı. "Ankara" adlı uçak neredeyse tamamen doldu: 334 yolcu ve 12 ekip üyesi. Aralarında bir gün önce Paris\'te maç izlemiş İngiliz rugby taraftarları, Japon yolcular ve tatilciler vardı.'],
        ['Kapı', 'Orly\'de arka kargo kapısını kapatan görevli, kolu her zamankinden zor indirdi. Kapı kapalı göründü, kokpitteki uyarı ışığı söndü. Ama içerideki kilit pimleri yerine tam oturmamıştı. Bu sorun yeni değildi: iki yıl önce Kanada\'da Windsor kenti üzerinde bir American Airlines DC-10\'unun aynı kapısı açılmış, pilotlar uçağı zorlukla indirmişti. Düzeltme önerilmiş, ama zorunlu kılınmamıştı.'],
        ['77 Saniye', 'Kalkıştan yaklaşık on dakika sonra, uçak tırmanırken kapı koptu. Alttaki bölmenin basıncı bir anda boşaldı; üstteki kabin zemini aşağı çöktü ve zeminden geçen, kuyruğa giden kumanda kabloları koptu. Altı yolcu koltuklarıyla birlikte uçaktan savruldu. Pilotlar uçağı kurtarmaya çalıştı, ama yaklaşık 77 saniye sonra DC-10, Ermenonville Ormanı\'na çok yüksek bir hızla çarptı.'],
        ['Centilmenler Anlaşması', '346 kişinin öldüğü kaza, o güne kadarki en ölümcül uçak kazasıydı. Soruşturma, Windsor olayından sonra ABD\'li otoritelerin ve üreticinin sorunu bağlayıcı bir talimat yerine "centilmenler anlaşması" denen gönüllü düzeltmelerle geçiştirdiğini ortaya koydu. Bu uçakta da değişiklik kâğıt üzerinde yapılmış görünüyordu, ama gerçekte eksikti.']
      ],
      lesson: 'DC-10 kargo kapısı kilidi yeniden tasarlandı; geniş gövdeli uçakların zeminine ani basınç farkını dengeleyen açıklıklar zorunlu hale geldi. Bilinen bir tehlikeye karşı gönüllü değil, zorunlu düzeltme gerektiği dersi çıkarıldı.',
      v: { t: 'plane', k: 'door', label: 'McDonnell Douglas DC-10', cap: 'Açılan kargo kapısı (kırmızı) ve çöken kabin zemini (kesikli çizgi).' },
      swiss: ['Zorunlu kılınmayan düzeltme', 'Kilitli görünen ama kilitlenmeyen kapı', 'Basınç farkına dayanmayan zemin', 'Kapının zorlanarak kapatılması']
    }
  },
  {
    id: 'c08', era: '1980\'ler', title: 'Dağdaki 32 Dakika', outcome: 'fatal',
    aircraft: 'Kısa mesafe için üretilmiş dört motorlu jumbo jet', phase: 'Tırmanış',
    prologue: 'Yaz tatilinin arifesi. Herkes memleketine, ailesinin yanına gidiyor ve başkentten kalkan dev jet tıklım tıklım dolu. Bu uçak, kısa iç hat seferlerinde olabildiğince çok yolcu taşımak için özel üretilmiş bir model. Yıllar önce sert bir inişte kuyruğunu piste sürtmüş, onarılmış ve o günden beri binlerce kez sorunsuz uçmuş. Kalkıştan on iki dakika sonra, arkadan boğuk bir patlama sesi geliyor. Kabinin arka tavanından bir parça düşüyor, oksijen maskeleri iniyor. Kokpitte pilotlar kumandayı oynatıyor. Uçak cevap vermiyor.',
    clues: [
      { k: 'bakim', t: 'Bakım kayıtları', x: 'Uçak yedi yıl önce bir inişte kuyruğunu piste sürtmüş. Kuyruk konisinin içindeki arka basınç perdesi, üreticinin onarım ekibi tarafından tamir edilmiş. Sonraki muayenelerde bu bölgeyle ilgili bir bulgu kaydedilmemiş.' },
      { k: 'enkaz', t: 'Denizden toplanan parça', x: 'Uçağın dikey kuyruğunun büyük bir bölümü, rotanın altındaki körfezden toplandı. Kuyruk, dışarıdan bir darbeyle değil, içeriden şişerek kopmuş görünüyor.' },
      { k: 'fdr', t: 'Uçuş verisi', x: 'Hidrolik basınç birkaç dakika içinde sıfırlanıyor. Uçak uzun periyotlu bir dalgalanmayla irtifa kazanıp kaybediyor; motor güçleri sık sık değiştiriliyor.', v: { t: 'fdr', series: [{ n: 'Hidrolik basınç', c: 'magenta', p: [[0, .8], [.1, .8], [.2, .02], [1, .02]] }, { n: 'İrtifa', c: 'cyan', p: [[0, .7], [.1, .72], [.2, .8], [.3, .62], [.4, .74], [.5, .5], [.6, .6], [.7, .4], [.8, .45], [.9, .25], [1, .05]] }], marks: [[.1, 'Patlama sesi']] } },
      { k: 'cvr', t: 'Kokpit kaydı (özet)', l: [['', 'Ekip önce bir kapının açıldığını düşünür.'], ['', 'Hidrolik basıncın tamamen kaybolduğu anlaşılır; dümen, kanatçıklar ve irtifa dümeni tepki vermez.'], ['', 'Pilotlar yarım saatten uzun süre, yalnızca motorların gazını değiştirerek uçağı yönetmeye çalışır.']] },
      { k: 'tanik', t: 'Kurtulanların ifadesi', x: 'Kurtulan dört kişiden biri izinli bir kabin görevlisiydi. Arka kabin tavanının bir kısmının çöktüğünü, oksijen maskelerinin düştüğünü ve kabinde hafif bir sis oluştuğunu anlattı. Kapılar kapalıydı.' },
      { k: 'enkaz', t: 'Arka basınç perdesi incelemesi', x: 'Perdede, eski onarım bölgesindeki perçin hattı boyunca yorgunluk çatlakları var. Onarımda kullanılan ek plakası tek parça olması gerekirken iki ayrı parça halinde yerleştirilmiş; bu yüzden perçin sıralarından biri yükü taşımıyordu.' }
    ],
    key: [5, 0],
    cause: [
      ['Hatalı onarılmış basınç perdesinin yırtılıp kuyruğu ve hidroliği koparması', 'Hatalı ek plakası yükü tek perçin sırasına bıraktı; perde yırtılınca kabin havası kuyruğu içeriden şişirip kopardı.'],
      ['Dikey kuyruktaki metal yorgunluğunun kuyruğu koparıp hidrolik hatlarını kesmesi', 'Kuyruk koptu, ama kendi yorgunluğundan değil: arkasındaki perde yırtılıp kuyruğu içeriden şişirdi.'],
      ['Uçuşta açılan arka kapının dikey kuyruğu koparması', 'Kapılar kapalıydı; hava, yırtılan perdeden kuyruk konisine boşaldı.'],
      ['Hidrolik pompalarının aynı anda arızalanıp kumandaların kaybedilmesi', 'Hidrolik kaybı sonuçtu; hatlar kopan kuyrukla birlikte koptu.']
    ],
    factors: [
      ['Onarımın hatalı yapılması', 1, 'Ek plakası iki parça kullanıldı; bağlantı gerilime çok daha dayanıksız kaldı.'],
      ['Hatalı bölgenin sonraki muayenelerde görülememesi', 1, 'Çatlaklar perdenin kolay görülmeyen bir bölümündeydi.'],
      ['Dört hidrolik hattın da kuyruk bölgesinden geçmesi', 1, 'Tek bir yapısal hasar, dört sistemi birden boşalttı.'],
      ['Ekibin acil inişi geciktirmesi', 0, 'Uçak kumanda edilemiyordu; ekip yarım saatten uzun süre yalnızca motorlarla mücadele etti.'],
      ['Kötü hava koşulları', 0, 'Hava iyiydi; sorun tamamen yapısaldı.'],
      ['Uçağın aşırı yüklenmesi', 0, 'Uçak doluydu ama sınırlar içindeydi.']
    ],
    chain: ['Uçak bir inişte kuyruğunu piste sürter', 'Basınç perdesi hatalı onarılır', 'Yedi yıl boyunca çatlaklar büyür', 'Perde yırtılır, dikey kuyruk kopar', 'Tüm hidrolik kaybedilir, uçak dalgalanır', 'Uçak dağa çarpar, kurtarıcılar sabah ulaşır'],
    ident: ['Japan Airlines 123', 'China Airlines 611', 'United 232', 'THY 981'],
    reveal: {
      name: 'Japan Airlines 123', when: '12 Ağustos 1985 · Osutaka Dağı, Japonya', toll: '520 ölü · 4 kurtulan',
      chapters: [
        ['Obon', '12 Ağustos 1985, Japonya\'da ataların anıldığı Obon döneminin başı. Tokyo Haneda\'dan Osaka\'ya giden Japan Airlines 123\'te 509 yolcu ve 15 ekip üyesi vardı. Uçak, kısa iç hat seferleri için çok sayıda yolcu taşıyacak şekilde üretilmiş bir Boeing 747SR\'ydi. Yedi yıl önce, 1978\'de Osaka\'da sert bir inişte kuyruğunu piste sürtmüş ve onarılmıştı.'],
        ['Patlama', 'Kalkıştan on iki dakika sonra, 24.000 feet\'e yaklaşırken arkadan bir patlama sesi geldi. Arka basınç perdesi yırtılmıştı; basınçlı kabin havası kuyruk konisine boşaldı ve dikey kuyruğun büyük kısmını kopardı. Dört hidrolik sistemin hepsi boşaldı. Kaptan Masami Takahama ve ekibi artık ne dümene, ne kanatçıklara, ne de irtifa dümenine hükmedebiliyordu.'],
        ['32 Dakika', 'Uçak bir burnunu kaldırıp bir indirerek dalgalandı, iki yana yalpaladı. Ekip yalnızca motorların gücünü değiştirerek uçağı yönlendirmeye çalıştı; iniş takımlarını bile yedek sistemle indirdiler. Bazı yolcular, sarsılan kabinde ailelerine veda notları yazdı. 32 dakikalık mücadelenin sonunda uçak Gunma\'daki Osutaka Dağı\'nın sırtlarına çarptı. Tek uçaklı en ölümcül kaza buydu.'],
        ['Dört Kurtulan', 'Kaza yeri gece belirlendi, ama kurtarma ekipleri ancak ertesi sabah ulaşabildi. Enkazdan dört kişi canlı çıkarıldı; aralarında izinli bir kabin görevlisi ve 12 yaşında bir kız çocuğu vardı. Soruşturma, 1978 onarımında ek plakasının tek parça yerine iki parça kullanıldığını ve perdenin yedi yıl boyunca binlerce basınç döngüsünde yavaş yavaş çatladığını ortaya koydu.']
      ],
      lesson: 'Onarım kalite kontrolleri ve basınç perdesi tasarımları gözden geçirildi; 747\'lere hidrolik sıvı kaybını sınırlayan önlemler eklendi. Kurtarma ekiplerinin geç ulaşması, gece arama-kurtarma hazırlığı tartışmalarını başlattı.',
      v: { t: 'big', val: '32 dk', lbl: 'KUMANDASIZ UÇUŞ', sub: 'Perdenin yırtılmasından kazaya kadar geçen süre', color: 'amber' },
      swiss: ['Yıllar önceki hatalı onarım', 'Muayenede görünmeyen bölge', 'Tüm hidrolik hatlarının kuyruktan geçmesi', 'Kumandasız kalan uçak']
    }
  }
);
