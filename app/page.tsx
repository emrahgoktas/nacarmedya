import { BlogPreview } from "@/components/site/BlogPreview";
import { CTA } from "@/components/site/CTA";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/site/Hero";
import { Nav } from "@/components/site/Nav";
import { Services } from "@/components/site/Services";
import { Stats } from "@/components/site/Stats";
import { Work } from "@/components/site/Work";

export default function Home() {
  return (
    <div className="aura-page">
      <Nav />
      <main>
        <Hero />
        <Services />
        <Work />
        <Stats />
        <BlogPreview />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
