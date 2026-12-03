/* Kara Kutu — Kaza Kırım Masası dosyaları (6/6): yeni dosyalar. Biçim için cases-5.js başlığına bakın. */
(window.KK_CASES = window.KK_CASES || []).push(
  {
    id: 'c21', era: '1980\'ler', title: 'Sessiz Uyarı', alt: ['Atlanan Satır', 'Ağustos Akşamı'], outcome: 'fatal',
    aircraft: 'Motorları kuyrukta, çift motorlu dar gövdeli jet', phase: 'Kalkış',
    prologue: 'Bir yaz akşamı, büyük bir havalimanının çevresinde gök gürültülü fırtınalar dolaşıyor. Kalkış pisti son anda değişiyor, ekip yeni hesaplar yapıyor, taksi yolunda bir dönüş kaçırılıyor ve uçak yeniden yönlendiriliyor. Kokpitte konuşmalar, telsizde yeni talimatlar, ekranda yeni rakamlar. Bu karmaşanın içinde, her uçuşta sesli okunan kısa bir liste bu kez okunmuyor. Normalde böyle bir unutkanlığı, gaz kolları ileri itildiğinde çalan bir alarm yakalar. O akşam o alarm susuyor.',
    clues: [
      { k: 'fdr', t: 'Kalkış verisi', x: 'Flap ve slat konum kanalları kalkış boyunca "kapalı" gösteriyor. Uçak pistte normalden uzun koşuyor, dik bir açıyla havalanıyor ve hemen sağa sola yalpalamaya başlıyor.', v: { t: 'fdr', series: [{ n: 'Flap konumu', c: 'amber', p: [[0, .05], [1, .05]] }, { n: 'Burun açısı', c: 'magenta', p: [[0, .2], [.5, .2], [.62, .75], [1, .7]] }, { n: 'İrtifa', c: 'cyan', p: [[0, 0], [.62, 0], [.8, .15], [.9, .12], [1, 0]] }], marks: [[.62, 'Havalanma']] } },
      { k: 'cvr', t: 'Kokpit kaydı (özet)', l: [['', 'Ekip taksiye başlarken pist değişikliği ve taksi yolu karışıklığıyla uğraşır.'], ['', 'Taksi kontrol listesi okunmaz; kalkış öncesi listede flap maddesi teyit edilmez.'], ['', 'Kalkış koşusu başlar. Kokpitte hiçbir uyarı sesi duyulmaz.'], ['', 'Uçak havalanır; lövye sarsıcısı titrer.']] },
      { k: 'enkaz', t: 'Enkaz incelemesi', x: 'Enkazda flap kolu ve kanat flapları "yukarı" konumda. Kalkış uyarı sistemine güç veren devre kesicilerden biri açık (atık) konumda bulundu; neden açık olduğu belirlenemedi.' },
      { k: 'hava', t: 'Meteoroloji', x: 'Havalimanı çevresinde gök gürültülü fırtınalar var; pist değişikliğinin sebebi de rüzgâr. Kalkış anında rüzgâr kesmesi bildirimi yok.' },
      { k: 'tanik', t: 'Görgü tanıkları', x: 'Tanıklar uçağın çok uzun koştuğunu, burnunun dik kalktığını ve sağa sola yalpaladığını anlattı. Sol kanat bir aydınlatma direğine ve bir binanın çatısına çarptı.' },
      { k: 'belge', t: 'Kalkış uyarı sistemi', x: 'Sistem, flaplar kalkış konumunda değilken gaz kolları ileri itilirse sesli uyarı vermek üzere tasarlanmış. Sistemin gücü kesildiğinde bunu ekibe ayrıca ve belirgin şekilde bildiren bir uyarı yok.' }
    ],
    key: [0, 2],
    interview: {
      who: 'İlk ulaşan itfaiyeci', intro: 'Havalimanı itfaiyesinden bir ekip şefi. O akşamı hatırlamak istemediği her halinden belli.',
      qs: [
        ['Kaza yerinde ne gördünüz?', 'Uçak havalimanının hemen dışındaki bir yolun üzerine düşmüş ve alev almıştı. Önce kimsenin kurtulamayacağını düşündük.'],
        ['Kurtulan oldu mu?', 'Enkazın içinde, hâlâ koltuğuna bağlı dört yaşında bir kız çocuğu bulduk. Yanıkları ve kırıkları vardı, ama yaşıyordu. Uçaktaki tek kurtulan oydu.'],
        ['Kokpitte dikkatinizi çeken bir şey oldu mu?', 'Flap kolunun yukarı konumda olduğunu müfettişlerle birlikte gördük. Kanatlardaki flaplar da kapalıydı.'],
        ['Yerde kimse etkilendi mi?', 'Uçak yoldaki araçlara çarptı; yerde de iki kişi hayatını kaybetti.']
      ]
    },
    cause: [
      ['Flapların kalkış için açılmaması ve uyarı sisteminin susması', 'Kanatlar kalkış için gereken kaldırmayı üretemedi; uyarı sistemi gücü kesik olduğu için sustu.'],
      ['Kalkış sırasında güçlü bir rüzgâr kesmesine yakalanılması', 'Rüzgâr kesmesi bildirimi yoktu ve FDR bunu göstermiyor; flaplar kapalıydı.'],
      ['Motorlardan birinin kalkış koşusunda güç kaybedip uçağı yavaşlatması', 'İki motor da tam güç veriyordu.'],
      ['Uçağın azami kalkış ağırlığını aşması', 'Uçak sınırlar içindeydi.'],
      ['Kanatlarda biriken buzun kaldırmayı bozması', 'Bir yaz akşamıydı; buzlanma yoktu.'],
      ['Pistteki suyun uçağı yavaşlatıp kalkışı uzatması', 'Koşu uzundu çünkü kanatlar kalkış ayarında değildi.']
    ],
    factors: [
      ['Taksi kontrol listesinin atlanması', 1, 'Flapları kalkış konumuna getirme adımı bu listedeydi.'],
      ['Kalkış uyarı sisteminin gücünün kesik olması', 1, 'Son savunma hattı, tam ihtiyaç anında sessiz kaldı.'],
      ['Pist ve taksi değişikliklerinin yarattığı yoğun iş yükü', 1, 'Dikkat yeni hesaplara ve taksi yoluna dağıldı.'],
      ['Uyarı sisteminin gücünün kesik olduğunu ekibe bildirmeyen tasarım', 1, 'Ekip, alarmın çalışmadığını bilemezdi.'],
      ['Rüzgâr kesmesi', 0, 'Kalkış anında bildirilmedi.'],
      ['Motor arızası', 0, 'Motorlar normal çalışıyordu.'],
      ['Kanat buzlanması', 0, 'Yaz akşamıydı.'],
      ['Kulenin yanlış piste kalkış izni vermesi', 0, 'Uçak doğru piste, verilen izinle kalktı.']
    ],
    chain: ['Ekip taksi sırasında pist değişikliği ve yanlış dönüşle uğraşır', 'Taksi kontrol listesi atlanır, flaplar açılmaz', 'Kalkış uyarı sistemi gücü kesik olduğu için susar', 'Uçak uzun bir koşudan sonra dik bir açıyla havalanır', 'Kanat bir direğe çarpar, uçak yuvarlanır', 'Uçak yola düşer; dört yaşında bir çocuk tek kurtulan olur'],
    ident: ['Northwest 255', 'Spanair 5022', 'Delta 1141', 'LAPA 3142', 'Mandala Airlines 091'],
    reveal: {
      name: 'Northwest 255 (Detroit)', when: '16 Ağustos 1987 · Detroit, Michigan (ABD)', toll: '154 ölü (yerde 2) · 1 kurtulan',
      chapters: [
        ['Detroit', '16 Ağustos 1987 akşamı Northwest 255, Detroit\'ten Phoenix\'e kalkmaya hazırlanıyordu. MD-82\'de 149 yolcu ve 6 ekip üyesi vardı. Havalimanının çevresinde gök gürültülü fırtınalar dolaşıyordu ve kalkış pisti değiştirildi. Ekip yeni pist için hesapları güncellerken taksi yolunda bir dönüşü kaçırdı ve yeniden yönlendirildi.'],
        ['Atlanan Liste', 'Bu karışıklık arasında taksi kontrol listesi okunmadı. Listenin maddelerinden biri flapları ve slatları kalkış konumuna getirmekti. Normalde böyle bir unutkanlığı, gaz kolları ileri itildiğinde çalan bir kalkış uyarısı yakalardı. Ama o akşam uyarı sisteminin gücü kesikti; neden kesik olduğu hiçbir zaman kesin olarak anlaşılamadı.'],
        ['Kalkış', 'Uçak pistte uzun bir koşudan sonra havalandı, ama kanatlar yeterli kaldırma üretemiyordu. Lövye sarsıcısı titredi, uçak sağa sola yalpaladı. Sol kanat bir aydınlatma direğine ve bir binanın çatısına çarptı; uçak ters dönerek havalimanının hemen dışındaki yola düştü ve alev aldı. Uçaktaki 154 kişi ve yerde 2 kişi hayatını kaybetti.'],
        ['Tek Kurtulan', 'Enkazı tarayan itfaiyeciler, koltuğuna bağlı halde dört yaşında bir kız çocuğu buldu: Cecelia Cichan. Annesi, babası ve ağabeyi kazada ölmüştü; o, ağır yaralarla hayatta kaldı. NTSB, kazanın kontrol listesinin atlanmasından kaynaklandığını, kalkış uyarı sisteminin de güç kaybı yüzünden son savunma hattı olamadığını belirledi.']
      ],
      lesson: 'Kontrol listelerinin bölünmeden ve sesli okunması yeniden vurgulandı; kalkış uyarı sistemlerinin güç kaybının ekibe bildirilmesi önerildi. Aynı tür hata 1988\'de Delta 1141\'de ve 2008\'de Spanair 5022\'de tekrarlandı.',
      v: { t: 'plane', k: 'ttail', label: 'McDonnell Douglas MD-82' },
      swiss: ['Taksi sırasında yoğun iş yükü', 'Atlanan kontrol listesi', 'Gücü kesik uyarı sistemi', 'Flapsız kalkış']
    }
  },
  {
    id: 'c22', era: '1990\'lar', title: 'Bir Uyarı Işığı', alt: ['Gece Tırmanışı', 'Ormandaki Enkaz'], outcome: 'fatal',
    aircraft: 'Çift motorlu geniş gövdeli yolcu uçağı', phase: 'Tırmanış',
    prologue: 'Bir mayıs gecesi, tropik bir başkentin havalimanından Avrupa\'ya giden geniş gövdeli bir jet kalkıyor. Kabin tam dolu: tatilden dönenler, iş insanları, yeni evli çiftler. Uçağın burnunda ünlü bir bestecinin adı yazılı. Kalkıştan birkaç dakika sonra kokpitteki ekranda küçük, sarı bir ışık yanıyor. Pilotlar el kitabını açıyor, ilgili sayfayı buluyor ve rahatlıyor: yapılacak bir şey yok, büyük olasılıkla nemden. Uçak tırmanmaya devam ediyor. On dakika sonra kokpitte bir pilot, inanmayan bir sesle, tek bir cümle kuruyor.',
    clues: [
      { k: 'cvr', t: 'Kokpit kaydı (özet)', l: [['', 'Kalkıştan birkaç dakika sonra ekranda ters itki sistemiyle ilgili bir uyarı ışığı yanar.'], ['YARDIMCI PİLOT', 'El kitabına bakar; bunun nem kaynaklı olabileceğini ve bir işlem gerekmediğini söyler.'], ['', 'Dakikalar sonra:'], ['YARDIMCI PİLOT', 'Ters itki açıldı!'], ['', 'Birkaç saniye sonra kayıt sona erer.']] },
      { k: 'enkaz', t: 'Enkaz incelemesi', x: 'Enkaz geniş bir ormanlık alana yayılmış; uçak havada parçalanmış. Sol motorun ters itki mekanizması açık konumda bulundu. Kargo bölmesinde patlayıcı izi yok.' },
      { k: 'radar', t: 'Radar kaydı', x: 'Uçak tırmanışta yaklaşık 24.000 feet\'teyken radar izi aniden bozuluyor. Hız birkaç saniye içinde çok yükseliyor ve iz kayboluyor.' },
      { k: 'belge', t: 'Simülatör denemesi', x: 'Havayolunun kurucusu kazadan sonra simülatörde aynı koşulları denedi: tırmanış sırasında, yüksek güçteyken bir motorun ters itkisi açıldığında pilotlar uçağı kurtaramadı. Üretici başlangıçta bu durumun kurtarılabilir olduğunu söylüyordu.' },
      { k: 'bakim', t: 'Ters itki sistemi notu', x: 'Ters itkinin uçuşta açılmasını önleyen birden fazla kilit vardı. Soruşturma, elektrik ya da valf kaynaklı bir arızanın bu korumaları aşabileceğini ortaya koydu; kesin arıza noktası enkazda belirlenemedi.' },
      { k: 'hava', t: 'Meteoroloji', x: 'Gece, rota üzerinde hafif bulutlar; fırtına ya da yıldırım bildirimi yok.' }
    ],
    key: [1, 0],
    interview: {
      who: 'Simülatör deneylerini yapan eğitim kaptanı', intro: 'Kazadan sonra aynı senaryoyu defalarca simülatörde uçmuş bir eğitim kaptanı.',
      qs: [
        ['Simülatörde neyi denediniz?', 'Tırmanışta, yüksek güçteyken bir motorun ters itkisinin açılmasını. Ekip önceden haberdar olsa bile uçak saniyeler içinde yatıyor ve kontrol edilemiyordu.'],
        ['Üretici ne diyordu?', 'Önce böyle bir durumun kurtarılabilir olduğunu söylediler. Deneylerden sonra değerlendirmeleri değişti.'],
        ['Pilotlar uyarıyı neden önemsemedi?', 'El kitabı o ışık için bir işlem gerektirmiyordu. Ekip yazılanı yaptı; ışığın neyin habercisi olabileceği hiçbir yerde anlatılmıyordu.'],
        ['Sonra ne değişti?', 'Ters itki sistemlerine, uçuşta açılmayı mekanik olarak engelleyen ek kilitler eklendi.']
      ]
    },
    cause: [
      ['Bir motorun ters itkisinin tırmanışta kendiliğinden açılması', 'Açılan ters itki sol kanadın kaldırmasını bozdu; uçak saniyeler içinde yattı ve aşırı hızla parçalandı.'],
      ['Kargo bölmesinde patlayan bir bombanın uçağı parçalaması', 'İlk akla gelen buydu, ama patlayıcı izi bulunmadı.'],
      ['Motor yangınının yayılıp sol kanadın yapısını eritmesi', 'Yangın izi yoktu; ters itki kapakları açık bulundu.'],
      ['Pilotların uyarı sonrası otopilotu kapatıp uçağı aşırı hıza sokması', 'Pilotlar uyarıyı işlemsiz bıraktı; aşırı hız ters itkinin açılmasının sonucuydu.'],
      ['Kuyrukta yapısal bir kopmanın uçağı dengesizleştirmesi', 'Kopmalar dalıştan sonra, aşırı hız nedeniyle oldu.'],
      ['Fırtına hücresinde şiddetli türbülansa girilmesi', 'Rota üzerinde fırtına yoktu.']
    ],
    factors: [
      ['Ters itki kilitlerinin tek bir arızayla aşılabilmesi', 1, 'Birden fazla koruma vardı, ama tek bir elektrik ya da valf arızası onları aşabiliyordu.'],
      ['Uyarı ışığının ciddiyetinin el kitabında yansıtılmaması', 1, 'Işık, ekibe yapılacak bir şey olmadığını söylüyordu.'],
      ['Tam güçte açılan ters itkinin kurtarılamaz olması', 1, 'Simülatör denemeleri bunu açıkça gösterdi.'],
      ['Üreticinin bu senaryoyu gerçek koşullarda yeterince test etmemesi', 1, 'Kurtarılabilir olduğu varsayımı, düşük hızlı testlere dayanıyordu.'],
      ['Kargo bölmesindeki patlayıcı', 0, 'Patlayıcı izi yoktu.'],
      ['Motor yangını', 0, 'Yangın izi bulunmadı.'],
      ['Aşırı yük', 0, 'Uçak sınırlar içindeydi.'],
      ['Fırtına', 0, 'Hava sakindi.']
    ],
    chain: ['Kalkıştan sonra ters itkiyle ilgili bir uyarı ışığı yanar', 'Ekip el kitabına bakar, işlem gerekmediğine karar verir', 'Tırmanışta sol motorun ters itkisi kendiliğinden açılır', 'Uçak saniyeler içinde sola yatar ve dalışa geçer', 'Aşırı hızla uçak havada parçalanır', 'Simülatör deneyleri durumun kurtarılamaz olduğunu gösterir'],
    ident: ['Lauda Air 004', 'TAM 402', 'Air India 182', 'Pan Am 103', 'Air Inter 148'],
    reveal: {
      name: 'Lauda Air 004 "Mozart"', when: '26 Mayıs 1991 · Suphan Buri, Tayland', toll: '223 ölü · kurtulan yok',
      chapters: [
        ['Mozart', '26 Mayıs 1991 gecesi Lauda Air 004, Hong Kong\'dan gelip Bangkok üzerinden Viyana\'ya uçacaktı. Boeing 767\'nin burnunda "Mozart" adı yazıyordu. Havayolunun sahibi, üç kez Formula 1 dünya şampiyonu olmuş Niki Lauda\'ydı. Uçakta 213 yolcu ve 10 ekip üyesi vardı. Kaptan Thomas Welch ve yardımcı pilot Josef Thurner kokpitteydi.'],
        ['Bir Işık', 'Kalkıştan birkaç dakika sonra ekranda ters itki sistemiyle ilgili bir uyarı ışığı yandı. Pilotlar el kitabına baktı; yazılana göre bu ışık için yapılacak bir şey yoktu, büyük olasılıkla nem kaynaklıydı. Uçak tırmanmaya devam etti.'],
        ['On Beş Dakika', 'Kalkıştan yaklaşık on beş dakika sonra, 24.000 feet civarında sol motorun ters itkisi kendiliğinden açıldı. Motorun havayı geriye değil öne yönlendirmesi, sol kanadın kaldırmasını bir anda bozdu. Thurner\'ın "Ters itki açıldı!" sözlerinden saniyeler sonra uçak sola yattı, dalışa geçti ve aşırı hızla havada parçalandı. Enkaz Tayland\'ın Suphan Buri bölgesindeki ormanlık tepelere dağıldı; 223 kişinin hepsi hayatını kaybetti.'],
        ['Lauda\'nın Israrı', 'Üretici başlangıçta uçuşta açılan bir ters itkinin kurtarılabilir olduğunu savundu. Niki Lauda bizzat simülatöre girdi ve denemelerin hiçbirinde uçağı kurtaramadı; üreticiden kamuoyu önünde açıklama istedi. Tayland\'ın soruşturması kesin arıza noktasını belirleyemedi, ama sonuç netti: tasarım, böyle bir açılmaya izin vermemeliydi.']
      ],
      lesson: 'Ters itki sistemlerine uçuşta açılmayı mekanik olarak engelleyen ek kilitler eklendi; sertifikasyonda "bu arıza kurtarılabilir" varsayımlarının gerçekçi koşullarda sınanması önem kazandı.',
      v: { t: 'plane', k: 'jet2', label: 'Boeing 767-300ER' },
      swiss: ['Tek arızayla aşılabilen kilitler', 'Ciddiyeti yansıtmayan el kitabı', 'Test edilmemiş senaryo', 'Tam güçte açılan ters itki']
    }
  },
  {
    id: 'c23', era: '2000\'ler', title: 'Akdeniz Üzerinde Sessizlik', alt: ['Benzer Numara', 'Kanadın Üzerinde'], outcome: 'fatal',
    aircraft: 'Çift motorlu turboprop bölgesel uçak', phase: 'Seyir',
    prologue: 'Bir ağustos öğleden sonrası, Akdeniz\'in üzerinde pervaneli bir bölgesel uçak. Yolcuların çoğu tatile gidiyor; aşağıda deniz masmavi. Birkaç gün önce uçağın yakıt göstergesi arızalanmış ve değiştirilmiş; yeni gösterge sorunsuz çalışıyor, rakamlar makul. Ekip göstergeye bakıyor, yakıt yeterli görünüyor. Sonra sağdaki pervane yavaşlıyor ve duruyor. Pilotlar göstergeye yeniden bakıyor: depolarda hâlâ yakıt var. Dakikalar sonra soldaki pervane de duruyor.',
    clues: [
      { k: 'bakim', t: 'Parça kaydı', x: 'Uçağın yakıt miktar göstergesi birkaç gün önce değiştirilmiş. Takılan gösterge, aynı üreticinin daha küçük bir modeline ait. Parça numaraları birbirine çok benziyor ve gösterge yuvaya sorunsuz oturuyor.' },
      { k: 'belge', t: 'Yakıt planı ve gösterge', x: 'Ekip göstergeye güvenerek ek yakıt almadı. Önceki uçuşlarda kullanılan yakıt ile göstergedeki miktar karşılaştırılmadı; karşılaştırılsaydı büyük bir fark görülecekti.' },
      { k: 'fdr', t: 'Motor ve irtifa verisi', x: 'Önce sağ, birkaç dakika sonra sol motor duruyor. Gösterge hâlâ yakıt olduğunu gösteriyor. Uçak süzülerek alçalıyor.', v: { t: 'fdr', series: [{ n: 'Sağ motor', c: 'magenta', p: [[0, .8], [.4, .8], [.43, .02], [1, .02]] }, { n: 'Sol motor', c: 'amber', p: [[0, .78], [.55, .78], [.58, .02], [1, .02]] }, { n: 'İrtifa', c: 'cyan', p: [[0, .75], [.43, .75], [.7, .45], [1, 0]] }], marks: [[.43, 'Sağ motor durur'], [.58, 'Sol motor durur'], [1, 'Suya iniş']] } },
      { k: 'cvr', t: 'Kokpit kaydı (özet)', l: [['', 'Ekip motorları yeniden çalıştırmayı dener; olmaz.'], ['', 'En yakın büyük havalimanına yönelinir, ama ulaşılamayacağı anlaşılır.'], ['', 'Ekip denize inmeye karar verir.']] },
      { k: 'enkaz', t: 'Enkaz incelemesi', x: 'Uçak denizde üç parçaya ayrıldı. Depolarda neredeyse hiç yakıt kalmamıştı, oysa gösterge yeterli yakıt olduğunu gösteriyordu. Pervaneler tüy (rüzgâra paralel) konumunda değildi.' },
      { k: 'hava', t: 'Meteoroloji', x: 'Hava açık, deniz sakin.' }
    ],
    key: [0, 4],
    interview: {
      who: 'Bakım teknisyeni', intro: 'Göstergeyi değiştiren ekipten bir teknisyen. Belgeleri masaya yayıyor.',
      qs: [
        ['Göstergeyi neden değiştirdiniz?', 'Eski gösterge arızalıydı. Parça sisteminde aradığımız numaraya çok benzeyen bir gösterge çıktı ve onu taktık.'],
        ['Parçanın farklı olduğunu nasıl anlamadınız?', 'Yuvaya tam oturdu, bağlantıları aynıydı. Ekranda rakamlar makul görünüyordu.'],
        ['Yakıtı başka bir yolla doğruladınız mı?', 'Depoları ölçmek ya da tüketimi hesaplamak aklımıza gelmedi; gösterge çalışıyor görünüyordu.'],
        ['Sonra ne öğrendiniz?', 'Küçük modelin göstergesi, büyük modelin depolarında olduğundan çok daha fazla yakıt gösteriyormuş.']
      ]
    },
    cause: [
      ['Yanlış tip yakıt göstergesi yüzünden yakıtın fark edilmeden bitmesi', 'Gösterge fazla yakıt gösterdi; uçak yetersiz yakıtla kalktı ve iki motor da yakıtsız kaldı.'],
      ['Yakıt hattındaki bir sızıntının yakıtı seyirde fark edilmeden tüketmesi', 'Sızıntı yoktu; depolar baştan eksikti.'],
      ['Depolara su karışmış yakıt konulup iki motorun birden durması', 'Yakıt temizdi; depolar boştu.'],
      ['Pervane hız ayarlayıcısının arızalanıp iki motoru durdurması', 'Motorlar yakıtsızlıktan durdu.'],
      ['Yakıt pompalarının bir elektrik arızasıyla aynı anda durması', 'Pompalar çalışıyordu; pompalanacak yakıt yoktu.'],
      ['Kötü hava nedeniyle denize zorunlu iniş yapılması', 'Hava açıktı.']
    ],
    factors: [
      ['Parça numaralarının birbirine çok benzemesi', 1, 'Farklı modellere ait parçalar sistemde kolayca karıştı.'],
      ['Takılan parçanın uçak tipiyle uyumunun doğrulanmaması', 1, 'Parça fiziksel olarak uydu; kimse uygun olup olmadığını sormadı.'],
      ['Ekibin yakıt tüketimini göstergeyle karşılaştırmaması', 1, 'Basit bir hesap, farkı ortaya çıkarabilirdi.'],
      ['Motorlar durduktan sonra pervanelerin tüy konumuna alınmaması', 1, 'Bu, sürüklemeyi artırıp süzülme mesafesini kısalttı.'],
      ['Yakıt hattında sızıntı', 0, 'Sızıntı yoktu.'],
      ['Kötü hava', 0, 'Hava açıktı.'],
      ['Uçağın aşırı yüklenmesi', 0, 'Uçak sınırlar içindeydi.'],
      ['Yanlış yakıt türü', 0, 'Yakıt doğruydu; yalnızca yetersizdi.']
    ],
    chain: ['Arızalı yakıt göstergesi değiştirilir', 'Benzer numaralı, başka tipe ait gösterge takılır', 'Gösterge depolarda olduğundan çok fazla yakıt gösterir', 'Ekip ek yakıt almadan uçuşa çıkar', 'Seyirde iki motor da yakıtsızlıktan durur', 'Uçak denize iner ve parçalanır'],
    ident: ['Tuninter 1153', 'Air Transat 236', 'Air Canada 143', 'Hapag-Lloyd 3378', 'Avianca 52'],
    reveal: {
      name: 'Tuninter 1153', when: '6 Ağustos 2005 · Capo Gallo açıkları, Palermo (İtalya)', toll: '16 ölü · 23 kurtulan',
      chapters: [
        ['Bari\'den Cerbe\'ye', '6 Ağustos 2005\'te Tunus havayolu Tuninter\'in ATR 72\'si, İtalya\'nın Bari kentinden Tunus\'taki Cerbe adasına uçuyordu. Uçakta 35 yolcu ve 4 ekip üyesi vardı. Birkaç gün önce uçağın yakıt miktar göstergesi arızalandığı için değiştirilmişti.'],
        ['Yanlış Gösterge', 'Teknisyenler, parça sisteminde aradıkları numaraya çok benzeyen bir gösterge buldu. Bu gösterge aslında aynı üreticinin daha küçük modeli ATR 42 içindi; yuvaya sorunsuz oturuyor, makul görünen rakamlar gösteriyordu. Ama ATR 72\'nin daha büyük depolarında, gerçekte olduğundan çok daha fazla yakıt gösteriyordu. Ekip göstergeye güvendi ve ek yakıt almadı.'],
        ['Sessiz Pervaneler', 'Sicilya açıklarında önce sağ, ardından sol motor durdu. Gösterge hâlâ yakıt olduğunu söylüyordu. Ekip motorları yeniden çalıştırmaya çalıştı ve Palermo\'ya yöneldi, ama ulaşamayacaklarını anladı. Uçak, Palermo yakınlarındaki Capo Gallo açıklarında denize indi ve üç parçaya ayrıldı.'],
        ['Kanadın Üzerinde', 'Kurtulanlar, su üstünde kalan kanada tutunarak kurtarma teknelerini bekledi. 39 kişiden 16\'sı hayatını kaybetti, 23\'ü kurtuldu. İtalyan kaza kurumu ANSV, yanlış göstergenin takılmasını, yakıtın başka yollarla doğrulanmamasını ve motorlar durduktan sonra pervanelerin tüy konumuna alınmamasını kazanın halkaları olarak sıraladı.']
      ],
      lesson: 'Parça numarası benzeyen ama farklı tiplere ait parçaların karışmaması için kayıt sistemleri değiştirildi ve göstergelerin yanlış tipe takılması zorlaştırıldı. Ekiplerin yakıtı yalnızca göstergeyle değil, tüketim hesabıyla da doğrulaması vurgulandı.',
      v: { t: 'plane', k: 'prop', label: 'ATR 72' },
      swiss: ['Benzer parça numaraları', 'Uyumluluğun doğrulanmaması', 'Yakıtın tek kaynaktan izlenmesi', 'Tüy konumuna alınmayan pervaneler']
    }
  },
  {
    id: 'c24', era: '2000\'ler', title: 'Sakin Gökyüzünde Dalış', alt: ['Çelişen Uyarılar', 'Hayalet Veri'], outcome: 'survived',
    aircraft: 'Çift motorlu, fly-by-wire geniş gövdeli yolcu uçağı', phase: 'Seyir',
    prologue: 'Öğle saatleri, okyanus kıyısı boyunca uzanan bir rota. Hava pırıl pırıl, türbülans yok; kemer ışıkları sönük, yolcular koridorda dolaşıyor, kabin görevlileri öğle yemeğini topluyor. Kokpitte otopilot birden bağlantıyı kesiyor ve ekranlar birbirini tutmayan uyarılarla doluyor: aynı anda hem fazla hızlı hem de stall\'a yakın. İkisi birden doğru olamaz. Pilotlar hangisine inanacaklarını tartarken, hiçbir kumandaya dokunmadıkları halde uçağın burnu bir anda aşağı iniyor.',
    clues: [
      { k: 'fdr', t: 'Uçuş verisi', x: 'Üç hava veri biriminden biri, saniyede birkaç kez çok yüksek ve anlamsız hücum açısı değerleri üretiyor; diğer ikisi normal. Pilot girdisi olmadan iki kez sert burun aşağı komutu var. İlk dalışta birkaç saniyede yaklaşık 650 feet kayboluyor.', v: { t: 'fdr', series: [{ n: 'Birim 1 hücum açısı', c: 'red', p: [[0, .2], [.2, .2], [.22, .9], [.23, .2], [.27, .88], [.28, .2], [.5, .2], [.52, .92], [.53, .2], [1, .2]] }, { n: 'Diğer birimler', c: 'green', p: [[0, .2], [1, .2]] }, { n: 'İrtifa', c: 'cyan', p: [[0, .8], [.27, .8], [.33, .6], [.5, .62], [.56, .5], [1, .5]] }], marks: [[.28, 'Birinci dalış'], [.54, 'İkinci dalış']] } },
      { k: 'cvr', t: 'Kokpit kaydı (özet)', l: [['', 'Otopilot kendiliğinden ayrılır; ekranlarda aynı anda aşırı hız ve stall uyarıları belirir.'], ['', 'Kaptan kumandayı alır.'], ['', 'Birkaç dakika sonra, hiçbir girdi yokken uçak sert biçimde burun aşağı yapar. Kaptan lövyeyi geri çeker; uçak bir süre tepki vermez, sonra toparlanır.']] },
      { k: 'tanik', t: 'Kabin ifadeleri', x: 'Kemeri bağlı olmayan yolcular ve kabin görevlileri tavana çarptı; tavan panelleri kırıldı. Kemeri bağlı olan yolcuların çoğu yaralanmadı.' },
      { k: 'belge', t: 'Uçuş bilgisayarı tasarımı', x: 'Uçuş bilgisayarı, tek bir hatalı hücum açısı değerini kısa bir süre görmezden gelecek şekilde tasarlanmıştı. Ancak hatalı değerler belirli aralıklarla tekrar gelince algoritma bunları gerçek kabul edebiliyordu.' },
      { k: 'bakim', t: 'Veri birimi kaydı', x: 'Arızalı birimin kayıtlarında rastgele ve çok yüksek değerler üreten bir arıza davranışı görülüyor. Aynı model birimlerde daha önce de benzer, açıklanamayan bir olay yaşanmıştı. Kabindeki elektronik cihazlarla bağlantı bulunamadı.' },
      { k: 'hava', t: 'Meteoroloji', x: 'Rota üzerinde türbülans bildirimi yok; hava sakin ve açık.' }
    ],
    key: [0, 3],
    interview: {
      who: 'Kokpitteki kaptan', intro: 'Eski bir savaş pilotu. O günü anlatırken sesi sakin, ama elleri hâlâ lövyeyi tutuyormuş gibi.',
      qs: [
        ['İlk ne fark ettiniz?', 'Otopilot ayrıldı ve ekranlar aynı anda hem aşırı hız hem stall uyarısı vermeye başladı. İkisi aynı anda doğru olamazdı.'],
        ['Burun aşağı indiğinde ne yaptınız?', 'Lövyeyi geri çektim ama uçak bir süre cevap vermedi. Sonra toparlandı. Birkaç dakika sonra aynısı tekrar oldu.'],
        ['Neden en yakın havalimanına indiniz?', 'Kabinde ağır yaralılar vardı ve bilgisayarların ne zaman yine aynı şeyi yapacağını bilmiyorduk. Kıyıdaki bir askeri üsse yöneldik.'],
        ['Yolculara ne söylemek istersiniz?', 'Oturduğunuz sürece kemerinizi bağlı tutun. O gün kemeri bağlı olanların çoğu tek bir çizik almadan indi.']
      ]
    },
    cause: [
      ['Hatalı sensör verisine uçuş bilgisayarının burun aşağı tepki vermesi', 'Aralıklı hatalı hücum açısı değerleri koruma algoritmasından geçti; bilgisayar stall\'u önlemek için burnu aşağı itti.'],
      ['Uyarısız gelen şiddetli bir açık hava türbülansına girilmesi', 'Rota üzerinde türbülans yoktu; dalış bilgisayar komutuyla oldu.'],
      ['Yolcuların elektronik cihazlarının uçuş sistemlerinde parazit yaratması', 'Bu iddia ortaya atıldı, ama soruşturma bunu destekleyen bir bulgu bulamadı.'],
      ['Yardımcı pilotun koltuğunu ayarlarken kumandaya yanlışlıkla yaslanması', 'Pilot girdisi yoktu; komut bilgisayardan geldi.'],
      ['Stabilizer trim motorunun arızalanıp burnu aşağı itmesi', 'Trim normaldi; burun aşağı komutu uçuş kontrol bilgisayarlarından geldi.'],
      ['Otopilotun yanlış irtifa ve dikey hız değerleriyle programlanması', 'Otopilot olayın başında ayrılmıştı.']
    ],
    factors: [
      ['Veri biriminin nadir görülen bir arıza davranışı', 1, 'Birim saniyede birkaç kez anlamsız değerler üretti.'],
      ['Algoritmanın aralıklı hatalı değerleri ayıklayamaması', 1, 'Belirli aralıklarla gelen hatalar süzgeçten geçti.'],
      ['Çelişkili uyarıların ekibin durumu anlamasını zorlaştırması', 1, 'Aynı anda aşırı hız ve stall uyarısı, hangi bilgiye güvenileceğini belirsizleştirdi.'],
      ['Yaralanmaları artıran: kemerlerin bağlı olmaması', 1, 'Kemeri bağlı olmayanlar tavana çarptı; bağlı olanlar büyük ölçüde korundu.'],
      ['Kabindeki dizüstü bilgisayarların paraziti', 0, 'Bulgu bulunamadı.'],
      ['Pilotların yanlış kumanda girdisi', 0, 'Dalışlar pilot girdisi olmadan oldu.'],
      ['Türbülans', 0, 'Hava sakindi.'],
      ['Yakıt dengesizliği', 0, 'Yakıt normaldi.']
    ],
    chain: ['Veri birimlerinden biri ani, hatalı değerler üretmeye başlar', 'Otopilot ayrılır, ekranlar çelişkili uyarılarla dolar', 'Uçuş bilgisayarı hatalı değere tepki verip burnu aşağı iter', 'Kemeri bağlı olmayan yolcular tavana çarpar', 'Birkaç dakika sonra ikinci bir dalış yaşanır', 'Uçak kıyıdaki bir askeri üsse acil iniş yapar'],
    ident: ['Qantas 72', 'Malaysia Airlines 124', 'Qantas 32', 'Air France 447', 'Lion Air 610'],
    reveal: {
      name: 'Qantas 72 (Learmonth)', when: '7 Ekim 2008 · Batı Avustralya kıyısı', toll: 'Ölen yok · 100\'ü aşkın yaralı',
      chapters: [
        ['Singapur–Perth', '7 Ekim 2008\'de Qantas 72, Singapur\'dan Perth\'e uçuyordu. Airbus A330\'da 303 yolcu ve 12 ekip üyesi vardı. Kaptan Kevin Sullivan eskiden ABD Donanması\'nda savaş pilotuydu. Uçak Batı Avustralya kıyısı boyunca 37.000 feet\'te, sakin bir gökyüzünde seyrediyordu.'],
        ['Çelişen Uyarılar', 'Öğle saatlerinde otopilot kendiliğinden ayrıldı ve ekranlar birbirini tutmayan uyarılarla doldu: aynı anda hem aşırı hız hem stall. Uçağın hızını, irtifasını ve hücum açısını ölçen üç veri biriminden biri, saniyede birkaç kez anlamsız değerler üretmeye başlamıştı.'],
        ['İki Dalış', 'Pilotlar durumu anlamaya çalışırken, hiçbir kumanda girdisi olmadan uçağın burnu sertçe aşağı indi; birkaç saniyede yaklaşık 650 feet kaybedildi. Kemeri bağlı olmayan yolcular ve kabin görevlileri tavana çarptı, tavan panelleri parçalandı. Birkaç dakika sonra ikinci bir dalış geldi. Sullivan ve ekibi, Learmonth\'taki bir hava üssüne acil iniş yaptı. Yaralı sayısı yüzü aşıyordu; bazıları ağır yaralıydı.'],
        ['Süzgeçten Kaçan Veri', 'Avustralya Ulaştırma Güvenliği Bürosu, uçuş bilgisayarlarının tek bir hatalı değeri kısa bir süre görmezden gelecek şekilde tasarlandığını, ama belirli aralıklarla tekrarlanan hatalı değerlerin bu süzgeçten geçebildiğini belirledi. Veri birimindeki arızanın kesin sebebi bulunamadı. Yolcuların elektronik cihazlarının sebep olduğu yönündeki iddialar desteklenmedi.']
      ],
      lesson: 'Uçuş bilgisayarlarının hatalı veri ayıklama algoritması değiştirildi. Olay, yolcuların oturdukları sürece kemerlerini bağlı tutmasının neden önemli olduğunun en çarpıcı örneklerinden biri oldu.',
      v: { t: 'big', val: '650 ft', lbl: 'İLK DALIŞ', sub: 'Birkaç saniyede, pilot girdisi olmadan', color: 'red' },
      swiss: ['Nadir görülen veri birimi arızası', 'Aralıklı hataları geçiren algoritma', 'Çelişkili uyarılar', 'Bağlanmamış kemerler']
    }
  }
);
