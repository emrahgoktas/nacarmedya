import { Reveal } from "@/components/site/Reveal";

export function Testimonials() {
  return (
    <section className="section" id="yorumlar">
      <Reveal className="section-head">
        <div>
          <div className="section-eyebrow">Müşteri Yorumları</div>
          <div className="section-title">Referanslar bu alana gelecek.</div>
        </div>
        <div className="section-desc">
          Müşteri yorumları için içerik bir sonraki adımda eklenecek şekilde placeholder bırakıldı.
        </div>
      </Reveal>
      <Reveal className="placeholder-card">
        Yakında: detaylı müşteri yorumları, sonuç özetleri ve sektör bazlı referans seçkisi.
      </Reveal>
    </section>
  );
}
