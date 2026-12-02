/* Kara Kutu — Kaza Kırım Masası dosyaları (4/4). Biçim için cases-1.js başlığına bakın. */
(window.KK_CASES = window.KK_CASES || []).push(
  {
    id: 'c13', era: '2000\'ler', title: 'Okyanusun Ortasında Yakıt', outcome: 'survived',
    aircraft: 'Çift motorlu geniş gövdeli yolcu uçağı', phase: 'Seyir',
    prologue: 'Gece, Kuzey Atlantik. Bir tatil uçağı Avrupa\'ya doğru ilerliyor; kabin karanlık, yolcuların çoğu uyuyor. Kokpitte iki pilot göstergelerde tuhaf bir şey fark ediyor: motorlardan birinde yağ sıcaklığı düşük, yağ basıncı yüksek. Mantıklı bir açıklaması yok. Az sonra yakıt sistemi bir dengesizlik bildiriyor; bir taraftaki depolar diğerinden hızla daha boş. Bilgisayarlar mı yanılıyor, yoksa gerçekten bir şey mi oluyor? Pilotlar bir karar veriyor. O kararla birlikte, okyanusun ortasında, uçağın bütün yakıtı sessizce gecenin içine akmaya başlıyor.',
    clues: [
      { k: 'fdr', t: 'Yağ ve yakıt verisi', x: 'Sağ motorda yağ sıcaklığı düşük, yağ basıncı yüksek. Bu motorda yağ, içinden geçen yakıtla soğutuluyor; yakıt normalden çok daha hızlı akarsa yağ bu şekilde davranır. Toplam yakıt miktarı normalin çok üstünde bir hızla düşüyor.', v: { t: 'fdr', series: [{ n: 'Toplam yakıt', c: 'amber', p: [[0, .8], [.15, .76], [.6, .2], [.75, .02], [1, .02]] }, { n: 'İrtifa', c: 'cyan', p: [[0, .85], [.5, .85], [.62, .7], [.75, .62], [1, .02]] }], marks: [[.68, 'Sağ motor durur'], [.76, 'Sol motor durur']] } },
      { k: 'cvr', t: 'Kokpit kaydı (özet)', l: [['', 'Ekip yakıt dengesizliğini bir sızıntı yerine gösterge ya da bilgisayar hatası olarak yorumlar.'], ['', 'Dengeyi sağlamak için soldaki depolardan sağ tarafa yakıt aktaran vana açılır.'], ['', 'Yakıt düşmeye devam eder; kaptan en yakın piste yönelir ve yolculara can yeleklerinin giydirilmesini ister.']] },
      { k: 'bakim', t: 'Bakım kayıtları', x: 'Kısa süre önce sağ motor değiştirilmiş. Yeni motora, aynı motorun başka bir modeline ait bir hidrolik pompa parçası takılmış; parça eldeydi ve hemen hemen aynıydı. Parça, yanındaki yakıt hattına yeterli açıklık bırakmıyordu.' },
      { k: 'hava', t: 'Meteoroloji', x: 'Hava sakin; rota üzerinde türbülans ya da fırtına yok. Yakıt donma sıcaklığına yaklaşmıyor.' },
      { k: 'radar', t: 'Rota ve en yakın pist', x: 'En yakın pist, okyanustaki bir adalar grubunda bulunan bir askeri üste. İki motor da durduğunda uçağın piste uzaklığı 100 kilometreden fazla.' }
    ],
    key: [2, 0],
    cause: [
      ['Yakıt hattında oluşan bir sızıntının fark edilmeyip beslenmesi', 'Hat çatladı; ekip bunu sızıntı olarak tanımadı ve sızan tarafa yakıt aktardı.'],
      ['Yakıt sisteminin bilgisayar hatasıyla depoları yanlış göstermesi', 'Göstergeler doğruydu; ekip onları hatalı sandı.'],
      ['Soğuk havada yakıtın donarak motorlara ulaşmaması', 'Yakıt donmadı; bir kısmı motorlara, büyük kısmı sızıntıdan dışarı aktı.'],
      ['Ekibin kalkıştan önce hesap hatasıyla yetersiz yakıt alması', 'Uçak yeterli yakıtla kalktı; yakıt seyirde, birkaç saat içinde kayboldu.']
    ],
    factors: [
      ['Bakımda parça uyumluluğunun kontrol edilmemesi', 1, 'Parça "neredeyse aynı" diye takıldı.'],
      ['Ekibin dengesizliği gösterge hatası sanması', 1, 'Sızıntıya dair doğrudan bir uyarı yoktu; tuhaf yağ değerleri de bağlantılı görülmedi.'],
      ['Sızan tarafa yakıt aktarılması', 1, 'Aktarım, sol depolardaki yakıtı da sızıntıya gönderdi.'],
      ['Uçağın yanlış rotada uçması', 0, 'Rota normaldi.'],
      ['Motorlardan birinin aşırı ısınması', 0, 'Motorlar yakıt bitene dek normal çalıştı.'],
      ['Kötü hava', 0, 'Gece sakindi.']
    ],
    chain: ['Motor değişiminde uyumsuz bir parça takılır', 'Parça yakıt hattına sürterek onu çatlatır', 'Seyirde tuhaf yağ değerleri ve yakıt dengesizliği görülür', 'Ekip yakıtı sızan tarafa aktarır', 'İki motor sırayla durur', 'Uçak uzun bir süzülüşle adaya iner'],
    ident: ['Air Transat 236', 'Air Canada 143', 'Hapag-Lloyd 3378', 'Avianca 52'],
    reveal: {
      name: 'Air Transat 236: "Azor Süzülüşü"', when: '24 Ağustos 2001 · Lajes Hava Üssü, Terceira (Azorlar)', toll: '306 kişinin tamamı kurtuldu',
      chapters: [
        ['Toronto–Lizbon', '24 Ağustos 2001 gecesi Air Transat 236, Toronto\'dan Lizbon\'a uçuyordu. Airbus A330\'da 293 yolcu ve 13 ekip üyesi vardı. Kaptan Robert Piché deneyimli bir pilottu; yardımcı pilot Dirk de Jager\'di. Birkaç gün önce uçağın sağ motoru değiştirilmiş, yeni motora eldeki bir hidrolik pompa parçası takılmıştı. Parça, yanındaki yakıt hattına neredeyse değiyordu.'],
        ['Tuhaf Göstergeler', 'Atlantik\'in ortasında ekip önce sağ motorda düşük yağ sıcaklığı ve yüksek yağ basıncı gördü; ardından iki taraf arasında yakıt dengesizliği uyarısı geldi. Sızıntıya dair doğrudan bir uyarı yoktu. Pilotlar dengesizliğin bir gösterge hatası olabileceğini düşündü ve dengeyi sağlamak için soldaki yakıtı sağa aktaran vanayı açtı. Artık uçağın bütün yakıtı, sağ motorun yanındaki çatlaktan okyanusa akıyordu.'],
        ['Gece Süzülüşü', 'Ekip en yakın pist olan Azorlar\'daki Lajes Hava Üssü\'ne yöneldi. Önce sağ, dakikalar sonra sol motor durdu. A330 yaklaşık 19 dakika ve 120 kilometre süzüldü; ekranların çoğu kararmıştı, küçük bir rüzgâr türbini açılmıştı. Kabinde ekip yolculara can yeleklerini giydirdi ve suya iniş hazırlığı yaptı.'],
        ['Lajes', 'Piché fazla yüksekliği atmak için uçağa geniş bir dönüş ve S dönüşleri yaptırdı. Uçak normalden çok hızlı yere değdi; lastiklerin çoğu patladı, ama uçak pistte durdu. 306 kişinin tamamı kurtuldu; tahliyede bazıları hafif yaralandı. Soruşturma, sızıntının bakımdaki uyumsuz parçadan kaynaklandığını, ekibin de sızıntıyı teşhis edemeyip yakıt aktarımıyla durumu ağırlaştırdığını belirledi.']
      ],
      lesson: 'Yakıt sızıntısı kontrol listeleri yeniden yazıldı: beklenmeyen yakıt kaybı önce sızıntı olarak değerlendiriliyor ve sızıntı ihtimali dışlanmadan yakıt aktarılmıyor. Bakımda parça uyumluluğu denetimi sıkılaştırıldı.',
      v: { t: 'big', val: '~19 dk', lbl: 'MOTORSUZ SÜZÜLÜŞ', sub: 'Yaklaşık 120 km, gece, Atlantik üzerinde', color: 'green' },
      swiss: ['Uyumsuz parçanın takılması', 'Sürtünmenin fark edilmemesi', 'Sızıntıyı göstermeyen uyarılar', 'Yakıtın sızan tarafa aktarılması']
    }
  },
  {
    id: 'c14', era: '1980\'ler', title: 'Yanlış Motor', outcome: 'fatal',
    aircraft: 'Birkaç aylık, yeni nesil çift motorlu dar gövdeli jet', phase: 'Tırmanış ve yaklaşma',
    prologue: 'Kış akşamı, kısa bir iç hat seferi. Uçak birkaç aylık, yeni bir model; pilotlar eski modelini yıllarca uçmuş ama bu yenisinde henüz birkaç düzine saatleri var. Tırmanırken kokpit sarsılmaya başlıyor. Bir yerden yanık kokusu geliyor, kabine ince bir duman giriyor. Kaptan soruyor: hangisi? Saniyelerin içinde bir cevap veriliyor ve motorlardan biri kapatılıyor. Titreşim azalıyor, koku dağılıyor. Kokpitte rahat bir nefes alınıyor. Kabinde ise pencereden bakan yolcular, kanadın altında hâlâ yanan bir şey görüyor.',
    clues: [
      { k: 'cvr', t: 'Kokpit kaydı (özet)', l: [['KAPTAN', 'Hangisi?'], ['YARDIMCI PİLOT', 'Sol… yani sağdaki.'], ['', 'Sağ motorun gücü azaltılıp motor kapatılır. Titreşim ve duman azalmış gibi görünür.'], ['', 'Kaptan yolculara sağ motorda sorun olduğunu ve kapatıldığını anons eder.']] },
      { k: 'tanik', t: 'Kabin ifadeleri', x: 'Yolcular ve kabin ekibi sol motordan alevler ve kıvılcımlar çıktığını gördü. Kaptanın anonsunda "sağ motor" denmesine rağmen bu bilgi kokpite iletilmedi.' },
      { k: 'belge', t: 'Uçak tipi dosyası', x: 'Bu yeni modelin motor titreşim göstergeleri öncekilerden küçük ve farklı biçimdeydi. Ülkede bu tip için henüz simülatör yoktu. Eski modelde kabin havası ağırlıklı olarak sağ motordan gelirdi; yeni modelde iki motordan da geliyordu.' },
      { k: 'enkaz', t: 'Motor incelemesi', x: 'Sol motorda bir fan kanadı yorgunlukla kırılmıştı. Sağ motor tamamen sağlamdı; kapatıldığı konumda bulundu. Motorlarda kuş kalıntısı yoktu.' },
      { k: 'fdr', t: 'Motor verisi', x: 'Sol motorun titreşim değeri tavana vuruyor. Sağ motor kapatıldığında, aynı anda sol motorun yakıt akışı da biraz azalıyor ve titreşimi düşüyor. Yaklaşmada güç artırılınca sol motor tamamen duruyor.', v: { t: 'fdr', series: [{ n: 'Sol motor titreşimi', c: 'red', p: [[0, .1], [.2, .1], [.22, .95], [.36, .55], [.8, .65], [.85, .95], [1, .95]] }, { n: 'Sağ motor gücü', c: 'cyan', p: [[0, .8], [.3, .8], [.34, .02], [1, .02]] }, { n: 'Sol motor gücü', c: 'amber', p: [[0, .8], [.3, .8], [.36, .6], [.84, .7], [.88, .02], [1, .02]] }], marks: [[.21, 'Titreşim'], [.33, 'Sağ motor kapatılır'], [.87, 'Sol motor durur']] } }
    ],
    key: [3, 4],
    cause: [
      ['Arızalı sol motor yerine sağlam sağ motorun kapatılması', 'Sağ motor sağlamdı; uçak yaklaşmada tek çalışan motorunu da kaybetti.'],
      ['Sol motordaki fan kanadı kırılmasının iki motoru birden durdurması', 'Sağ motor sağlamdı; onu ekip kapattı.'],
      ['Yaklaşmada iki motora birden kuş girmesi', 'Motorlarda kuş kalıntısı yoktu; sol motorda kırılan bir fan kanadı vardı.'],
      ['Yakıtın yanlış depoya aktarılıp sol motorun aç kalması', 'Yakıt yeterliydi; sol motor hasarı yüzünden durdu.']
    ],
    factors: [
      ['Yeni tip için simülatör eğitimi verilmemiş olması', 1, 'Pilotlar bu modelin motor göstergeleriyle ilk kez gerçek bir arızada karşılaştı.'],
      ['Küçük ve okunması zor titreşim göstergeleri', 1, 'Göstergeler doğru motoru gösteriyordu, ama bir bakışta okunamıyordu.'],
      ['Kabinde görülen alevlerin kokpite iletilmemesi', 1, 'Kabin ekibi ve yolcular sol motorda ateş gördü; kimse söylemedi.'],
      ['Gece pistin görülememesi', 0, 'Uçak pistin hemen önünde düştü; sebep görüş değil, itki kaybıydı.'],
      ['Kontrolörün uçağı uzak bir havalimanına yönlendirmesi', 0, 'Ekip yakındaki havalimanına döndü.'],
      ['Uçağın aşırı yüklenmesi', 0, 'Uçak sınırlar içindeydi.']
    ],
    chain: ['Sol motorda bir fan kanadı kırılır', 'Ekip titreşim ve dumanın sağ motordan geldiğini düşünür', 'Sağ motor kapatılır, titreşim azalmış gibi görünür', 'Kabinde görülen alevler kokpite iletilmez', 'Yaklaşmada güç artırılınca sol motor durur', 'Uçak pistin önündeki otoyol şevine düşer'],
    ident: ['Kegworth (British Midland 92)', 'TransAsia 235', 'British Airtours 28M (Manchester)', 'Air Florida 90'],
    reveal: {
      name: 'Kegworth Kazası: British Midland 92', when: '8 Ocak 1989 · Kegworth, İngiltere', toll: '47 ölü · 79 kurtulan',
      chapters: [
        ['Yeni Uçak', '8 Ocak 1989 akşamı British Midland 92, Londra Heathrow\'dan Belfast\'a kalktı; Boeing 737-400\'de 118 yolcu ve 8 ekip üyesi vardı. Uçak yalnızca birkaç aylıktı ve İngiltere\'de bu tip için henüz simülatör yoktu. Kaptan Kevin Hunt ve yardımcı pilot David McClelland eski 737\'lerde deneyimliydi, ama yeni modelde yalnızca birkaç düzine saatleri vardı.'],
        ['Yanlış Karar', 'Tırmanış sırasında sol motorun fan kanatlarından biri metal yorgunluğuyla kırıldı. Kokpit sarsıldı, duman ve yanık kokusu geldi. Kaptan hangi motor olduğunu sordu; yardımcı pilot bir an tereddüt edip "sağdaki" dedi. Eski 737\'lerde kabin havası ağırlıklı olarak sağ motordan gelirdi; duman kokusu bu inancı güçlendirdi. Sağ motor kapatıldığında, tesadüfen sol motorun titreşimi de azaldı. Sorun çözülmüş görünüyordu.'],
        ['Kimse Söylemedi', 'Kaptan yolculara sağ motorda sorun olduğunu ve kapatıldığını anons etti. Oysa pencereden bakan yolcular ve kabin ekibi alevlerin sol motordan çıktığını görmüştü. Kimse bunu kokpite iletmedi. Uçak, şirketin üssü olan East Midlands Havalimanı\'na yönlendirildi. Son yaklaşmada pilotlar güç artırdığında hasarlı sol motor tamamen durdu. Sağ motoru yeniden çalıştırmaya zaman yetmedi.'],
        ['M1 Otoyolu', 'Uçak pistin birkaç yüz metre önünde, M1 otoyolunun şevine çarptı ve parçalandı. Trafiğe çarpmadı; yerde kimse ölmedi. 47 kişi hayatını kaybetti, 79 kişi kurtuldu. Kurtulanların yaralanmaları üzerine yapılan ayrıntılı araştırmalar, bugün güvenlik kartlarında gördüğümüz kapak pozisyonunun (brace) yeniden düzenlenmesine katkı sağladı.']
      ],
      lesson: 'Motor göstergeleri ve titreşim uyarıları iyileştirildi; kabin ekibinin gördüklerini kokpite iletmesi eğitimlere eklendi. Yeni tiplere geçişte simülatör eğitimi önem kazandı.',
      v: { t: 'plane', k: 'jet2', label: 'Boeing 737-400' },
      swiss: ['Yeni tipte eksik eğitim', 'Küçük ve yanıltıcı göstergeler', 'Kabinden kokpite iletilmeyen bilgi', 'Sağlam motorun kapatılması']
    }
  },
  {
    id: 'c15', era: '2010\'lar', title: 'Burnu Aşağı İten Hayalet', outcome: 'fatal',
    aircraft: 'Yeni teslim alınmış çift motorlu dar gövdeli jet', phase: 'İlk tırmanış',
    prologue: 'Sabah erken saatler, tropik bir başkentin havalimanı. Fabrikadan çıkalı iki ay olmuş, pırıl pırıl bir jet. Bir gece önce başka bir ekip bu uçakla tuhaf şeyler yaşamış, ama uçak sabah yeniden sefere verilmiş. Kalkıştan hemen sonra kaptanın lövyesi titremeye başlıyor: stall uyarısı. Hızlar birbirini tutmuyor. Sonra uçağın burnu kendiliğinden aşağı iniyor. Kaptan düzeltiyor. Birkaç saniye sonra burun yine aşağı itiliyor. Yine düzeltiyor. Kokpitte ikinci bir pilot varmış gibi, görünmeyen bir el her seferinde uçağı denize doğru eğiyor.',
    clues: [
      { k: 'fdr', t: 'Uçuş verisi', x: 'İki hücum açısı sensörü arasında yaklaşık 20 derecelik fark var. Pilotlar burnu kaldırdıkça stabilizer trimi her birkaç saniyede bir yeniden burun aşağı yönde hareket ediyor. Otopilot bağlı değil.', v: { t: 'fdr', series: [{ n: 'Sol hücum açısı', c: 'red', p: [[0, .2], [.08, .75], [1, .75]] }, { n: 'Sağ hücum açısı', c: 'green', p: [[0, .2], [.08, .25], [1, .25]] }, { n: 'Burun aşağı trim', c: 'amber', p: [[0, .5], [.15, .5], [.2, .35], [.26, .5], [.32, .34], [.38, .5], [.45, .32], [.52, .48], [.6, .3], [.7, .44], [.8, .22], [.9, .12], [1, .05]] }], marks: [[.08, 'Kalkış']] } },
      { k: 'bakim', t: 'Önceki uçuşun kaydı', x: 'Uçak bir önceki gece de benzer sorunlar yaşamıştı. O uçuşta kokpitte bulunan izinli bir pilotun önerisiyle trim motorları kapatılmış ve uçuş tamamlanmıştı. Uçağa o gün takılan yedek hücum açısı sensörü yanlış kalibre edilmişti; sorun kayıtlara eksik geçti.' },
      { k: 'belge', t: 'Uçuş el kitabı', x: 'Pilotlara verilen el kitabında, burnu otomatik olarak aşağı trimleyen yeni sistemin adı bile geçmiyordu. Önceki modelden geçiş eğitimi kısa bir bilgisayar kursuyla yapılmıştı.' },
      { k: 'belge', t: 'Tasarım dosyası', x: 'Daha büyük ve daha önde konumlanan motorlar, uçağın yüksek hücum açısındaki yunuslama davranışını değiştirmişti. Bunu dengelemek için eklenen yazılım, uçaktaki iki sensörden yalnızca birini okuyordu ve pilot düzelttikçe yeniden devreye girebiliyordu.' },
      { k: 'hava', t: 'Meteoroloji', x: 'Hava güzel, rüzgâr hafif. Rota üzerinde olumsuz bir hava olayı yok. Motorlar sonuna kadar normal çalışıyor.' }
    ],
    key: [0, 3],
    cause: [
      ['Hatalı sensör verisiyle tekrar tekrar devreye giren otomatik trim', 'Trim, pilotların düzeltmelerine rağmen her birkaç saniyede bir yazılım komutuyla burnu aşağı itti.'],
      ['Stabilizer trim motorunun mekanik arızayla burun aşağı sıkışması', 'Trim motoru çalışıyordu ve pilotların düzeltmelerine de cevap veriyordu; aşağı komut yazılımdan geliyordu.'],
      ['Hatalı hız göstergelerinin pilotları uçağı hızlandırmaya yöneltmesi', 'Hız uyuşmazlığı vardı, ama burnu aşağı iten pilotlar değil, otomatik trimdi.'],
      ['Otopilotun hatalı programlanıp uçağı denize doğru alçaltması', 'Otopilot bağlı değildi; uçak elle uçuruluyordu.']
    ],
    factors: [
      ['Sistemin tek bir hücum açısı sensörüne bağlı olması', 1, 'Tek sensörün hatası, sistemi doğrudan yanılttı.'],
      ['Sistemin pilot el kitaplarında yer almaması', 1, 'Pilotlar, karşılarındaki davranışın adını bile bilmiyordu.'],
      ['Önceki uçuştaki sorunun tam giderilmemesi', 1, 'Yanlış kalibre edilmiş sensörle uçak yeniden sefere verildi.'],
      ['Kaptanın deneyimsiz olması', 0, 'Kaptanın binlerce saatlik deneyimi vardı; sistemin varlığından haberdar değildi.'],
      ['Motor arızası', 0, 'Motorlar sonuna kadar normal çalıştı.'],
      ['Kötü hava', 0, 'Hava güzeldi.']
    ],
    chain: ['Daha büyük motorlar uçağın yunuslama davranışını değiştirir', 'Tek sensöre bağlı yazılım eklenir, el kitabına yazılmaz', 'Önceki gece sensör sorunu yaşanır, tam giderilmez', 'Kalkıştan sonra sensör hatalı yüksek değer verir', 'Sistem burnu 20 kereden fazla aşağı trimler', 'Uçak denize düşer'],
    ident: ['Lion Air 610', 'Ethiopian Airlines 302', 'Sriwijaya Air 182', 'Adam Air 574'],
    reveal: {
      name: 'Lion Air 610 (Boeing 737 MAX 8)', when: '29 Ekim 2018 · Java Denizi, Endonezya', toll: '189 ölü · kurtulan yok',
      chapters: [
        ['Yeni Uçak', 'Boeing, 2010\'larda rakibi Airbus\'ın yeni modeline karşı 737\'nin yeni sürümünü, 737 MAX\'i geliştirdi. Daha büyük ve verimli motorlar kanadın daha önüne ve yukarısına yerleştirildi. Bu, uçağın yüksek hücum açısında burnunu kaldırma eğilimini değiştirdi. Dengelemek için MCAS adlı bir yazılım eklendi. Pilotların eski 737\'den yeni modele kısa bir eğitimle geçebilmesi hedefleniyordu; MCAS el kitaplarında anlatılmadı.'],
        ['Önceki Gece', '28 Ekim 2018 gecesi, Lion Air\'in iki aylık 737 MAX 8\'i Bali\'den Cakarta\'ya uçarken benzer sorunlar yaşadı. Kokpitteki izinli bir pilotun önerisiyle ekip trim motorlarını kapattı ve uçuşu tamamladı. Uçağa o gün takılan yedek hücum açısı sensörü yanlış kalibre edilmişti. Sorun kayıtlara eksik geçti ve uçak sabah yeniden sefere verildi.'],
        ['On İki Dakika', '29 Ekim sabahı Lion Air 610, Cakarta\'dan Pangkal Pinang\'a kalktı; uçakta 181 yolcu ve 8 ekip üyesi vardı. Kalkışta kaptanın lövyesi titremeye başladı. Kaptan Bhavye Suneja uçağı kullanıyor, yardımcı pilot Harvino kontrol listelerine bakıyordu. MCAS burnu aşağı itti, kaptan düzeltti; sistem birkaç saniye sonra yeniden itti. Bu 20 kereden fazla tekrarlandı. Kumanda yardımcı pilota geçtiğinde düzeltmeler azaldı ve uçak dalışa geçti.'],
        ['Beş Ay Sonra', 'Uçak Java Denizi\'ne düştü; 189 kişinin hepsi hayatını kaybetti. Boeing ve ABD otoritesi FAA pilotlara bir bülten yayımladı, ama uçak uçmaya devam etti. 10 Mart 2019\'da Ethiopian Airlines 302 de benzer şekilde düştü ve 157 kişi öldü. Ardından 737 MAX tüm dünyada yaklaşık 20 ay yerde kaldı. Soruşturmalar tasarım varsayımlarını, sertifikasyon sürecini ve pilotlara verilen bilgiyi sorguladı.']
      ],
      lesson: 'MCAS iki sensörü karşılaştıracak ve her olayda yalnızca bir kez devreye girecek şekilde yeniden tasarlandı; pilotlara simülatör eğitimi zorunlu oldu. Üreticilerin kendi uçaklarını onaylama sürecindeki rolü yeniden düzenlendi.',
      v: { t: 'dia', n: 'mcas' },
      swiss: ['Tek sensöre güvenen tasarım', 'El kitabında yer almayan sistem', 'Önceki uçuşun sorununun çözülmemesi', 'Tekrar tekrar devreye giren trim']
    }
  },
  {
    id: 'c16', era: '1950\'ler', title: 'Kare Pencereler', outcome: 'fatal',
    aircraft: 'Dünyanın ilk jet yolcu uçağı', phase: 'Tırmanış',
    prologue: 'Jet çağının ilk yılları. Gökyüzünün yeni kraliçesi, pervaneli uçakların çok yukarısında, fırtınaların üzerinden sarsıntısız ve sessiz uçuyor. Yolcular pencereden bulutları aşağıda görüyor ve bunun geleceğin ta kendisi olduğunu düşünüyor. Sonra bir kış günü, Akdeniz\'in üzerinde tırmanan bir uçağın telsiz konuşması cümlenin ortasında kesiliyor. Balıkçılar gökten düşen parçalar görüyor. Önce motorlardan şüpheleniliyor; önlemler alınıyor ve uçuşlar yeniden başlıyor. Birkaç ay sonra, bir başka uçak, yine tırmanırken, yine aynı şekilde kayboluyor.',
    clues: [
      { k: 'enkaz', t: 'Denizden çıkarılan enkaz', x: 'Donanma dalgıçları enkazın büyük kısmını çıkardı; parçalar bir hangarda iskelet üzerinde yeniden birleştirildi. Gövde tavanında, küçük bir anten penceresinin köşesinden başlayan bir kırılma hattı görülüyor. Motorlarda parçalanma ya da yangın izi yok.' },
      { k: 'belge', t: 'Su tankı testi', x: 'Bir başka uçak dev bir su tankına yerleştirildi ve gövdesi uçuştaki basınca denk gelecek şekilde binlerce kez basınçlandırılıp boşaltıldı. Birkaç bin döngü sonra gövde, bir pencere köşesinden başlayan bir çatlakla yarıldı.' },
      { k: 'belge', t: 'Tasarım notu', x: 'Bu uçak, döneminin pervaneli uçaklarına göre çok daha yüksek irtifada ve çok daha büyük bir basınç farkıyla uçuyordu. Gövde kaplaması inceydi ve açıklıkların köşeleri neredeyse dik açılıydı. Basınç değerleri tasarım sınırlarının içindeydi.' },
      { k: 'tanik', t: 'İlk şüpheler', x: 'İlk kazadan sonra sabotaj ve motor parçalanması ihtimalleri araştırıldı, motorların çevresine koruyucu levhalar eklendi ve uçuşlara yeniden başlandı.' },
      { k: 'hava', t: 'Meteoroloji', x: 'İki kazada da hava iyiydi; fırtına ya da yıldırım bildirimi yoktu.' }
    ],
    key: [0, 1],
    cause: [
      ['Basınç döngülerinin keskin köşeli açıklıklarda biriktirdiği metal yorgunluğu', 'Her uçuş, köşelerde gerilim yığdı; çatlaklar görünmeden büyüdü ve gövde yarıldı.'],
      ['Yüksek irtifada, ayar hatasıyla tasarım sınırını aşan kabin basıncı uygulanması', 'Basınç tasarım değerlerindeydi; sorun gövdenin bu basınca tekrar tekrar maruz kalmasıydı.'],
      ['Motor türbininin parçalanıp gövdeyi delmesi', 'Motorlarda parçalanma izi yoktu; ilk kazadan sonra bu ihtimale karşı alınan önlemler ikinci kazayı önlemedi.'],
      ['Kanat bağlantılarında oluşan yapısal kırılma', 'Kırılma kanatta değil, gövde tavanında bir pencere köşesinde başladı.']
    ],
    factors: [
      ['Gövdenin döneminde benzeri olmayan bir basınç farkıyla uçması', 1, 'Yükseklik konfor getirdi, ama gövdeyi her uçuşta daha çok şişirdi.'],
      ['Yorgunluk davranışının yeterince test edilmemesi', 1, 'Tam ölçekli, tekrarlı basınç testleri henüz standart değildi.'],
      ['İlk kazadan sonra yanlış teşhisle uçuşlara devam edilmesi', 1, 'Motorlar suçlandı; gerçek sorun gövdedeydi.'],
      ['Pilotların deneyimsizliği', 0, 'Kazalar ekipten bağımsız olarak, tırmanışta yapısal kopmayla oldu.'],
      ['Kötü hava', 0, 'Hava iyiydi.'],
      ['Bakım ihmali', 0, 'Uçaklar kurallara uygun bakımlıydı; sorun tasarımdaydı.']
    ],
    chain: ['Uçak, rakiplerinden çok daha yüksekte ve büyük basınç farkıyla uçar', 'Her uçuşta keskin köşelerde gerilim yığılır', 'İlk uçak tırmanışta denizde parçalanır', 'Motorlar suçlanır, uçuşlar yeniden başlar', 'İkinci uçak da aynı şekilde kaybolur', 'Su tankı testi çatlağın kaynağını gösterir'],
    ident: ['de Havilland Comet kazaları', 'Lockheed Electra kazaları', 'Aloha Airlines 243', 'China Airlines 611'],
    reveal: {
      name: 'de Havilland Comet: BOAC 781 ve South African Airways 201', when: 'Ocak ve Nisan 1954 · Elba ve Napoli açıkları', toll: '56 ölü (iki kaza) · kurtulan yok',
      chapters: [
        ['Jet Çağı', '1952\'de İngiliz de Havilland Comet, dünyanın ilk jet yolcu uçağı olarak BOAC ile sefere başladı. Pervaneli uçaklardan çok daha hızlı ve fırtınaların üzerinden, sarsıntısız uçuyordu. İngiltere, havacılığın geleceğini yakalamış gibiydi. Ancak Comet\'in basınçlandırılmış gövdesi, o güne kadar hiçbir yolcu uçağının yaşamadığı büyüklükte bir basınç farkıyla, her uçuşta şişip iniyordu.'],
        ['Elba', '10 Ocak 1954\'te Roma\'dan Londra\'ya giden BOAC 781, Elba adası yakınlarında tırmanırken düştü; 35 kişi öldü. Kaptanın başka bir uçakla yaptığı telsiz konuşması cümlenin ortasında kesildi. Motor parçalanması ve sabotaj şüphesiyle filo yerde tutuldu, motorların çevresine koruyucu levhalar eklendi ve uçuşlar iki ay sonra yeniden başladı.'],
        ['Napoli', '8 Nisan 1954\'te South African Airways adına uçan bir Comet, Roma\'dan kalktıktan sonra Napoli açıklarında kayboldu; 21 kişi öldü. Bu kez Comet\'lerin uçuş izni tamamen kaldırıldı. Başbakan Winston Churchill, sırrın çözülmesi için para ve emekten kaçınılmamasını istedi.'],
        ['Su Tankı', 'Farnborough\'daki Kraliyet Havacılık Kuruluşu bir Comet\'i dev bir su tankına yerleştirdi ve gövdesini binlerce kez basınçlandırıp boşalttı. Birkaç bin döngü sonra gövde, bir pencere köşesinden başlayan çatlakla yarıldı. Denizden çıkarılan BOAC 781 enkazında da kırılma, tavandaki küçük bir anten penceresinin köşesinden başlamıştı. Comet\'in hikâyesi, uçak tasarımını kalıcı olarak değiştirdi.']
      ],
      lesson: 'Yuvarlak köşeli pencereler, hasara dayanıklı yapı tasarımı ve tam ölçekli yorgunluk testleri standart hale geldi. Comet yeniden tasarlandı, ama jet çağının liderliği Boeing 707\'ye geçti.',
      v: { t: 'dia', n: 'window' },
      swiss: ['Yorgunluğu bilinmeyen yeni teknoloji', 'Keskin köşeli açıklıklar', 'Yetersiz yorgunluk testi', 'Yanlış ilk teşhis']
    }
  }
);
