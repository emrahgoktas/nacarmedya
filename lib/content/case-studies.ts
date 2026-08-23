export type CaseStudyItem = {
  slug: string;
  client: string;
  title: string;
  problem: string;
  approach: string;
  result: string;
  image: string;
};

export const caseStudies: CaseStudyItem[] = [
  {
    slug: "dogan-airbag",
    client: "Doğan Airbag",
    title: "TBM'yi ₺66'dan ₺1'e İndirdik",
    problem: "TBM ₺0,90'dan ₺66'ya fırladı",
    approach: "Otomatik teklif stratejisi hatasını teşhis, manuel kontrol + negatif kelime protokolü",
    result: "TBM ~₺1'e geri çekildi, bütçe %90+ verimlendi",
    image: "/case-studies/dogan-airbag.png",
  },
  {
    slug: "getir-cilingir",
    client: "Getir Çilingir",
    title: "90+ Bölgede Organik CPC Düşüşü",
    problem: "Düşük Kalite Skoru, ölçülemeyen dönüşümler, bot/rakip trafiği",
    approach:
      "Eksik dönüşüm etiketi düzeltmesi, 90+ mahalle için bölgesel sayfalar, kademeli negatif kelime + CPC tavanlama",
    result: "TBM organik olarak ₺35-40 bandına yerleşti",
    image: "/case-studies/getir-cilingir.png",
  },
  {
    slug: "imzamotor",
    client: "İmzamotor",
    title: "Uçtan Uca E-Ticaret Platformu",
    problem: "Pazaryeri, e-fatura, kargo, muhasebeyi birleştiren sistem yoktu",
    approach:
      "Laravel + Next.js, araç uyumluluk motoru, PayTR, Trendyol/Hepsiburada senkronizasyonu, otomatik e-fatura",
    result: "Uçtan uca otomatik satış hattı, tüm kanallarda senkron stok",
    image: "/case-studies/imzamotor.png",
  },
  {
    slug: "donusum-rehberi",
    client: "Dönüşüm Rehberi",
    title: "Sıfırdan Kentsel Dönüşüm SaaS'ı",
    problem: "Arsa sahibi–müteahhit eşleştiren güvenilir platform yoktu",
    approach:
      "Harita tabanlı ilan sistemi, yapılandırılmış teklif akışı, telefon doğrulama, talep ısı haritası",
    result: "Ücretsiz lansman aşamasında veri/trafik birikiyor",
    image: "/case-studies/donusum-rehberi.png",
  },
  {
    slug: "ortakaya-oto-kurtarici",
    client: "Ortakaya Oto Kurtarıcı",
    title: "Yerel Hizmette Dönüşüm Odaklı Kurgu",
    problem: "Acil çağrı odaklı hizmette dijital görünürlük ve güven sinyalleri zayıftı.",
    approach:
      "Yerel niyet odaklı sayfa akışı, hızlı iletişim CTA'ları ve mobil öncelikli içerik yerleşimi tasarlandı.",
    result:
      "Kullanıcının karar süresini kısaltan daha net bir hizmet sunumu ve daha güçlü ilk temas deneyimi elde edildi.",
    image: "/case-studies/ortakaya-oto-kurtarici.png",
  },
  {
    slug: "halef-yapi",
    client: "Halef Yapı",
    title: "Kurumsal Güven ve Hizmet Derinliği Vurgusu",
    problem:
      "Mühendislik ve inşaat gibi yüksek güven gerektiren alanda hizmet kapsamı dijitalde yeterince net görünmüyordu.",
    approach:
      "Kurumsal anlatı, referans blokları ve hizmet başlıkları daha okunabilir bir hiyerarşiyle yeniden konumlandırıldı.",
    result:
      "Marka güvenini destekleyen daha güçlü bir kurumsal vitrin ve ziyaretçi için daha anlaşılır hizmet akışı sağlandı.",
    image: "/case-studies/halef-yapi.png",
  },
  {
    slug: "yunus-oto-kurtarma",
    client: "Yunus Oto Kurtarma",
    title: "Bölgesel Acil Hizmette Erişim Netliği",
    problem: "Acil servis arayan kullanıcı için hızlı bilgiye erişim ve hizmet kapsamı netliği düşüktü.",
    approach:
      "Bölge odaklı içerik, çağrı aksiyonları ve temel hizmet mesajları önceliklendirilerek görünür hale getirildi.",
    result:
      "Kullanıcıların doğru hizmete daha kısa sürede ulaşmasını kolaylaştıran sade ve net bir ilk ekran deneyimi elde edildi.",
    image: "/case-studies/yunus-oto-kurtarma.png",
  },
];
