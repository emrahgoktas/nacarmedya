export type ProcessStep = {
  step: number;
  title: string;
  description: string;
  image: string;
};

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: "Keşif",
    description: "İş modelini, hedef kitleyi, mevcut verileri analiz ederiz.",
    image: "/process/kesif.jpg",
  },
  {
    step: 2,
    title: "Strateji",
    description: "Kanal, bütçe ve önceliklendirme planı çıkarırız.",
    image: "/process/strateji.png",
  },
  {
    step: 3,
    title: "Üretim",
    description: "Site/reklam/içerik varlıklarını inşa ederiz.",
    image: "/process/uretim.png",
  },
  {
    step: 4,
    title: "Yayın",
    description: "Canlıya alır, ölçümü (GA4/etiketler) doğrularız.",
    image: "/process/yayin.jpg",
  },
  {
    step: 5,
    title: "Optimizasyon",
    description: "Verilerle sürekli iyileştiririz.",
    image: "/process/optimizasyon.jpg",
  },
];
