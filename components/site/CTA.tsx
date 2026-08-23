"use client";

import { FormEvent, useState } from "react";

const whatsappNumber = "905324784803";

type ContactFormState = {
  name: string;
  phone: string;
  service: string;
  message: string;
};

export function CTA() {
  const [form, setForm] = useState<ContactFormState>({
    name: "",
    phone: "",
    service: "Performans Reklamcılığı",
    message: "",
  });

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = [
      "Merhaba Nacar Medya,",
      "",
      `Ad Soyad: ${form.name || "-"}`,
      `Telefon: ${form.phone || "-"}`,
      `Hizmet: ${form.service || "-"}`,
      "",
      "Mesaj:",
      form.message || "-",
    ].join("\n");

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <section className="aura-section aura-cta" id="iletisim">
      <div className="aura-cta-inner">
        <span className="aura-eyebrow aura-center">İletişim</span>
        <h2>
          Projeni büyütecek
          <br />
          ortağı bulduk.
        </h2>
        <p>Yazılım ve pazarlamayı tek elden yürütmenin farkını bir görüşmede anlatalım.</p>
        <div className="aura-contact-wrap">
          <form className="aura-contact-form" onSubmit={onSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Ad Soyad"
              value={form.name}
              onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Telefon Numarası"
              value={form.phone}
              onChange={(event) => setForm((prev) => ({ ...prev, phone: event.target.value }))}
              required
            />
            <select
              name="service"
              value={form.service}
              onChange={(event) => setForm((prev) => ({ ...prev, service: event.target.value }))}
            >
              <option>Performans Reklamcılığı</option>
              <option>Web & Ürün Geliştirme</option>
              <option>Marka Kimliği</option>
              <option>Sosyal & İçerik</option>
            </select>
            <textarea
              name="message"
              placeholder="Kısaca ihtiyacını yaz..."
              value={form.message}
              onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))}
              rows={4}
              required
            />
            <button className="aura-btn-primary aura-contact-submit" type="submit">
              WhatsApp ile Gönder →
            </button>
          </form>

          <div className="aura-contact-links">
            <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer">
              WhatsApp: 0532 478 48 03
            </a>
            <a href="tel:+905324784803">Telefon: 0532 478 48 03</a>
            <a href="mailto:info@nacarmedya.com">info@nacarmedya.com</a>
          </div>
        </div>
      </div>
    </section>
  );
}
