import type { Metadata } from "next";
import { CustomCursor } from "@/components/site/CustomCursor";
import "./fonts.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nacarmedya.com"),
  title: "Nacar Medya | Dijital Ajans",
  description:
    "Nacar Medya; reklam, web, marka ve içerik disiplinlerini tek çatı altında birleştiren dijital ajans.",
  openGraph: {
    title: "Nacar Medya | Dijital Ajans",
    description:
      "Reklam, web, marka ve içerik projelerinde sedef yaklaşımıyla çalışan tam kapsamlı dijital ajans.",
    url: "https://www.nacarmedya.com",
    siteName: "Nacar Medya",
    locale: "tr_TR",
    type: "website",
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className="h-full antialiased">
      <body className="min-h-full cursor-none bg-nacar-bg font-sans text-nacar-text [@media(hover:none)]:cursor-auto">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
