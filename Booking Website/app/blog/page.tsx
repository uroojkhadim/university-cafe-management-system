import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  blogPosts,
  getBlogCategories,
  getFeaturedPost,
} from "@/data/blog";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Guides and editorial notes on staying near Centaurus Mall, furnished apartments in Islamabad, and visiting the capital.",
};

export default function BlogPage() {
  const featured = getFeaturedPost();
  const categories = getBlogCategories();
  const rest = blogPosts.filter((post) => post.id !== featured?.id);

  return (
    <div className="section-space">
      <div className="container-page">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Blog" },
          ]}
        />
        <SectionHeading
          eyebrow="Journal"
          title="Ideas for your Islamabad stay"
          description="Editorial guides for Centaurus guests — replaceable later with CMS content."
          className="mb-12"
        />

        <div className="mb-10 flex flex-wrap gap-2">
          {categories.map((category) => (
            <span
              key={category}
              className="bg-cream px-3 py-1.5 text-xs uppercase tracking-[0.12em] text-muted"
            >
              {category}
            </span>
          ))}
        </div>

        {featured ? (
          <article className="mb-16 grid gap-8 border-b border-border pb-16 lg:grid-cols-2">
            <Link
              href={`/blog/${featured.slug}`}
              className="relative aspect-[16/11] overflow-hidden"
            >
              <Image
                src={featured.coverImage}
                alt={featured.coverAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.02]"
              />
            </Link>
            <div className="flex flex-col justify-center">
              <p className="text-xs uppercase tracking-[0.16em] text-gold">
                Featured · {featured.category}
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-serif)] text-3xl text-navy md:text-4xl">
                <Link href={`/blog/${featured.slug}`}>{featured.title}</Link>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {featured.excerpt}
              </p>
              <p className="mt-5 text-sm text-soft-gray">
                {formatDate(featured.publishedAt)} · {featured.readingTime} read
              </p>
              <Link
                href={`/blog/${featured.slug}`}
                className="mt-6 text-xs uppercase tracking-[0.16em] text-navy underline-offset-4 hover:underline"
              >
                Read more
              </Link>
            </div>
          </article>
        ) : null}

        <div className="grid gap-10 md:grid-cols-2">
          {rest.map((post) => (
            <article key={post.id} className="flex flex-col">
              <Link
                href={`/blog/${post.slug}`}
                className="relative mb-5 aspect-[16/10] overflow-hidden"
              >
                <Image
                  src={post.coverImage}
                  alt={post.coverAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.02]"
                />
              </Link>
              <p className="text-xs uppercase tracking-[0.14em] text-gold">
                {post.category}
              </p>
              <h3 className="mt-2 font-[family-name:var(--font-serif)] text-2xl text-navy">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                {post.excerpt}
              </p>
              <div className="mt-5 flex items-center justify-between gap-3 text-sm text-soft-gray">
                <span>
                  {formatDate(post.publishedAt)} · {post.readingTime}
                </span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-xs uppercase tracking-[0.14em] text-navy hover:underline"
                >
                  Read more
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
