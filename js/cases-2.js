/* Kara Kutu — Kaza Kırım Masası dosyaları (2/2). Biçim için cases-1.js başlığına bakın. */
(window.KK_CASES = window.KK_CASES || []).push(
  {
    id: 'c09', era: '2000\'ler', title: 'Gecenin İçinde İki Ses', outcome: 'fatal',
    aircraft: 'Bir yolcu uçağı ve bir kargo uçağı', phase: 'Seyir',
    brief: 'Gece, Avrupa\'nın yoğun bir hava sahası. Okul gezisine giden çocukları taşıyan bir yolcu uçağı ile bir kargo uçağı aynı irtifada, birbirine dik rotalarda ilerliyor. Kontrol merkezinde o saatte tek bir kontrolör iki ayrı ekranı birden izliyor.',
    clues: [
      { k: 'atc', t: 'Kontrol merkezinin durumu', x: 'Kontrolörün meslektaşı moladaydı. Ana telefon hatları ve kısa vadeli çatışma uyarı sisteminin bir kısmı bakım nedeniyle devre dışıydı. Kontrolör aynı anda başka bir frekansta geciken bir uçakla da ilgileniyordu.' },
      { k: 'cvr', t: 'Yolcu uçağının kokpit kaydı (özet)', l: [['TCAS', '"CLIMB, CLIMB" (Tırman!)'], ['KONTROLÖR', 'Acele alçalmalarını, kesişen trafik olduğunu söyler.'], ['YARDIMCI PİLOT', 'Sistemin tırman dediğini hatırlatır.'], ['', 'Ekip kontrolöre uyarak alçalmaya devam eder.']] },
      { k: 'radar', t: 'Kargo uçağının kaydı', x: 'Kargo uçağının çarpışma önleme sistemi "alçal" dedi. Ekip tavsiyeye hemen uydu ve bunu kontrolöre bildirmeye çalıştı, ancak frekans meşguldü.' },
      { k: 'belge', t: 'Eğitim belgeleri', x: 'Yolcu uçağı ekibinin ülkesindeki bazı eğitim materyalleri, çarpışma önleme sistemi ile kontrolör çeliştiğinde kontrolöre öncelik verilebileceğini ima ediyordu.' },
      { k: 'hava', t: 'Meteoroloji', x: 'Gece açık ve sakin; türbülans ya da fırtına bildirimi yok.' }
    ],
    causes: ['Çarpışma önleme sistemi (TCAS) ile kontrolör talimatının çelişmesi ve ekibin kontrolöre uyması', 'Bir uçağın transponderinin kapalı olması', 'İki uçağın yanlış altimetre ayarıyla uçması', 'Kargo uçağının izinsiz irtifa değiştirmesi'],
    chain: ['Gece tek kontrolör iki sektörü izler, bazı sistemler kapalıdır', 'İki uçak aynı irtifada kesişen rotalara girer', 'Kontrolör çatışmayı geç fark edip "alçal" der', 'TCAS "tırman" der, ekip kontrolöre uyar', 'İki uçak birlikte alçalır ve çarpışır'],
    ident: ['Überlingen çarpışması (2002)', 'Charkhi Dadri çarpışması (1996)', 'Gol 1907 (2006)', 'Grand Canyon çarpışması (1956)'],
    reveal: {
      name: 'Überlingen Havada Çarpışması: Bashkirian 2937 ve DHL 611', when: '1 Temmuz 2002 · Überlingen, Almanya', toll: '71 ölü · kurtulan yok',
      story: 'Tu-154 ile Boeing 757, Konstanz Gölü yakınlarında yaklaşık 35.000 feet\'te çarpıştı. Yolcu uçağındakilerin çoğu Ufa\'dan tatile giden çocuklardı. Olay, tek kişilik gece vardiyası ve bakımdaki sistemler gibi kurumsal sorunları da ortaya çıkardı.',
      lesson: 'ICAO kuralları netleşti: TCAS çözüm tavsiyesi ile kontrolör talimatı çeliştiğinde her zaman TCAS\'a uyulur. TCAS\'ın verdiği tavsiyeyi yere bildirebilmesi için geliştirmeler yapıldı.',
      v: { t: 'dia', n: 'tcas' },
      swiss: ['Tek kontrolör, bakımda sistemler', 'Belirsiz eğitim: TCAS mı kontrolör mü?', 'Meşgul frekans, geç uyarı', 'Kontrolöre uyma kararı']
    }
  },
  {
    id: 'c10', era: '1970\'ler', title: 'Bir Ampul', outcome: 'fatal',
    aircraft: 'Üç motorlu, yeni geniş gövdeli yolcu uçağı', phase: 'Yaklaşma',
    brief: 'Gece, büyük bir havalimanına yaklaşan yepyeni bir jet. İniş takımları indirildiğinde burun takımının yeşil ışığı yanmıyor. Ekip yaklaşmayı keser, uçağı 2.000 feet\'te otopilota bağlar ve zifiri karanlık bir bataklığın üzerinde turlamaya başlar.',
    clues: [
      { k: 'cvr', t: 'Kokpit ses kaydı', l: [['', 'Üç kişilik ekip lambanın yuvasıyla uğraşıyor; ampul sıkışmış.'], ['', 'Bir ara kokpitte irtifa uyarı sesi duyulur; kimse tepki vermez.'], ['YARDIMCI PİLOT', 'İrtifaya bir şey yaptık.'], ['KAPTAN', 'Ne?'], ['YARDIMCI PİLOT', 'Hâlâ iki bindeyiz, değil mi?'], ['KAPTAN', 'Hey, ne oluyor burada?']] },
      { k: 'fdr', t: 'İrtifa verisi', x: 'Uçak dakikalarca neredeyse fark edilmeyecek kadar yavaş alçalıyor. Otopilotun irtifa tutma modu, kumanda koluna yapılan hafif bir dokunuşla devreden çıkmış görünüyor.', v: { t: 'fdr', series: [{ n: 'İrtifa', c: 'cyan', p: [[0, .62], [.3, .62], [.38, .6], [.6, .45], [.8, .28], [.95, .08], [1, 0]] }, { n: 'Kumanda girdisi', c: 'amber', p: [[0, .5], [.33, .5], [.34, .58], [.35, .5], [1, .5]] }], marks: [[.34, 'İrtifa tutma ayrılır']] } },
      { k: 'belge', t: 'Kokpit görev dağılımı', x: 'Uçuş mühendisi lambayı kontrol etmek için kokpitin altındaki gözlem bölmesine indi. Pilotların ikisi de lambanın yuvasıyla uğraşıyordu; uçağı izlemekle açıkça görevlendirilen kimse yoktu.' },
      { k: 'atc', t: 'Radar kaydı', x: 'Yaklaşma kontrolörü radarda uçağın irtifasının azaldığını gördü ve "orada işler nasıl gidiyor?" diye sordu. Ekip sorun olmadığını düşünerek yeniden yaklaşma için dönüş istedi.' },
      { k: 'enkaz', t: 'Enkaz incelemesi', x: 'Burun iniş takımının aslında inmiş ve kilitlenmiş olduğu anlaşıldı. Arızalı olan yalnızca gösterge lambasının ampulüydü.' }
    ],
    causes: ['Ekibin dikkatinin bir lambaya kilitlenip, fark edilmeden devreden çıkan otopilotla yavaşça alçalması', 'İniş takımının kırılması ve gövde üzerine iniş', 'Bataklık üzerinde motorlara kuş girmesi', 'Altimetrenin yanlış ayarlanması'],
    chain: ['Burun takımı lambası yanmaz', 'Uçak 2.000 feet\'te otopilota bağlanır', 'Hafif bir dokunuşla irtifa tutma devreden çıkar', 'Ekip lambayla uğraşırken uçak yavaşça alçalır', 'Uçak karanlık bataklığa düşer'],
    ident: ['Eastern Air Lines 401 (1972)', 'United 173 (1978)', 'Eastern 212 (1974)', 'Air Florida 90 (1982)'],
    reveal: {
      name: 'Eastern Air Lines 401', when: '29 Aralık 1972 · Everglades, Florida (ABD)', toll: '101 ölü · 75 kurtulan',
      story: 'Lockheed L-1011 TriStar, ekip burun takımı lambasıyla uğraşırken Everglades bataklığına düştü. Bataklıktaki yumuşak zemin ve bölgeye hızla ulaşan bir avcı ile kurtarma ekipleri sayesinde 75 kişi kurtuldu.',
      lesson: 'Kokpitte her an birinin yalnızca uçağı uçurmakla görevli olması kuralı ve Ekip Kaynak Yönetimi (CRM) eğitimleri yaygınlaştı. İrtifa uyarılarının daha belirgin olması istendi.',
      v: { t: 'big', val: '1 ampul', lbl: 'ARIZALI OLAN TEK PARÇA', sub: 'İniş takımı aslında inmiş ve kilitlenmişti', color: 'amber' },
      swiss: ['Belirsiz görev dağılımı', 'Fark edilmeyen otopilot modu', 'Karanlık: görsel ipucu yok', 'Dikkatin tek bir lambaya kilitlenmesi']
    }
  },
  {
    id: 'c11', era: '2000\'ler', title: 'Hayalet Uçak', outcome: 'fatal',
    aircraft: 'Çift motorlu dar gövdeli yolcu uçağı', phase: 'Tırmanış ve seyir',
    brief: 'Bir yaz sabahı, Akdeniz\'deki bir adadan kalkan bir jet. Gece bakımda kabin basıncı testi yapılmış. Tırmanış sırasında kokpitte bir uyarı kornası çalıyor; ekip bunun yerde çalması gereken bir kalkış konfigürasyonu uyarısı olduğunu düşünüyor.',
    clues: [
      { k: 'bakim', t: 'Bakım kartı', x: 'Gece yapılan basınç testinden sonra basınçlandırma mod seçicisi "AUTO" yerine "MAN" konumunda bırakılmış. Kalkış öncesi kontrollerde fark edilmemiş.' },
      { k: 'atc', t: 'Şirketle telsiz görüşmesi', x: 'Kaptan, şirketin teknik ekibiyle soğutma fanı uyarıları hakkında konuşuyor. Cevapları giderek yavaşlıyor ve tutarsızlaşıyor; bir süre sonra telsiz tamamen susuyor.' },
      { k: 'radar', t: 'Önleme uçaklarının raporu', x: 'Savaş uçakları yolcu uçağının yanına geldi: kaptan koltuğu boş, yardımcı pilot koltuğunda hareketsiz biri, kabinde sarkan oksijen maskeleri. Bir süre sonra kokpite birinin girdiği görüldü.' },
      { k: 'fdr', t: 'Kabin ve uçak irtifası', x: 'Uçak tırmandıkça kabin irtifası da onunla birlikte yükseliyor. Uçak saatlerce otopilotla bekleme paterninde dönüyor.', v: { t: 'fdr', series: [{ n: 'Uçak irtifası', c: 'cyan', p: [[0, 0], [.25, .85], [.92, .85], [1, 0]] }, { n: 'Kabin irtifası', c: 'red', p: [[0, 0], [.27, .8], [.92, .8], [1, 0]] }], marks: [[.12, 'Uyarı kornası'], [.92, 'Yakıt biter']] } },
      { k: 'tanik', t: 'Kabin ekibi kayıtları', x: 'Kabin görevlilerinden biri ticari pilot lisansına sahipti. Son dakikalarda taşınabilir oksijen kullanarak kokpite girdiği ve uçağı kurtarmaya çalıştığı düşünülüyor.' }
    ],
    causes: ['Kabin basınçlanmadığı için ekibin oksijensiz kalması (hipoksi)', 'Kabine zehirli duman sızması', 'Uçağın kaçırılması', 'Kokpit camının uçuşta kırılması'],
    chain: ['Bakımda basınç seçicisi manuel konumda unutulur', 'Kalkış öncesi kontrollerde fark edilmez', 'Tırmanışta uyarı kornası yanlış yorumlanır', 'Ekip hipoksi nedeniyle bilincini kaybeder', 'Otopilottaki uçak yakıtı bitince düşer'],
    ident: ['Helios Airways 522 (2005)', 'Payne Stewart\'ın Learjet\'i (1999)', 'Germanwings 9525 (2015)', 'Air India 855 (1978)'],
    reveal: {
      name: 'Helios Airways 522: "Hayalet Uçak"', when: '14 Ağustos 2005 · Grammatiko, Yunanistan', toll: '121 ölü · kurtulan yok',
      story: 'Larnaka\'dan Prag\'a gitmek üzere kalkan Boeing 737 hiç basınçlanmadı. Ekip uyarı kornasını yanlış yorumladı ve hipoksiyle bilincini kaybetti. Uçak Atina yakınlarında otopilotta tur attı; yakıtı bitince dağlık araziye düştü.',
      lesson: 'Kabin basınç uyarısının diğer uyarılardan kolayca ayırt edilebilmesi için değişiklikler yapıldı. Kalkış öncesi kontrollerde basınçlandırma ayarının teyidi ve hipoksi belirtilerini tanıma eğitimleri güçlendirildi.',
      v: { t: 'big', val: '≈ 34.000 ft', lbl: 'BASINÇLANMAMIŞ KABİN', sub: 'Bu irtifada oksijensiz bilinçli kalma süresi bir dakikanın altındadır', color: 'red' },
      swiss: ['Bakımda unutulan seçici', 'Kontrol listesinde gözden kaçma', 'Birbirine benzeyen uyarı sesleri', 'Hipoksinin sinsi belirtileri']
    }
  },
  {
    id: 'c12', era: '1980\'ler', title: 'Kumandasız Mısır Tarlası', outcome: 'fatal',
    aircraft: 'Üç motorlu geniş gövdeli yolcu uçağı', phase: 'Seyir',
    brief: 'Bir yaz öğleden sonrası, üç motorlu bir jet 37.000 feet\'te seyrediyor. Kuyruktan bir patlama sesi geliyor ve kuyruk motoru duruyor. Birkaç dakika sonra ekip korkunç bir şey fark ediyor: uçak kumandalara hiç tepki vermiyor.',
    clues: [
      { k: 'enkaz', t: 'Motor parçaları', x: 'Kuyruk motorunun fan diski parçalanmış. Disk aylar sonra bir mısır tarlasında bulundu; içinde üretim sırasında oluşmuş küçük bir kusurdan başlayan yorgunluk çatlağı vardı.' },
      { k: 'belge', t: 'Hidrolik şeması', x: 'Uçağın üç bağımsız hidrolik sistemi var. Ancak üç sistemin hatları da kuyrukta, motorun hemen yakınındaki aynı bölgeden geçiyor.' },
      { k: 'tanik', t: 'Kabindeki yardım', x: 'Yolcular arasında bulunan izinli bir eğitim pilotu kokpite gelip gaz kollarını yönetmeyi üstlendi. Pilotlar uçağı yalnızca sol ve sağ motorun gücünü değiştirerek döndürmeye çalıştı.' },
      { k: 'atc', t: 'Kule kayıtları', x: 'Kontrolör ekibe istedikleri herhangi bir piste inebileceklerini söyledi. Kaptan şakayla karışık "Demek bir piste inmemizi istiyorsun, öyle mi?" diye karşılık verdi.' },
      { k: 'fdr', t: 'Uçuş verisi', x: 'Uçak sağa doğru dönme eğiliminde ve burnu düzenli olarak inip kalkıyor. Ekip her dalgalanmayı motor gücüyle sönümlemeye çalışıyor.', v: { t: 'fdr', series: [{ n: 'İrtifa', c: 'cyan', p: [[0, .9], [.1, .9], [.2, .72], [.3, .8], [.4, .6], [.5, .66], [.6, .46], [.7, .5], [.8, .3], [.9, .24], [1, 0]] }, { n: 'Hidrolik basınç', c: 'magenta', p: [[0, .8], [.1, .8], [.15, .02], [1, .02]] }], marks: [[.1, 'Patlama'], [1, 'İniş']] } }
    ],
    causes: ['Üretim kusurlu fan diskinin parçalanıp üç hidrolik hattı birden kesmesi', 'Yakıtın kuyruk motoruna ulaşmaması', 'Kuyruğa kuş sürüsü çarpması', 'Elektrik sisteminin tamamen çökmesi'],
    chain: ['Üretimde fark edilmeyen bir kusur fan diskinde kalır', 'Yıllar içinde yorgunluk çatlağı büyür', 'Seyirde disk parçalanır, üç hidrolik hat kesilir', 'Ekip uçağı motor itkileriyle yönlendirir', 'Uçak pistte parçalanır, yolcuların çoğu kurtulur'],
    ident: ['United Airlines 232 (1989)', 'Japan Airlines 123 (1985)', 'DHL Bağdat olayı (2003)', 'Delta 1288 (1996)'],
    reveal: {
      name: 'United Airlines 232', when: '19 Temmuz 1989 · Sioux City, Iowa (ABD)', toll: '112 ölü · 184 kurtulan',
      story: 'DC-10\'un ekibi, yolcu olarak uçakta bulunan eğitim pilotu Denny Fitch\'in yardımıyla uçağı 40 dakikadan uzun süre yalnızca motorlarla yönetti. Uçak inişte parçalandı, ancak 296 kişiden 184\'ü kurtuldu. Simülatörde aynı senaryoyu deneyen pilotlar bu sonucu tekrar edemedi.',
      lesson: 'Titanyum disk üretimi ve muayenesi için yeni yöntemler getirildi; DC-10\'lara hidrolik sıvı kaybını sınırlayan valfler eklendi. Kaptan Al Haynes, ekipteki herkesin fikrini almanın (CRM) hayat kurtardığını vurguladı.',
      v: { t: 'dia', n: 'hydraulics' },
      swiss: ['Gözden kaçan üretim kusuru', 'Muayenede görülemeyen çatlak', 'Üç hattın aynı bölgeden geçmesi', 'Kumandasız kalan uçak']
    }
  },
  {
    id: 'c13', era: '2000\'ler', title: 'Okyanusun Ortasında Yakıt', outcome: 'survived',
    aircraft: 'Çift motorlu geniş gövdeli yolcu uçağı', phase: 'Seyir',
    brief: 'Gece, Kuzey Atlantik üzerinde bir jet. Ekip önce bir motorda düşük yağ sıcaklığı ve yüksek yağ basıncı gibi tuhaf göstergeler görüyor. Ardından yakıt sisteminde bir dengesizlik uyarısı beliriyor: bir taraftaki tanklar diğerinden hızla daha az.',
    clues: [
      { k: 'bakim', t: 'Bakım kayıtları', x: 'Kısa süre önce sağ motor değiştirilmiş. Yeni motora, aynı motorun başka bir modeline ait bir hidrolik pompa parçası takılmış. Parça, yanındaki yakıt hattına yeterli açıklık bırakmıyordu.' },
      { k: 'cvr', t: 'Kokpit kaydı (özet)', l: [['', 'Ekip yakıt dengesizliğini bir sızıntı yerine gösterge ya da bilgisayar hatası olarak yorumlar.'], ['', 'Dengeyi sağlamak için soldaki tanklardan sağ tarafa yakıt aktarılır.'], ['', 'Yakıt miktarı düşmeye devam eder; kaptan en yakın piste yönelir.']] },
      { k: 'fdr', t: 'Yakıt ve motor verisi', x: 'Toplam yakıt miktarı normalin çok üstünde bir hızla düşüyor. Önce sağ, sonra sol motor duruyor.', v: { t: 'fdr', series: [{ n: 'Toplam yakıt', c: 'amber', p: [[0, .8], [.15, .76], [.6, .2], [.75, .02], [1, .02]] }, { n: 'İrtifa', c: 'cyan', p: [[0, .85], [.5, .85], [.62, .7], [.75, .62], [1, .02]] }], marks: [[.68, 'Sağ motor durur'], [.76, 'Sol motor durur']] } },
      { k: 'hava', t: 'Meteoroloji', x: 'Hava sakin; rota üzerinde türbülans ya da fırtına yok.' },
      { k: 'radar', t: 'Rota ve en yakın pist', x: 'En yakın pist, okyanustaki bir adalar grubunda bulunan bir askeri üste. İki motor da durduğunda uçağın piste uzaklığı 100 kilometreden fazla.' }
    ],
    causes: ['Yanlış takılan bir parçanın yakıt hattını aşındırarak sızıntıya yol açması', 'Motorlara volkan külü girmesi', 'Yakıt tankının yıldırımla delinmesi', 'Yanlış yakıt türü konulması'],
    chain: ['Motor değişiminde uyumsuz bir parça takılır', 'Parça yakıt hattına sürterek onu çatlatır', 'Uçuşta yakıt sızmaya başlar', 'Ekip sorunu yanlış teşhis edip yakıtı sızan tarafa aktarır', 'İki motor durur, uçak adaya süzülür'],
    ident: ['Air Transat 236 (2001)', 'Gimli Planörü (1983)', 'Hapag-Lloyd 3378 (2000)', 'British Airways 38 (2008)'],
    reveal: {
      name: 'Air Transat 236: "Azor Süzülüşü"', when: '24 Ağustos 2001 · Lajes Hava Üssü, Terceira (Azorlar)', toll: '306 kişinin tamamı kurtuldu',
      story: 'Airbus A330, iki motorunu da kaybettikten sonra yaklaşık 19 dakika ve 120 km süzülerek Lajes Hava Üssü\'ne indi. Kaptan Robert Piché, fazla hızı atmak için piste yaklaşırken uçağa S dönüşleri yaptırdı. Sert inişte lastikler patladı, ancak herkes kurtuldu.',
      lesson: 'Yakıt sızıntısı kontrol listeleri yeniden yazıldı: beklenmeyen yakıt kaybı önce sızıntı olarak değerlendiriliyor ve sızıntı doğrulanmadan yakıt aktarılmıyor. Bakımda parça uyumluluğu denetimi sıkılaştırıldı.',
      v: { t: 'big', val: '~19 dk', lbl: 'MOTORSUZ SÜZÜLÜŞ', sub: 'Yaklaşık 120 km, gece, Atlantik üzerinde', color: 'green' },
      swiss: ['Uyumsuz parçanın takılması', 'Sürtünmenin fark edilmemesi', 'Sızıntıyı işaret etmeyen uyarılar', 'Yakıtın sızan tarafa aktarılması']
    }
  },
  {
    id: 'c14', era: '1980\'ler', title: 'Yanlış Motor', outcome: 'fatal',
    aircraft: 'Birkaç aylık, yeni nesil çift motorlu dar gövdeli jet', phase: 'Tırmanış ve yaklaşma',
    brief: 'Akşam saatleri, kısa bir iç hat seferi. Tırmanış sırasında güçlü bir titreşim başlıyor, kabine duman ve yanık kokusu yayılıyor. Ekip motorlardan birini kapatmaya ve en yakın havalimanına dönmeye karar veriyor.',
    clues: [
      { k: 'cvr', t: 'Kokpit kaydı (özet)', l: [['KAPTAN', 'Hangisi?'], ['YARDIMCI PİLOT', 'Sol… yani sağdaki.'], ['', 'Sağ motorun gücü azaltılıp kapatılır. Titreşim ve duman azalmış gibi görünür.'], ['', 'Ekip sorunun çözüldüğünü düşünür ve yolculara bilgi verir.']] },
      { k: 'tanik', t: 'Kabin ifadeleri', x: 'Yolcular ve kabin ekibi sol motordan alevler ve kıvılcımlar çıktığını gördü. Kaptanın anonsunda "sağ motor" denmesine rağmen bu bilgi kokpite iletilmedi.' },
      { k: 'belge', t: 'Uçak tipi dosyası', x: 'Bu yeni modelin motor titreşim göstergeleri öncekilerden küçük ve farklı yerdeydi. Ekip bu tipte simülatör eğitimi almamıştı. Eski tiplerde kabin havası ağırlıklı olarak sağ motordan geliyordu; yeni tipte durum farklıydı.' },
      { k: 'enkaz', t: 'Motor incelemesi', x: 'Sol motorda bir fan kanadı yorgunlukla kırılmıştı. Sağ motor ise tamamen sağlamdı.' },
      { k: 'fdr', t: 'Motor verisi', x: 'Sol motorun titreşim değeri tavana vuruyor. Sağ motor kapatılıyor. Yaklaşmada güç artırılınca sol motor tamamen duruyor.', v: { t: 'fdr', series: [{ n: 'Sol motor titreşimi', c: 'red', p: [[0, .1], [.2, .1], [.22, .95], [.4, .6], [.8, .7], [.85, .95], [1, .95]] }, { n: 'Sağ motor gücü', c: 'cyan', p: [[0, .8], [.3, .8], [.34, .02], [1, .02]] }, { n: 'Sol motor gücü', c: 'amber', p: [[0, .8], [.3, .8], [.4, .6], [.84, .7], [.88, .02], [1, .02]] }], marks: [[.21, 'Titreşim'], [.33, 'Sağ motor kapatılır'], [.87, 'Sol motor durur']] } }
    ],
    causes: ['Arızalı sol motor yerine sağlam sağ motorun kapatılması', 'İki motorun birden kuş çarpmasıyla durması', 'Yakıtın bitmesi', 'Pilotların yanlış havalimanına yaklaşması'],
    chain: ['Sol motorda bir fan kanadı kırılır', 'Ekip titreşimin sağ motordan geldiğini düşünür', 'Sağlam sağ motor kapatılır, sorun çözülmüş görünür', 'Kabindeki gözlemler kokpite iletilmez', 'Yaklaşmada sol motor durur, uçak otoyol şevine düşer'],
    ident: ['Kegworth: British Midland 92 (1989)', 'TransAsia 235 (2015)', 'Air Florida 90 (1982)', 'British Airways 5390 (1990)'],
    reveal: {
      name: 'Kegworth Kazası: British Midland 92', when: '8 Ocak 1989 · Kegworth, İngiltere', toll: '47 ölü · 79 kurtulan',
      story: 'Boeing 737-400\'ün ekibi, titreşimin sağ motordan geldiğini düşünerek sağlam motoru kapattı. East Midlands Havalimanı\'na yaklaşırken arızalı sol motor tamamen durdu ve uçak pistin hemen önünde M1 otoyolunun şevine düştü.',
      lesson: 'Motor göstergeleri ve titreşim uyarıları iyileştirildi; kabin ekibinin gördüklerini kokpite iletmesi eğitimlere eklendi. Kurtulanlar üzerinde yapılan araştırmalar, bugünkü "kapak pozisyonu" (brace) tavsiyesinin yeniden düzenlenmesini sağladı.',
      v: { t: 'plane', k: 'jet2', label: 'Boeing 737-400' },
      swiss: ['Yeni tipte eksik eğitim', 'Küçük ve yanıltıcı göstergeler', 'Kabinden kokpite iletilmeyen bilgi', 'Sağlam motorun kapatılması']
    }
  },
  {
    id: 'c15', era: '2010\'lar', title: 'Burnu Aşağı İten Hayalet', outcome: 'fatal',
    aircraft: 'Yeni teslim alınmış çift motorlu dar gövdeli jet', phase: 'İlk tırmanış',
    brief: 'Sabah erken saatlerde başkentten kalkan, birkaç aylık bir yolcu uçağı. Kalkıştan hemen sonra kaptanın lövyesi titremeye başlıyor (stall uyarısı). Pilotlar her düzeltme yaptığında, birkaç saniye sonra uçağın burnu yeniden aşağı itiliyor.',
    clues: [
      { k: 'fdr', t: 'Uçuş verisi', x: 'İki hücum açısı sensörü arasında yaklaşık 20 derecelik fark var. Stabilizer trimi, pilotlar düzelttikçe yeniden ve yeniden burun aşağı yönde hareket ediyor.', v: { t: 'fdr', series: [{ n: 'Sol hücum açısı', c: 'red', p: [[0, .2], [.08, .75], [1, .75]] }, { n: 'Sağ hücum açısı', c: 'green', p: [[0, .2], [.08, .25], [1, .25]] }, { n: 'Burun aşağı trim', c: 'amber', p: [[0, .5], [.15, .5], [.2, .35], [.26, .5], [.32, .34], [.38, .5], [.45, .32], [.52, .48], [.6, .3], [.7, .44], [.8, .22], [.9, .12], [1, .05]] }], marks: [[.08, 'Kalkış']] } },
      { k: 'bakim', t: 'Önceki uçuşun kaydı', x: 'Uçak bir önceki gece de benzer sorunlar yaşamıştı. O uçuşta kokpitte bulunan izinli bir pilotun önerisiyle trim motorları kapatılmış ve uçuş tamamlanmıştı. Sonrasında bir sensör değiştirilmiş, ancak sorun tam çözülmemişti.' },
      { k: 'belge', t: 'Uçuş el kitabı', x: 'Pilotlara verilen el kitabında, burnu otomatik olarak aşağı trimleyen yeni sistemin adı bile geçmiyordu. Önceki modelden geçiş eğitimi kısa bir bilgisayar kursuyla yapılmıştı.' },
      { k: 'belge', t: 'Tasarım dosyası', x: 'Daha büyük ve daha önde konumlanan motorlar, uçağın yüksek hücum açısındaki yunuslama davranışını değiştirmişti. Bunu dengelemek için eklenen yazılım yalnızca tek bir sensöre güveniyordu.' },
      { k: 'hava', t: 'Meteoroloji', x: 'Hava güzel, rüzgâr hafif. Rota üzerinde olumsuz bir hava olayı yok.' }
    ],
    causes: ['Tek sensörden gelen hatalı veriyle tekrar tekrar devreye giren otomatik burun aşağı trim sistemi', 'Kargo bölmesinde çıkan yangın', 'Pilotların yanlış piste yönelmesi', 'Motor yakıt pompası arızası'],
    chain: ['Yeni motorlar uçağın yunuslama davranışını değiştirir', 'Tek sensöre bağlı yazılım eklenir, el kitabına yazılmaz', 'Hücum açısı sensörü hatalı yüksek değer verir', 'Sistem burnu tekrar tekrar aşağı trimler', 'Ekip mücadeleyi kaybeder, uçak denize düşer'],
    ident: ['Lion Air 610, Boeing 737 MAX (2018)', 'Ethiopian Airlines 302 (2019)', 'Adam Air 574 (2007)', 'Flash Airlines 604 (2004)'],
    reveal: {
      name: 'Lion Air 610 (Boeing 737 MAX 8)', when: '29 Ekim 2018 · Java Denizi, Endonezya', toll: '189 ölü · kurtulan yok',
      story: 'MCAS sistemi, arızalı sol hücum açısı sensörünün verisiyle kalkıştan sonra 20 kereden fazla devreye girdi. Pilotlar her seferinde burnu kaldırdı, ancak sonunda uçak Java Denizi\'ne düştü. Beş ay sonra Ethiopian 302\'de benzer bir kaza yaşandı.',
      lesson: '737 MAX dünya genelinde yaklaşık 20 ay uçuştan men edildi. MCAS iki sensörü karşılaştıracak ve yalnızca bir kez devreye girecek şekilde yeniden tasarlandı; pilotlara simülatör eğitimi zorunlu oldu ve sertifikasyon süreçleri sorgulandı.',
      v: { t: 'dia', n: 'mcas' },
      swiss: ['Tek sensöre güvenen tasarım', 'El kitabında yer almayan sistem', 'Önceki uçuşun uyarılarının çözülmemesi', 'Tekrar tekrar devreye giren trim']
    }
  },
  {
    id: 'c16', era: '1950\'ler', title: 'Kare Pencereler', outcome: 'fatal',
    aircraft: 'Dünyanın ilk jet yolcu uçağı', phase: 'Tırmanış',
    brief: 'Dünyanın ilk jet yolcu uçağı hizmete gireli iki yıl olmuş; yolcular tarihte ilk kez fırtınaların üzerinden sarsıntısız uçuyor. Ancak birkaç ay arayla iki uçak da Akdeniz üzerinde tırmanış sırasında kayboluyor. Birinin telsiz yayını cümlenin ortasında kesilmiş.',
    clues: [
      { k: 'enkaz', t: 'Denizden çıkarılan enkaz', x: 'Donanma dalgıçları enkazın büyük kısmını çıkardı; parçalar bir hangarda iskelet üzerinde yeniden birleştirildi. Gövde tavanında, küçük bir anten penceresinin köşesinden başlayan bir kırılma hattı görülüyor.' },
      { k: 'belge', t: 'Su tankı testi', x: 'Bir başka uçak dev bir su tankına yerleştirilip binlerce kez basınçlandırılıp boşaltıldı. Birkaç bin döngü sonra gövde bir pencere köşesinden çatlayarak yarıldı.' },
      { k: 'belge', t: 'Tasarım notu', x: 'Bu uçak, döneminin pervaneli uçaklarına göre çok daha yüksek irtifada ve çok daha büyük bir basınç farkıyla uçuyordu. Gövde kaplaması inceydi ve pencere açıklıklarının köşeleri keskindi.' },
      { k: 'tanik', t: 'İlk şüpheler', x: 'İlk kazadan sonra sabotaj ve motor yangını ihtimalleri araştırıldı, motorlara ek korumalar takıldı ve uçuşlara yeniden başlandı. Motorlarda yangın izine rastlanmadı.' }
    ],
    causes: ['Basınç döngülerinin keskin köşelerde biriktirdiği metal yorgunluğu', 'Motor yangınının kanatları eritmesi', 'Fırtınada yıldırım çarpması', 'Sabotaj amaçlı yerleştirilen bombalar'],
    chain: ['Uçak yüksek irtifada büyük basınç farkıyla uçar', 'Her uçuşta keskin köşelerde gerilim yığılır', 'Görünmeyen yorgunluk çatlakları büyür', 'Tırmanışta gövde aniden yarılır', 'Su tankı testleri sırrı çözer'],
    ident: ['de Havilland Comet kazaları (1954)', 'Aloha Airlines 243 (1988)', 'Lockheed Electra kazaları (1959-60)', 'China Airlines 611 (2002)'],
    reveal: {
      name: 'de Havilland Comet: BOAC 781 ve South African Airways 201', when: 'Ocak ve Nisan 1954 · Elba ve Napoli açıkları', toll: '56 ölü (iki kaza) · kurtulan yok',
      story: 'İki Comet de tırmanış sırasında metal yorgunluğu nedeniyle havada parçalandı. Farnborough\'daki Kraliyet Havacılık Kuruluşu\'nun su tankı testleri, çatlakların keskin köşeli açıklıklardan başladığını kanıtladı. Bu soruşturma, havacılık tarihinin ilk büyük bilimsel kaza incelemelerinden biri oldu.',
      lesson: 'Yuvarlak köşeli pencereler, "hasar toleranslı" yapı tasarımı ve tam ölçekli yorgunluk testleri standart hale geldi. Comet yeniden tasarlandı, ancak jet çağının liderliği Boeing 707\'ye geçti.',
      v: { t: 'dia', n: 'window' },
      swiss: ['Yorgunluğu bilinmeyen yeni teknoloji', 'Keskin köşeli açıklıklar', 'İnce gövde kaplaması', 'Yanlış ilk teşhis: yangın ve sabotaj']
    }
  }
);
