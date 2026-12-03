/* Kara Kutu — Kaza Kırım Masası dosyaları (5/6): yeni dosyalar.
   Biçim cases-1.js ile aynıdır; ek olarak:
   alt        başlık varyantları (her girişte biri seçilir)
   interview  sorgu: { who, intro, qs: [[soru, cevap], ...] } — belgelenmiş bulgulara dayanan canlandırma
   cause / factors / ident havuzdur: oyun her açılışta doğru cevapla birlikte rastgele çeldiriciler seçer. */
(window.KK_CASES = window.KK_CASES || []).push(
  {
    id: 'c17', era: '1990\'lar', title: 'Gece Vardiyası', alt: ['Göz Kararı', 'Açık Kokpit'], outcome: 'survived',
    aircraft: 'Motorları kuyrukta, çift motorlu dar gövdeli yolcu uçağı', phase: 'Tırmanış',
    prologue: 'Bir gece önce, büyük bir hangarın loş ışıkları altında tek bir adam bir uçağın ön camını değiştiriyor. Vardiya kısa, personel az, iş sabaha bitmeli. Parça deposunda kimse yok. Adam eski cıvatalardan birini avucuna alıp dolaptaki kutulara bakıyor, göz kararı benzerini seçiyor ve işi bitiriyor. Sabah güneşli, tatil uçuşu dolu. Uçak tırmanırken kaptan omuz kemerini gevşetiyor. Kabin görevlisi kahve getirmek için kokpit kapısını açtığı anda, ön camın olduğu yerde bir uğultu ve gökyüzü beliriyor.',
    clues: [
      { k: 'enkaz', t: 'Bulunan ön cam', x: 'Ön cam, rotanın altındaki bir tarlada neredeyse sağlam halde bulundu. Cam kırılmamış; çerçevesindeki cıvata deliklerinin dişlerinde, cıvataların yuvalarından sıyrılarak çıktığını gösteren izler var.' },
      { k: 'bakim', t: 'İş kartı ve parça listesi', x: 'Ön cam uçuştan yaklaşık 27 saat önce, gece vardiyasında değiştirilmiş.\nSökülen eski cıvatalar: A211-7D\nTakılan yeni cıvatalar: 84 adet A211-8C, 6 adet A211-7D\nParça kataloğuna göre doğru cıvata: A211-8D\nNot: 8C ile 8D arasındaki çap farkı yaklaşık 0,66 mm; 7D ise doğrusundan kısadır.' },
      { k: 'belge', t: 'Ön cam tasarımı', x: 'Bu tipte ön cam gövdenin dışından takılır ve çerçeveye cıvatalarla tutturulur. Uçuşta kabin basıncı camı dışarı doğru iter; yani yükün tamamını cıvatalar taşır.' },
      { k: 'cvr', t: 'Kokpit kaydı (özet)', l: [['', 'Tırmanış sırasında yüksek bir patlama sesi.'], ['', 'Kokpit kapısı kopup kumanda panelinin üzerine düşer; kokpit dumana benzer bir sisle dolar.'], ['', 'Kabin görevlisi kokpite atılır ve dışarı savrulan kaptanın bacaklarını yakalar.'], ['YARDIMCI PİLOT', 'Acil durum ilan eder; rüzgâr gürültüsü yüzünden kuleyi zor duyar.']] },
      { k: 'fdr', t: 'Basınç ve irtifa verisi', x: 'Yaklaşık 17.000 feet\'te kabin basıncı bir anda sıfırlanıyor. Uçak hızla alçalıyor; birkaç dakika sonra daha alçak bir irtifada düzleşiyor.', v: { t: 'fdr', series: [{ n: 'Kabin basınç farkı', c: 'amber', p: [[0, .05], [.35, .55], [.37, .02], [1, .02]] }, { n: 'İrtifa', c: 'cyan', p: [[0, .05], [.35, .6], [.5, .3], [.75, .25], [1, 0]] }], marks: [[.36, 'Patlama'], [1, 'İniş']] } },
      { k: 'hava', t: 'Meteoroloji', x: 'Güneşli bir yaz sabahı; türbülans ya da yıldırım bildirimi yok. Rota üzerinde kuş hareketi raporlanmamış.' },
      { k: 'tanik', t: 'Parça dolabı', x: 'Hangar kenarındaki parça dolabında, birbirine çok benzeyen cıvata kutuları yan yana duruyor. Kutuların etiketleri küçük; doğru cıvatayı bulmak için katalogdaki numaraya bakmak gerekiyor.' }
    ],
    key: [1, 0],
    interview: {
      who: 'Gece vardiyası bakım müdürü', intro: 'Hangarın köşesindeki küçük ofiste, yorgun görünen deneyimli bir mühendis. Bu işi yıllardır yaptığını söylüyor.',
      qs: [
        ['Cıvataları nereden ve nasıl seçtiniz?', 'Depoda görevli yoktu. Eski cıvatalardan birini alıp dolapta göz kararı benzerini aradım. Kataloğa bakmadım; yıllardır yaptığım bir işti.'],
        ['Sıkarken bir tuhaflık hissettiniz mi?', 'Tork ayarlı tornavidayla sıktım. Tık sesini duyunca yeterince sıkıldığını düşündüm. Cıvataların yuvalarına gömülü durduğunu fark etmedim.'],
        ['İşi kimse kontrol etti mi?', 'Hayır. Bu iş ikinci bir kişinin bağımsız kontrolünü gerektiren işler listesinde değildi. Vardiyada eleman da azdı.'],
        ['Eski cıvatalar doğru muydu?', 'Sonradan öğrendim ki onlar da yanlış tipti; biraz kısaydılar. Ben onları örnek aldım.']
      ]
    },
    cause: [
      ['Ön camın biraz ince cıvatalarla takılıp uçuşta yerinden fırlaması', 'Cıvataların çoğu doğrusundan yaklaşık 0,66 mm inceydi; kabin basıncı camı dışarı itince dişler sıyrıldı.'],
      ['Ön cama tırmanışta iri bir kuşun çarpıp camı çerçevesinden sökmesi', 'Cam sağlam bulundu ve kuş izi yoktu; cıvatalar yuvalarından sıyrılmıştı.'],
      ['Kabin basıncının ayar hatasıyla tasarım sınırını aşıp camı itmesi', 'Basınç normal tırmanış değerlerindeydi; zayıf olan bağlantıydı.'],
      ['Ön camın üretim hatası nedeniyle tırmanışta çatlayıp parçalanması', 'Cam kırılmadı; neredeyse sağlam halde bir tarlada bulundu.'],
      ['Kokpit kapısının uçuşta açılıp oluşan basınç farkıyla camı dışarı itmesi', 'Kapı patlamanın sonucunda koptu; sebep değildi.'],
      ['Ön cam ısıtma sisteminin aşırı ısınıp çerçeveyi ve cıvataları gevşetmesi', 'Isıtma sisteminde arıza bulunmadı.']
    ],
    factors: [
      ['Cıvataların katalogdan değil göz kararı seçilmesi', 1, 'Benzer kutular arasında doğru parça, ancak katalog numarasıyla bulunabilirdi.'],
      ['Gece vardiyasında tek kişinin hem yapıp hem kontrol etmesi', 1, 'İş için bağımsız ikinci bir kontrol öngörülmemişti.'],
      ['Camın dışarıdan takıldığı için bütün yükün cıvatalarda olması', 1, 'İçeriden takılan bir cam, basınçla yuvasına bastırılırdı.'],
      ['Sökülen eski cıvataların da yanlış tip olması', 1, 'Yanlış örnek, yanlış seçime götürdü.'],
      ['Kaptanın kalkış öncesi kontrolde camı incelememesi', 0, 'Cıvata çapındaki fark gözle fark edilecek gibi değildi.'],
      ['Uçağın aşırı yaşlı olması', 0, 'Uçağın yaşı bir etken değildi; yeni takılan parçalar sorunluydu.'],
      ['Kabin ekibinin acil durum eğitiminin yetersizliği', 0, 'Kabin ekibi kaptanı yaklaşık 20 dakika tutarak hayatını kurtardı.'],
      ['Hava trafik kontrolünün uçağı uzak bir havalimanına yönlendirmesi', 0, 'Uçak en yakın uygun havalimanına indi.']
    ],
    chain: ['Ön cam gece vardiyasında değiştirilir', 'Cıvatalar göz kararı seçilir, kimse kontrol etmez', 'Uçak sabah sefere başlar', 'Tırmanışta ön cam yerinden fırlar', 'Kaptan dışarı savrulur, kabin ekibi onu tutar', 'Yardımcı pilot uçağı en yakın havalimanına indirir'],
    ident: ['British Airways 5390', 'Sichuan Airlines 8633', 'Southwest 1380', 'Aloha Airlines 243', 'United 811'],
    reveal: {
      name: 'British Airways 5390', when: '10 Haziran 1990 · Didcot üzeri, İngiltere', toll: '87 kişinin tamamı kurtuldu',
      chapters: [
        ['Gece Vardiyası', '9 Haziran 1990 gecesi, Birmingham\'daki British Airways hangarında bir BAC One-Eleven\'ın sol ön camı değiştirilecekti. İş, deneyimli bir vardiya müdürüne kaldı. Parça deposunda görevli yoktu; müdür, sökülen eski cıvatalardan birini örnek alıp hangar kenarındaki dolapta göz kararı benzerini aradı. Kataloğa bakmadı. Seçtiği cıvataların çoğu, olması gerekenden bir milimetreden bile az inceydi. Fark gözle görülmüyordu.'],
        ['Tırmanış', '10 Haziran sabahı British Airways 5390, 81 yolcu ve 6 ekip üyesiyle İspanya\'nın Málaga kentine kalktı. Kaptan Tim Lancaster omuz kemerini gevşetmişti. Uçak Oxfordshire üzerinde yaklaşık 17.000 feet\'e tırmanırken bir patlama oldu: sol ön cam yerinden fırladı. Basınç farkı Lancaster\'ı koltuğundan çekip yarısına kadar dışarı savurdu. Kokpit kapısı kopup kumanda panelinin üzerine düştü.'],
        ['Yirmi Dakika', 'Kahve servisine hazırlanan kabin görevlisi Nigel Ogden kokpite atılıp kaptanın bacaklarını yakaladı. Diğer görevliler sırayla onu tuttu. Lancaster\'ın üst gövdesi uçağın dışında, rüzgârın ve soğuğun içindeydi. Ekip onun öldüğünü düşündü, ama bırakırlarsa bedeninin motora ya da kanada çarpabileceğinden korktular. Yardımcı pilot Alastair Atchison, uğultu yüzünden kuleyi zor duyarak uçağı Southampton\'a yöneltti.'],
        ['Southampton', 'Uçak olaydan yaklaşık 20 dakika sonra Southampton\'a güvenle indi. Herkes kurtuldu. Lancaster kırıklar, donma ve şokla hastaneye kaldırıldı; aylar sonra yeniden uçmaya başladı. İngiltere\'nin kaza soruşturma kurumu AAIB, 90 cıvatanın 84\'ünün biraz daha ince, 6\'sının da kısa olduğunu ve bu iş için ikinci bir kontrolün öngörülmediğini belirledi. Rapor, "yıllardır böyle yapıyorum" alışkanlığının ne kadar tehlikeli olabileceğinin örneği oldu.']
      ],
      lesson: 'Bakımda kritik işlerin bağımsız ikinci kontrolü ve parçaların katalogdan doğrulanması vurgulandı; gece vardiyası yorgunluğu bakım eğitimlerinin konusu oldu.',
      v: { t: 'plane', k: 'ttail', label: 'BAC One-Eleven' },
      swiss: ['Gece vardiyası, az personel', 'Katalog yerine göz kararı', 'İkinci kontrol şartı yok', 'Dışarıdan takılan cam']
    }
  },
  {
    id: 'c18', era: '2000\'ler', title: 'Kuru Vida', alt: ['Sıkışan Kuyruk', 'Pasifik Kıyısında'], outcome: 'fatal',
    aircraft: 'Motorları kuyrukta, çift motorlu dar gövdeli jet', phase: 'Seyir',
    prologue: 'Tatil şehrinden eve dönüş uçuşu. Kış güneşi okyanusun üzerinde parlıyor, kabinde bronzlaşmış yüzler. Kuyruğun en tepesinde, gözden uzak bir yerde, yatay stabilizeyi tutan tek bir vida dönüyor. Yıllardır, her uçuşta. Kalkıştan sonra pilotlar trimin sıkıştığını fark ediyor. Uçak elle uçurulabiliyor; dert değil, havalimanına varınca bakılır. Ama pilotlar sorunu çözmeye çalıştıkça vidanın içinde, kimsenin göremediği yerde, son birkaç diş inceliyor.',
    clues: [
      { k: 'enkaz', t: 'Kriko vidası (jackscrew)', x: 'Denizden çıkarılan vidanın üzerinde, somunun dişlerinden kopmuş ince metal şeritler sarılı. Somunun dişleri neredeyse tamamen sıyrılmış. Vidanın yüzeyinde gres izi çok az.' },
      { k: 'bakim', t: 'Bakım programı', x: 'Kriko vidası yağlama aralığı:\n1987: her 500 uçuş saati\n1996: yaklaşık her 2.550 uçuş saati\nSomun aşınma ölçümü aralığı:\nönce 2.500 uçuş saati → sonra 15.000 uçuş saati\nUzatmalar için ayrıntılı mühendislik verisi dosyada bulunamadı.' },
      { k: 'bakim', t: 'İki yıl önceki ölçüm', x: 'İki yıl önce yapılan aşınma ölçümünde değer izin verilen sınırdaydı ve bir teknisyen parçanın değiştirilmesini yazdı. Tekrarlanan ölçümler sınırın altında çıkınca iş kartı kapatıldı; uçak hizmete devam etti.' },
      { k: 'cvr', t: 'Kokpit kaydı (özet)', l: [['', 'Ekip, kalkıştan beri sıkışık olan trimi düzeltmek için birkaç kez yedek trim motorunu dener.'], ['', 'Şirketin bakım merkeziyle telsizle konuşulur; seyre elle devam edilir.'], ['', 'Bir denemede sert bir darbe; uçak dalışa geçer. Pilotlar uçağı büyük güçle toparlar.'], ['', 'İnişe hazırlanırken ikinci bir darbe. Uçak sırtüstü döner; ekip son ana kadar uçmaya çalışır.']] },
      { k: 'fdr', t: 'Trim ve irtifa verisi', x: 'Yatay stabilize uzun süre aynı konumda kalıyor. Bir anda burun aşağı yönde tam sona kadar gidiyor; uçak binlerce feet kaybediyor. Kısa bir toparlanmanın ardından ikinci bir dalış geliyor.', v: { t: 'fdr', series: [{ n: 'Stabilize konumu', c: 'amber', p: [[0, .6], [.45, .6], [.47, .1], [.7, .1], [.72, .02], [1, .02]] }, { n: 'İrtifa', c: 'cyan', p: [[0, .85], [.45, .85], [.55, .62], [.7, .6], [.8, .3], [1, 0]] }], marks: [[.46, 'Birinci dalış'], [.75, 'İkinci dalış']] } },
      { k: 'belge', t: 'Tasarım notu', x: 'Kriko vidası ile somunu, yatay stabilizeyi yerinde tutan tek yük yoludur. Somunun dişleri tamamen sıyrılırsa stabilizeyi tutacak bir yedek mekanizma yoktur.' },
      { k: 'hava', t: 'Meteoroloji', x: 'Açık bir kış günü; türbülans ya da fırtına bildirimi yok.' }
    ],
    key: [0, 1],
    interview: {
      who: 'Bakım üssündeki teknisyen', intro: 'Bu uçağın kuyruğunda daha önce çalışmış bir teknisyen. Konuşurken sesi titriyor.',
      qs: [
        ['Bu uçakta daha önce bir sorun gördünüz mü?', 'İki yıl önce kriko vidasındaki aşınmayı ölçtüm; sınırdaydı. Parçanın değiştirilmesini yazdım. Sonra yapılan başka ölçümlerle iş kartı kapatıldı.'],
        ['Yağlama nasıl yapılıyordu?', 'Aralıklar yıllar içinde uzatılmıştı. Gresin vidanın her yerine ulaştığından emin olmak zor bir işti ve herkes aynı titizlikle yapmıyordu.'],
        ['Bakım programındaki değişiklikleri kim onaylıyordu?', 'Havayolu aralıkları uzattı, otorite de onayladı. Bu kararların arkasında güçlü veriler olduğunu hiç görmedim.'],
        ['Kaygılarınızı kimseye bildirdiniz mi?', 'Bakım kayıtlarındaki sorunları federal yetkililere bildirdim. Kazadan önce şirketin bakım uygulamaları hakkında bir soruşturma zaten başlamıştı.']
      ]
    },
    cause: [
      ['Yağsız kalan kriko vidası somununun dişlerinin aşınıp sıyrılması', 'Vidada gres yok denecek kadar azdı; somunun dişleri sıyrıldı ve stabilize serbest kaldı.'],
      ['Stabilizer trim motorunun elektrik arızasıyla burun aşağı kilitlenmesi', 'Motorlar mekanik olarak bağlı oldukları somun sıyrılınca etkisiz kaldı; sebep elektrik değil, aşınmaydı.'],
      ['Pilotların trim sistemini yanlış kullanıp stabilizeyi zorlaması', 'Pilotların denemeleri son dişleri koparmış olabilir, ama somun zaten neredeyse tamamen aşınmıştı.'],
      ['Kuyruğa çarpan bir cismin yatay stabilizeyi hasarlandırması', 'Dış darbe izi yoktu.'],
      ['Yakıt dengesizliğinin uçağın ağırlık merkezini tehlikeli biçimde kaydırması', 'Yakıt ve yük dağılımı normaldi.'],
      ['Seyirde açık hava türbülansının kuyrukta yapısal hasar yaratması', 'Türbülans bildirimi yoktu; kopma aşınmış somunda başladı.']
    ],
    factors: [
      ['Yağlama aralıklarının verilerle desteklenmeden uzatılması', 1, 'Gres, vidanın aşınmasını önleyen tek şeydi.'],
      ['Aşınma ölçüm aralığının uzatılması', 1, 'Aşınma, bir sonraki ölçüm gelmeden tehlikeli düzeye ulaştı.'],
      ['Somun sıyrıldığında stabilizeyi tutacak yedek bir yük yolunun olmaması', 1, 'Tek bir aşınmış parça, kuyruğun tamamen serbest kalması demekti.'],
      ['Otoritenin bakım programını yeterince denetlememesi', 1, 'Uzatmalar onaylandı ama sorgulanmadı.'],
      ['Kötü hava ve türbülans', 0, 'Hava açıktı.'],
      ['Uçağın aşırı yüklenmesi', 0, 'Uçak sınırlar içindeydi.'],
      ['Ekibin sorunu bakım merkeziyle konuşmaması', 0, 'Ekip bakım merkeziyle uzun süre konuştu.'],
      ['Motorlardan birinin güç kaybetmesi', 0, 'Motorlar sonuna kadar normal çalıştı.']
    ],
    chain: ['Yağlama ve ölçüm aralıkları uzatılır', 'Vida yetersiz yağlanır, somunun dişleri aşınır', 'Sınırda çıkan ölçüme rağmen parça değiştirilmez', 'Uçuşta trim sıkışır, ekip sorunu gidermeye çalışır', 'Somunun dişleri sıyrılır, uçak dalışa geçer', 'Uçak sırtüstü dönerek okyanusa düşer'],
    ident: ['Alaska Airlines 261', 'USAir 427', 'Air Midwest 5481', 'Emery Worldwide 17', 'American Airlines 191'],
    reveal: {
      name: 'Alaska Airlines 261', when: '31 Ocak 2000 · Point Mugu açıkları, Kaliforniya', toll: '88 ölü · kurtulan yok',
      chapters: [
        ['Meksika\'dan Dönüş', '31 Ocak 2000 öğleden sonrası Alaska Airlines 261, Meksika\'nın Puerto Vallarta kentinden San Francisco üzerinden Seattle\'a uçacaktı. MD-83\'te 83 yolcu ve 5 ekip üyesi vardı. Kaptan Ted Thompson ve yardımcı pilot Bill Tansky deneyimli pilotlardı. Uçak tırmanırken kuyruktaki yatay stabilizeyi hareket ettiren trim sistemi sıkıştı.'],
        ['Sıkışan Trim', 'Pilotlar uçağı elle uçurarak seyre devam etti ve sorunu çözmek için şirketin bakım merkeziyle telsizle görüştü. Sonunda Los Angeles\'a yönelmeye karar verdiler. Trimi yeniden denediklerinde bir şey koptu: stabilizeyi tutan kriko vidasının somunundaki dişlerin büyük kısmı sıyrıldı ve uçak sert bir dalışa geçti. Pilotlar olağanüstü bir güçle uçağı yeniden toparladı.'],
        ['Sırtüstü', 'Kısa bir süre uçak kontrol altında göründü. Pilotlar inişe hazırlanırken stabilize tamamen serbest kaldı ve uçak yeniden dalışa geçip sırtüstü döndü. Kayıtlar, pilotların son anlara kadar uçağı ters halde uçurmaya çalıştığını gösterir. Uçak Kaliforniya\'nın Point Mugu açıklarında Pasifik\'e düştü; 88 kişinin hepsi hayatını kaybetti.'],
        ['Gres', 'Denizden çıkarılan kriko vidasında neredeyse hiç gres yoktu ve somunun dişleri vidaya sarılı şeritler halindeydi. NTSB, havayolunun yağlama ve aşınma ölçümü aralıklarını yıllar içinde uzattığını, otoritenin de bunu yeterli gözetim olmadan onayladığını belirledi. İki yıl önce bir teknisyen bu parçanın değiştirilmesini önermişti; uçak hizmette kalmıştı.']
      ],
      lesson: 'Tek yük yolu olan parçalar için yağlama ve muayene aralıkları sıkılaştırıldı; bakım programı değişikliklerinin verilerle desteklenmesi ve otorite gözetimi güçlendirildi. Pilotlara, arızalı bir kumanda sistemini havada "tamir etmeye" çalışmak yerine en yakın havalimanına inmeleri öğütlendi.',
      v: { t: 'plane', k: 'ttail', label: 'McDonnell Douglas MD-83' },
      swiss: ['Uzatılan yağlama aralıkları', 'Uzatılan aşınma ölçümleri', 'Yetersiz otorite gözetimi', 'Yedeksiz tek yük yolu']
    }
  },
  {
    id: 'c19', era: '1990\'lar', title: 'Tek Harf', alt: ['Vadinin Dışında', 'Kısa Yol'], outcome: 'fatal',
    aircraft: 'Çift motorlu dar gövdeli yolcu uçağı', phase: 'Yaklaşma',
    prologue: 'Bayram tatili öncesi bir gece. Gecikmeli kalkmış bir yolcu uçağı, dağların arasındaki dar bir vadide yer alan bir şehre yaklaşıyor. Kabinde hediye paketleri, kokpitte yorgun ve aceleci iki pilot. Kontrolör daha kısa bir yol öneriyor; kabul ediyorlar, kazanılacak her dakika değerli. Ama artık çok yüksekte ve çok hızlıdırlar, haritalar karışıyor, ekranda bir sonraki noktanın kodu aranıyor. Bir pilot klavyeye tek bir harf yazıyor. Uçak yumuşakça, sessizce, dağlara doğru dönmeye başlıyor.',
    clues: [
      { k: 'belge', t: 'Seyrüsefer bilgisayarı kaydı', x: 'Bilgisayarın belleğinde, yaklaşma sırasında "R" harfiyle bir nokta seçildiği görülüyor. Veri tabanında "R" tanımlayıcısıyla listelenen ilk nokta, yüzlerce kilometre ötedeki başka bir şehrin yakınındaydı. Yaklaşmada ekibin kastettiği noktanın kodu farklı yazılmıştı.' },
      { k: 'fdr', t: 'Yön ve irtifa verisi', x: 'Uçak alçalırken sola, vadinin dışına doğru dönüyor; bir süre sonra sağa geri dönüyor ama alçalmaya devam ediyor. Yer yakınlık uyarısının ardından tam güç ve sert burun kalkışı var; hava frenleri çarpmaya kadar açık kalıyor.', v: { t: 'fdr', series: [{ n: 'Yön', c: 'amber', p: [[0, .5], [.35, .5], [.5, .2], [.75, .2], [.85, .55], [1, .6]] }, { n: 'İrtifa', c: 'cyan', p: [[0, .8], [.5, .55], [.8, .3], [.92, .25], [1, .3]] }, { n: 'Hava frenleri', c: 'red', p: [[0, .05], [.2, .05], [.22, .7], [1, .7]] }], marks: [[.42, 'Sola dönüş'], [.92, 'PULL UP']] } },
      { k: 'atc', t: 'Kule kaydı', x: 'Kontrolör pilotlara planladıklarından farklı, daha kısa bir yaklaşma önerdi; ekip hemen kabul etti. Havalimanında yaklaşma radarı yoktu; kontrolör uçağın yerini yalnızca pilotların bildirimlerinden biliyordu.' },
      { k: 'cvr', t: 'Kokpit kaydı (özet)', l: [['', 'Ekip yeni yaklaşma için alçalma ve hız planını yetiştirmeye çalışır; haritalar karıştırılır.'], ['', 'Pilotlar uçağın nerede olduğunu ve nereye gittiğini birbirlerine sorar.'], ['GPWS', '"TERRAIN, TERRAIN, PULL UP"'], ['', 'Ekip tam güç verir ve burnu kaldırır.']] },
      { k: 'enkaz', t: 'Enkaz incelemesi', x: 'Uçak, bir dağın zirvesinin birkaç yüz feet altına, burnu yukarıda çarptı. Kanatlardaki hava frenleri (spoiler) açık konumda bulundu. Motorlarda arıza yok.' },
      { k: 'hava', t: 'Meteoroloji', x: 'Gece, açık hava; ay ışığı yok. Vadi iki yanından yüksek dağlarla çevrili; aşağıda şehir ışıklarından başka ışık yok.' }
    ],
    key: [0, 1],
    interview: {
      who: 'Kuledeki kontrolör', intro: 'O gece görevde olan kontrolör. Uçağı hiç radarında görmediğini, yalnızca sesini duyduğunu söylüyor.',
      qs: [
        ['Pilotlara neden daha kısa bir yaklaşma önerdiniz?', 'Rüzgâr sakindi ve trafik yoktu. Kuzeyden gelen uçaklara doğrudan inişi önermek olağandı. Pilotlar hemen kabul etti.'],
        ['Uçağın rotadan çıktığını görebildiniz mi?', 'Radarımız yoktu. Konum bildirimleri bana tuhaf geldi, ama İngilizcem durumu ayrıntılı sorgulamaya yetmedi.'],
        ['Pilotlar sizden ne istedi?', 'Belli bir noktadan doğrudan geçme izni istediler. Ben önce o noktayı bildirmelerini istedim; birbirimizi tam anlayamadık.'],
        ['Bölgede uçmak neden zordur?', 'Vadi dardır, iki yanında çok yüksek dağlar vardır. Gece, şehrin ışıklarından başka bir şey görünmez.']
      ]
    },
    cause: [
      ['Yaklaşmada bilgisayara yanlış nokta girilmesi ve sapmanın fark edilmemesi', 'Tek harflik kod uçağı dağlara doğru çevirdi; ekip bunu uzun süre fark etmedi.'],
      ['Kontrolörün uçağı, radarı olmadan, dağlara doğru yanlış bir yöne yönlendirmesi', 'Kontrolör uçağa yön vermedi; dönüşü seyrüsefer bilgisayarı yaptı.'],
      ['Yerdeki seyrüsefer vericisinin arızalanıp uçağa yanlış yön sinyali vermesi', 'Yer vericileri çalışıyordu; hata bilgisayara girilen koddaydı.'],
      ['Motor arızası nedeniyle uçağın dağı aşacak kadar tırmanamaması', 'Motorlar tam güç verdi; açık kalan hava frenleri tırmanışı kısıtladı.'],
      ['Pilotların altimetreyi yanlış basınç ayarıyla kullanması', 'Altimetreler doğruydu; uçak yanlış yöne gidiyordu.'],
      ['Gece görüşü bozan bir fırtına bulutuna girilmesi', 'Hava açıktı; dağlar karanlık yüzünden görünmüyordu.']
    ],
    factors: [
      ['Zaman kazanmak için yaklaşma değişikliğinin kabul edilmesi', 1, 'Yeni yaklaşma, ekibin hazırlık süresini neredeyse sıfıra indirdi.'],
      ['Veri tabanındaki kod sıralamasının yanıltıcı olması', 1, 'Tek harf, beklenen noktayı değil başka bir şehrin noktasını getirdi.'],
      ['Kaçış manevrasında hava frenlerinin açık kalması', 1, 'Frenler kapatılsaydı uçağın zirveyi aşabileceği hesaplandı.'],
      ['Radarsız saha ve dil engeli', 1, 'Kontrolör uçağın sapmasını göremedi ve ayrıntılı soramadı.'],
      ['Motor gücünün yetersiz kalması', 0, 'Motorlar tam güç verdi.'],
      ['Pist ışıklarının yanmaması', 0, 'Uçak piste hiç yaklaşamadı; dağa çarptı.'],
      ['Uçağın aşırı yüklenmesi', 0, 'Uçak sınırlar içindeydi.'],
      ['Yakıtın azalması', 0, 'Yakıt yeterliydi.']
    ],
    chain: ['Kontrolör daha kısa bir yaklaşma önerir, ekip kabul eder', 'Ekip yeni yaklaşmayı yetiştirmeye çalışırken acele eder', 'Bilgisayara tek harfli bir kod girilir', 'Uçak fark edilmeden vadinin dışına doğru döner', 'Ekip rotaya dönmeye çalışırken dağlara yaklaşır', 'Uyarıya rağmen uçak hava frenleri açık halde dağa çarpar'],
    ident: ['American Airlines 965', 'Air New Zealand 901', 'Thai Airways 311', 'Avianca 011', 'Air Inter 148'],
    reveal: {
      name: 'American Airlines 965 (Cali)', when: '20 Aralık 1995 · El Deluvio Dağı, Kolombiya', toll: '159 ölü · 4 kurtulan',
      chapters: [
        ['Noel Uçuşu', '20 Aralık 1995 akşamı American Airlines 965, Miami\'den Kolombiya\'nın Cali şehrine uçuyordu. Boeing 757 tatile giden ailelerle doluydu: 155 yolcu ve 8 ekip üyesi. Kalkış yaklaşık iki saatlik bir gecikmeyle yapılmıştı. Kaptan Nicholas Tafuri ve yardımcı pilot Don Williams, And Dağları\'nın arasındaki vadiye gece yaklaşacaklardı.'],
        ['Kısa Yol', 'Kontrolör, rüzgâr sakin olduğu için onlara planladıklarından daha kısa, doğrudan bir yaklaşma önerdi. Gecikmeyi telafi etmek isteyen ekip kabul etti. Ama artık daha yüksekteydiler ve daha az zamanları vardı. Haritaları karıştırırken bir sonraki noktaya gitmek için seyrüsefer bilgisayarına "R" harfini girdiler. Bilgisayar listedeki ilk "R"yi seçti: yüzlerce kilometre uzaktaki Bogota yakınlarında bir noktayı. Uçak sola, dağlara doğru döndü.'],
        ['Pull Up', 'Bir süre kimse dönüşü fark etmedi. Fark ettiklerinde ekip uçağı yeniden vadiye çevirmeye çalıştı, ama artık dağların arasındaydılar ve alçalıyorlardı. Yer yakınlık uyarısı çaldı. Kaptan tam güç verdi ve burnu kaldırdı; hava frenleri hâlâ açıktı. Uçak, El Deluvio Dağı\'nın zirvesinin hemen altına çarptı.'],
        ['Dört Kurtulan', '163 kişiden yalnızca dördü kurtuldu; enkazdan bir köpek de canlı çıkarıldı. Soruşturma, ekibin acele içinde otomasyona körü körüne güvendiğini ve kaçış manevrasında hava frenlerini kapatmadığını belirledi; frenler kapatılsaydı uçağın zirveyi aşabileceği hesaplandı. Kaza, arazi veri tabanlı gelişmiş yer yakınlık uyarı sistemlerinin yaygınlaşmasını hızlandırdı.']
      ],
      lesson: 'Seyrüsefer veri tabanlarında kod ve sıralama standartları gözden geçirildi; pilotlara "otomasyon kafa karıştırıyorsa elle uç" ilkesi öğretildi. Arazi veri tabanlı EGPWS yaygınlaştı.',
      v: { t: 'dia', n: 'cfit' },
      swiss: ['Zaman baskısı ve kısa yol', 'Yanıltıcı kod listesi', 'Radarsız saha, dil engeli', 'Açık kalan hava frenleri']
    }
  },
  {
    id: 'c20', era: '1980\'ler', title: 'Söylenmeyen Söz', alt: ['Kapanmayan Motor', 'Karlı Bir Cuma'], outcome: 'fatal',
    aircraft: 'Motorları kuyrukta, çift motorlu bölgesel jet', phase: 'Kalkış',
    prologue: 'Kuzeyin küçük bir havalimanı, karlı bir cuma öğleden sonrası. Bölgesel bir havayolunun yeni jeti zaten gecikmeli; son anda iptal edilen başka bir uçuşun yolcuları da ekleniyor. Uçağın yardımcı güç ünitesi günlerdir arızalı; motorlar bir kez durursa, burada onları yeniden çalıştıracak bir şey yok. Bu yüzden motorlar hiç susmuyor. Yakıt alınıyor, yolcular biniyor, kar yağmaya devam ediyor. Pencere kenarındaki iki yolcu kanatlara bakıp birbirine bir şey söylüyor. Ama bu söz kokpite hiç ulaşmayacak.',
    clues: [
      { k: 'bakim', t: 'Arıza kayıtları', x: 'Uçağın yardımcı güç ünitesi (APU) günlerdir arızalı; onarım ertelenmiş. Bu havalimanında harici güç kaynağı yok: motorlar kapatılırsa yeniden çalıştırılamaz.' },
      { k: 'belge', t: 'Şirket kuralı', x: 'Şirket, motorlar çalışırken uçağa buz çözücü sıvı uygulanmasını yasaklıyor. Havalimanında bu tip jete uygun buz çözme ekipmanı da sınırlı.' },
      { k: 'hava', t: 'Meteoroloji', x: 'Kalkış sırasında yoğun kar yağışı; sıcaklık sıfır civarında. Uçak yerde yaklaşık yarım saat kar altında bekledi.' },
      { k: 'tanik', t: 'Yolcu ifadeleri', x: 'Yolcular arasındaki iki havayolu pilotu, kanatlarda kar biriktiğini görüp endişelendi. Kaygılarını bir kabin görevlisiyle paylaşıp paylaşmamayı tartıştılar; bilgi kokpite ulaşmadı.' },
      { k: 'radar', t: 'Kalkışı izleyenler', x: 'Uçak pistin sonuna kadar uzun bir koşu yaptı, ancak havalanabildi ve tırmanamadı. Kuyruk ağaçlara sürtünerek pistin ötesindeki ormana indi.' },
      { k: 'atc', t: 'Gecikme kaydı', x: 'Uçak zaten bir saati aşkın gecikmeliydi. İptal edilen bir uçuşun yolcuları eklenince yakıt yeniden hesaplandı ve motorlar çalışırken yakıt alındı. Bu sırada kar yağmaya devam ediyordu.' }
    ],
    key: [2, 3],
    interview: {
      who: 'Kabin görevlisi', intro: 'Kazadan kurtulan kabin görevlisi. O gün olanları anlatırken sık sık duraksıyor.',
      qs: [
        ['Kanatlardaki karı fark ettiniz mi?', 'Yolculardan biri bana söyledi. Pilotların durumu bildiğini düşündüm; kabin ekibinin kokpitteki kararlara karışmaması gerektiği söylenirdi.'],
        ['Neden buz çözme yapılmadı?', 'Kaptan motoru kapatmak istemedi. Motor kapanırsa yeniden çalıştırmanın yolu yoktu ve herkes bunu biliyordu.'],
        ['Uçuş neden bu kadar gecikmişti?', 'Önceki ayaklarda gecikme vardı, sonra iptal edilen bir uçuşun yolcuları eklendi. Herkes bir an önce kalkmak istiyordu.'],
        ['Kalkış nasıldı?', 'Uçak çok uzun koştu. Havalandık ama yükselemedik; ağaçlar pencerenin hemen dibindeydi.']
      ]
    },
    cause: [
      ['Kanatlardaki kar ve buz temizlenmeden kalkılması', 'Kirlenmiş kanatlar yeterli kaldırma üretemedi; uçak havalandı ama tırmanamadı.'],
      ['Kalkış sırasında motorlardan birinin güç kaybetmesi', 'Motorlar normal çalışıyordu.'],
      ['Pistteki kar nedeniyle uçağın kalkış hızına ulaşamaması', 'Uçak havalandı; sorun hız değil, kanatların kaldırma üretememesiydi.'],
      ['Ek yolcularla uçağın azami kalkış ağırlığını aşması', 'Uçak ağırdı ama sınırlar içindeydi; temiz kanatlarla kalkabilirdi.'],
      ['Kalkışta kanat flaplarının yanlış ayarlanması', 'Flaplar doğru ayarlıydı.'],
      ['Kalkış sırasında rüzgâr kesmesine yakalanılması', 'Rüzgâr kesmesi bildirimi yoktu; kar yağıyordu.']
    ],
    factors: [
      ['Arızalı APU nedeniyle motorların kapatılamaması', 1, 'Motorları durdurmak, uçağın orada kalması demekti.'],
      ['Motorlar çalışırken buz çözmenin yasak olması', 1, 'Kural, buz çözmeyi fiilen imkânsız hale getirdi.'],
      ['Kabindeki kaygıların kokpite iletilmemesi', 1, 'Karı gören uzman gözler vardı, ama sözleri kaptana ulaşmadı.'],
      ['Gecikme ve ek yolcuların yarattığı zaman baskısı', 1, 'Her dakika uçuşu daha çok sıkıştırıyordu.'],
      ['Motor arızası', 0, 'Motorlar sonuna kadar çalıştı.'],
      ['Kontrol kulesinin kalkış izni vermemesi', 0, 'Kalkış izni normal şekilde verildi.'],
      ['Yanlış yakıt türü konulması', 0, 'Yakıt doğruydu.'],
      ['Pilotun uçağı aşırı hızla kaldırması', 0, 'Uçak uzun bir koşudan sonra havalandı; sorun kaldırma eksikliğiydi.']
    ],
    chain: ['APU arızası onarılmadan uçak sefere devam eder', 'Gecikmeli uçağa ek yolcular ve yakıt alınır', 'Kar yağarken motorlar çalışır halde beklenir', 'Kanatlardaki kar buz çözme yapılmadan kalır', 'Kabindeki endişeler kokpite iletilmez', 'Uçak havalanır ama tırmanamaz, ormana düşer'],
    ident: ['Air Ontario 1363', 'Air Florida 90', 'USAir 405', 'Arrow Air 1285', 'Scandinavian 751'],
    reveal: {
      name: 'Air Ontario 1363 (Dryden)', when: '10 Mart 1989 · Dryden, Ontario (Kanada)', toll: '24 ölü · 45 kurtulan',
      chapters: [
        ['Yeni Jet, Eski Alışkanlıklar', '1989\'da Air Ontario, pervaneli uçaklardan sonra ilk jetleri olan Fokker F28\'leri kullanmaya başlamıştı. 10 Mart\'ta 1363 sefer sayılı uçak, Thunder Bay ile Winnipeg arasında Dryden\'a uğruyordu. Uçağın yardımcı güç ünitesi günlerdir arızalıydı ve Dryden\'da harici güç kaynağı yoktu: motorlar durdurulursa yeniden çalıştırılamazdı.'],
        ['Kar', 'Uçak Dryden\'a gecikmeli indi. İptal edilen başka bir uçuşun yolcuları da eklenince yakıt yeniden hesaplandı; motorlar çalışırken yakıt alındı. Bu sırada yoğun kar yağıyordu. Şirket kuralları, motorlar çalışırken kanatlara buz çözücü sıkılmasını yasaklıyordu. Kaptan George Morwood buz çözme yaptırmadı.'],
        ['Söylenmeyen Söz', 'Yolcular arasında iki havayolu pilotu vardı; kanatlarda biriken karı görüp endişelendiler. Bir kabin görevlisi de bu kaygıları duydu. Ama kimse kokpite gidip kaptana söylemedi. Uçak kalkışa başladı, pistin sonuna kadar koştu, havalandı ama tırmanamadı ve pistin hemen ötesindeki ormana düştü. 69 kişiden 24\'ü hayatını kaybetti.'],
        ['Moshansky Komisyonu', 'Kanada hükümeti kazayı yargıç Virgil Moshansky başkanlığındaki bir komisyona inceletti. Komisyonun raporu, suçu yalnızca kaptana yüklemek yerine şirketin, havacılık otoritesinin ve sektörün aldığı kararları tek tek inceledi ve yüzlerce tavsiyede bulundu. Bu yaklaşım, kazaları "kurumsal kaza" olarak görmenin dünyadaki dönüm noktalarından biri oldu.']
      ],
      lesson: 'Kanada\'da yerde buzlanma kuralları sıkılaştırıldı: kanatları temiz olmayan uçak kalkamaz. Kabin ekibinin güvenlikle ilgili gözlemlerini kokpite iletmesi eğitimlerin parçası oldu.',
      v: { t: 'plane', k: 'ttail', label: 'Fokker F28' },
      swiss: ['Arızalı APU ile uçuş izni', 'Motorlar çalışırken buz çözme yasağı', 'Gecikme ve kar', 'İletilmeyen kaygılar']
    }
  }
);
