export type FaqItem = {
  question: string;
  answer: string;
};

export const faqItems: FaqItem[] = [
  {
    question: "Hangi sektörlerle çalışıyorsunuz?",
    answer: "Yerel hizmet işletmelerinden e-ticaret ve SaaS'a kadar geniş bir yelpaze.",
  },
  {
    question: "Sadece reklam mı yönetiyorsunuz, yoksa site de mi kuruyorsunuz?",
    answer: "Uçtan uca: strateji, geliştirme, reklam, içerik.",
  },
  {
    question: "Küçük işletmeler için de uygun mu?",
    answer: "Evet, bütçeye göre ölçeklenen paketler sunuyoruz.",
  },
  {
    question: "Sonuçları nasıl raporluyorsunuz?",
    answer: "GA4/Google Ads panelleri üzerinden şeffaf, düzenli raporlama.",
  },
  {
    question: "Proje ne kadar sürer?",
    answer: "Kapsama göre değişir, ilk görüşmede net bir takvim veririz.",
  },
  {
    question: "Mevcut sitemi/reklam hesabımı devralabilir misiniz?",
    answer: "Evet, önce mevcut durumu analiz ederiz.",
  },
];
