import type { ReactNode } from "react";
import { AmbientDepthField } from "@/components/site/AmbientDepthField";
import { Footer } from "@/components/site/Footer";
import { Nav } from "@/components/site/Nav";

export default function CaseStudiesLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-full overflow-x-hidden bg-nacar-bg text-nacar-text">
      <AmbientDepthField />
      <Nav />
      <div className="relative z-[1]">{children}</div>
      <Footer />
    </div>
  );
}
