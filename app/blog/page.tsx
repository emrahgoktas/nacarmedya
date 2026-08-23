import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/lib/content/blog-posts";

export const metadata: Metadata = {
  title: "Blog | Nacar Medya",
  description: "Nacar Medya blogunda reklam, web ve büyüme stratejileri üzerine pratik rehberler.",
};

export default function BlogPage() {
  return (
    <section className="aura-section aura-blog-page">
      <div className="aura-section-head aura-center-text">
        <span className="aura-eyebrow aura-center">Blog</span>
        <h1>Nacar Medya Blog</h1>
        <p>Performans pazarlama, web geliştirme ve büyüme süreçlerinden öne çıkan içgörüler.</p>
      </div>

      <div className="aura-blog-grid">
        {blogPosts.map((post) => (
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
            <h2>{post.title}</h2>
            <p>{post.excerpt}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

