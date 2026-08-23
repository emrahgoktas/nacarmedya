import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/lib/content/blog-posts";

type BlogPageProps = {
  params: Promise<{ slug: string }>;
};

const getPostBySlug = (slug: string) => blogPosts.find((post) => post.slug === slug);

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return { title: "Yazı Bulunamadı | Nacar Medya" };
  }

  return {
    title: `${post.title} | Nacar Medya Blog`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.cover],
      type: "article",
    },
  };
}

export default async function BlogDetailPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  return (
    <article className="aura-section aura-blog-article">
      <header className="aura-blog-article-head">
        <div className="aura-blog-meta">
          <span>{post.category}</span>
          <span>{post.readTime}</span>
          <span>{post.publishedAt}</span>
        </div>
        <h1>{post.title}</h1>
        <p>{post.excerpt}</p>
      </header>

      <div className="aura-blog-content">
        {post.content.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <div className="aura-blog-tags">
        {post.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>

      <div className="aura-blog-cta">
        <Link href="/blog" className="aura-btn-ghost">
          Bloga Dön
        </Link>
      </div>
    </article>
  );
}

