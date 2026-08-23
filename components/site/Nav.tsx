import Link from "next/link";

export function Nav() {
  return (
    <nav className="aura-nav">
      <Link href="/" className="aura-logotype">
        NACAR <span>MEDYA</span>
      </Link>
      <div className="aura-nav-links">
        <Link href="/#hizmetler">Hizmetler</Link>
        <Link href="/#referanslar">Referanslar</Link>
        <Link href="/blog">Blog</Link>
        <Link href="/araclar/site-analiz">Analiz Aracı</Link>
        <Link href="/vaka-calismalari">Vakalar</Link>
        <Link href="/#iletisim">İletişim</Link>
        <Link href="/#iletisim" className="aura-nav-cta">
          Teklif Al
        </Link>
      </div>
    </nav>
  );
}
