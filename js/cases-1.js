/* Kara Kutu — Kaza Kırım Masası dosyaları (1/4).
   Biçim:
   prologue  anlatıcı ağzıyla, isim vermeyen açılış
   clues     deliller; key = asıl sebebi kanıtlayan delillerin sırası
   cause     [metin, neden] × 4 — ilki doğru; hepsi makul, çoğu gerçek bir katkı faktörü
   factors   [metin, 1=gerçek/0=değil, neden] × 6 — üç gerçek katkı faktörü
   chain     kronolojik sırada 6 olay (oyunda karıştırılır)
   ident     4 benzer kaza adı, yılsız; ilki doğru
   reveal    adı, tarih, bilanço, 4 bölümlük hikâye, ders, görsel, İsviçre peyniri etiketleri
   CVR satırları kamuya açık kayıtlardan çevrilip kısaltılmıştır; FDR grafikleri şematiktir. */
(window.KK_CASES = window.KK_CASES || []).push(
  {
    id: 'c01', era: '1970\'ler', title: 'Sisli Pistte İki Dev', outcome: 'fatal',
    aircraft: 'İki adet dört motorlu geniş gövdeli yolcu uçağı', phase: 'Kalkış',
    prologue: 'Pazar öğleden sonrasıydı. Okyanustaki bir takımadanın büyük havalimanında bir bomba patlamış, gökyüzündeki herkes komşu adadaki küçük havalimanına yönlendirilmişti. O küçük havalimanı böyle bir kalabalık için yapılmamıştı: tek pist, tek taksi yolu ve şimdi apronda kanat kanada dizilmiş dev jetler. Saatler geçti. Yolcular sıkıldı, ekipler saatlerine baktı. Büyük havalimanı yeniden açıldığında herkes bir an önce gitmek istiyordu. Ama dağların arasından bulutlar inmeye başlamıştı; önce ince bir tül, sonra kalın bir sis. Kuledekiler artık pisti göremiyordu. Dev uçaklardan ikisi, pistin üzerinde, sisin içinde, birbirinden habersiz ilerliyordu.',
    clues: [
      { k: 'atc', t: 'Kule kaydı: son 30 saniye', l: [['KALKIŞ UCUNDAKİ UÇAK', '"…we are now at take-off." (Hem "kalkış noktasındayız" hem de "kalkıyoruz" anlamına gelebilir.)'], ['KULE', '"OK…" ve hemen ardından "…kalkış için bekleyin, sizi arayacağım."'], ['PİSTTEKİ UÇAK (aynı anda)', '"Hâlâ pistte taksi yapıyoruz!"'], ['', 'İki yayın çakışır. Kalkış ucundaki kokpitte yalnızca "OK" ve tiz bir ıslık sesi duyulur.']] },
      { k: 'cvr', t: 'Kalkış ucundaki uçağın kokpit kaydı', l: [['', 'Kaptan gaz kollarını ilk kez ileri iter.'], ['YARDIMCI PİLOT', 'Bekleyin, daha rota iznimiz yok.'], ['KAPTAN', 'Hayır, biliyorum. Hadi, iste.'], ['', 'Rota izni okunurken kaptan yeniden gaz verir.'], ['KAPTAN', 'Gidiyoruz.'], ['UÇUŞ MÜHENDİSİ', 'Pistten çıkmadı mı yoksa, o ███████?'], ['KAPTAN', 'Çıktı, çıktı! (vurgulu)']] },
      { k: 'tanik', t: 'Pistteki uçağın taksi talimatı', x: 'Kule pistteki uçağa pisti "üçüncü" çıkıştan terk etmesini söyledi. Haritada üçüncü çıkış, neredeyse geri dönmeyi gerektiren keskin bir açıyla ayrılıyordu; dördüncü çıkışın açısı çok daha rahattı. Ekip sis içinde çıkışları sayarak ilerliyordu ve çarpışma anında üçüncü çıkışı geçmişti.' },
      { k: 'hava', t: 'Meteoroloji ve havalimanı durumu', x: 'Görüş pistin bir ucundan diğerine dakikalar içinde birkaç kilometreden birkaç yüz metreye düşüp çıkıyor. Pist merkez hattı ışıkları arızalı. Havalimanında yer radarı yok; kule uçakların nerede olduğunu yalnızca telsiz bildirimlerinden biliyor.' },
      { k: 'belge', t: 'Görev süresi ve ekip dosyası', x: 'Kalkış ucundaki uçağın ülkesinde yeni ve katı bir görev süresi kuralı yürürlüğe girmişti; sınır aşılırsa uçuş iptal edilecek, kaptan yasal sorumlulukla karşılaşabilecekti. Uçak bekleme sırasında yakıt ikmali de yapmıştı. Kaptan, son yıllarını büyük ölçüde simülatörde eğitmen olarak geçirmişti; simülatörde kalkış iznini eğitmen verir.' }
    ],
    key: [0, 1],
    cause: [
      ['Kalkış ucundaki ekibin, izin aldığını varsayarak izinsiz kalkışa geçmesi', 'Belirleyici an buydu: kule kalkış izni vermemişti. Diğer her şey bu kararın sonucunu ağırlaştırdı.'],
      ['Pistteki uçağın kendisine söylenen çıkışı kaçırıp pistte gereğinden uzun kalması', 'Katkıda bulundu, ama pistte taksi yapan bir uçak, izinsiz kalkan bir uçak olmasaydı tehlike yaratmazdı.'],
      ['Kulenin sis içindeki iki uçağa aynı anda birbiriyle çelişen talimatlar vermesi', 'Kule çelişkili talimat vermedi; belirsiz bir "OK" dedi ve ardından gelen bekleme talimatı yayın çakışmasında kayboldu.'],
      ['Arızalı pist ışıkları yüzünden kalkış ekibinin yanlış piste dizilmesi', 'Uçak doğru pistteydi. Işık arızası görüşü zorlaştırdı, ama yanlış piste girilmedi.']
    ],
    factors: [
      ['Telsiz yayınlarının çakışması ve "OK" gibi belirsiz ifadeler', 1, 'Bekleme talimatı ve "hâlâ pistteyiz" uyarısı, çakışma yüzünden kalkış ekibine ulaşmadı.'],
      ['Görev süresi sınırının yarattığı zaman baskısı', 1, 'Ekip, gecikme uzarsa uçuşun iptal edileceğini biliyordu.'],
      ['Kokpit hiyerarşisinin ekibin itirazlarını bastırması', 1, 'Yardımcı pilotun ve mühendisin tereddütleri, kıdemli kaptanın kesin cevaplarıyla kapandı.'],
      ['Kalkış ucundaki uçağın yakıtının azalmış olması', 0, 'Tam tersine, uçak beklerken yakıt ikmali yapmıştı; bu hem bekleyişi uzattı hem de yangını büyüttü.'],
      ['Kalkış ucundaki uçağın motorlarının tam güç üretmemesi', 0, 'Motorlar normal çalışıyordu. Kaptan diğer uçağı görünce uçağı erkenden kaldırmaya çalıştı, ama hız yetmedi.'],
      ['Pistin buz tutmuş olması', 0, 'Buzlanma yoktu; sorun görüş ve iletişimdeydi.']
    ],
    chain: ['Ana havalimanı bomba nedeniyle kapanır', 'Trafik küçük ada havalimanına yığılır', 'Kalkış ucundaki uçak yakıt ikmali yapar, bekleyiş uzar', 'Sis bastırır, kule pisti göremez', 'Telsiz yayınları üst üste biner', 'İzin olmadan kalkış koşusu başlar'],
    ident: ['Tenerife faciası', 'Linate pist çarpışması', 'Detroit pist çarpışması (Northwest 1482)', 'Los Angeles pist çarpışması (USAir 1493)'],
    reveal: {
      name: 'Tenerife Faciası: KLM 4805 ve Pan Am 1736', when: '27 Mart 1977 · Los Rodeos Havalimanı, Tenerife', toll: '583 ölü · 61 kurtulan',
      chapters: [
        ['Kapanan Havalimanı', '27 Mart 1977, Kanarya Adaları. Gran Canaria\'daki Las Palmas Havalimanı\'nın terminalinde, bağımsızlıkçı bir grubun yerleştirdiği bomba patladı. İkinci bir bomba ihbarı gelince havalimanı kapatıldı ve oraya giden uçaklar komşu Tenerife adasındaki küçük Los Rodeos Havalimanı\'na yönlendirildi. Aralarında Amsterdam\'dan gelen KLM 4805 ile Los Angeles ve New York\'tan gelen Pan Am 1736 da vardı: iki Boeing 747, toplam 640\'tan fazla insan.'],
        ['Bekleyiş', 'Los Rodeos\'un apronu küçücüktü; uçaklar taksi yoluna bile park edilmişti. Las Palmas yeniden açıldığında Pan Am hazırdı, ama önünde KLM duruyordu ve KLM, dönüşte zaman kazanmak için o sırada yakıt alıyordu. Pan Am\'in yanından geçebileceği bir yer yoktu. KLM\'nin kaptanı Jacob van Zanten, şirketin en tanınmış pilotlarından biriydi: yüzü KLM reklamlarındaydı ve 747 eğitim bölümünün başındaydı.'],
        ['Sis', 'Saat beşe yaklaşırken iki uçağa pistin üzerinden ilerlemeleri söylendi: KLM pistin sonuna gidip geri dönecek, Pan Am ise arkasından gelip üçüncü çıkıştan ayrılacaktı. Bu sırada alçak bulutlar pistin üzerine çöktü. KLM pistin ucunda döndüğünde Pan Am hâlâ sisin içinde, pistin ortalarındaydı. KLM\'nin yardımcı pilotu rota iznini okurken kaptan gaz kollarını ileri itti; kuleye "şu an kalkıştayız" denildi. Kule "OK" dedi. Ardından gelen "bekleyin" sözcüğü, Pan Am\'in "hâlâ pistteyiz" yayınıyla çakışıp bir ıslığa dönüştü.'],
        ['Son Saniyeler', 'KLM\'nin uçuş mühendisi tereddütle sordu: "Pan American pistten çıkmadı mı?" Kaptan kesin bir sesle "Çıktı" dedi. Birkaç saniye sonra pilotlar sisin içinden beliren ışıkları gördü. Van Zanten uçağı erken kaldırmaya çalıştı; kuyruk piste sürtündü, burun havalandı, ama iniş takımları ve motorlar Pan Am\'in gövdesinin üstünü yardı. KLM\'deki 248 kişinin hiçbiri kurtulamadı. Pan Am\'de 61 kişi, yarılan gövdeden ve kanattan atlayarak kurtuldu; kaptan Victor Grubbs da onlardandı.']
      ],
      lesson: 'Standart İngilizce frazeoloji sıkılaştırıldı: "take-off" kelimesi artık yalnızca kalkış izni verilirken ya da iptal edilirken kullanılıyor; rota izni ile kalkış izni ayrı ayrı veriliyor ve tam olarak tekrar ediliyor. Yardımcı pilotun kaptana itiraz edebilmesini öğreten Ekip Kaynak Yönetimi (CRM) eğitimleri yaygınlaştı.',
      v: { t: 'dia', n: 'tenerife' },
      swiss: ['Kapanan havalimanı, yığılan trafik', 'Radarsız pist, arızalı ışıklar', 'Sis, yorgunluk ve süre baskısı', 'İzinsiz kalkış kararı']
    }
  },
  {
    id: 'c02', era: '2000\'ler', title: 'Okyanus Üzerinde Sessizlik', outcome: 'fatal',
    aircraft: 'Çift motorlu, fly-by-wire geniş gövdeli yolcu uçağı', phase: 'Seyir',
    prologue: 'Okyanusun ortası, gece. Kabin ışıkları kısılmış, yolcuların çoğu uyuyor. Kokpitte iki yardımcı pilot var; kaptan biraz önce dinlenme bölümüne geçti. Önlerinde, karanlıkta görünmeyen dev fırtına bulutları yükseliyor. Pilotlardan biri biraz tırmanmak istiyor, diğeri rotayı biraz sola kaydırmayı öneriyor. Gövdeye dolu tanesine benzer bir ses vurmaya başlıyor: buz kristalleri. Sonra bir alarm çalıyor ve otopilot, uçağı iki insana teslim ediyor. Bundan sonraki dört dakikanın her saniyesi, okyanusun dibinde iki yıl boyunca bekleyecek.',
    clues: [
      { k: 'fdr', t: 'Uçuş verisi kaydı', x: 'Otopilot ayrıldıktan sonraki saniyelerde yan kumanda çubuğunda neredeyse sürekli burun yukarı girdi var. Hücum açısı 40 dereceyi aşıyor, uçak dakikada yaklaşık 10.000 feet hızla alçalıyor. Hız göstergeleri bir dakikadan kısa sürede yeniden tutarlı hale geliyor.', v: { t: 'fdr', series: [{ n: 'İrtifa', c: 'cyan', p: [[0, .72], [.12, .72], [.22, .84], [.3, .87], [.42, .7], [.6, .45], [.8, .22], [1, .02]] }, { n: 'Gösterilen hız', c: 'amber', p: [[0, .55], [.12, .55], [.15, .12], [.24, .18], [.3, .45], [.45, .2], [.7, .28], [1, .25]] }, { n: 'Burun açısı', c: 'magenta', p: [[0, .42], [.12, .42], [.17, .78], [.35, .74], [.6, .7], [1, .66]] }], marks: [[.12, 'Otopilot ayrılır'], [.3, 'Stall']] } },
      { k: 'cvr', t: 'Kokpit ses kaydı (özet)', l: [['', 'Otopilot ayrılır. Ekranlardaki hız değerleri birbirini tutmuyor.'], ['SAĞ KOLTUKTAKİ PİLOT', 'Kontrol bende.'], ['', 'Stall uyarısı çalmaya başlar ve onlarca kez tekrarlar.'], ['SOL KOLTUKTAKİ PİLOT', 'Kaptanı çağırır; ne olduğunu anlamadıklarını söyler.'], ['SAĞ KOLTUKTAKİ PİLOT', 'Ama ben baştan beri lövyeyi sonuna kadar geri çekiyorum!'], ['', 'Kayıt kısa süre sonra sona erer.']] },
      { k: 'enkaz', t: 'Okyanus tabanındaki enkaz', x: 'Uçak havada parçalanmamış. Enkaz, gövdenin burnu hafif yukarıda, neredeyse yatay şekilde ve çok büyük bir dikey hızla suya çarptığını gösteriyor. Yolcu oksijen maskeleri açılmamış.' },
      { k: 'belge', t: 'Uçuş kontrol sistemi notu', x: 'Bu uçak tipinde normal kumanda modu uçağın stall\'a girmesini engeller. Ancak hız verisi tutarsızlaşınca sistem, bu korumaların bulunmadığı başka bir moda geçer ve ekrandaki bazı uyarılar normalden farklı davranır.' },
      { k: 'bakim', t: 'Filo kayıtları', x: 'Bu tipte aynı model hız sensörlerinin yüksek irtifada geçici buzlanmasıyla ilgili önceki yıllarda birkaç olay raporlanmıştı; hepsinde ekipler durumu kontrol altında tuttu. Üretici yeni model sensörleri tavsiye etmişti; bu uçakta değişim henüz yapılmamıştı.' },
      { k: 'hava', t: 'Uydu görüntüsü', x: 'Rotada ekvator kuşağına özgü, çok yükseğe uzanan fırtına hücreleri var. Aynı gece bölgeden geçen başka uçakların bir kısmı bu hücrelerin etrafından dolaşmak için rotalarını değiştirdi.' }
    ],
    key: [0, 1],
    cause: [
      ['Hız verisi kaybından sonra uçağın stall\'a sokulması ve bunun tanınamaması', 'Sensörler bir dakikadan kısa sürede düzeldi. Uçağı düşüren, ardından gelen sürekli burun yukarı girdi ve stall\'un fark edilmemesiydi.'],
      ['Hız sensörlerinin buzlanmasıyla uçağın kumandasının tamamen kaybedilmesi', 'Buzlanma zinciri başlattı, ama uçak baştan sona kumanda edilebilir durumdaydı.'],
      ['Fırtına hücresindeki şiddetli türbülansın uçağı yapısal olarak zorlaması', 'Enkaz havada parçalanma göstermiyor; uçak bütün halde suya çarptı.'],
      ['Elektrik arızasının uçuş bilgisayarlarını ve göstergeleri kilitlemesi', 'Bilgisayarlar çalıştı. Yalnızca hız verisi tutarsız olduğu için bazı korumalar devreden çıktı.']
    ],
    factors: [
      ['Hız verisi kaybolunca stall korumasının devreden çıkması', 1, 'Uçak korumasız bir moda geçti; normalde stall\'u engelleyen sınır artık yoktu.'],
      ['Yüksek irtifada elle uçuş ve stall eğitiminin yetersizliği', 1, 'Ekipler bu irtifada, hız bilgisi olmadan elle uçmayı pek az çalışmıştı.'],
      ['Kaptanın kritik anlarda dinlenmede olması', 1, 'Kaptan yaklaşık bir buçuk dakika sonra kokpite döndü ve durumu anlamak için çok az zamanı kaldı.'],
      ['Yakıtın beklenenden hızlı tükenmesi', 0, 'Yakıt sorunu yoktu; motorlar sonuna kadar çalıştı.'],
      ['Kabin basıncının kaybedilmesi', 0, 'Oksijen maskeleri açılmamıştı; kabin basıncı normaldi.'],
      ['Ekibin fırtına hücrelerini hiç fark etmemesi', 0, 'Ekip hücreleri fark etti ve rotayı biraz sola kaydırdı. Sorun havada değil, sonrasındaki tepkideydi.']
    ],
    chain: ['Kaptan planlı dinlenmesine gider', 'Uçak buz kristalli bulutlara girer', 'Hız sensörleri tıkanır, otopilot ayrılır', 'Pilot burnu kaldırır, uçak tırmanır', 'Stall uyarısı defalarca çalar, uçak hızla düşmeye başlar', 'Uçak stall halinde okyanusa çarpar'],
    ident: ['Air France 447', 'Birgenair 301', 'Aeroperú 603', 'Adam Air 574'],
    reveal: {
      name: 'Air France 447 (Rio de Janeiro – Paris)', when: '1 Haziran 2009 · Atlantik Okyanusu', toll: '228 ölü · kurtulan yok',
      chapters: [
        ['Rio\'dan Kalkış', '31 Mayıs 2009 akşamı Air France 447, Rio de Janeiro\'dan Paris\'e kalktı. Airbus A330\'da 216 yolcu ve 12 ekip üyesi vardı. Kaptan Marc Dubois deneyimliydi; yanında iki yardımcı pilot, David Robert ve Pierre-Cédric Bonin vardı. Uzun uçuşlarda pilotlar sırayla dinlenir. Gece yarısını geçtikten sonra Dubois kokpiti iki yardımcı pilota bırakıp dinlenmeye gitti. Uçağı Bonin kullanıyordu.'],
        ['Buz', 'Ekvator yakınlarındaki fırtınaların arasında uçak buz kristalleriyle dolu bir buluta girdi. Hız sensörleri birkaç saniye içinde tıkandı ve ekranlardaki hızlar birbirini tutmaz oldu. Otopilot ve otomatik gaz devreden çıktı; uçuş kontrol sistemi stall korumalarının olmadığı bir moda geçti. Bonin kumandayı aldı ve yan kumanda çubuğunu geri çekti. Uçak tırmanmaya başladı.'],
        ['Dört Dakika', 'Stall uyarısı çaldı, sustu, yine çaldı. Uçak yaklaşık 38.000 feet\'e kadar tırmandı ve hız kaybederek stall\'a girdi. Hız sensörleri bir dakika içinde düzeldi; uçak artık doğru bilgi veriyordu. Ama kokpitte kimse uçağın stall\'da olduğunu söylemedi. Dubois döndüğünde ekranlarda anlamsız görünen değerler vardı. Son saniyelerde Bonin, baştan beri lövyeyi geri çektiğini söyledi; diğerleri "Hayır, tırmanma!" dedi. Çok geçti. Uçak okyanusa çarptı; 228 kişinin hepsi hayatını kaybetti.'],
        ['İki Yıllık Arama', 'Yüzeyde bulunan parçalar kazanın yerini gösterdi, ama kara kutular bulunamadan sinyalleri sustu. Dört ayrı arama dönemi gerekti. Nisan 2011\'de insansız denizaltılar enkazı yaklaşık 3.900 metre derinlikte buldu; kayıtlar çıkarıldı ve okunabildi. Fransız kaza kurumu BEA\'nın 2012 raporu, kazayı tek bir teknik arızanın değil, insan ile makine arasındaki bir anlaşmazlığın hikâyesi olarak anlattı.']
      ],
      lesson: 'Yüksek irtifada elle uçuş ve stall\'dan kurtarma eğitimleri yeniden yazıldı; "önce hücum açısını azalt" ilkesi eğitimlerin merkezine yerleşti. Hız sensörleri filo genelinde değiştirildi.',
      v: { t: 'dia', n: 'pitot' },
      swiss: ['Bilinen sensör sorunu, yavaş değişim', 'Yüksek irtifada elle uçuş eğitimi eksikliği', 'Gece, fırtına, dinlenmedeki kaptan', 'Sürekli burun yukarı girdisi']
    }
  },
  {
    id: 'c03', era: '1980\'ler', title: 'Planöre Dönüşen Jet', outcome: 'survived',
    aircraft: 'Yepyeni, çift motorlu geniş gövdeli yolcu uçağı', phase: 'Seyir',
    prologue: 'Yepyeni bir jet, ülkenin ölçü birimlerini değiştirdiği yılların tam ortasında. Bu uçak tipi, filoda yakıtı kilogramla ölçen ilk tiplerden; geri kalan her şey hâlâ pound ve galonla düşünüyor. Kalkıştan önce yakıt göstergeleri arızalı çıkıyor ve yedek parça yok. Teknisyenler eski usul bir çubukla depolara uzanıp yakıtı ölçüyor, hesap makineleri çıkıyor. Herkes hesabı bir kez daha kontrol ediyor ve aynı sonuca varıyor. Uçak 41.000 feet\'e tırmanıyor. Akşam olurken kokpitte küçük, sarı bir uyarı lambası yanıyor.',
    clues: [
      { k: 'bakim', t: 'Yakıt hesap kâğıdı', x: 'Depolardaki ölçüm: 7.682 litre.\nKullanılan katsayı: 1,77\n7.682 × 1,77 = 13.597 → kâğıda "kg" olarak yazılmış.\nGereken toplam yakıt: 22.300 kg.\nEksik: 22.300 − 13.597 = 8.703 kg → 8.703 ÷ 1,77 = 4.917 litre eklenmiş.\nNot: Jet yakıtının bir litresi yaklaşık 0,8 kg gelir.' },
      { k: 'fdr', t: 'Motor ve irtifa verisi', x: 'Önce sol motor, bir süre sonra sağ motor duruyor. Elektrik kesilince modern kokpitin ekranlarının çoğu kararıyor.', v: { t: 'fdr', series: [{ n: 'Sol motor', c: 'amber', p: [[0, .8], [.35, .8], [.38, .02], [1, .02]] }, { n: 'Sağ motor', c: 'magenta', p: [[0, .78], [.5, .78], [.53, .02], [1, .02]] }, { n: 'İrtifa', c: 'cyan', p: [[0, .92], [.38, .92], [.6, .6], [.8, .3], [1, .02]] }], marks: [[.38, 'Sol motor durur'], [.53, 'Sağ motor durur']] } },
      { k: 'cvr', t: 'Kokpit kaydı (özet)', l: [['', 'Önce yakıt pompası uyarıları gelir.'], ['', 'Ardından ekibin daha önce hiç duymadığı uzun bir "bong" sesi: tüm motorlar durdu uyarısı.'], ['', 'Kaptan acil durum kontrol listesinde bu duruma ait bir bölüm arar; yoktur.']] },
      { k: 'belge', t: 'Uçuşa elverişlilik kararı', x: 'Kurallar aslında bu uçağın yakıt göstergeleri çalışmadan uçmasına izin vermiyordu. Bakım ekibi ile pilotlar arasındaki bir yanlış anlamayla uçağa yine de uçuş izni verildi. Eski uçaklarda yakıt hesabını uçuş mühendisi yapardı; iki pilotlu bu yeni kokpitte görevin kime ait olduğu netleşmemişti.' },
      { k: 'tanik', t: 'Rota seçenekleri', x: 'En yakın büyük havalimanına ulaşmak için yükseklik yetmiyor. Yardımcı pilot, yıllar önce görev yaptığı eski bir askeri üssü hatırlıyor. Üssün pistlerinden biri artık araba yarışlarında kullanılıyor ve o akşam pistte bir aile etkinliği var.' }
    ],
    key: [0],
    cause: [
      ['Yakıt hesabında yanlış birim katsayısıyla eksik yakıt yüklenmesi', '1,77 litreyi pounda çevirir; kilogram için yaklaşık 0,8 kullanılmalıydı. Uçak gerekenin yarısından az yakıtla kalktı.'],
      ['Arızalı yakıt göstergelerinin uçuşta yanlış miktar göstermesi', 'Göstergeler hiç çalışmıyordu; yanlış gösteren bir gösterge yoktu. Hata elle yapılan hesaptaydı.'],
      ['Yakıt hattındaki bir sızıntının yakıtı seyirde tüketmesi', 'Sızıntı yoktu; motorlar yalnızca depoda olan yakıtı yaktı.'],
      ['Ekibin yakıt pompalarını yanlış konumda bırakıp motorları aç bırakması', 'Pompa uyarıları bir belirtiydi, sebep değil: depolar gerçekten boşalmıştı.']
    ],
    factors: [
      ['Ölçü sistemi değişiminin yarattığı karmaşa', 1, 'Filoda pound ile kilogram aynı anda kullanılıyordu; yanlış katsayı kimseye tuhaf gelmedi.'],
      ['Arızalı göstergeyle uçuşa izin verilmesi', 1, 'Kurallar bu arızayla uçuşa izin vermiyordu; bir yanlış anlama uçağı havaya kaldırdı.'],
      ['Hesabı kimin yapıp kimin kontrol edeceğinin belirsiz olması', 1, 'Eskiden uçuş mühendisinin işi olan hesap, iki pilotlu kokpitte sahipsiz kaldı.'],
      ['Motorların normalden fazla yakıt tüketmesi', 0, 'Motorların tüketimi normaldi; yakıt baştan eksikti.'],
      ['Uçağın planlanandan uzun bir rota uçması', 0, 'Rota normaldi; yakıt planlanan rota için bile yetmiyordu.'],
      ['Kaptanın yolcu jeti deneyiminin az olması', 0, 'Kaptan çok deneyimliydi; planör geçmişi de inişi mümkün kıldı.']
    ],
    chain: ['Yakıt göstergeleri arızalı bulunur', 'Uçağa göstergeler olmadan uçuş izni verilir', 'Yakıt çubukla ölçülüp yanlış katsayıyla hesaplanır', 'Seyirde yakıt pompası uyarıları gelir', 'İki motor da durur, ekranlar kararır', 'Uçak eski askeri üsse süzülerek iner'],
    ident: ['Air Canada 143', 'Air Transat 236', 'Hapag-Lloyd 3378', 'British Airways 38'],
    reveal: {
      name: 'Gimli Planörü: Air Canada 143', when: '23 Temmuz 1983 · Gimli, Manitoba (Kanada)', toll: '69 kişinin tamamı kurtuldu',
      chapters: [
        ['Yeni Uçak, Yeni Birimler', '1983 yazında Kanada ölçü birimlerini metrik sisteme geçiriyordu. Air Canada\'nın yeni Boeing 767\'leri yakıtı kilogramla ölçen ilk uçaklarıydı. 23 Temmuz\'da Montreal\'den Ottawa üzerinden Edmonton\'a gidecek 143 sefer sayılı uçağın yakıt göstergeleri çalışmıyordu. Kaptan Robert Pearson ve yardımcı pilot Maurice Quintal, yakıtın elle ölçülüp hesaplanmasına güvendi.'],
        ['Hesap', 'Teknisyenler depolara çubuk sokup yakıtı litre olarak ölçtü. Kilograma çevirmek için 1,77 sayısını kullandılar; oysa bu sayı litreyi pounda çeviriyordu. Pilotlar hesabı tekrar etti ve aynı katsayıyı kullandı. Kâğıtta uçak 22.300 kilogram yakıtla kalkıyordu. Gerçekte depolarda 10.000 kilogramdan biraz fazla vardı; gerekenin yarısından azı.'],
        ['Sessizlik', 'Uçak 41.000 feet\'te seyrederken önce bir yakıt pompası uyarısı yandı, ardından sol motor durdu. Pilotlar Winnipeg\'e dönmeye karar verdi. Kısa süre sonra kokpitte ikisinin de daha önce hiç duymadığı uzun bir "bong" sesi duyuldu: sağ motor da durmuştu. Ekranların çoğu karardı; uçağın altından küçük bir rüzgâr türbini çıkıp temel kumandalara güç vermeye başladı.'],
        ['Gimli', 'Winnipeg\'e yükseklik yetmeyecekti. Quintal, bir zamanlar görev yaptığı eski Gimli hava üssünü önerdi. Kimse bilmiyordu ki pistlerden biri artık araba yarışlarında kullanılıyordu ve o akşam pistte aileler vardı. Pearson, planör deneyimine güvenerek fazla yüksekliği bir "yan kayış" manevrasıyla attı. Uçak piste indi, kilitlenmeyen burun takımı katlandı ve uçak burnunun üzerinde kayarak durdu. 69 kişinin hepsi kurtuldu; pistteki aileler de. Uçak onarıldı ve 2008\'e kadar uçtu.']
      ],
      lesson: 'Yakıt hesap prosedürleri ve arızalı ekipmanla uçuşa izin veren kurallar sıkılaştırıldı; iki pilotlu kokpitte görevlerin kimde olduğu netleştirildi. Olay, birim karmaşasının ne kadar tehlikeli olabileceğinin klasik örneği oldu.',
      v: { t: 'dia', n: 'fuel' },
      swiss: ['Ölçü birimi değişiminin karmaşası', 'Arızalı göstergeyle uçuş izni', 'Hesabın sahibi belirsiz', 'Yanlış katsayı']
    }
  },
  {
    id: 'c04', era: '2000\'ler', title: '208 Saniye', outcome: 'survived',
    aircraft: 'Çift motorlu dar gövdeli yolcu uçağı', phase: 'İlk tırmanış',
    prologue: 'Kış öğleden sonrası, büyük bir şehrin üzerinde gökyüzü buz gibi ve pırıl pırıl. Dar gövdeli bir jet, gökdelenlerin arasından yükseliyor; kokpitte biri on binlerce saatlik, diğeri bu uçak tipinde yeni iki pilot. Kalkıştan yaklaşık bir buçuk dakika sonra ön camda koyu gölgeler beliriyor. Gövdede ağır darbeler, motorlardan tuhaf bir ses, sonra burun keskin bir yanık kokusu. Uçak hâlâ yükseliyor, ama itki yok. Aşağıda milyonlarca insanın yaşadığı bir şehir, önlerinde soğuk ve gri bir nehir ve karar vermek için birkaç saniye.',
    clues: [
      { k: 'cvr', t: 'Kokpit ses kaydı', l: [['KAPTAN', 'Kuşlar!'], ['YARDIMCI PİLOT', 'Vay!'], ['', 'Darbe sesleri. Motor sesleri azalır.'], ['KAPTAN', 'İkisinde de devir düşüyor.'], ['KAPTAN', 'Kontrol bende.'], ['KAPTAN (kuleye)', 'Nehre ineceğiz.'], ['KAPTAN (anons)', 'Kaptanınız konuşuyor. Çarpmaya hazırlanın!']] },
      { k: 'fdr', t: 'Motor ve irtifa verisi', x: 'İki motorun devri aynı saniyelerde çok düşük değerlere iniyor. Uçak tırmanışın tepesinde süzülmeye başlıyor.', v: { t: 'fdr', series: [{ n: 'Sol motor', c: 'amber', p: [[0, .9], [.25, .9], [.3, .15], [1, .15]] }, { n: 'Sağ motor', c: 'magenta', p: [[0, .88], [.25, .88], [.32, .08], [1, .08]] }, { n: 'İrtifa', c: 'cyan', p: [[0, .05], [.25, .6], [.35, .62], [.7, .3], [1, .01]] }], marks: [[.27, 'Darbe'], [.97, 'Suya temas']] } },
      { k: 'enkaz', t: 'Motor incelemesi', x: 'Her iki motorun içinde de kuş kalıntıları bulundu; yakıt sistemlerinde kirlilik yoktu. Tüy ve DNA analizi, kalıntıların göç eden iri bir yaban kazı türüne ait olduğunu gösterdi; kuşlar, motorların sertifika testlerinde kullanılanlardan daha ağırdı.' },
      { k: 'atc', t: 'Kule kayıtları', x: 'Kontrolör ekibe önce kalkış havalimanına dönmeyi, ardından yakındaki başka bir havalimanını önerdi ve pistleri hazırlattı. Kaptan, her ikisine de ulaşamayacaklarını ve yerleşim alanına düşme riskini değerlendirdi.' },
      { k: 'belge', t: 'Simülatör deneyleri', x: 'Kurul, aynı senaryoyu simülatörde pilotlara uçurttu. Kuş çarpmasından hemen sonra dönüşe geçen pilotların bir kısmı havalimanına ulaşabildi. Ancak gerçekte olduğu gibi durumu anlayıp karar vermek için 35 saniyelik bir gecikme eklendiğinde denemelerin hiçbiri başarılı olmadı. Kullanılan çift motor kaybı kontrol listesi, çok daha yüksek irtifalar için yazılmıştı.' }
    ],
    key: [1, 2],
    cause: [
      ['Bir kaz sürüsünün iki motora birden girmesiyle iki motorda kalıcı itki kaybı', 'İki motorun devri aynı anda düştü ve iki motorda da kuş kalıntısı bulundu.'],
      ['Tek motora kuş girmesi ve ekibin sağlam motoru da yanlışlıkla rölantiye çekmesi', 'FDR iki motorun devrinin aynı saniyelerde düştüğünü gösteriyor; ekip motorlara dokunmadı.'],
      ['Kuş çarpmasının ardından yakıt sistemindeki kirliliğin motorları durdurması', 'Yakıtta kirlilik yoktu; motorların içinde kuş kalıntısı vardı.'],
      ['Kuşların hız sensörlerini tıkayıp ekibin yanlış hıza göre uçması', 'Hız bilgisi doğruydu; sorun itki kaybıydı.']
    ],
    factors: [
      ['Olayın kalkıştan hemen sonra, alçak irtifada yaşanması', 1, 'Süzülerek bir piste ulaşmak için ne yükseklik ne de zaman vardı.'],
      ['Motorların test edildiğinden daha ağır kuşlar', 1, 'Motorlar, sürüdeki iri kazlardan daha hafif kuşlara karşı sertifikalandırılmıştı.'],
      ['Çift motor kaybı kontrol listesinin yüksek irtifa için yazılmış olması', 1, 'Liste uzundu; ekip ancak bir kısmını tamamlayabildi.'],
      ['Kontrol kulesinin acil iniş için pist ayarlamaması', 0, 'Kule iki havalimanını da hemen hazırlattı.'],
      ['Uçağın yakıtının az olması', 0, 'Yakıt yeterliydi; motorlar yakıtsızlıktan değil, kuşlardan durdu.'],
      ['Uçağın azami kalkış ağırlığını aşması', 0, 'Uçak sınırlar içindeydi.']
    ],
    chain: ['Uçak kalkar ve tırmanmaya başlar', 'Kaz sürüsü iki motora birden girer', 'Kaptan kumandayı alır, yardımcı güç ünitesi çalıştırılır', 'Kule iki havalimanı önerir', 'Ekip hiçbir piste ulaşamayacağını değerlendirir', 'Uçak nehre iner, yolcular kanatlardan tahliye edilir'],
    ident: ['US Airways 1549', 'Ural Airlines 178', 'Southwest 1380', 'Air Transat 236'],
    reveal: {
      name: 'Hudson Nehri Mucizesi: US Airways 1549', when: '15 Ocak 2009 · Hudson Nehri, New York', toll: '155 kişinin tamamı kurtuldu',
      chapters: [
        ['Sıradan Bir Öğleden Sonra', '15 Ocak 2009, New York. Hava soğuk ama berrak. US Airways 1549, LaGuardia\'dan Charlotte\'a kalkıyor; Airbus A320\'de 150 yolcu ve 5 ekip üyesi var. Kaptan Chesley "Sully" Sullenberger 57 yaşında, otuz yılı aşkın deneyime sahip ve uçuş emniyeti üzerine çalışan bir pilot. Yanındaki Jeffrey Skiles deneyimli bir pilot, ama A320\'de yeni.'],
        ['Kazlar', 'Kalkıştan yaklaşık 100 saniye sonra, 2.800 feet civarında ön camda iri kuşlar belirdi. Darbeler geldi, ardından yanık kokusu. İki motorun da devri düştü. Sullenberger "Kontrol bende" dedi ve yardımcı güç ünitesini çalıştırdı; Skiles motorları yeniden çalıştırma listesine başladı. Liste yüksek irtifa için yazılmıştı; zaman ise saniyelerle ölçülüyordu.'],
        ['Hudson', 'Kontrolör Patrick Harten önce LaGuardia\'ya dönüşü, ardından New Jersey\'deki Teterboro\'yu önerdi. Sullenberger yükseklik ve hızın yetmeyeceğini, yoğun nüfuslu bir şehrin üzerine düşmenin felaket olacağını tarttı ve "Hudson\'a ineceğiz" dedi. Kabine tek bir anons yaptı: "Kaptanınız konuşuyor, çarpmaya hazırlanın." Uçak, kuş çarpmasından yaklaşık 208 saniye sonra, kanatları düz ve burnu hafif yukarıda nehre değdi.'],
        ['Kanatların Üzerinde', 'Su buz gibiydi ve akıntı hızlıydı. Yolcular kapılardan çıkıp kanatların üzerinde toplandı; feribotlar dakikalar içinde geldi. Sullenberger kabini iki kez dolaşıp kimsenin kalmadığından emin oldu ve uçaktan en son o çıktı. Uçak bugün Charlotte\'taki bir havacılık müzesinde sergileniyor.']
      ],
      lesson: 'Çift motor kaybı kontrol listeleri düşük irtifa senaryolarına göre kısaltıldı. Havalimanları çevresinde kuş izleme ve uzaklaştırma programları güçlendirildi; kuş çarpması testleri yeniden tartışmaya açıldı.',
      v: { t: 'dia', n: 'birds' },
      swiss: ['Göç rotası ile kalkış rotasının kesişmesi', 'Sertifikayı aşan kuş ağırlığı', 'Alçak irtifa, çok az zaman', 'Yüksek irtifa için yazılmış liste']
    }
  }
);
