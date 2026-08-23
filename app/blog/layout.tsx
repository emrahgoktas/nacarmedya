import type { ReactNode } from "react";
import { Footer } from "@/components/site/Footer";
import { Nav } from "@/components/site/Nav";

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <div className="aura-page">
      <Nav />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

