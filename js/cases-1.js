/* Kara Kutu — Kaza Kırım Masası dosyaları (1/2).
   Her dosya gerçek bir kazayı anlatır; kimlik, rapor açılana kadar gizlidir.
   causes[0], ident[0] doğrudur; chain doğru kronolojik sıradadır (oyunda karıştırılır).
   CVR satırları kamuya açık kayıtlardan Türkçeye çevrilmiş ve kısaltılmıştır; FDR grafikleri şematiktir. */
(window.KK_CASES = window.KK_CASES || []).push(
  {
    id: 'c01', era: '1970\'ler', title: 'Sisli Pistte İki Dev', outcome: 'fatal',
    aircraft: 'İki adet dört motorlu geniş gövdeli yolcu uçağı', phase: 'Kalkış',
    brief: 'Bir bahar günü, bomba patlaması nedeniyle kapatılan büyük bir havalimanının trafiği küçük bir ada havalimanına yönlendirildi. Apron dolu, taksi yolları tıkalı. Saatlerce bekleyen iki dev yolcu uçağı, kalkış noktasına ulaşmak için pistin kendisini taksi yolu olarak kullanıyor. Sis hızla bastırıyor; kule uçakları göremiyor ve havalimanında yer radarı yok.',
    clues: [
      { k: 'atc', t: 'Kule ve telsiz kayıtları', x: 'Kalkış ucundaki uçak rota iznini tekrar ederken cümleyi "şu an kalkıştayız" anlamına gelebilecek belirsiz bir ifadeyle bitirdi. Kule "OK" dedi ve hemen ardından "kalkış için bekleyin, sizi arayacağım" ekledi. Aynı saniyede pistteki diğer uçak "hâlâ pistte taksi yapıyoruz" diye yayın yaptı. İki yayın üst üste bindi; kokpitte yalnızca bir ıslık sesi duyuldu.' },
      { k: 'cvr', t: 'Kalkış ucundaki uçağın kokpit kaydı', l: [['', 'Kaptan gaz kollarını ilk kez ileri iter.'], ['YARDIMCI PİLOT', 'Bekleyin, daha rota iznimiz yok.'], ['KAPTAN', 'Hayır, biliyorum. Hadi, iste.'], ['', 'İzin okunur. Birkaç saniye sonra gaz kolları yeniden ileri gider.'], ['UÇUŞ MÜHENDİSİ', 'Pistten çıkmadı mı yoksa, o ██████?'], ['KAPTAN', 'Çıktı, çıktı! (vurgulu)']] },
      { k: 'hava', t: 'Meteoroloji', x: 'Alçak bulutlar pistin üzerinden geçiyor; görüş birkaç yüz metreye, zaman zaman daha da aşağıya düşüyor. Pist merkez hattı ışıkları arızalı.' },
      { k: 'belge', t: 'Ekip görev süresi', x: 'Kalkıştaki uçağın ekibi, uzayan bekleme nedeniyle yasal görev süresi sınırına yaklaşıyordu. Sınır aşılırsa uçuş iptal edilecek, yüzlerce yolcu adada konaklatılacaktı. Kalkışı geciktirmemek için ekip üzerinde ciddi bir baskı vardı.' },
      { k: 'tanik', t: 'Taksi talimatları', x: 'Pistteki uçağa pisti üçüncü çıkıştan terk etmesi söylenmişti. Bu çıkış neredeyse geriye dönük, çok keskin bir dönüş gerektiriyordu ve sis içinde işaretler zor seçiliyordu. Ekip bir sonraki çıkışa doğru ilerlemeye devam etti.' }
    ],
    causes: ['Pistte başka uçak varken, kalkış izni alınmadan sis içinde kalkışa geçilmesi', 'Kalkış koşusunda motor arızası ve frenlerin tutmaması', 'Kule radarının arıza verip uçakları yanlış göstermesi', 'Pistteki uçağın aniden kalkış yönüne dönmesi'],
    chain: ['Ana havalimanı bomba nedeniyle kapanır', 'Trafik küçük ada havalimanına yığılır', 'Sis bastırır, görüş birkaç yüz metreye düşer', 'Telsiz yayınları üst üste biner', 'İzin olmadan kalkış koşusu başlar'],
    ident: ['Tenerife faciası (1977)', 'Linate pist çarpışması (2001)', 'Charkhi Dadri çarpışması (1996)', 'Grand Canyon çarpışması (1956)'],
    reveal: {
      name: 'Tenerife Faciası: KLM 4805 ve Pan Am 1736', when: '27 Mart 1977 · Los Rodeos Havalimanı, Tenerife', toll: '583 ölü · 61 kurtulan',
      story: 'KLM 4805 kalkış izni almadan kalkışa geçti ve pistte ilerleyen Pan Am 1736\'ya çarptı. Havacılık tarihinin en ölümcül kazasında sis, telsiz parazitleri, belirsiz ifadeler, görev süresi baskısı ve kokpitteki hiyerarşi aynı anda bir araya geldi.',
      lesson: 'Standart İngilizce frazeoloji sıkılaştırıldı: "take-off" kelimesi artık yalnızca kalkış izni verilirken ya da iptal edilirken kullanılıyor. Yardımcı pilotun kaptana itiraz edebilmesini öğreten Ekip Kaynak Yönetimi (CRM) eğitimleri yaygınlaştı.',
      v: { t: 'dia', n: 'tenerife' },
      swiss: ['Kapanan havalimanı, yığılan trafik', 'Radarsız pist, arızalı ışıklar', 'Sis, yorgunluk ve süre baskısı', 'İzinsiz kalkış kararı']
    }
  },
  {
    id: 'c02', era: '2000\'ler', title: 'Okyanus Üzerinde Sessizlik', outcome: 'fatal',
    aircraft: 'Çift motorlu, fly-by-wire geniş gövdeli yolcu uçağı', phase: 'Seyir',
    brief: 'Gece yarısını geçmiş, ekvator yakınında okyanus üzerinde seyir irtifasında modern bir yolcu uçağı. Rotada tropikal fırtına hücreleri var. Kaptan planlı dinlenmesine gitmiş; kokpitte iki yardımcı pilot kalmış. Bir anda otopilot bağlantıyı kesiyor ve kokpitte uyarı sesleri yükseliyor.',
    clues: [
      { k: 'fdr', t: 'Uçuş verisi kaydı', x: 'Otopilot ayrıldıktan sonra burun belirgin şekilde yukarı kalkıyor. Uçak önce tırmanıyor, ardından yüksek bir burun açısıyla ama çok hızlı alçalmaya başlıyor. Stall uyarısı defalarca çalıyor.', v: { t: 'fdr', series: [{ n: 'İrtifa', c: 'cyan', p: [[0, .72], [.12, .72], [.22, .84], [.3, .87], [.42, .7], [.6, .45], [.8, .22], [1, .02]] }, { n: 'Gösterilen hız', c: 'amber', p: [[0, .55], [.12, .55], [.15, .12], [.24, .18], [.3, .45], [.45, .2], [.7, .28], [1, .25]] }, { n: 'Burun açısı', c: 'magenta', p: [[0, .42], [.12, .42], [.17, .78], [.35, .74], [.6, .7], [1, .66]] }], marks: [[.12, 'Otopilot ayrılır'], [.3, 'Stall']] } },
      { k: 'cvr', t: 'Kokpit ses kaydı', l: [['', 'Stall uyarısı onlarca kez çalar.'], ['SAĞ KOLTUKTAKİ PİLOT', 'Ama ben baştan beri lövyeyi sonuna kadar geri çekiyorum!'], ['DİĞER PİLOTLAR', 'Hayır, hayır… Tırmanma!'], ['', 'Kayıt birkaç saniye sonra sona erer.']] },
      { k: 'hava', t: 'Uydu görüntüsü', x: 'Rotada çok yüksek irtifaya kadar uzanan fırtına bulutları ve yoğun buz kristalleri var. Bu kristaller dış sıcaklık çok düşük olsa bile uçağın sensörlerinde birikebiliyor.' },
      { k: 'enkaz', t: 'Okyanus tabanındaki enkaz', x: 'Uçak havada parçalanmamış. Enkaz, gövdenin burnu yukarıda, neredeyse yatay şekilde ve çok büyük bir dikey hızla suya çarptığını gösteriyor.' },
      { k: 'bakim', t: 'Filo kayıtları', x: 'Bu uçak tipinde yüksek irtifada hız sensörlerinin geçici buzlanmasıyla ilgili daha önce olaylar raporlanmış. Üretici yeni model sensörleri tavsiye etmiş; değişim süreci başlamış ama bu uçağa henüz sıra gelmemişti.' }
    ],
    causes: ['Geçici hız göstergesi kaybının ardından uçağın stall\'a sokulması ve bunun tanınamaması', 'Yıldırım çarpması sonucu tüm elektrik sistemlerinin kaybı', 'Havada patlayan bir bomba', 'Yakıtın bitmesi sonucu iki motorun durması'],
    chain: ['Uçak buz kristalleriyle dolu bulutlara girer', 'Hız sensörleri tıkanır, göstergeler çelişir', 'Otopilot devreden çıkar', 'Pilot burnu kaldırır, stall uyarısı çalar', 'Uçak stall halinde okyanusa düşer'],
    ident: ['Air France 447 (2009)', 'Malaysia Airlines 370 (2014)', 'Adam Air 574 (2007)', 'Birgenair 301 (1996)'],
    reveal: {
      name: 'Air France 447 (Rio de Janeiro – Paris)', when: '1 Haziran 2009 · Atlantik Okyanusu', toll: '228 ölü · kurtulan yok',
      story: 'Pitot tüplerinin buz kristalleriyle geçici olarak tıkanması hız bilgisini bozdu ve otopilot ayrıldı. Uçağı kullanan pilot sürekli burun yukarı girdi verdi; Airbus A330 stall\'a girdi ve yaklaşık 3,5 dakika boyunca stall halinde düştü. Kara kutular iki yıl sonra 3.900 metre derinlikten çıkarıldı.',
      lesson: 'Yüksek irtifada elle uçuş ve stall\'dan kurtarma eğitimleri yeniden yazıldı; "önce hücum açısını azalt" ilkesi eğitimlerin merkezine yerleşti. Pitot tüpleri filo genelinde değiştirildi.',
      v: { t: 'dia', n: 'pitot' },
      swiss: ['Bilinen sensör sorunu, yavaş değişim', 'Yüksek irtifada elle uçuş eğitimi eksikliği', 'Gece, fırtına, dinlenmedeki kaptan', 'Sürekli burun yukarı girdisi']
    }
  },
  {
    id: 'c03', era: '1980\'ler', title: 'Planöre Dönüşen Jet', outcome: 'survived',
    aircraft: 'Yepyeni, çift motorlu geniş gövdeli yolcu uçağı', phase: 'Seyir',
    brief: 'Yepyeni bir jet iç hat seferinde 41.000 feet\'te seyrediyor. Yakıt göstergeleri kalkıştan önce arızalı bulunduğu için yakıt miktarı elle ölçülüp hesaplanmış. Ülke o yıllarda ölçü birimlerini değiştiriyor ve bu uçak tipi filodaki yeni sistemi kullanan ilk tiplerden. Kokpitte önce küçük bir uyarı yanıyor…',
    clues: [
      { k: 'bakim', t: 'Yakıt hesap kâğıdı', x: 'Yer ekibi depodaki yakıtı çubukla litre olarak ölçmüş ve kilograma çevirmek için 1,77 katsayısını kullanmış. Hesap kâğıdındaki birim "kilogram" olarak yazılmış. Pilotlar da hesabı kontrol etmiş ve aynı katsayıyı kullanmış.' },
      { k: 'fdr', t: 'Motor ve irtifa verisi', x: 'Önce sol motor, kısa süre sonra sağ motor duruyor. Elektrik kesilince modern kokpitin ekranlarının çoğu kararıyor.', v: { t: 'fdr', series: [{ n: 'Sol motor', c: 'amber', p: [[0, .8], [.35, .8], [.38, .02], [1, .02]] }, { n: 'Sağ motor', c: 'magenta', p: [[0, .78], [.5, .78], [.53, .02], [1, .02]] }, { n: 'İrtifa', c: 'cyan', p: [[0, .92], [.38, .92], [.6, .6], [.8, .3], [1, .02]] }], marks: [[.38, 'Sol motor durur'], [.53, 'Sağ motor durur']] } },
      { k: 'cvr', t: 'Kokpit kaydı (özet)', l: [['', 'Önce yakıt pompası uyarıları gelir.'], ['', 'Ardından kokpitte, ekibin daha önce hiç duymadığı uzun bir "bong" sesi: tüm motorlar durdu uyarısı.'], ['', 'Kaptan acil durum kontrol listesini arar; böyle bir senaryo için listede bölüm yoktur.']] },
      { k: 'tanik', t: 'Rota seçenekleri', x: 'Büyük bir havalimanına ulaşmak için yükseklik yetmiyor. Yardımcı pilot, yıllar önce görev yaptığı eski bir askeri üssü hatırlıyor. Üssün pistlerinden biri artık araba yarışlarında kullanılıyor ve o gün pistte bir aile etkinliği var.' },
      { k: 'belge', t: 'Kaptanın geçmişi', x: 'Kaptan deneyimli bir planör pilotu. Son yaklaşmada fazla yüksekliği atmak için yolcu jetlerinde neredeyse hiç görülmeyen bir "yan kayış" (forward slip) manevrası yapıyor.' }
    ],
    causes: ['Ölçü birimi değişimi sırasında yakıt hesabında pound ile kilogramın karıştırılması', 'Yakıt tankında açılan delikten sızıntı', 'Motorlara volkan külü girmesi', 'Yakıta su karışması'],
    chain: ['Yakıt göstergesi arızalı bulunur', 'Yakıt elle ölçülür ve yanlış katsayıyla hesaplanır', 'Uçak gerekenin yarısından az yakıtla kalkar', 'Seyirde iki motor sırayla durur', 'Uçak eski askeri üsse süzülerek iner'],
    ident: ['Gimli Planörü: Air Canada 143 (1983)', 'Air Transat 236 (2001)', 'British Airways 38 (2008)', 'Avianca 52 (1990)'],
    reveal: {
      name: 'Gimli Planörü: Air Canada 143', when: '23 Temmuz 1983 · Gimli, Manitoba (Kanada)', toll: '69 kişinin tamamı kurtuldu',
      story: 'Boeing 767 gerekenin yarısından az yakıtla kalktı ve 41.000 feet\'te iki motorunu da kaybetti. Kaptan Robert Pearson ve yardımcı pilot Maurice Quintal, uçağı eski Gimli hava üssüne motorsuz indirdi. Burun takımı kilitlenmediği için uçak burnunun üzerine oturdu; yerdekiler dahil kimse ağır yaralanmadı.',
      lesson: 'Yakıt hesabı ve eksik ekipmanla uçuşa izin veren kurallar sıkılaştırıldı; görevlerin kimde olduğu netleştirildi. Uçak onarılıp 2008\'e kadar uçmaya devam etti.',
      v: { t: 'dia', n: 'fuel' },
      swiss: ['Ölçü birimi değişiminin karmaşası', 'Arızalı göstergeyle uçuş izni', 'Hesabı kimin kontrol edeceği belirsiz', 'Yanlış katsayı']
    }
  },
  {
    id: 'c04', era: '2000\'ler', title: '208 Saniye', outcome: 'survived',
    aircraft: 'Çift motorlu dar gövdeli yolcu uçağı', phase: 'İlk tırmanış',
    brief: 'Bir kış öğleden sonrası, büyük bir şehrin havalimanından kalkan dar gövdeli bir jet. Hava açık, görüş mükemmel. Kalkıştan yaklaşık iki dakika sonra, 3.000 feet\'e yaklaşırken ön camda bir anda koyu gölgeler beliriyor. Ardından gövdede ağır darbe sesleri…',
    clues: [
      { k: 'cvr', t: 'Kokpit ses kaydı', l: [['KAPTAN', 'Kuşlar!'], ['YARDIMCI PİLOT', 'Vay!'], ['', 'Gürültüler. Motor sesleri azalır.'], ['KAPTAN', 'İkisinde de devir düşüyor.'], ['KAPTAN (kuleye)', 'Nehre ineceğiz.'], ['KAPTAN (anons)', 'Kaptanınız konuşuyor. Çarpmaya hazırlanın!']] },
      { k: 'fdr', t: 'Motor ve irtifa verisi', x: 'İki motorun devri aynı anda çok düşük değerlere iniyor. Uçak tırmanışın tepesinde süzülmeye başlıyor.', v: { t: 'fdr', series: [{ n: 'Sol motor', c: 'amber', p: [[0, .9], [.25, .9], [.3, .15], [1, .15]] }, { n: 'Sağ motor', c: 'magenta', p: [[0, .88], [.25, .88], [.32, .08], [1, .08]] }, { n: 'İrtifa', c: 'cyan', p: [[0, .05], [.25, .6], [.35, .62], [.7, .3], [1, .01]] }], marks: [[.27, 'Darbe'], [.97, 'Suya temas']] } },
      { k: 'enkaz', t: 'Motor incelemesi', x: 'Her iki motorun içinde de kuş kalıntıları bulundu. Tüy ve DNA analizi, kalıntıların göç eden iri bir yaban kazı türüne ait olduğunu gösterdi.' },
      { k: 'atc', t: 'Kule kayıtları', x: 'Kontrolör ekibe yakındaki iki havalimanını önerdi ve pistleri hazırlattı. Kaptan, her ikisine de ulaşamayacaklarını ve yerleşim alanına düşme riskini değerlendirdi.' },
      { k: 'belge', t: 'Ekip dosyası', x: 'Kaptan aynı zamanda planör pilotu ve uçuş emniyeti uzmanı. Darbeden saniyeler sonra yardımcı güç ünitesini (APU) çalıştırarak elektrik gücünü ve uçağın koruma sistemlerini güvene aldı.' }
    ],
    causes: ['Kuş sürüsüne çarpma sonucu iki motorda birden itki kaybı', 'Yakıt kirliliği nedeniyle motorların durması', 'Kabin basıncının ani kaybı', 'Hidrolik sistemin tamamen arızalanması'],
    chain: ['Uçak tırmanışta bir kaz sürüsüne çarpar', 'İki motorun devri birden düşer', 'Kaptan APU\'yu çalıştırıp kumandayı alır', 'Havalimanlarına ulaşılamayacağı anlaşılır', 'Uçak nehre iner, herkes tahliye edilir'],
    ident: ['US Airways 1549: Hudson Mucizesi (2009)', 'Ural Airlines 178 (2019)', 'Air Transat 236 (2001)', 'Southwest 1380 (2018)'],
    reveal: {
      name: 'Hudson Nehri Mucizesi: US Airways 1549', when: '15 Ocak 2009 · Hudson Nehri, New York', toll: '155 kişinin tamamı kurtuldu',
      story: 'Airbus A320, kuş çarpmasından yaklaşık 208 saniye sonra Hudson Nehri\'ne indi. Feribotlar ve kurtarma tekneleri dakikalar içinde yolcuları kanatların üzerinden topladı. Kaptan Chesley Sullenberger, uçaktan en son çıkan kişi oldu.',
      lesson: 'Çift motor kaybı kontrol listeleri düşük irtifa senaryolarına göre kısaltıldı. Havalimanları çevresinde kuş izleme ve uzaklaştırma programları güçlendirildi.',
      v: { t: 'dia', n: 'birds' },
      swiss: ['Göç rotası ile kalkış rotasının kesişmesi', 'Motor sertifikasını aşan kuş ağırlığı', 'Alçak irtifa: karar için çok az zaman', 'Pist mesafesinin yetmemesi']
    }
  },
  {
    id: 'c05', era: '1980\'ler', title: 'Dört Motorun Sessizliği', outcome: 'survived',
    aircraft: 'Dört motorlu geniş gövdeli "jumbo" jet', phase: 'Seyir',
    brief: 'Gece, Asya\'da okyanus üzerinde seyreden dört motorlu bir jet. Hava radarında hiçbir şey görünmüyor. Kokpit camlarında mavi kıvılcımlar dans etmeye başlıyor; kabine is ve kükürt kokusu yayılıyor. Birkaç dakika içinde mühendis sırayla motorların durduğunu bildiriyor.',
    clues: [
      { k: 'tanik', t: 'Yolcu ifadeleri', x: 'Yolcular, motorların içinin parlak bir şekilde aydınlandığını ve kanatların üzerinde ışık dalgalarının gezindiğini gördü. Kabinde ince bir duman tabakası vardı.' },
      { k: 'cvr', t: 'Kaptanın kabin anonsu', l: [['KAPTAN (anons)', 'Bayanlar baylar, kaptanınız konuşuyor. Küçük bir sorunumuz var: dört motorun dördü de durdu.'], ['KAPTAN (anons)', 'Onları yeniden çalıştırmak için elimizden geleni yapıyoruz. Umarım çok endişelenmiyorsunuzdur.']] },
      { k: 'hava', t: 'Meteoroloji', x: 'Bölge için fırtına bildirimi yok; hava radarı ekranı tamamen temiz. Yakınlardaki bir yanardağın o akşam patladığı ancak daha sonra öğrenilecek.' },
      { k: 'fdr', t: 'Motor ve irtifa verisi', x: 'Dört motorun itkisi birkaç dakika içinde sıfırlanıyor. Uçak uzun bir süzülüşle binlerce metre alçalıyor; daha alçak irtifada motorlar birer birer yeniden çalışıyor.', v: { t: 'fdr', series: [{ n: 'Motor itkisi', c: 'amber', p: [[0, .85], [.2, .85], [.26, .02], [.6, .02], [.66, .55], [1, .6]] }, { n: 'İrtifa', c: 'cyan', p: [[0, .9], [.26, .9], [.62, .38], [1, .4]] }], marks: [[.24, 'Motorlar durur'], [.63, 'Yeniden çalışır']] } },
      { k: 'enkaz', t: 'Uçak incelemesi', x: 'Motorların içinde erimiş ve camlaşmış ince bir toz tabakası bulundu. Kokpit camları kumlanmış gibi matlaştı; pilotlar inişte pisti camın kenarındaki dar bir şeritten görebildi.' }
    ],
    causes: ['Radarda görünmeyen volkanik kül bulutunun motorları durdurması', 'Yakıt sisteminde donma', 'Motorlara giren yoğun yağmur suyu', 'Elektrik arızasının yakıt pompalarını durdurması'],
    chain: ['Uçak gece, radarda görünmeyen bir buluta girer', 'Camlarda kıvılcımlar, kabinde duman görülür', 'Dört motor da durur', 'Uçak süzülerek alçalır ve buluttan çıkar', 'Motorlar yeniden çalışır, uçak güvenle iner'],
    ident: ['British Airways 9: "Jakarta olayı" (1982)', 'KLM 867 (1989)', 'Qantas 32 (2010)', 'Air Transat 236 (2001)'],
    reveal: {
      name: 'British Airways 9: "Jakarta Olayı"', when: '24 Haziran 1982 · Galunggung Yanardağı yakınları, Endonezya', toll: '263 kişinin tamamı kurtuldu',
      story: 'Boeing 747, Galunggung Yanardağı\'nın kül bulutuna girdi ve dört motorunu da kaybetti. Kaptan Eric Moody\'nin sakin anonsu tarihe geçti. Uçak külden çıkınca motorlar yeniden çalıştırıldı ve Cakarta\'ya, matlaşmış camların arkasından iniş yapıldı.',
      lesson: 'Dünya genelinde Volkanik Kül Uyarı Merkezleri (VAAC) kuruldu. Kül bulutları artık havacılık raporlarında izleniyor; gerektiğinde hava sahaları kapatılıyor (2010 İzlanda patlaması gibi).',
      v: { t: 'dia', n: 'volcano' },
      swiss: ['Volkanik kül için uyarı sistemi yok', 'Kül radar ekranında görünmüyor', 'Gece: bulut gözle seçilemiyor', 'Uçak kül bulutunun içine giriyor']
    }
  },
  {
    id: 'c06', era: '1980\'ler', title: 'Üstü Açık Uçuş', outcome: 'fatal',
    aircraft: 'Çift motorlu dar gövdeli yolcu uçağı, 19 yaşında', phase: 'Tırmanış',
    brief: 'Adalar arasında kısa mesafeli seferler yapan, günde çok sayıda kalkış-iniş gerçekleştiren yaşlı bir jet. 24.000 feet\'e ulaştığında kokpitin arkasından büyük bir patlama sesi geliyor ve rüzgâr kabine doluyor. Pilotlar geriye baktığında kokpit kapısının yerinde gökyüzünü görüyor.',
    clues: [
      { k: 'bakim', t: 'Bakım kayıtları', x: 'Uçak, kendi tipinde dünyada en çok kalkış-iniş döngüsü yapmış ikinci uçak: 89.000\'den fazla döngü. Muayeneler çoğunlukla gece, sınırlı ışıkta yapılıyor.' },
      { k: 'tanik', t: 'Yolcu ifadesi', x: 'Bir yolcu, uçağa binerken kapı yakınındaki gövde kaplamasında bir çatlak fark ettiğini, ancak kimseye söylemediğini anlattı.' },
      { k: 'enkaz', t: 'Kalan gövdenin incelemesi', x: 'Kopma hattı boyunca perçin deliklerinden yayılan çok sayıda küçük yorgunluk çatlağı ve korozyon izi var. Kaplama levhalarını birleştiren yapıştırıcı bağ yer yer ayrılmış.' },
      { k: 'hava', t: 'Çalışma ortamı', x: 'Hava o gün sakindi. Ancak uçak tüm hayatını deniz kenarında, tuzlu ve nemli havada geçirmişti.' }
    ],
    causes: ['Basınç döngüleri ve korozyonun yol açtığı metal yorgunluğu', 'Kabinde patlayan bir bomba', 'Kargo kapısının uçuşta açılması', 'Pilotun azami hızı aşması'],
    chain: ['Uçak yıllarca tuzlu havada kısa seferler yapar', 'Perçin hattında korozyon ve çatlaklar oluşur', 'Çatlaklar muayenelerde gözden kaçar', 'Seyir irtifasında gövde üst kaplaması kopar', 'Ekip uçağı en yakın adaya indirir'],
    ident: ['Aloha Airlines 243 (1988)', 'China Airlines 611 (2002)', 'Japan Airlines 123 (1985)', 'BOAC 781, Comet (1954)'],
    reveal: {
      name: 'Aloha Airlines 243', when: '28 Nisan 1988 · Maui yakınları, Hawaii', toll: '1 ölü (kabin görevlisi) · 94 kurtulan',
      story: 'Boeing 737-200\'ün yaklaşık 5,5 metrelik gövde üst kaplaması uçuşta koptu. Kabin görevlisi Clarabelle Lansing uçaktan dışarı savruldu. Yolcular kemerleri bağlı olduğu için koltuklarında kaldı; ekip uçağı Maui\'deki Kahului Havalimanı\'na indirdi.',
      lesson: 'ABD\'de "yaşlanan uçaklar" güvenlik programı başlatıldı. Yüksek döngülü gövdeler için ek muayeneler ve yapısal değişiklikler zorunlu oldu; yolcuların her zaman kemer takması tavsiyesinin en güçlü örneklerinden biri oldu.',
      v: { t: 'plane', k: 'roof', label: 'Boeing 737-200' },
      swiss: ['Yüksek döngü sayısı ve tuzlu hava', 'Gece yapılan, zor görülen muayeneler', 'Bilinen perçin hattı sorunu', 'Fark edilen çatlağın bildirilmemesi']
    }
  },
  {
    id: 'c07', era: '1970\'ler', title: 'Kilitli Görünen Kapı', outcome: 'fatal',
    aircraft: 'Üç motorlu geniş gövdeli yolcu uçağı', phase: 'Tırmanış',
    brief: 'Avrupa\'da iki başkent arasında kısa bir sefer. Başka bir havayolundaki grev nedeniyle yolcular bu uçağa aktarılmış; uçak tamamen dolu. Kalkıştan kısa süre sonra, tırmanış sırasında kokpitte basınç uyarısı yanıyor ve uçak sert bir şekilde burun aşağı yöneliyor.',
    clues: [
      { k: 'belge', t: 'Üreticinin dosyaları', x: 'İki yıl önce aynı tip bir uçakta arka kargo kapısı uçuşta açılmış, uçak güvenle inebilmişti. Kapı kilidinde değişiklik önerilmiş, ancak zorunlu hale getirilmemişti.' },
      { k: 'tanik', t: 'Yer görevlisinin ifadesi', x: 'Kapıyı kapatan görevli, kilit kolunu zorlayarak indirdiğini ve kapının kapalı göründüğünü söyledi. Kilit mekanizması, pimleri tam yerine oturmamış olsa da kilitli izlenimi verebiliyordu.' },
      { k: 'enkaz', t: 'Enkaz dağılımı', x: 'Arka kargo kapısı ve altı yolcu koltuğu, ana enkazdan kilometrelerce uzakta bulundu.' },
      { k: 'fdr', t: 'Basınç ve irtifa verisi', x: 'Tırmanış sırasında kabin basıncı bir anda dış basınca iniyor. Hemen ardından kuyruktaki kumanda yüzeylerinden gelen veriler anlamsızlaşıyor.', v: { t: 'fdr', series: [{ n: 'Kabin basınç farkı', c: 'amber', p: [[0, .1], [.55, .7], [.57, .02], [1, .02]] }, { n: 'İrtifa', c: 'cyan', p: [[0, .05], [.55, .45], [.62, .47], [.8, .2], [1, 0]] }], marks: [[.56, 'Ani dekompresyon']] } },
      { k: 'belge', t: 'Tasarım notu', x: 'Kabin zemininin altından kuyruktaki kumanda yüzeylerine giden kablolar geçiyor. Zemin, alttaki bölmenin aniden basınç kaybetmesine dayanacak havalandırma açıklıklarına sahip değil.' }
    ],
    causes: ['Tam kilitlenmeyen kargo kapısının açılması ve çöken zeminin kumanda kablolarını koparması', 'Motorlardan birinin kanattan kopması', 'Pilotun yanlış piste yaklaşması', 'Kanatta yapısal kırılma'],
    chain: ['Önceki olayda kapı sorunu görülür, kalıcı düzeltme yapılmaz', 'Kapı zorlanarak kapatılır, kilitli görünür', 'Tırmanışta kapı açılır, ani dekompresyon olur', 'Kabin zemini çöker, kumanda kabloları kopar', 'Uçak kontrol edilemeden ormana düşer'],
    ident: ['THY 981: Ermenonville (1974)', 'American Airlines 96 (1972)', 'United 811 (1989)', 'Japan Airlines 123 (1985)'],
    reveal: {
      name: 'Türk Hava Yolları 981', when: '3 Mart 1974 · Ermenonville Ormanı, Fransa', toll: '346 ölü · kurtulan yok',
      story: 'İstanbul–Paris–Londra seferini yapan McDonnell Douglas DC-10\'un arka kargo kapısı Paris\'ten kalkıştan kısa süre sonra açıldı. Çöken zemin kumanda kablolarını kopardı ve uçak ormana düştü. Kaza, o güne kadarki en ölümcül uçak kazasıydı.',
      lesson: 'DC-10 kargo kapısı kilidi yeniden tasarlandı; geniş gövdeli uçaklarda kabin zeminine ani basınç farkını dengeleyen açıklıklar zorunlu oldu. Bilinen bir tehlikeye karşı "tavsiye" değil zorunlu düzeltme gerektiği dersi çıkarıldı.',
      v: { t: 'plane', k: 'door', label: 'McDonnell Douglas DC-10', cap: 'Açılan kargo kapısı (kırmızı) ve çöken kabin zemini (kesikli çizgi).' },
      swiss: ['Zorunlu kılınmayan düzeltme', 'Kilitli görünen ama kilitlenmeyen kapı', 'Basınç farkına dayanmayan zemin', 'Kapının zorlanarak kapatılması']
    }
  },
  {
    id: 'c08', era: '1980\'ler', title: 'Dağdaki 32 Dakika', outcome: 'fatal',
    aircraft: 'Kısa mesafe için üretilmiş dört motorlu jumbo jet', phase: 'Tırmanış',
    brief: 'Yaz tatilinin en yoğun günü; başkentten kalkan tıklım tıklım dolu bir jumbo jet. Tırmanış sırasında, yaklaşık 24.000 feet\'te arkadan yüksek bir patlama sesi geliyor. Uçak burnunu kaldırıp indirerek dalgalanmaya ve iki yana yalpalamaya başlıyor.',
    clues: [
      { k: 'bakim', t: 'Bakım kayıtları', x: 'Uçak yedi yıl önce bir inişte kuyruğunu piste sürtmüş. Kuyruk konisinin içindeki arka basınç perdesi, üreticinin onarım ekibi tarafından tamir edilmiş.' },
      { k: 'enkaz', t: 'Denizden toplanan parça', x: 'Uçağın dikey kuyruğunun büyük bir bölümü, kazadan sonra rotanın altındaki körfezden toplandı.' },
      { k: 'fdr', t: 'Uçuş verisi', x: 'Hidrolik basınç birkaç dakika içinde sıfırlanıyor. Uçak uzun periyotlu bir dalgalanmayla irtifa kazanıp kaybediyor; ekip motor itkileriyle uçağı yönetmeye çalışıyor.', v: { t: 'fdr', series: [{ n: 'Hidrolik basınç', c: 'magenta', p: [[0, .8], [.1, .8], [.2, .02], [1, .02]] }, { n: 'İrtifa', c: 'cyan', p: [[0, .7], [.1, .72], [.2, .8], [.3, .62], [.4, .74], [.5, .5], [.6, .6], [.7, .4], [.8, .45], [.9, .25], [1, .05]] }], marks: [[.1, 'Patlama sesi']] } },
      { k: 'cvr', t: 'Kokpit kaydı (özet)', l: [['', 'Ekip hidrolik basıncın tamamen kaybolduğunu fark eder; kumandalar tepki vermez.'], ['', 'Pilotlar yarım saatten uzun süre, yalnızca motorların gazını değiştirerek uçağı kontrol etmeye çalışır.']] },
      { k: 'tanik', t: 'Kurtulanların ifadesi', x: 'Kurtulan dört kişiden biri izinli bir kabin görevlisiydi. Arka kabin tavanının bir kısmının çöktüğünü ve oksijen maskelerinin düştüğünü anlattı.' }
    ],
    causes: ['Hatalı onarılmış basınç perdesinin yırtılıp dikey kuyruğu ve tüm hidrolik sistemleri koparması', 'Kuyruğa yıldırım düşmesi', 'Motorlardan birinde yangın', 'Kargo bölmesinde patlama'],
    chain: ['Uçak yıllar önce kuyruğunu piste sürter', 'Basınç perdesi hatalı onarılır', 'Yorgunluk çatlakları sessizce büyür', 'Perde yırtılır, dikey kuyruk ve hidrolik kaybedilir', 'Ekip motorlarla 30 dakikadan fazla mücadele eder'],
    ident: ['Japan Airlines 123 (1985)', 'China Airlines 611 (2002)', 'United 232 (1989)', 'American Airlines 191 (1979)'],
    reveal: {
      name: 'Japan Airlines 123', when: '12 Ağustos 1985 · Osutaka Dağı, Japonya', toll: '520 ölü · 4 kurtulan',
      story: 'Boeing 747SR\'nin 1978\'deki onarımında, arka basınç perdesindeki ek plakası tek parça yerine iki ayrı parça olarak kullanılmıştı. Yedi yıl sonra perde yırtıldı, dikey kuyruk koptu ve dört hidrolik sistemin hepsi boşaldı. Ekip uçağı 32 dakika boyunca havada tuttu. Tek uçaklı en ölümcül kazadır.',
      lesson: 'Onarım kalite kontrolleri ve basınç perdesi tasarımları gözden geçirildi; 747\'lere hidrolik sıvı kaybını sınırlayan önlemler eklendi.',
      v: { t: 'big', val: '32 dk', lbl: 'KUMANDASIZ UÇUŞ', sub: 'Perdenin yırtılmasından kazaya kadar geçen süre', color: 'amber' },
      swiss: ['Yıllar önceki hatalı onarım', 'Muayenede görünmeyen bölge', 'Tüm hidrolik hatlarının kuyruktan geçmesi', 'Kumandasız kalan uçak']
    }
  }
);
