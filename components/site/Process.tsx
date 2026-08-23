import Image from "next/image";
import { Reveal } from "@/components/site/Reveal";
import { processSteps } from "@/lib/content/process";

export function Process() {
  return (
    <section className="section" id="surec">
      <Reveal className="section-head">
        <div>
          <div className="section-eyebrow">Süreç</div>
          <div className="section-title">Gerçek bir akış, net bir sıralama, ölçülebilir bir döngü.</div>
        </div>
        <div className="section-desc">
          Her adım bir sonrakinin girdisini üretir. Bu yüzden numaralandırma yalnızca görsel değil,
          operasyonel anlam taşır.
        </div>
      </Reveal>

      <div className="process-grid">
        {processSteps.map((step) => (
          <Reveal className="process-card" key={step.step}>
            <div className="process-media">
              <Image
                src={step.image}
                alt={`${step.title} görseli`}
                fill
                sizes="(max-width: 900px) 100vw, 20vw"
                className="process-media-image"
              />
              <div className="process-media-overlay" />
            </div>
            <div className="process-step">{String(step.step).padStart(2, "0")}</div>
            <h3 className="process-title">{step.title}</h3>
            <p className="process-desc">{step.description}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
