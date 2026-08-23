import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/site/Reveal";
import { caseStudies } from "@/lib/content/case-studies";

export const metadata: Metadata = {
  title: "Vaka Çalışmaları | Nacar Medya",
  description:
    "Nacar Medya'nın reklam, web ve ürün geliştirme alanındaki vaka çalışmalarını inceleyin.",
};

export default function CaseStudiesPage() {
  return (
    <main className="section pt-40">
      <Reveal className="section-head">
        <div>
          <div className="section-eyebrow">Nacar Medya</div>
          <h1 className="section-title">Vaka Çalışmaları</h1>
        </div>
        <p className="section-desc max-w-[380px]">
          Sahada çözdüğümüz gerçek problemler, uyguladığımız yaklaşım ve ölçülebilir sonuçlar.
        </p>
      </Reveal>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {caseStudies.map((study) => (
          <Reveal key={study.slug}>
            <Link
              href={`/vaka-calismalari/${study.slug}`}
              className="group relative flex h-full min-h-[360px] flex-col justify-end overflow-hidden rounded-[20px] border border-white/15 bg-gradient-to-br from-nacar-bg3 to-nacar-bg2 p-6 text-nacar-text shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04),0_24px_58px_-34px_rgba(10,9,16,0.92)] transition-all duration-300 hover:-translate-y-1 hover:border-white/35 hover:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08),0_34px_86px_-30px_rgba(185,140,255,0.55)]"
            >
              <Image
                src={study.image}
                alt={`${study.client} vaka görseli`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                className="object-cover object-top opacity-62 transition-all duration-300 group-hover:opacity-76 group-hover:saturate-125"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0910b5] via-[#14121f7d] to-[#1b18284d]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(185,140,255,0.24),transparent_58%)] mix-blend-screen" />

              <div className="relative z-[2]">
                <p className="work-client">{study.client}</p>
                <h2 className="work-title">{study.title}</h2>
                <p className="work-result mt-3">{study.result}</p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </main>
  );
}
