import Image from "next/image";
import { services } from "@/lib/content/services";

export function Services() {
  const metaByTitle: Record<string, { description: string; tags: string[] }> = {
    "Performans Reklamcılığı": {
      description:
        "Google Ads ve Meta Ads tarafında veriye dayalı kampanya kurgusu, maliyet kontrolü ve dönüşüm optimizasyonu.",
      tags: ["Google Ads", "Meta Ads", "Optimizasyon"],
    },
    "Web & Ürün Geliştirme": {
      description:
        "Hızlı, ölçülebilir ve ölçeklenebilir web deneyimleri; landing page'den özel ürün geliştirmeye kadar uçtan uca teslim.",
      tags: ["Next.js", "Performans", "UX"],
    },
    "Marka Kimliği": {
      description:
        "Marka dili, görsel sistem ve konumlandırma kararlarını tek hatta toplayıp iletişimde tutarlılık sağlıyoruz.",
      tags: ["Konumlandırma", "Tasarım", "Sistem"],
    },
    "Sosyal & İçerik": {
      description:
        "Sosyal medya içerik planı, kreatif üretim ve reklam destekli dağıtımla görünürlüğü düzenli olarak büyütüyoruz.",
      tags: ["İçerik", "Kreatif", "Dağıtım"],
    },
  };

  return (
    <section className="aura-section aura-features" id="hizmetler">
      <div className="aura-section-head aura-center-text">
        <span className="aura-eyebrow aura-center">Neler yapıyoruz</span>
        <h2>Tek ajans, tam kapsam</h2>
        <p>
          Yazılımdan reklama, altyapıdan otomasyona — büyümenin her katmanını aynı ekip kurar ve
          yönetir.
        </p>
      </div>
      <div className="aura-feat-grid">
        {services.map((feature, index) => (
          <article className="aura-feat aura-service-card" key={feature.title}>
            <div className="aura-service-media" aria-hidden="true">
              <Image
                src={feature.image}
                alt={`${feature.title} görseli`}
                fill
                sizes="(max-width: 900px) 100vw, 33vw"
                className="aura-service-image"
              />
              <div className="aura-service-overlay" />
            </div>
            <span className="aura-fnum">{String(index + 1).padStart(2, "0")}</span>
            <h3>{feature.title}</h3>
            <p>{metaByTitle[feature.title]?.description}</p>
            <div className="aura-tags">
              {metaByTitle[feature.title]?.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
