export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readTime: string;
  cover: string;
  tags: string[];
  content: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "google-ads-tbm-nasil-dusurulur",
    title: "Google Ads'te TBM Nasıl Düşürülür?",
    excerpt:
      "Tıklama maliyeti kontrolsüz yükseldiğinde hangi adımlarla kampanyayı tekrar verimli banda çekebileceğinizi anlattık.",
    category: "Performans Reklamcılığı",
    publishedAt: "2026-08-20",
    readTime: "5 dk",
    cover: "/case-studies/dogan-airbag.png",
    tags: ["Google Ads", "TBM", "Optimizasyon"],
    content: [
      "TBM yükselişlerinin en sık nedeni teklif stratejisi ile anahtar kelime niyetinin uyumsuz olmasıdır.",
      "Önce kampanya düzeyinde sorgu raporu analiziyle alakasız trafiği tespit ederiz. Ardından negatif kelime listelerini niyet kümelerine göre ayırırız.",
      "İkinci aşamada cihaz, saat ve lokasyon kırılımlarında maliyet yoğunlaşan alanları baskılarız. Bu işlem çoğunlukla ilk 7-10 günde ciddi bir rahatlama sağlar.",
      "Son adımda dönüşüm kalitesi takibi ile sadece ucuz tıklamayı değil, nitelikli dönüşümü merkeze alırız.",
    ],
  },
  {
    slug: "yerel-seoda-bolgesel-sayfa-stratejisi",
    title: "Yerel SEO'da Bölgesel Sayfa Stratejisi",
    excerpt:
      "Yerel hizmet işletmeleri için mahalle/bölge bazlı sayfa yapısının organik görünürlüğe nasıl etki ettiğini örnekledik.",
    category: "SEO & İçerik",
    publishedAt: "2026-08-16",
    readTime: "6 dk",
    cover: "/case-studies/getir-cilingir.png",
    tags: ["Yerel SEO", "İçerik", "Landing Page"],
    content: [
      "Tek bir hizmet sayfasıyla çok lokasyon hedeflemek yerine, niyet odaklı bölgesel landing yapısı kurmak daha yüksek eşleşme yaratır.",
      "Her bölgesel sayfada aynı metni kopyalamak yerine lokasyona özel sorun, çözüm ve güven unsurlarını farklılaştırırız.",
      "Bu kurguda teknik SEO tarafında iç link yapısı, breadcrumb ve schema işaretlemeleri de sonuç üzerinde belirleyicidir.",
      "Doğru uygulandığında hem organik trafik artar hem de reklam maliyetini dolaylı olarak aşağı çeken bir kalite zemini oluşur.",
    ],
  },
  {
    slug: "nextjs-landing-page-performans-kontrol-listesi",
    title: "Next.js Landing Page Performans Kontrol Listesi",
    excerpt:
      "Reklam trafiği alan landing sayfalarda hız ve dönüşüm dengesini korumak için kullandığımız pratik kontrol listesi.",
    category: "Web & Ürün Geliştirme",
    publishedAt: "2026-08-11",
    readTime: "4 dk",
    cover: "/case-studies/imzamotor.png",
    tags: ["Next.js", "Core Web Vitals", "Dönüşüm"],
    content: [
      "İlk adım görsel optimizasyon: doğru boyut, modern format ve kritik görselin öncelikli yüklenmesi.",
      "İkinci adım etkileşim gecikmesi: gereksiz script yüklerini azaltıp component sınırlarını sadeleştiririz.",
      "Üçüncü adım dönüşüm hiyerarşisi: başlık, fayda, güven ve CTA bloklarını mobilde tek akışta okunur hale getiririz.",
      "Hızlı bir sayfa tek başına yetmez; ölçüm doğrulaması (GA4, event, form/arama tıklaması) ile karar verilebilir veri üretmelidir.",
    ],
  },
  {
    slug: "performans-reklaminda-kreatif-test-plani",
    title: "Performans Reklamında Kreatif Test Planı Nasıl Kurulur?",
    excerpt:
      "Rastgele içerik üretmek yerine sistemli kreatif test planı kurarak bütçeyi daha verimli kullanmanın yolunu adım adım anlattık.",
    category: "Performans Reklamcılığı",
    publishedAt: "2026-08-09",
    readTime: "9 dk",
    cover: "/case-studies/getir-cilingir.png",
    tags: ["Kreatif", "Meta Ads", "Test Stratejisi"],
    content: [
      "Performans reklamında en büyük yanılgı, sadece iyi bir görselin sonucu tek başına taşıyacağını düşünmektir. Oysa gerçek sonuç, mesaj, açı, hedef kitle, teklif ve açılış deneyiminin birlikte çalışmasıyla oluşur. Bu nedenle kreatif test planı; sadece tasarım çıktısı değil, bir karar sistemi olarak ele alınmalıdır. Nacar Medya'da test sürecini içerik üretiminden önce hipotez üretimiyle başlatırız. Önce kullanıcıların en büyük çekincesini, satın alma motivasyonunu ve karar geciktiren unsurları netleştiririz. Ardından her bir unsur için test edilebilir mesaj kümeleri tanımlarız. Böylece kampanya başladıktan sonra performans düşüşü olduğunda neyin işe yaradığını şansa bırakmadan okuyabiliriz.",
      "İlk fazda üç ana mesaj açısı belirlemek önemlidir: problem odaklı, sonuç odaklı ve güven odaklı. Problem odaklı açıda kullanıcıya kendini tanıtan bir dil kurulur; sonuç odaklı açıda kazanım net ve ölçülebilir anlatılır; güven odaklı açıda ise referans, süreç şeffaflığı ve kanıt unsurları öne çıkarılır. Her açı için en az iki farklı metin ve iki farklı görsel varyasyonu hazırlandığında toplamda anlamlı bir test matrisi elde edilir. Buradaki kritik nokta, tek seferde çok fazla değişkeni aynı anda oynamamaktır. Eğer başlık, görsel, CTA ve hedef kitle aynı anda değişirse sonuç yorumlanamaz. Sağlıklı bir test tasarımında bir turda en fazla bir ana değişken değiştirilir, diğerleri sabit tutulur.",
      "İkinci faz bütçe dağıtımıdır. Çoğu hesapta bütçe doğrudan en güçlü olduğu varsayılan kreatife yüklenir; bu yaklaşım kısa vadede rahat hissettirse de öğrenmeyi sınırlar. Biz başlangıçta bütçeyi eşit değil, kontrollü dağıtırız: temel varyasyonlara yeterli gösterim alacak minimum birim bütçe verir, erken sinyal üretenleri ikinci turda ölçekleriz. Değerlendirme metrikleri de kampanya tipine göre değişir. Örneğin trafik hedefinde sadece tıklama oranına bakmak yanıltıcı olabilir; form hedefinde ise açılış sayfası görüntüleme, form başlatma, form tamamlama ve nitelikli lead oranını birlikte okuruz. Böylece yüksek CTR ama düşük niyetli trafik üreten kreatifleri erken elemiş oluruz.",
      "Üçüncü faz kalite filtresidir. Sadece reklam panelinde görünen sayılara bakmak, özellikle rekabetin yoğun olduğu sektörlerde yanlış karar üretir. Bu nedenle her kreatif turunda yorum kalitesi, mesajlaşma niyeti, gelen aramaların içeriği ve satış ekibinden geri bildirim toplanır. Örneğin aynı maliyetle gelen iki kreatiften biri daha çok fiyat sorusu üretirken diğeri doğrudan çözüm odaklı talepler getiriyorsa ikinci kreatif işletme için daha değerlidir. Kreatif test planı, medya metrikleri ile satış gerçekliğini aynı masaya getirdiğinde güçlü hale gelir. Bu köprüyü kurmayan markalar çoğu zaman panelde iyi görünen ama gelirde karşılık bulmayan sonuçlarla karşılaşır.",
      "Dördüncü faz ritim yönetimidir. Kreatif yorgunluğu kaçınılmazdır; en iyi reklam bile belli bir frekanstan sonra verim kaybeder. Bu yüzden test planını bir kere kurup bırakmak yerine sürekli bir döngü haline getirmek gerekir. Biz haftalık mini değerlendirme, iki haftalık yaratıcı yenileme ve aylık strateji güncellemesi ritmi kullanırız. Haftalık değerlendirmede erken sinyaller okunur, iki haftalık yenilemede kazanan açılar yeni formatlarla beslenir, aylık güncellemede ise hedef kitle ve teklif uyumu yeniden kalibre edilir. Bu yapı sayesinde hesaplar ani performans düşüşlerine karşı daha dayanıklı olur ve bütçe dalgalanmaları daha kontrollü yönetilir.",
      "Son faz raporlama çerçevesidir. Ekip içinde veya müşteri tarafında kreatif testin anlaşılır olması için sade bir rapor dili şarttır. Her tur sonunda şu sorulara net cevap veririz: Hangi hipotez test edildi, hangi varyasyon kazandı, kazanma nedeni ne, bir sonraki turda ne değişecek? Bu dört soruyu cevaplayan raporlar hem karar hızını artırır hem de gereksiz revizyonları azaltır. Özellikle büyüme döneminde içerik üretimi hızlandıkça bu disiplinin değeri katlanır. Sonuç olarak kreatif test, bir tasarım yarışması değil; iş hedefiyle hizalanmış, veriye dayalı bir öğrenme motorudur.",
      "Bu yöntemi düzenli uygulayan markalarda üç temel kazanım görüyoruz: daha düşük edinim maliyeti, daha yüksek dönüşüm kalitesi ve öngörülebilir ölçekleme. Çünkü kreatif artık sadece estetik bir çıktı değil, stratejik bir performans girdisine dönüşüyor. Eğer reklam hesabınızda son dönemde dalgalanma, belirsizlik veya yorumlanamayan sonuçlar varsa sorun çoğu zaman platformdan değil test planının eksikliğinden kaynaklanır. Doğru planla her yeni kreatif, tesadüfi bir deneme olmaktan çıkar ve bir sonraki büyüme kararını besleyen somut veriye dönüşür.",
    ],
  },
  {
    slug: "ga4-ve-olcumleme-hatalari",
    title: "GA4 Ölçümleme Hataları ve Düzeltme Rehberi",
    excerpt:
      "Kampanya performansını yanlış okutan en yaygın GA4 kurulum hatalarını ve bunları adım adım nasıl düzelttiğimizi paylaşıyoruz.",
    category: "Analitik",
    publishedAt: "2026-08-05",
    readTime: "10 dk",
    cover: "/case-studies/donusum-rehberi.png",
    tags: ["GA4", "Ölçümleme", "Dönüşüm Takibi"],
    content: [
      "Dijital pazarlamada yanlış ölçüm, yanlış kampanyadan daha pahalıya mal olur. Çünkü görünürde iyi çalışan bir kanalın aslında düşük kaliteli trafik ürettiğini, ya da kötü görünen bir kanalın satışa en çok katkı sağlayan kaynak olduğunu fark edemezsiniz. GA4 tarafında en sık karşılaştığımız hata, event yapısının iş hedefleriyle hizalanmamasıdır. Birçok hesapta sayfa görüntüleme ve temel etkileşimler düzenli akar; ancak gerçek değer üreten aksiyonlar ya hiç tanımlı değildir ya da yanlış tetiklenir. Bu durumda raporlar dolu görünür, kararlar ise boş kalır. Ölçüm altyapısını kurarken ilk adım teknik değil, operasyonel tanımdır: işletme için değerli aksiyonlar netleştirilmeden GA4 kurulumu tamamlanmış sayılmaz.",
      "İkinci kritik hata, aynı dönüşümün birden fazla yerden tetiklenmesidir. Özellikle form gönderimlerinde hem buton tıklaması hem teşekkür sayfası hem de JavaScript callback ayrı ayrı event üretirse dönüşümler şişer. Bu şişme kısa vadede performans yüksekmiş gibi görünür, fakat satış ekibi tarafındaki gerçek lead sayısıyla panel sayısı uyuşmaz. Ekipler bu farkı çoğu zaman geç fark ettiği için bütçe dağılımı haftalarca hatalı ilerleyebilir. Doğru yaklaşım, her dönüşüm için tek bir birincil tetik kaynağı tanımlamak ve diğer sinyalleri yardımcı event olarak ayrı isimde izlemektir. Böylece hem dönüşüm sayısı temiz kalır hem de kullanıcı yolculuğunu detaylı okumak mümkün olur.",
      "Üçüncü hata UTM disiplini eksikliğidir. Kampanya isimlendirmesi platformlar arasında standardize edilmediğinde raporlama katmanı parçalanır. Aynı kampanya farklı isimlerle aktığı için performans karşılaştırması bozulur ve kanal bazında maliyet verimliliği yanlış yorumlanır. Nacar Medya'da UTM yapısını kampanya başlamadan önce bir isimlendirme sözlüğüyle sabitleriz. Kaynak, medium, campaign ve content alanlarında hangi formatın kullanılacağı yazılı hale getirilir. Bu basit gibi görünen adım, özellikle çok kanallı projelerde karar kalitesini dramatik biçimde artırır. Çünkü veri temiz değilse en iyi dashboard bile gürültü üretir.",
      "Dördüncü problem atıf modelinin tek pencereden okunmasıdır. GA4'te son tıklama bakışına saplanmak, üst huni etkilerini görünmez kılar. Özellikle keşif odaklı kampanyalarda kullanıcı ilk teması sosyal veya video ile kurar, dönüşümü arama kampanyasında yapar. Yalnızca son tıklamaya bakan ekipler üst huni bütçelerini gereksiz görüp keser, ardından birkaç hafta içinde alt huni verimi de düşer. Sağlıklı bir analizde kanal yolları, assisted conversion ve zaman gecikmesi birlikte değerlendirilir. Böylece hangi kanalın talep yarattığını, hangisinin talebi topladığını ayrı ayrı görürsünüz.",
      "Beşinci hata test ortamı ile canlı ortam ayrımının yapılmamasıdır. Geliştirme sırasında çalışan event'ler filtrelenmeden canlı property'e akarsa veri seti kirlenir. Dahili trafik, test siparişleri ve ekip içi denemeler özellikle düşük hacimli projelerde oranları ciddi biçimde bozar. Bu yüzden ilk kurulumda iç trafik filtreleri, debug görünümü ve test property yaklaşımı mutlaka planlanmalıdır. Ayrıca büyük güncellemelerden sonra measurement doğrulaması bir checklist üzerinden tekrar yapılmalıdır. Çünkü çoğu veri kaybı kurulum anında değil, sonraki geliştirmeler sırasında oluşur.",
      "Altıncı başlık raporlama ritmidir. GA4 kurup paneli açmak yeterli değildir; veriyi işleyen bir rutin gerekir. Haftalık kontrol listesinde event sağlık durumu, dönüşüm oranı sapmaları, trafik kaynak değişimleri ve cihaz kırılımı düzenli incelenmelidir. Aylık değerlendirmede ise yalnızca sayı değil kalite de raporlanmalıdır: örneğin form sayısı artarken satış kapanış oranı düşüyorsa kampanya hedeflemesi güncellenmelidir. Analitik sistemin amacı daha fazla grafik üretmek değil, daha doğru karar üretmektir. Bu bakışla ilerleyen ekipler reklam bütçesini sadece harcamaz; aynı zamanda öğrenir ve optimize eder.",
      "Sonuç olarak GA4, doğru kurulduğunda pazarlama ekibinin pusulasıdır; yanlış kurulduğunda ise yanıltıcı bir haritaya dönüşür. Ölçüm altyapısını düzeltmek çoğu zaman yeni kampanya açmaktan daha yüksek etki yaratır. Çünkü doğru veri, hangi kampanyanın büyütüleceğini, hangisinin durdurulacağını ve hangi sayfanın iyileştirileceğini netleştirir. Eğer paneldeki sonuçlarla saha gerçekliği arasında fark hissediyorsanız, önce bütçeyi değil ölçümü sorgulamak en doğru adımdır. Temiz veriyle alınan kararlar, büyümenin hızını ve sürdürülebilirliğini aynı anda artırır.",
    ],
  },
  {
    slug: "e-ticarette-urun-feed-optimizasyonu",
    title: "E-Ticarette Ürün Feed Optimizasyonu ile ROAS Artırma",
    excerpt:
      "Merchant Center ve ürün feed yapısında yapılan küçük iyileştirmelerin reklam maliyeti ve dönüşüm oranına büyük etkisini ele aldık.",
    category: "E-ticaret",
    publishedAt: "2026-08-02",
    readTime: "8 dk",
    cover: "/case-studies/imzamotor.png",
    tags: ["Merchant Center", "Shopping Ads", "ROAS"],
    content: [
      "E-ticaret reklamlarının performansında çoğu ekip teklif stratejisine odaklanırken temel veri kaynağı olan ürün feed'i ihmal eder. Oysa feed kalitesi düşükse en iyi kampanya yapısı bile sınırlı sonuç verir. Feed optimizasyonu, reklam platformunun ürünü doğru anlamasını, doğru sorguyla eşleştirmesini ve kullanıcıya doğru bağlamda göstermesini sağlar. Başlık, açıklama, kategori, marka, GTIN, görsel kalitesi ve stok bilgisi gibi alanlar sadece teknik zorunluluk değildir; doğrudan maliyet ve dönüşüm performansını etkileyen sinyallerdir. Bu nedenle feed'i bir kez doldurulup bırakılan dosya değil, yaşayan bir büyüme aracı olarak yönetmek gerekir.",
      "Başlık optimizasyonu ilk büyük kaldıraçtır. Birçok mağaza başlıklarda sadece marka ve ürün adını kullanır; kullanıcı niyetini taşıyan belirleyici terimleri dışarıda bırakır. Doğru başlık yapısında ürün tipi, kritik özellik, model veya kullanım senaryosu net şekilde görünmelidir. Örneğin otomotiv parçasında araç uyumluluğu, bedenli ürünlerde ölçü bilgisi, elektronik ürünlerde teknik kapasite başlıkta yer aldığında eşleşme kalitesi yükselir. Ancak anahtar kelime doldurma yaklaşımı ters etki yaratır. Amaç algoritmayı kandırmak değil, ürünü gerçek kullanıcı diline yaklaştırmaktır. Bu denge kurulduğunda gereksiz gösterimler azalır ve tıklama kalitesi artar.",
      "İkinci kaldıraç görsel kalitesidir. Görselde düşük çözünürlük, aşırı metin kullanımı veya karışık arka plan tıklama oranını aşağı çeker. Feed tarafında kaliteli ana görsel seçimi kadar görselin ürün varyasyonuyla uyumu da önemlidir. Kullanıcı reklamda gördüğü ürünle landing sayfasında farklı bir versiyonla karşılaşırsa güven kaybı oluşur ve hemen çıkış artar. Biz bu nedenle görsel denetimini sadece tasarım estetiğiyle değil, niyet uyumu ve kategori normlarıyla değerlendiririz. Dönemsel kampanyalarda görsel testleri planlayarak hangi sunum dilinin daha çok etkileşim getirdiğini ölçeriz. Böylece kreatif kararlar sezgi yerine veriyle alınır.",
      "Üçüncü başlık stok ve fiyat senkronizasyonudur. Feed'de stokta görünen ancak sitede tükenen ürünler kullanıcı deneyimini bozar ve kampanya verimini düşürür. Aynı şekilde fiyat uyumsuzlukları reklam politikalarına takılabilir veya güven problemleri yaratabilir. Bu nedenle e-ticaret projelerinde feed güncelleme sıklığını satış hızına göre ayarlarız. Yüksek devirli kataloglarda saatlik, orta ölçekli kataloglarda günlük güncelleme çoğu durumda yeterli olur. Burada kritik nokta, teknik güncellemenin gerçekten platforma yansıyıp yansımadığını kontrol etmektir. Log tutmayan sistemlerde hata fark edilene kadar bütçe boşa akabilir.",
      "Dördüncü alan segmentasyon ve etiketleme stratejisidir. Tüm ürünleri tek kampanyada yönetmek kısa vadede kolay görünse de bütçe kontrolünü zorlaştırır. Marjı yüksek ürünlerle düşük marjlı ürünleri, sezonluk ürünlerle sürekli ürünleri ayrı etiketlemek gerekir. Custom label yapısı bu noktada çok değerlidir; fiyat aralığı, karlılık, stok seviyesi ve kampanya önceliğine göre feed segmentleri oluşturulabilir. Böylece teklif stratejileri ürün değerine göre farklılaştırılır. Sonuçta daha yüksek potansiyelli ürünlere doğru bütçe aktarılırken düşük katkı veren ürünlerde gereksiz harcama azaltılır.",
      "Beşinci adım raporlama ve iterasyondur. Feed optimizasyonu tek seferlik bir düzeltme değildir; düzenli izleme gerektirir. Haftalık olarak onaysız ürünler, düşük gösterim alan kategoriler, yüksek harcama düşük satış kümeleri ve tıklama-dönüşüm uyumsuzlukları incelenmelidir. Aylık döngüde ise başlık testleri, görsel yenilemeleri ve kategori haritası güncellenir. Bu döngü disiplinli uygulandığında Shopping performansında hem maliyet kontrolü hem ölçekleme aynı anda mümkündür. Çünkü sistem yalnızca tekliflerle değil, veri kalitesiyle beslenir.",
      "Kapanış olarak, ROAS artışı çoğu zaman tek bir sihirli ayardan değil, onlarca küçük iyileştirmenin birleşiminden gelir. Feed optimizasyonu bu birleşimin en etkili parçalarından biridir. Doğru yapılandırılmış bir feed; platformun öğrenme hızını artırır, hedefleme doğruluğunu yükseltir ve kullanıcı deneyimini güçlendirir. Eğer e-ticaret reklamlarınızda tıklama var ama karlılık baskı altındaysa, önce kampanya panelini değil ürün verisini iyileştirmeyi düşünmek daha doğru bir başlangıç olacaktır.",
    ],
  },
  {
    slug: "yerel-hizmetlerde-lead-yonetim-sistemi",
    title: "Yerel Hizmetlerde Lead Yönetim Sistemi Kurma Rehberi",
    excerpt:
      "Lead üretmek kadar lead'i doğru işlemek de kritik. Yerel işletmeler için satışa dönüşen bir lead yönetim sisteminin temelleri.",
    category: "Büyüme Operasyonu",
    publishedAt: "2026-07-29",
    readTime: "9 dk",
    cover: "/case-studies/yunus-oto-kurtarma.png",
    tags: ["Lead Yönetimi", "CRM", "Yerel Hizmet"],
    content: [
      "Yerel hizmet sektöründe çoğu işletme reklam tarafında belirli bir olgunluğa ulaşsa da lead yönetim tarafında ciddi kayıplar yaşar. Asıl sorun genellikle reklam sayısından önce operasyon kurgusundadır. Formlar gelir, telefon çalar, WhatsApp mesajları düşer; ancak bu talepler standart bir süreçte toplanmadığı için takip, geri dönüş ve kapanış oranları düşer. Bu noktada ilk yapılması gereken şey daha fazla lead satın almak değil, mevcut lead'in nasıl işlendiğini haritalamaktır. Nacar Medya'da işe her zaman müşteri yolculuğunu çizerek başlarız: talep nereden geliyor, kime düşüyor, ne kadar sürede yanıtlanıyor, hangi aşamada kayboluyor? Bu harita olmadan yapılan iyileştirmeler çoğu zaman yüzeyde kalır.",
      "İlk kritik metrik ilk yanıt süresidir. Yerel hizmetlerde kullanıcı niyeti yüksek ve bekleme toleransı düşüktür. Kullanıcı aynı anda birden fazla firmaya ulaşır; en hızlı ve net yanıt veren çoğu zaman avantaj alır. Bu nedenle ilk 5-10 dakika içinde geri dönüş yapabilen sistemler ciddi fark yaratır. Eğer ekip yapısı bunu manuel karşılayamıyorsa otomatik ön yanıt, çağrı yönlendirme ve görev atama kuralları devreye alınmalıdır. Buradaki amaç robotik bir iletişim kurmak değil, talebin boşa düşmesini engellemektir. Hızlı yanıt sayesinde kullanıcı sıcaklığı korunur, satış görüşmesine geçiş kolaylaşır.",
      "İkinci adım lead kalifikasyonudur. Her lead aynı değerde değildir; ancak birçok ekip tüm talepleri aynı sırada işler. Oysa hizmet türü, lokasyon, aciliyet ve bütçe sinyalleri üzerinden basit bir puanlama modeli kurulduğunda ekip zamanı daha verimli kullanılır. Örneğin acil yol yardım talebiyle bilgi amaçlı fiyat sorusunu aynı kuyruğa koymak verimsizlik üretir. Basit bir CRM yapısında etiketleme ve öncelik kurallarıyla bu ayrım yapılabilir. Kalifikasyon modeli karmaşık olmak zorunda değildir; önemli olan ekipte herkesin aynı tanıma göre hareket etmesidir.",
      "Üçüncü konu temas kalitesidir. Lead'e dönüş yapmak tek başına yeterli değildir; ilk konuşmanın yapısı dönüşüm oranını belirler. Birçok işletme ilk temas sırasında yalnızca fiyat konuştuğu için değeri anlatma fırsatını kaçırır. İyi bir ilk temas şablonunda sorun teyidi, çözüm yaklaşımı, süreç açıklığı ve güven unsuru dengeli biçimde yer alır. Ayrıca standart bir soru seti oluşturmak, ekip üyeleri arasında kalite farkını azaltır. Böylece performans kişiye bağlı olmaktan çıkar, sisteme bağlı hale gelir. Bu da ölçeklenebilir büyümenin temelidir.",
      "Dördüncü adım takip disiplini ve tekrar temas planıdır. Yerel hizmetlerde bazı müşteriler ilk aramada karar vermez; doğru zamanda tekrar temas edildiğinde dönüşebilir. Bu nedenle yanıt alamayan veya kararsız kalan lead'ler için otomatik hatırlatma ve ikinci temas akışı kurulmalıdır. Takip yapılmayan lead havuzları görünmez maliyet yaratır. Reklam bütçesiyle üretilen talep, operasyonel ihmal yüzünden gelir üretmeden kaybolur. Haftalık takip raporu, kayıp nedenleri analizi ve ekip içi kısa değerlendirme toplantıları bu kaybı anlamlı ölçüde azaltır.",
      "Beşinci adım kaynak bazlı kapanış analizi yapmaktır. Hangi kampanya daha çok lead getirdiği kadar, hangi kampanya daha çok satış kapattığı da önemlidir. Bu ayrımı yapmayan işletmeler düşük kaliteli lead kaynaklarına gereksiz bütçe ayırabilir. CRM içinde kampanya kaynak bilgisinin düzenli tutulması bu yüzden kritiktir. Aylık raporda lead sayısı, görüşme oranı, teklif oranı, kapanış oranı ve ortalama satış değeri birlikte okunmalıdır. Bu yaklaşım pazarlama ve satış ekiplerini aynı hedefte buluşturur.",
      "Sonuç olarak yerel hizmetlerde büyüme sadece görünürlük artışıyla değil, uçtan uca lead yönetim sisteminin olgunlaşmasıyla gelir. Reklam, web sitesi, çağrı yönetimi ve CRM bir bütün olarak ele alındığında performans istikrarlı hale gelir. Eğer düzenli lead akışına rağmen satış tarafında beklenen sonuç alınmıyorsa sorun çoğu zaman trafik değil süreçtir. Doğru sistemle daha az lead'den daha çok satış almak mümkündür ve bu, uzun vadeli karlılığın en sağlam yoludur.",
    ],
  },
  {
    slug: "web-projelerinde-tekliflendirme-ve-kapsam",
    title: "Web Projelerinde Tekliflendirme ve Kapsam Yönetimi",
    excerpt:
      "Web projelerinde bütçe taşmasını ve teslim gecikmelerini önlemek için kapsamı nasıl netleştirmek gerektiğini pratik örneklerle anlattık.",
    category: "Web & Ürün Geliştirme",
    publishedAt: "2026-07-24",
    readTime: "8 dk",
    cover: "/case-studies/halef-yapi.png",
    tags: ["Proje Yönetimi", "Kapsam", "Tekliflendirme"],
    content: [
      "Web projelerinde en sık yaşanan krizlerden biri, başlangıçta net görünmeyen kapsamın süreç içinde büyümesidir. İlk görüşmede taraflar aynı şeyden bahsettiğini düşünür; fakat detay seviyesine inildiğinde beklentiler farklılaşır. Sonuç olarak teslim tarihi kayar, bütçe baskı altına girer ve ekip motivasyonu düşer. Bu sorunu önlemenin temel yolu kapsamı teknik dilden önce iş diliyle tanımlamaktır. Hangi iş hedefi için hangi kullanıcı aksiyonu çözülecek, bu aksiyonun başarı ölçütü ne olacak, hangi özellikler bu hedef için kritik, hangileri sonraki faza kalabilir? Bu sorulara net yanıt olmadan hazırlanan teklifler kısa sürede revizyona dönüşür.",
      "İlk adım fazlama yaklaşımıdır. Her şeyi tek sürümde çözmeye çalışmak, özellikle büyümekte olan işletmeler için risklidir. Bunun yerine proje kapsamını Faz 1, Faz 2, Faz 3 şeklinde değer sırasına göre ayırmak daha sağlıklıdır. Faz 1'de gelir veya lead üreten çekirdek akışlar tamamlanır; Faz 2'de operasyonel verimlilik artıran özellikler eklenir; Faz 3'te ise deneyim iyileştirmeleri ve ölçekleme gereksinimleri ele alınır. Bu model hem bütçe kontrolü sağlar hem de taraflara erken sonuç görme imkanı tanır. Erken sonuç, güveni yükseltir ve sonraki faz kararlarını veriyle destekler.",
      "İkinci adım teslim kriterlerini ölçülebilir yazmaktır. 'Modern bir arayüz', 'hızlı bir site' veya 'kullanıcı dostu panel' gibi ifadeler tek başına yeterli değildir. Bunun yerine örnek olarak 'ana sayfa LCP metriği mobilde 2.5 saniye altında', 'ürün yönetim panelinde toplu fiyat güncelleme aksiyonu 3 adım içinde tamamlanır', 'form gönderim sonrası CRM'e kayıt otomatik oluşur' gibi test edilebilir kriterler yazılmalıdır. Bu yaklaşım proje sonunda tartışma yerine doğrulama yapılmasını sağlar. Ekipler duygusal yorumlarla değil, kabul kriterleriyle ilerler.",
      "Üçüncü adım değişiklik yönetimidir. Proje sırasında yeni fikirlerin çıkması doğaldır; önemli olan bunların plansız biçimde mevcut kapsamın içine girmemesidir. Nacar Medya'da değişiklik taleplerini mini bir etki analizinden geçiririz: iş değeri, teknik efor, zaman etkisi ve bağımlılıklar hızlıca değerlendirilir. Ardından bu talebin mevcut sprint'e mi, bir sonraki faza mı alınacağı netleştirilir. Böylece ekip odağı korunur ve teslim ritmi bozulmaz. Değişikliği tamamen reddetmek yerine doğru yere konumlandırmak daha verimli sonuç verir.",
      "Dördüncü adım iletişim ritmidir. Birçok projede sorun teknik değil, görünürlük eksikliğidir. Haftalık kısa durum raporu, açık risk listesi ve karar bekleyen maddelerin net paylaşımı; proje sağlığını belirgin biçimde iyileştirir. Özellikle müşteri tarafında birden fazla paydaş varsa tek bir onay kanalının tanımlanması çok kritiktir. Farklı kişilerden gelen çelişkili geri bildirimler hızla kapsam kaosu yaratır. Bu nedenle karar yetkisi, revizyon sınırı ve onay döngüsü baştan yazılı hale getirilmelidir.",
      "Beşinci adım teknik borç farkındalığıdır. Kısa vadede hızlı teslim için alınan bazı kararlar uzun vadede bakım maliyetini artırabilir. Bu yüzden teklif aşamasında yalnızca geliştirme eforu değil, bakım ve evrim maliyeti de konuşulmalıdır. Örneğin hızlı çıkış için geçici bir entegrasyon kullanılacaksa bunun ne zaman kalıcı çözüme döneceği planlanmalıdır. Teknik borç görünmez kaldığında sonraki geliştirmeler yavaşlar ve toplam maliyet büyür. Erken farkındalık, sonradan gelen sürprizleri azaltır.",
      "Sonuç olarak iyi bir web projesi, iyi koddan önce iyi kapsam yönetimiyle başlar. Net hedef, fazlanmış yol haritası, ölçülebilir kabul kriterleri ve disiplinli değişiklik yönetimi birleştiğinde proje hem zamanında hem sağlıklı teslim edilir. Eğer geçmiş projelerde sürekli gecikme, bütçe artışı veya bitmeyen revizyon yaşandıysa, çözüm çoğu zaman daha fazla geliştirici eklemek değil, kapsam çerçevesini yeniden kurmaktır. Doğru çerçeve, teknik ekibin de iş tarafının da aynı başarı tanımında buluşmasını sağlar.",
    ],
  },
  {
    slug: "ai-otomasyon-ile-ajans-operasyonlari",
    title: "AI Otomasyon ile Ajans Operasyonlarında Verim Artışı",
    excerpt:
      "Ajans içi tekrar eden operasyonları otomasyonla sadeleştirerek hem hız hem kaliteyi nasıl artırdığımızı somut örneklerle paylaşıyoruz.",
    category: "AI & Otomasyon",
    publishedAt: "2026-07-19",
    readTime: "10 dk",
    cover: "/case-studies/ortakaya-oto-kurtarici.png",
    tags: ["AI", "Otomasyon", "Operasyon"],
    content: [
      "Ajans operasyonlarında en büyük verim kaybı genellikle görünmeyen tekrar işlerden doğar. Rapor formatlama, veri birleştirme, kampanya kontrol listesi, içerik varyasyonu hazırlama, etiket doğrulama gibi işler tek tek küçük görünür; ancak ay sonunda ekip zamanının büyük bölümünü tüketir. AI ve otomasyon burada sadece hız için değil, karar kalitesi için de stratejik avantaj sağlar. Biz otomasyon projelerine başlamadan önce şu soruyu sorarız: Hangi iş adımı her hafta aynı şekilde tekrar ediliyor ve insanın asıl uzmanlığını kullanmadığı halde zaman tüketiyor? Bu sorunun cevabı, en yüksek etkiyi veren otomasyon adaylarını hızlıca ortaya çıkarır.",
      "İlk uygulama alanı veri toplama ve özetleme süreçleridir. Birçok ekip kampanya verilerini farklı panel ve dosyalardan manuel çekip bir rapora dönüştürür. Bu işlem hata riskini artırır ve yorum için ayrılması gereken zamanı azaltır. Otomasyonla veri kaynaklarını tek akışta birleştirip önceden tanımlı KPI kartları üretmek mümkündür. Böylece ekip enerjisi sayı toplamak yerine sayı yorumlamaya kayar. Raporların aynı formatta üretilmesi ayrıca müşteri iletişiminde tutarlılık sağlar ve karar toplantılarını kısaltır.",
      "İkinci alan kalite kontrol otomasyonudur. Reklam hesaplarında etiket kopması, bütçe limiti sapması, düşük performans eşiği gibi durumları insan gözüyle sürekli takip etmek zor ve maliyetlidir. Basit kural motorlarıyla bu sapmalar erken tespit edilip ekibe uyarı düşürülebilir. Örneğin dönüşüm takibi 6 saatten uzun süre veri üretmezse otomatik alarm üretmek, olası veri kaybını ciddi ölçüde azaltır. Benzer şekilde maliyet eşiği aşan kampanya grupları için otomatik kontrol listesi tetiklenebilir. Bu yaklaşım operasyonu reaktif olmaktan çıkarıp proaktif hale getirir.",
      "Üçüncü alan içerik üretim desteğidir. AI araçları doğrudan nihai içerik üreticisi olarak değil, stratejik yardımcı olarak kullanıldığında çok daha verimli sonuç verir. Örneğin aynı kampanya için farklı hedef kitle segmentlerine uygun başlık varyasyonları, itiraz karşılama metinleri veya açılış sayfası bölüm taslakları hızla üretilebilir. Burada kritik nokta, marka sesi ve doğruluk kontrolünün mutlaka insan editör tarafından yapılmasıdır. AI çıktılarını olduğu gibi yayınlamak yerine yaratıcı süreci hızlandıran bir ara katman olarak kullanmak kaliteyi korur.",
      "Dördüncü alan proje yönetim otomasyonudur. Görev oluşturma, hatırlatma, teslim kontrolü ve onay akışları standardize edilmediğinde ekip içinde görünmez darboğazlar oluşur. Otomasyon ile belirli olaylar gerçekleştiğinde görev tetiklemek, sorumlu atamak ve durum güncellemesi yapmak mümkündür. Bu yapı özellikle çok müşterili ajans düzeninde operasyonel şeffaflığı artırır. Ekip üyeleri neyin öncelik olduğunu daha net görür, yönetici tarafı ise darboğazı erken fark eder. Sonuçta teslim süreleri daha öngörülebilir hale gelir.",
      "Beşinci alan müşteri deneyimidir. İlk temas sonrası bilgi toplama, toplantı özetlerinin paylaşımı, teklif öncesi ihtiyaç çerçevesi gibi adımlar otomasyonla hızlandırılabilir. Bu hız, müşteride profesyonellik algısını güçlendirir. Ancak burada otomasyonun insan temasını tamamen kaldırmaması gerekir. Özellikle stratejik karar aşamalarında birebir iletişim, güven inşasının temelidir. En iyi yaklaşım hibrit modeldir: tekrarlayan adımları otomasyon yürütür, kritik karar ve danışmanlık adımlarını uzman ekip yönetir.",
      "Altıncı ve son alan ölçüm kültürüdür. Otomasyonun gerçekten fayda üretip üretmediğini anlamak için başlangıç metrikleri tanımlanmalıdır. Hangi süreçte kaç saat kazanıldı, hata oranı ne kadar düştü, rapor hazırlama süresi ne kadar kısaldı, müşteri geri dönüş hızı nasıl değişti gibi metrikler düzenli izlenmelidir. Ölçülmeyen otomasyonlar kısa sürede sadece teknik oyuncaklara dönüşebilir. Oysa doğru ölçümle yönetilen otomasyonlar ajansın kapasitesini artırır, ekip memnuniyetini yükseltir ve karlılığı destekler.",
      "Özetle AI otomasyon, ajansın insan gücünü azaltmak için değil; insan uzmanlığını doğru yere taşımak için kullanılmalıdır. Tekrar eden işlerden kurtulan ekipler strateji, yaratıcılık ve müşteri değerine daha fazla odaklanabilir. Eğer operasyonel yoğunluk nedeniyle büyüme kararları erteleniyor veya kalite dalgalanıyorsa, çözüm çoğu zaman daha fazla mesai değil daha iyi sistemdir. Doğru otomasyon kurgusuyla hem hızlanmak hem daha iyi iş çıkarmak mümkündür.",
    ],
  },
];

