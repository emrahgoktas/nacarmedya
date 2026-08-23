import type { Metadata } from "next";
import { SiteAnalyzer } from "@/components/site/SiteAnalyzer";

export const metadata: Metadata = {
  title: "Web Site Analiz Aracı | Nacar Medya",
  description:
    "Domain yaşı, landing page puanı, SEO puanı ve backlink metriklerini tek ekranda analiz edin.",
};

export default function SiteAnalysisPage() {
  return <SiteAnalyzer />;
}

