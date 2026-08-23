import Link from "next/link";

export default function NotFound() {
  return (
    <main className="section pt-40 text-center">
      <p className="section-eyebrow">404</p>
      <h1 className="mt-4 font-display text-[clamp(36px,5vw,72px)] font-black tracking-[-0.02em]">
        Aradığın sayfa bulunamadı
      </h1>
      <p className="mx-auto mt-5 max-w-xl text-nacar-muted">
        Bağlantı değişmiş olabilir veya içerik henüz yayına alınmamış olabilir.
      </p>
      <div className="mt-8">
        <Link href="/" className="cta-primary">
          Anasayfaya Dön
        </Link>
      </div>
    </main>
  );
}
