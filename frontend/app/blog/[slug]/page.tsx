import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "@/components/ArrowIcon";
import FAQAccordion from "@/components/FAQAccordion";
import RichText from "@/components/RichText";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import TiptapContent from "@/components/TiptapContent";

import {
  getBlogs,
  STRAPI_PUBLIC_URL,
  STRAPI_SERVER_URL,
} from "@/lib/strapi";
import { notFound } from "next/navigation";

type BlogCategory = {
  name?: string | null;
  data?: {
    name?: string | null;
    attributes?: { name?: string | null } | null;
  } | null;
} | null;

function getCategoryName(category: BlogCategory | undefined) {
  return (
    category?.name ||
    category?.data?.name ||
    category?.data?.attributes?.name ||
    "Insights"
  );
}

async function getBlog(slug: string) {
  const response = await fetch(
    `${STRAPI_SERVER_URL}/api/blogs?filters[slug][$eq]=${encodeURIComponent(slug)}&populate=*`,
    { cache: "no-store" },
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch blog article: ${response.status}`);
  }

  const result = await response.json();
  return result.data?.[0] || null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlog(slug);

  if (!blog) {
    return { title: "Article Not Found | Sundaram Mutual" };
  }

  const seo = Array.isArray(blog.seo) ? blog.seo[0] : blog.seo;

  return {
    title: seo?.metaTitle || blog.title,
    description: seo?.metaDescription || blog.excerpt,
    keywords: seo?.keywords || undefined,
  };
}

function formatDate(date?: string | null) {
  if (!date) return null;
  const parsedDate = new Date(date);
  if (Number.isNaN(parsedDate.getTime())) return null;

  return new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(parsedDate);
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [blog, blogResult] = await Promise.all([getBlog(slug), getBlogs()]);

  if (!blog) notFound();

  const relatedBlogs = (blogResult.data || [])
    .filter((entry: { slug: string }) => entry.slug !== slug)
    .slice(0, 3);
  const publishedDate = formatDate(blog.publishedAt);
  const authorName = blog.author?.name || "Sundaram Mutual";

  return (
    <>
      <SiteHeader />
      <main id="main-content" className="article-page">
        <nav className="article-breadcrumb section-wrap" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/blog">All articles</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{blog.title}</span>
        </nav>

        <article>
          <header className="article-header section-wrap">
            <div className="article-meta">
              <span className="article-tag">{getCategoryName(blog.category)}</span>
              <span>{blog.readingTime || 5} min read</span>
              {publishedDate && (
                <time dateTime={blog.publishedAt}>{publishedDate}</time>
              )}
            </div>
            <h1>{blog.title}</h1>
            {blog.featuredImage?.url && (
              <figure className="article-cover-details section-wrap my-3">
                <Image
                  src={`${STRAPI_PUBLIC_URL}${blog.featuredImage.url}`}
                  alt={blog.featuredImage.alternativeText || blog.title}
                  width={1200}
                  height={800}
                  unoptimized
                />
              </figure>
            )}

            {blog.excerpt && <p className="article-deck">{blog.excerpt}</p>}
            <div className="article-author-card">
              <span className="author-avatar" aria-hidden="true">
                {authorName.trim().charAt(0).toUpperCase()}
              </span>
              <div>
                <strong>{authorName}</strong>
              </div>
              <Link href="/blog" className="text-link">
                More insights <span aria-hidden="true"><ArrowIcon /></span>
              </Link>
            </div>
          </header>



          <div className="article-layout section-wrap">
            <div className="article-main-column">
              <div className="article-body" id="article-content">
                {(blog.Tiptap ?? blog.tiptap) ? (
                  <TiptapContent content={blog.Tiptap ?? blog.tiptap} />
                ) : (
                  <RichText content={blog.content} />
                )}
              </div>
              {blog.faqs?.length > 0 && (
                <div id="faqs" className="article-faq">
                  <FAQAccordion faqs={blog.faqs} />
                </div>
              )}
            </div>

            <aside className="article-sidebar" aria-label="Article information">
              <nav className="article-navigation" aria-label="Article navigation">
                <h2>Article navigation</h2>
                <a href="#article-content">Article overview <span aria-hidden="true"><ArrowIcon /></span></a>
                {blog.faqs?.length > 0 && (
                  <a href="#faqs">Frequently asked questions <span aria-hidden="true"><ArrowIcon /></span></a>
                )}
                <a href="#related-reading">Recommended reading <span aria-hidden="true"><ArrowIcon /></span></a>
              </nav>
              <section className="article-sidebar-card">
                <span className="eyebrow">Keep learning</span>
                <h2>Build your financial perspective.</h2>
                <p>
                  Browse clear, thoughtful perspectives on markets, investing
                  and personal finance.
                </p>
                <Link href="/blog" className="button button-orange">
                  Explore all articles <span aria-hidden="true"><ArrowIcon /></span>
                </Link>
              </section>
            </aside>
          </div>
        </article>

        {relatedBlogs.length > 0 && (
          <section
            className="article-related section-wrap"
            id="related-reading"
            aria-labelledby="related-title"
          >
            <div className="section-title-row">
              <div>
                <span className="eyebrow">Continue reading</span>
                <h2 id="related-title">Recommended insights</h2>
              </div>
              <Link className="text-link" href="/blog">
                View All <span aria-hidden="true"><ArrowIcon /></span>
              </Link>
            </div>
            <div className="related-grid">
              {relatedBlogs.map((entry: {
                documentId: string;
                title: string;
                slug: string;
                excerpt?: string | null;
                category?: BlogCategory;
                featuredImage?: { url?: string | null } | null;
              }) => (
                <Link
                  className="related-card"
                  href={`/blog/${entry.slug}`}
                  key={entry.documentId}
                >
                  {entry.featuredImage?.url && (
                    <Image
                      src={`${STRAPI_PUBLIC_URL}${entry.featuredImage.url}`}
                      alt=""
                      width={800}
                      height={500}
                      unoptimized
                    />
                  )}
                  <span className="article-tag">{getCategoryName(entry.category)}</span>
                  <h3>{entry.title}</h3>
                  {entry.excerpt && <p>{entry.excerpt}</p>}
                  <span className="text-link">Read story <span aria-hidden="true"><ArrowIcon /></span></span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
