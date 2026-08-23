import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/lib/content/blog-posts";

export function BlogPreview() {
  const featured = blogPosts.slice(0, 3);

  return (
    <section className="aura-section" id="blog">
      <div className="aura-section-head aura-center-text">
        <span className="aura-eyebrow aura-center">Blog</span>
        <h2>Sahadan notlar, strateji ve pratik rehberler</h2>
        <p>Kampanya, web performansı ve büyüme süreçlerinden öğrendiklerimizi düzenli paylaşıyoruz.</p>
      </div>

      <div className="aura-blog-grid">
        {featured.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="aura-blog-card">
            <div className="aura-blog-media" aria-hidden="true">
              <Image
                src={post.cover}
                alt={`${post.title} kapak görseli`}
                fill
                sizes="(max-width: 900px) 100vw, 33vw"
                className="aura-blog-image"
              />
              <div className="aura-blog-overlay" />
            </div>
            <div className="aura-blog-meta">
              <span>{post.category}</span>
              <span>{post.readTime}</span>
            </div>
            <h3>{post.title}</h3>
            <p>{post.excerpt}</p>
          </Link>
        ))}
      </div>

      <div className="aura-blog-cta">
        <Link href="/blog" className="aura-btn-ghost">
          Tüm Yazılar
        </Link>
      </div>
    </section>
  );
}

