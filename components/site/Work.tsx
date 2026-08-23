import Image from "next/image";
import Link from "next/link";
import { caseStudies } from "@/lib/content/case-studies";

export function Work() {
  return (
    <section className="aura-section" id="referanslar">
      <div className="aura-section-head aura-center-text">
        <span className="aura-eyebrow aura-center">Referanslar</span>
        <h2>Gerçek projeler, ölçülebilir sonuçlar</h2>
      </div>
      <div className="aura-work-grid">
        {caseStudies.map((item, index) => (
          <Link className="aura-wcard aura-ref-card" key={item.slug} href={`/vaka-calismalari/${item.slug}`}>
            <div className="aura-glow" data-index={index % 4} />
            <div className="aura-ref-media" aria-hidden="true">
              <Image
                src={item.image}
                alt={`${item.client} ekran görüntüsü`}
                fill
                sizes="(max-width: 800px) 100vw, 50vw"
                className="aura-ref-image"
              />
              <div className="aura-ref-overlay" />
            </div>
            <span className="aura-mono">{item.client}</span>
            <h3>{item.title}</h3>
            <div className="aura-res">
              <div>
                <b>Problem</b>
                <span>{item.problem}</span>
              </div>
              <div>
                <b>Sonuç</b>
                <span>{item.result}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
