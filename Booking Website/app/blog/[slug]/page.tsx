import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, getBlogPostBySlug } from "@/data/blog";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { formatDate } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: "Article not found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedAt,
      images: [{ url: post.coverImage }],
    },
  };
}

export default async function BlogArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const related = blogPosts.filter((item) => item.slug !== slug).slice(0, 2);

  return (
    <article className="section-space">
      <div className="container-page max-w-4xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: post.title },
          ]}
        />

        <p className="text-xs uppercase tracking-[0.16em] text-gold">
          {post.category}
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-serif)] text-4xl text-navy text-balance md:text-5xl">
          {post.title}
        </h1>
        <p className="mt-4 text-sm text-soft-gray">
          {formatDate(post.publishedAt)} · {post.readingTime} read
        </p>

        <div className="relative mt-10 aspect-[16/9] overflow-hidden">
          <Image
            src={post.coverImage}
            alt={post.coverAlt}
            fill
            priority
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        <div className="prose-editorial mt-10 space-y-5">
          {post.content.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>

        {related.length > 0 ? (
          <div className="mt-16 border-t border-border pt-10">
            <h2 className="font-[family-name:var(--font-serif)] text-2xl text-navy">
              More articles
            </h2>
            <ul className="mt-6 space-y-4">
              {related.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/blog/${item.slug}`}
                    className="text-base text-navy underline-offset-2 hover:underline"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </article>
  );
}
