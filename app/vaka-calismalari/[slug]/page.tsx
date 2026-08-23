import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/site/Reveal";
import { caseStudies } from "@/lib/content/case-studies";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const getCaseStudyBySlug = (slug: string) =>
  caseStudies.find((study) => study.slug === slug);

export async function generateStaticParams() {
  const params = caseStudies.map((study) => ({ slug: study.slug }));
  console.info(
    `[generateStaticParams] /vaka-calismalari/[slug] => ${params.length} route`,
  );
  return params;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    return {
      title: "Vaka Bulunamadı | Nacar Medya",
    };
  }

  return {
    title: `${study.client} | Vaka Çalışması | Nacar Medya`,
    description: `${study.title} — Sorun, yaklaşım ve sonuç detayları.`,
    openGraph: {
      title: `${study.client} | Vaka Çalışması`,
      description: `${study.problem} | ${study.result}`,
      images: [study.image],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${study.client} | Vaka Çalışması`,
      description: study.title,
      images: [study.image],
    },
  };
}

export default async function CaseStudyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  const related = caseStudies.filter((item) => item.slug !== study.slug).slice(0, 3);

  return (
    <main className="section pt-40">
      <Reveal>
        <p className="section-eyebrow">{study.client}</p>
        <h1 className="mt-4 font-display text-[clamp(38px,6vw,86px)] font-black leading-[0.98] tracking-[-0.02em]">
          <span className="main-fill">{study.title}</span>
        </h1>
      </Reveal>

      <Reveal className="mt-12">
        <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-[#2a1f4a] via-[#1b2340] to-[#17343a] p-1 shadow-[0_32px_85px_-34px_rgba(185,140,255,0.45)]">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(185,140,255,0.35),transparent_45%),radial-gradient(circle_at_80%_80%,rgba(111,227,222,0.28),transparent_48%),radial-gradient(circle_at_65%_25%,rgba(255,143,207,0.2),transparent_40%)]" />
          <Image
            src={study.image}
            alt={`${study.client} proje ekran görüntüsü`}
            width={1600}
            height={1000}
            className="relative z-[1] h-auto w-full rounded-xl object-cover object-top saturate-[1.3] contrast-[1.12] brightness-[1.13]"
            priority
          />
        </div>
      </Reveal>

      <section className="mt-16 grid gap-8 md:grid-cols-3">
        <Reveal className="rounded-2xl border border-nacar-border bg-nacar-bg2/70 p-7">
          <div className="section-eyebrow">Sorun</div>
          <p className="mt-4 text-sm leading-7 text-nacar-muted">{study.problem}</p>
        </Reveal>
        <Reveal className="rounded-2xl border border-nacar-border bg-nacar-bg2/70 p-7">
          <div className="section-eyebrow">Yaklaşım</div>
          <p className="mt-4 text-sm leading-7 text-nacar-muted">{study.approach}</p>
        </Reveal>
        <Reveal className="rounded-2xl border border-nacar-border bg-nacar-bg2/70 p-7">
          <div className="section-eyebrow">Sonuç</div>
          <p className="mt-4 text-sm leading-7 text-nacar-muted">{study.result}</p>
        </Reveal>
      </section>

      <Reveal className="mt-20 rounded-3xl border border-nacar-border bg-gradient-to-br from-nacar-bg3 to-nacar-bg2 p-10 text-center">
        <h2 className="font-display text-[clamp(26px,3.5vw,44px)] font-bold tracking-[-0.01em]">
          Benzer bir sonuç mu istiyorsun?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-nacar-muted">
          Veriye dayalı strateji ve uygulama katmanını tek ekipte birleştirip büyüme planı
          çıkaralım.
        </p>
        <div className="mt-8">
          <Link href="/#hakkimizda" className="cta-primary">
            Projeni Konuşalım
          </Link>
        </div>
      </Reveal>

      <section className="mt-20">
        <Reveal className="section-head">
          <div>
            <div className="section-eyebrow">Diğer Vaka Çalışmaları</div>
            <div className="section-title">Benzer problem alanlarında başka örnekler.</div>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {related.map((item) => (
            <Reveal key={item.slug}>
              <Link
                href={`/vaka-calismalari/${item.slug}`}
                className="group relative block min-h-[300px] overflow-hidden rounded-2xl border border-white/15 bg-nacar-bg2 p-6 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04),0_22px_56px_-34px_rgba(10,9,16,0.92)] transition-all duration-300 hover:-translate-y-1 hover:border-white/30 hover:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08),0_30px_80px_-34px_rgba(185,140,255,0.5)]"
              >
                <Image
                  src={item.image}
                  alt={`${item.client} vaka görseli`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-top opacity-56 transition-all duration-300 group-hover:opacity-72 group-hover:saturate-125"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0910b8] via-[#14121f87] to-[#1b18284a]" />
                <div className="relative z-[2] flex h-full flex-col justify-end">
                  <p className="work-client">{item.client}</p>
                  <h3 className="work-title text-xl">{item.title}</h3>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
