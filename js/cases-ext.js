/* Kara Kutu — Kaza Kırım Masası: ilk 16 dosya için genişletmeler.
   Her kayıt, ilgili dosyanın havuzlarına eklenir (investigation.js yüklenirken birleştirir):
   alt (başlık varyantları), clues (ek deliller, sona eklenir; key sıraları değişmez), interview,
   cause / factors / ident (ek çeldiriciler ve faktörler). Sorgular belgelenmiş bulgulara dayanan canlandırmalardır. */
window.KK_CASE_EXT = {
  c01: {
    alt: ['Kalabalık Ada', 'Bir Islık Sesi'],
    clues: [{ k: 'radar', t: 'Havalimanı haritası', x: 'Havalimanında tek pist ve ona paralel tek bir taksi yolu var. Apron dolu olduğu için taksi yoluna da uçaklar park edilmiş; büyük uçakların kalkış ucuna ulaşmasının tek yolu, pistin üzerinden ilerlemek.' }],
    interview: { who: 'Kuledeki kontrolör', intro: 'O öğleden sonra kulede görevli olan kontrolörlerden biri. Penceresinden yalnızca gri bir duvar gördüğünü söylüyor.', qs: [
      ['Uçakları görebiliyor muydunuz?', 'Hayır. Sis o kadar yoğundu ki kuleden pisti bile göremiyorduk. Yer radarımız yoktu; nerede olduklarını yalnızca telsizden biliyorduk.'],
      ['"OK" derken ne demek istediniz?', 'Rota iznini okuduklarını onaylıyordum. Hemen ardından kalkış için beklemelerini söyledim; o kısmı duymadıklarını sonradan öğrendim.'],
      ['Pistteki uçağa hangi çıkışı söylediniz?', 'Üçüncü çıkışı. O çıkış büyük bir uçak için çok keskin bir dönüştü; dördüncüye gitmeleri daha kolaydı.'],
      ['Havalimanı o gün ne durumdaydı?', 'Böyle bir kalabalık için yapılmamıştı. Apron dolmuştu, taksi yolu park yeri olmuştu. Hepimiz o günü bir an önce bitirmek istiyorduk.']
    ] },
    cause: [['Pistteki uçağın ekibinin kuleyi yanlış anlayıp kalkış yönüne dönmesi', 'Pistteki uçak dönmedi; kendisine söylenen yönde, pistin ortasında ilerliyordu.'], ['Kalkış ucundaki uçağın fazla yakıt yüzünden pisti yetiştirememesi', 'Fazla yakıt kalkışı uzattı ve yangını büyüttü, ama asıl sorun izinsiz kalkıştı.']],
    factors: [['Standart dışı telsiz ifadeleri ve aksan', 1, 'Belirsiz ifadeler kritik saniyelerde anlamayı zorlaştırdı.'], ['Pistteki uçağın ışıklarının kapalı olması', 0, 'Işıklar açıktı; sis yüzünden ancak çok yakından görüldüler.'], ['Kalkış ucundaki uçağın hava radarının arızalı olması', 0, 'Uçak radarı burada rol oynamadı; eksik olan, havalimanının yer radarıydı.']],
    ident: ['Singapore Airlines 006 (Taipei)', 'Haneda pist çarpışması (JAL 516)']
  },
  c02: {
    alt: ['Ekvator Gecesi', 'Dört Dakika'],
    clues: [{ k: 'belge', t: 'Stall uyarısının mantığı', x: 'Bu tipte, hız çok düşük ölçüldüğünde sistem değerleri geçersiz sayar ve stall uyarısını susturur. Pilot burnu indirip hız artınca değerler yeniden geçerli olur ve uyarı tekrar çalar.' }],
    interview: { who: 'Kayıtları dinleyen müfettiş', intro: 'Kara kutuları ilk dinleyen ekipten bir müfettiş. Kayıtların sonunu yüzlerce kez dinlediğini söylüyor.', qs: [
      ['Pilotlar stall uyarısını duydu mu?', 'Uyarı onlarca kez çaldı. Ama hız çok düştüğünde sistem uyarıyı susturuyor, burun aşağı verilince yeniden çaldırıyordu. Bu, doğru hareketi cezalandırıyormuş gibi görünüyordu.'],
      ['Neden kimse "stall" demedi?', 'Kayıtlarda bu kelime hiç geçmiyor. Ekranlar çelişkiliydi; ekip hız göstergelerine güvenmedi ve sesli uyarıyı bir türlü yerine oturtamadı.'],
      ['İki pilot birbirinin ne yaptığını görebiliyor muydu?', 'Yan kumanda çubukları birbirine bağlı değil. Sol koltuktaki pilot, sağdakinin çubuğu sürekli geri çektiğini göremedi.'],
      ['Kaptan döndüğünde ne yapabilirdi?', 'Durumu anlamak için ona dakikalar gerekirdi; o zaman artık çok alçaktaydılar.']
    ] },
    cause: [['Kaptanın kokpitte olmaması nedeniyle hiçbir pilotun kumandayı almaması', 'Kumanda hemen alındı; sorun kimin uçurduğu değil, nasıl uçurduğuydu.'], ['Fırtına hücresinde yıldırım çarpmasıyla iki motorun birden durması', 'Motorlar çarpışmaya kadar çalıştı.']],
    factors: [['Yan kumanda çubuklarının birbirine bağlı olmaması', 1, 'Pilotlardan biri diğerinin sürekli geri çektiğini hissedemedi.'], ['Uçağın yakıt tasarrufu için düşük hızda uçması', 0, 'Uçak normal seyir hızındaydı.'], ['Kabin ekibinin pilotların dikkatini dağıtması', 0, 'Kabin ekibi kritik anlarda kokpitte değildi.']],
    ident: ['Air India 855', 'Flash Airlines 604']
  },
  c03: {
    alt: ['Sarı Lamba', 'Kırk Bir Bin Feet'],
    clues: [{ k: 'tanik', t: 'Ara duraktaki ölçüm', x: 'Uçak ara durakta yakıtla ilgili yeniden kontrol yaptı: depolar tekrar çubukla ölçüldü. Ölçüm doğruydu; ama sonuç yine 1,77 katsayısıyla "kilograma" çevrildi ve yeterli bulundu.' }],
    interview: { who: 'Yakıtı ölçen teknisyen', intro: 'Çubukla depoya uzanan teknisyenlerden biri. Hesap kâğıdını hâlâ cebinde taşıyor.', qs: [
      ['Katsayıyı nereden aldınız?', 'Yıllardır kullandığımız sayıydı. Eski uçaklarda yakıtı pound ile hesaplardık; 1,77 elimizin altındaydı.'],
      ['Sonucu kimseyle kontrol ettiniz mi?', 'Pilotlar da hesabı yaptı ve aynı sonucu buldu. Herkes aynı katsayıyı kullanınca hata kimseye tuhaf gelmedi.'],
      ['Göstergeler neden çalışmıyordu?', 'Yakıt miktar sisteminin işlemcisinde bir arıza vardı ve yedek parça yoktu.'],
      ['Bu uçak böyle uçabilir miydi?', 'Kurallara göre göstergeler çalışmadan uçmamalıydı. Ama bakım kayıtları ve konuşmalar arasında bir yanlış anlama oldu.']
    ] },
    cause: [['Kaptanın yakıt tasarrufu için motorları rölantiye çekmesi', 'Ekip gücü azaltmadı; motorlar yakıtsızlıktan durdu.'], ['Yakıt deposu kapağının açık kalıp yakıtın uçuşta boşalması', 'Kapaklar kapalıydı; depolar baştan eksik doldurulmuştu.']],
    factors: [['Ara durakta yapılan ikinci ölçümde aynı hatanın tekrarlanması', 1, 'Hatayı yakalamak için ikinci bir şans vardı; aynı katsayı yeniden kullanıldı.'], ['Yakıtın düşük kaliteli olması', 0, 'Yakıt normaldi.'], ['Uçağın tırmanışta aşırı güç kullanması', 0, 'Tırmanış normaldi.']],
    ident: ['Tuninter 1153', 'Avianca 52']
  },
  c04: {
    alt: ['Gri Nehir', 'Kış Öğleden Sonrası'],
    clues: [{ k: 'radar', t: 'Radar izleri', x: 'Radar kayıtlarında uçağın rotasında, yaklaşık 2.800 feet\'te ilerleyen birkaç küçük hedef görülüyor. Bu hedefler bir kuş sürüsüyle uyumlu.' }],
    interview: { who: 'Kabindeki bir yolcu', intro: 'Sol kanadın yanında oturan bir yolcu. Kurtarıldığı gün giydiği ıslak ayakkabıları sakladığını söylüyor.', qs: [
      ['Ne gördünüz?', 'Pencerenin dışında bir patlama ve alev gördüm, sonra motor sustu. Kabine yanık kokusu geldi.'],
      ['Kaptanın anonsunu duyunca ne düşündünüz?', 'Tek bir cümleydi: "Çarpmaya hazırlanın." Ne olduğunu anlamadık ama sesi çok sakindi.'],
      ['Suya iniş nasıldı?', 'Sert ama düzgün. Arka taraftan su girmeye başladı; herkes öne ve kanatlara yürüdü.'],
      ['Kurtarma nasıl oldu?', 'Birkaç dakika içinde feribotlar yanaştı. Kanadın üzerinde, buz gibi suyun içinde ayakta bekledik.']
    ] },
    cause: [['Kuş çarpmasının ardından motor bilgisayarlarının motorları kendiliğinden kapatması', 'Motorlar kendiliğinden kapanmadı; içlerine giren kuşlar onları fiziksel olarak hasarlandırdı.'], ['Kalkış öncesi kapalı bırakılan bir yakıt vanasının motorları aç bırakması', 'Motorlar kuş çarpmasına kadar normal güç üretiyordu.']],
    factors: [['Havalimanı çevresindeki iri kuş popülasyonunun artmış olması', 1, 'Göçmen kaz sayısı artmıştı; kuş yönetimi havalimanı sınırlarının dışına uzanmıyordu.'], ['Pilotların yorgun olması', 0, 'Yorgunluk bir etken olarak belirlenmedi.'], ['Kalkış hızının yetersiz olması', 0, 'Kalkış normaldi.']],
    ident: ['British Airways 9', 'Hapag-Lloyd 3378']
  },
  c05: {
    alt: ['Aziz Elmo Ateşi', 'Küçük Bir Sorun'],
    clues: [{ k: 'atc', t: 'Telsiz kaydı', x: 'Ekip acil durum ilan etti; kontrolör ilk anda dört motorun birden durduğunu anlamakta zorlandı. Kabin basıncı düştüğü için ekip oksijen maskelerini taktı; yardımcı pilotun maskesi bozuk çıktı ve kaptan alçalmayı hızlandırdı.' }],
    interview: { who: 'Kabin amiri', intro: 'O gece kabindeki kıdemli görevli. Yolcuların sakinliğini hâlâ hayranlıkla anlatıyor.', qs: [
      ['Kabinde ne gördünüz?', 'Pencerelerden motorların içi parlıyordu, kanatların üzerinde ışık dalgaları geziniyordu. Kabine ince bir duman doldu.'],
      ['Yolcular nasıl tepki verdi?', 'Kaptanın anonsundan sonra bazıları vedalaşma notları yazdı. Çoğu ise inanılmaz sakindi.'],
      ['Kaptanın anonsu nasıldı?', 'Sakindi, neredeyse günlük bir şey söyler gibiydi. Bu, herkesi sakinleştirdi.'],
      ['İnişte ne zorluk vardı?', 'Ön camlar kumlanmış gibi matlaşmıştı; kaptan pisti camın kenarındaki dar bir şeritten görerek indi.']
    ] },
    cause: [['Kabin basıncının kaybedilmesiyle motorlara giden havanın kesilmesi', 'Basınç kaybı motorların durmasının sonucuydu, sebebi değil.'], ['Seyir irtifasında dört motora birden kuş sürüsü girmesi', 'Gece 37.000 feet\'te kuş sürüsü olmaz; motorlarda camlaşmış toz vardı.']],
    factors: [['Kül bulutunun rüzgârla rotanın üzerine taşınması', 1, 'Yanardağ rotanın biraz uzağındaydı; kül, rüzgârla uçağın yoluna sürüklendi.'], ['Yakıt pompalarının arızalanması', 0, 'Pompalar çalışıyordu.'], ['Ekibin hava radarını kapatmış olması', 0, 'Radar açıktı, ama kuru külü göremezdi.']],
    ident: ['Air Canada 143', 'Hapag-Lloyd 3378']
  },
  c06: {
    alt: ['Gökyüzü Tavanı', 'Ada Atlamacı'],
    clues: [{ k: 'belge', t: 'Döngü istatistiği', x: 'Uçak tipinin tasarımında öngörülen ekonomik ömür 75.000 kalkış-iniş döngüsü. Bu uçak 89.000\'den fazla döngü yapmıştı; uçuşlar çok kısa olduğu için uçuş saati ise görece düşüktü.' }],
    interview: { who: 'Yardımcı pilot', intro: 'O sabah sağ koltuktaki pilot. İnişi hatırlarken hâlâ başını iki yana sallıyor.', qs: [
      ['Patlama sesini duyunca ne oldu?', 'Başımı çevirdim; kokpit kapısının olduğu yerde gökyüzü vardı. Kabinin tavanı yoktu.'],
      ['Birbirinizle nasıl iletişim kurdunuz?', 'Rüzgâr sesi o kadar yüksekti ki el işaretleriyle anlaştık.'],
      ['Uçak nasıl uçuyordu?', 'Sallanıyor ve yatıyordu; burun bükülüyormuş gibi hissediyorduk. Yavaşça alçalıp en yakın adaya döndük.'],
      ['İnişte en büyük korkunuz neydi?', 'Uçağın inerken ikiye ayrılmasından korktuk. Hızı düşük tuttuk ve olabildiğince yumuşak indik.']
    ] },
    cause: [['Kokpit camlarından birinin kopup gövdeyi yırtması', 'Kokpit camları yerindeydi; kopma kabinin üst kısmında başladı.'], ['Uçağın yıldırım çarpmasıyla delinmesi', 'Yıldırım izi yoktu; kopma kenarı yorgunluk izleriyle doluydu.']],
    factors: [['Yan yana çok sayıda küçük çatlağın aynı anda büyümesi', 1, 'Tek bir büyük çatlak değil, onlarca küçük çatlak birleşti; buna çoklu bölge hasarı denir.'], ['Kemer ışıklarının söndürülmüş olması', 0, 'Yolcuların çoğu kemerliydi ve bu hayat kurtardı.'], ['Pilotların hızlı tırmanması', 0, 'Tırmanış normaldi.']],
    ident: ['Japan Airlines 123', 'BOAC 781 (Comet)']
  },
  c07: {
    alt: ['Orly\'den Kalkış', 'Altı Koltuk'],
    clues: [{ k: 'belge', t: 'Kapı uyarı levhası', x: 'Kapının kilitlendiğini kontrol etmek için küçük bir gözetleme deliği ve yanında bir talimat levhası var. Levha yalnızca İngilizce yazılmış.' }],
    interview: { who: 'Yer hizmetleri şefi', intro: 'O gün aprondaki ekibin şefi. Elinde, kargo kapısının bir çizimi var.', qs: [
      ['Kapıyı kim kapattı?', 'Deneyimli bir görevlimiz. Kol her zamankinden zor indi, ama kapı kapalı göründü ve kokpitteki ışık söndü.'],
      ['Gözetleme deliğine bakıldı mı?', 'Talimat levhası İngilizceydi; görevlimiz o dili okuyamıyordu ve böyle bir kontrolün gerektiği ona öğretilmemişti.'],
      ['Uçak neden bu kadar doluydu?', 'Londra\'daki grev yüzünden yüzlerce yolcu bu uçağa aktarıldı. Herkes bir an önce yer bulmaya çalışıyordu.'],
      ['Kalkıştan sonra ne öğrendiniz?', 'Uçağın kuzeydeki ormana düştüğünü. Kapının ve bazı koltukların çok daha önce, bir köyün yakınına düştüğü anlaşıldı.']
    ] },
    cause: [['Kargo bölmesinde kayan bagajların ağırlık merkezini bozması', 'Bagaj kayması izi yok; uçak kapı açılana kadar dengeliydi.'], ['Pilotların yanlış irtifa ayarıyla araziye yaklaşması', 'Uçak tırmanıştaydı; düşüş kumanda kaybıyla başladı.']],
    factors: [['Kapı talimatlarının görevlinin anladığı dilde olmaması', 1, 'Kilitlenmeyi kontrol etme yolu vardı, ama talimat okunamıyordu.'], ['Kabin ekibinin kapıyı uçuşta açması', 0, 'Açılan, kabinden erişilemeyen arka kargo kapısıydı.'], ['Kötü hava', 0, 'Hava iyiydi.']],
    ident: ['Turkish Airlines 1951', 'Japan Airlines 123']
  },
  c08: {
    alt: ['Obon Arifesi', 'Yalpalayan Dev'],
    clues: [{ k: 'radar', t: 'Radar ve telsiz kaydı', x: 'Uçak transponder kodunu acil duruma çevirdi ve kalkış havalimanına dönmek istedi. Radar izi, uçağın planlı rotadan çıkıp dağlara doğru düzensiz daireler çizdiğini gösteriyor.' }],
    interview: { who: 'Kurtulan izinli kabin görevlisi', intro: 'O uçakta yolcu olarak bulunan bir kabin görevlisi. Kurtulan dört kişiden biri.', qs: [
      ['Patlama sesinden sonra ne oldu?', 'Arka tavandan bir parça düştü, kabinde hafif bir sis oluştu ve oksijen maskeleri indi.'],
      ['Kabinde neler yaşandı?', 'Uçak dalgalanıyor, iki yana yalpalıyordu. Bazı yolcular ailelerine not yazıyordu.'],
      ['Düşüşü hatırlıyor musunuz?', 'Uçak çok sert sarsıldı. Sonra enkazın içinde, karanlıkta, etrafımda sesler duydum.'],
      ['Kurtarıcılar ne zaman geldi?', 'Sabah. Gece boyunca enkazın içinde bekledik.']
    ] },
    cause: [['Motorlardan birinin parçalanıp kuyruğu delmesi', 'Dört motor da sağlamdı.'], ['Kanatlardan birinin yapısal yorgunlukla kopması', 'Kanatlar yerindeydi; kopan dikey kuyruktu.']],
    factors: [['Yırtılan perdeden çıkan havayı sınırlayacak bir önlemin olmaması', 1, 'Basınçlı hava kuyruk konisini doğrudan şişirdi.'], ['Pilotların iniş takımını indirmemesi', 0, 'İniş takımları yedek sistemle indirildi.'], ['Kurtarma ekiplerinin yanlış yere gitmesi', 0, 'Kurtarıcılar yeri buldu ama ancak sabah ulaşabildi; bu kazanın değil, kurtarmanın sorunuydu.']],
    ident: ['Aloha Airlines 243', 'Alaska Airlines 261']
  },
  c09: {
    alt: ['İki Ses', 'Gölün Üzerinde Gece'],
    clues: [{ k: 'belge', t: 'Telefon hatları', x: 'Bakım nedeniyle ana telefon hatları kapalıydı. Komşu bir kontrol merkezi çatışmayı ekranında görüp uyarmak için aradı, ama bağlantı kurulamadı.' }],
    interview: { who: 'Komşu merkezdeki kontrolör', intro: 'Çatışmayı kendi ekranında gören, ama sorumlu merkeze ulaşamayan bir kontrolör.', qs: [
      ['Çatışmayı ne zaman gördünüz?', 'Ekranımızda iki uçağın aynı irtifada birbirine yaklaştığını gördük. Bölge bizim sorumluluğumuzda değildi.'],
      ['Ne yaptınız?', 'Sorumlu merkezi defalarca aradık. Hatlar bakımdaydı; ulaşamadık.'],
      ['Kontrolör neden yalnızdı?', 'Gece trafik azdır; o saatlerde bir kontrolörün mola vermesi o merkezde olağan bir uygulamaydı.'],
      ['Sizce en büyük ders ne?', 'Kokpitte iki ses çeliştiğinde ne yapılacağının herkes için aynı ve net olması.']
    ] },
    cause: [['Kontrolörün iki uçağa da aynı anda alçalma talimatı vermesi', 'Kontrolör yalnızca yolcu uçağına alçal dedi; kargo uçağı TCAS\'a uyarak alçaldı.'], ['İki uçağın da otopilotla yanlış irtifaya ayarlanması', 'İki uçak da kendilerine verilen irtifadaydı.']],
    factors: [['Kontrolörün diğer trafiği yanlış yönde tarif etmesi', 1, 'Yolcu uçağı ekibi diğer uçağı yanlış tarafta aradı.'], ['Kargo uçağı ekibinin telsizi kullanmaması', 0, 'Kargo ekibi TCAS alçalmasını bildirdi; kontrolör o sırada başka uçakla konuşuyordu.'], ['Yolcu uçağının planlanandan yüksekte uçması', 0, 'Uçak verilen irtifadaydı.']],
    ident: ['Japan Airlines 907 (yakın geçiş)', 'Grand Canyon çarpışması']
  },
  c10: {
    alt: ['Bataklık Üzerinde Gece', 'Yeşil Işık'],
    clues: [{ k: 'belge', t: 'Otopilot el kitabı', x: 'Bu tipte kumanda koluna belirli bir kuvvet uygulandığında otopilotun irtifa tutma modu kapanır ve otopilot başka bir moda geçer. Mod değişikliği kokpitte yalnızca küçük bir gösterge ışığıyla belirtilir.' }],
    interview: { who: 'Enkaza ilk ulaşan avcı', intro: 'O gece bataklıkta hava botuyla avlanan bir adam. Kurtarma helikopterlerine ilk ışığı o tuttu.', qs: [
      ['Kazayı nasıl fark ettiniz?', 'Hava botuyla bataklıktaydım. Bir alev ve sesler duydum, oraya doğru sürdüm.'],
      ['Ne gördünüz?', 'Enkaz bataklığa saçılmıştı; insanlar suyun içinde, karanlıkta yardım istiyordu.'],
      ['Nasıl yardım ettiniz?', 'Helikopterlere ışığımla yer gösterdim ve yaralıların yanında bekledim.'],
      ['Bataklık mı kurtardı onları?', 'Yumuşak zemin darbeyi biraz emdi. Ama yakıtın ve suyun içinde saatlerce beklemek ayrı bir yaraydı.']
    ] },
    cause: [['Uçağın gece yanlış havalimanına yaklaşması', 'Ekip doğru havalimanına yaklaşıyordu; bekleme sırasında alçaldılar.'], ['Kokpit aydınlatmasının arızalanıp göstergelerin okunamaması', 'Göstergeler okunabiliyordu; kimse onlara bakmıyordu.']],
    factors: [['Kontrolörün irtifayı doğrudan sormaması', 1, 'Kontrolör alçalmayı gördü ama "irtifanız nedir?" diye açıkça sormadı.'], ['Pilotların uykusuz olması', 0, 'Yorgunluk soruşturmada öne çıkan bir etken olmadı.'], ['İniş takımının gerçekten arızalı olması', 0, 'Takım inmiş ve kilitlenmişti.']],
    ident: ['American Airlines 965', 'Delta 1141']
  },
  c11: {
    alt: ['Kesik Kesik Korna', 'Daireler Çizen Uçak'],
    clues: [{ k: 'belge', t: 'Oksijen sistemi', x: 'Kabin irtifası belirli bir değeri aşınca yolcu oksijen maskeleri otomatik olarak düştü. Bu maskelerin oksijeni yaklaşık 12 dakika yeter. Pilotların maskeleri ayrı bir tüpten beslenir; takılmamıştı.' }],
    interview: { who: 'Yanına gelen savaş uçağının pilotu', intro: 'Cevap vermeyen yolcu uçağının yanına gönderilen iki savaş uçağından birinin pilotu.', qs: [
      ['Kokpitte ne gördünüz?', 'Kaptan koltuğu boştu. Yardımcı pilot koltuğunda biri öne eğilmiş, hareketsiz oturuyordu.'],
      ['Kabin nasıl görünüyordu?', 'Oksijen maskeleri sarkıyordu. Pencerelerde hareket göremedik.'],
      ['Sonra ne oldu?', 'Bir süre sonra kokpite birinin girdiğini gördük. Kaptan koltuğuna oturdu ve uçağı kontrol etmeye çalışıyor gibiydi.'],
      ['Bir şey yapabilir miydiniz?', 'Yalnızca izleyebildik. Motorlar birer birer durdu ve uçak tepelere doğru alçaldı.']
    ] },
    cause: [['Kokpit kapısının kilitlenip kabin ekibinin pilotlara ulaşamaması', 'Kapı bir sebep değildi; pilotlar zaten bilinçsizdi.'], ['Pilotların kokpiti boş bırakıp kabine geçmesi', 'Kaptan büyük olasılıkla bir kontrol için kalktı ve bilincini kaybetti; asıl sebep oksijensizlikti.']],
    factors: [['Pilotların oksijen maskelerini takmaması', 1, 'Sorunu basınç olarak tanımadıkları için maske takmadılar.'], ['Uçağın yakıt sızdırması', 0, 'Yakıt sızıntısı yoktu; uçak saatlerce turladığı için yakıt bitti.'], ['Hava trafik kontrolünün uçağı fark etmemesi', 0, 'Kontrolörler uçağın cevap vermediğini fark etti ve savaş uçakları gönderildi.']],
    ident: ['Pinnacle Airlines 3701', 'Air India 855']
  },
  c12: {
    alt: ['Kırk Dört Dakika', 'Gaz Kollarıyla Uçmak'],
    clues: [{ k: 'belge', t: 'Acil durum prosedürleri', x: 'Uçağın el kitaplarında üç hidrolik sistemin birden kaybedilmesine dair bir prosedür yok; üretici bu durumu neredeyse imkânsız saymıştı.' }],
    interview: { who: 'Kokpite yardıma gelen eğitim pilotu', intro: 'Yolcu olarak uçakta bulunan ve gaz kollarının başına geçen eğitim pilotu.', qs: [
      ['Kokpite girdiğinizde ne gördünüz?', 'Pilotlar lövyeyi tüm güçleriyle tutuyordu, ama hiçbir şey olmuyordu. Hidrolik göstergeleri sıfırdı.'],
      ['Ne yaptınız?', 'Gaz kollarının başına diz çöktüm. Sol motoru biraz açınca uçak sağa, sağı açınca sola dönüyordu.'],
      ['Bunu daha önce denemiş miydiniz?', 'Başka bir kazadan sonra uçağı yalnızca motorlarla uçurmayı simülatörde merak edip denemiştim. Kimse bunun gerçekten gerekeceğini düşünmüyordu.'],
      ['İnişte ne oldu?', 'Son anda burun düştü ve sağ kanat yere değdi. Uçak parçalandı. Ben enkazın içinde, ağır yaralı ama hayattaydım.']
    ] },
    cause: [['Kuyruk motorunun yerinden kopup kumanda kablolarını koparması', 'Motor yerindeydi; içindeki fan diski parçalandı. Kumandalar hidrolikle çalışıyordu.'], ['Pilotların hidrolik pompaları yanlışlıkla kapatması', 'Pompalar çalışıyordu; sıvı kesilen hatlardan boşaldı.']],
    factors: [['Üç sistemin birlikte kaybının imkânsız sayılması', 1, 'Böyle bir durum için ne prosedür ne eğitim vardı.'], ['Pistin uçağa kısa gelmesi', 0, 'Asıl sorun hız ve alçalma oranının kontrol edilememesiydi.'], ['Kurtarma ekiplerinin hazırlıksız olması', 0, 'Ekipler hazırdı ve pek çok hayat kurtardı.']],
    ident: ['El Al 1862', 'Alaska Airlines 261']
  },
  c13: {
    alt: ['Gecenin İçine Akan Yakıt', 'Adalara Süzülüş'],
    interview: { who: 'Kabin amiri', intro: 'O gece kabini yöneten görevli. Can yeleklerinin dağıtıldığı anları anlatıyor.', qs: [
      ['Yolculara ne söylediniz?', 'Can yeleklerini giymelerini ve suya iniş pozisyonunu öğrettik. Herkes şaşırtıcı derecede sakindi.'],
      ['Motorlar durduğunda kabin nasıldı?', 'Işıklar karardı, yalnızca acil durum aydınlatması kaldı. Kabinde derin bir sessizlik vardı.'],
      ['İniş nasıldı?', 'Çok sert. Lastikler patladı, uçak sarsılarak durdu. Tahliyeyi kaydıraklarla yaptık.'],
      ['Kaptana ne söylerdiniz?', 'Pek çok kişi ona hayatını borçlu olduğunu söyledi. Ama soruşturma, sızıntının neden fark edilmediğini de sordu.']
    ] },
    cause: [['Yakıt ikmalinde depoların yanlış doldurulması', 'Depolar planlanan miktarla doldurulmuştu.'], ['Bir motorun yağ sızıntısıyla durup diğerinin aşırı yüklenmesi', 'Yağ göstergeleri tuhaftı ama motorlar yakıtsızlıktan durdu.']],
    factors: [['Tuhaf yağ değerlerinin yakıt akışıyla ilişkisinin kurulmaması', 1, 'Değerler, motordan normalden çok yakıt geçtiğinin işaretiydi.'], ['Kaptanın deneyimsiz olması', 0, 'Kaptan deneyimliydi; iniş becerisi herkesi kurtardı.'], ['Uçağın ağırlık merkezinin bozuk olması', 0, 'Dengesizlik sızıntının sonucuydu.']],
    ident: ['Tuninter 1153', 'British Airways 38']
  },
  c14: {
    alt: ['Otoyolun Kenarında', 'Kış Akşamı'],
    clues: [{ k: 'belge', t: 'Titreşim göstergeleri', x: 'Titreşim göstergeleri motor ekranının bir köşesinde küçük ibrelerden oluşuyordu. Pilotlar, eski tiplerdeki titreşim göstergelerinin güvenilmez olduğu yönündeki yaygın kanıya alışkındı.' }],
    interview: { who: 'Arka kabindeki kabin görevlisi', intro: 'Kazadan kurtulan kabin görevlilerinden biri. Pencereden gördüklerini anlatıyor.', qs: [
      ['Ne gördünüz?', 'Sol motordan alevler ve kıvılcımlar çıkıyordu. Yolcular da gördü.'],
      ['Kaptanın anonsunu duyunca ne düşündünüz?', 'Kaptan sağ motor dedi. Bir yanlışlık olduğunu düşünmedik; pilotların bildiğini varsaydık.'],
      ['Neden kokpite söylemediniz?', 'Kabin ekibinin kokpitteki kararları sorgulaması pek alışılmış değildi. Herkes iniş hazırlığıyla meşguldü.'],
      ['Son anları nasıl yaşadınız?', 'Yaklaşmada bir patlama sesi ve sarsıntı oldu. Sonra uçak sert bir şekilde yere vurdu.']
    ] },
    cause: [['Yaklaşmada pilotların hızı fazla düşürüp stall\'a girmesi', 'Hız kaybı, tek çalışan motorun durmasının sonucuydu.'], ['Pistin önündeki otoyol ışıklarının pilotları yanıltması', 'Pilotlar pisti görüyordu; uçak itki kaybıyla düştü.']],
    factors: [['Sağ motor kapatılınca titreşimin tesadüfen azalması', 1, 'Otomatik gaz ayrılınca sol motorun yakıt akışı da azaldı; bu, yanlış kararı doğruluyormuş gibi gösterdi.'], ['Kaptanın yolculara hiç anons yapmaması', 0, 'Kaptan anons yaptı; ama yanlış motoru söyledi ve kimse düzeltmedi.'], ['Uçağın çok yaşlı olması', 0, 'Uçak yalnızca birkaç aylıktı.']],
    ident: ['Northwest 255', 'Lauda Air 004']
  },
  c15: {
    alt: ['Görünmeyen El', 'İki Aylık Uçak'],
    clues: [{ k: 'atc', t: 'Kule kaydı', x: 'Ekip kontrolörden irtifa ve hız bilgisi istedi; kendi göstergelerine güvenmediği belliydi. Bir uçuş kontrol sorunu yaşadıklarını bildirdiler, ama sorunun adını koyamadılar.' }],
    interview: { who: 'Önceki gece kokpitte bulunan izinli pilot', intro: 'Bir gece önce aynı uçakta, kokpitteki ek koltukta oturan pilot.', qs: [
      ['Önceki uçuşta ne oldu?', 'Kalkıştan sonra lövye titremeye başladı ve burun tekrar tekrar aşağı gitti. Kokpitteki pilotlar düzeltmekte zorlanıyordu.'],
      ['Ne önerdiniz?', 'Trimin kendi kendine çalıştığını görünce trim motorlarını kapatmalarını önerdim. Kapattılar ve uçuş devam etti.'],
      ['İnişten sonra ne raporlandı?', 'Bazı uyarılar ve göstergeler raporlandı, ama trimin kendiliğinden çalıştığı kayıtlara açıkça geçmedi.'],
      ['Bu sistemi biliyor muydunuz?', 'Hayır. Hiçbirimiz böyle bir sistemin varlığından haberdar değildik.']
    ] },
    cause: [['Yeni bir yazılım güncellemesinin otopilotu bozması', 'Otopilot bağlı değildi.'], ['Hatalı yükleme nedeniyle uçağın burnunun ağır olması', 'Yükleme normaldi; burnu aşağı iten trim komutuydu.']],
    factors: [['Sensör uyuşmazlık uyarısının bu uçakta etkin olmaması', 1, 'İki sensör arasındaki farkı gösterecek uyarı isteğe bağlı bir pakete bağlıydı ve çalışmıyordu.'], ['Kalkışta rüzgâr kesmesi', 0, 'Hava güzeldi.'], ['Yakıtın kirli olması', 0, 'Motorlar normal çalıştı.']],
    ident: ['Flash Airlines 604', 'Qantas 72']
  },
  c16: {
    alt: ['Gökyüzünün Kraliçesi', 'İki Kayıp'],
    clues: [{ k: 'radar', t: 'Kayıp anı', x: 'Uçağın başka bir uçakla yaptığı telsiz konuşması cümlenin ortasında kesildi. Kıyıdaki tanıklar denize parçaların düştüğünü gördü.' }],
    interview: { who: 'Enkazı inceleyen mühendis', intro: 'Denizden çıkarılan parçaları bir hangarda yeniden birleştiren ekipten bir mühendis.', qs: [
      ['Enkazı nasıl topladınız?', 'Donanma, denizin dibinden parçaları tek tek çıkardı. Hangarda bir iskelet üzerine yerleştirip uçağı yeniden kurduk.'],
      ['Su tankı fikri nereden çıktı?', 'Gövdeyi uçuştaki gibi tekrar tekrar basınçlandırmak gerekiyordu. Havayla yapsaydık patlama tehlikeli olurdu; su, basıncı güvenle taşıdı.'],
      ['Çatlak nerede başladı?', 'Bir pencere köşesinde. Köşelerdeki gerilim hesaplananın çok üstündeydi.'],
      ['En büyük ders ne oldu?', 'Bir uçağın bir kez dayanması yetmez; binlerce kez dayanması gerekir. Yorgunluk sessiz bir düşmandır.']
    ] },
    cause: [['Motor yakıt hattındaki bir sızıntının uçuşta yangın çıkarması', 'Yangın izi yoktu.'], ['Pilotların uçağı tırmanışta aşırı hıza sokması', 'Uçuşlar normal hızdaydı; kopma yapısaldı.']],
    factors: [['Üreticinin yorgunluk testinin yanıltıcı sonuç vermesi', 1, 'Testteki gövde parçası daha önce yüksek basınçla denenmişti; bu, onu olduğundan dayanıklı gösterdi.'], ['Ekibin oksijen eksikliği', 0, 'Kopma saniyeler içinde oldu; ekip bilinçliydi.'], ['Yolcu sayısının fazla olması', 0, 'Yük normaldi.']],
    ident: ['El Al 1862', 'Southwest 812']
  }
};
