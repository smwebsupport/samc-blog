"use client";

import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "@/components/ArrowIcon";
import { STRAPI_PUBLIC_URL } from "@/lib/strapi";
import { useMemo, useState } from "react";

type BlogCardData = {
  documentId: string;
  title: string;
  slug: string;
  excerpt?: string | null;
  readingTime?: number | null;
  featuredImage?: { url?: string | null } | null;
  category?: { name?: string | null } | null;
  author?: { name?: string | null } | null;
  publishedAt?: string | null;
};

const fallbackImages = [
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85",
];

function imageUrl(blog: BlogCardData, index: number, strapiUrl: string) {
  return blog.featuredImage?.url
    ? `${strapiUrl}${blog.featuredImage.url}`
    : fallbackImages[index % fallbackImages.length];
}

function formattedDate(value?: string | null) {
  if (!value) return "Latest insight";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Latest insight";

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export default function BlogListing({ blogs }: { blogs: BlogCardData[] }) {
  const [activeCategory, setActiveCategory] = useState("All articles");
  const [query, setQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("latest");
  const [gridView, setGridView] = useState(true);

  const categories = useMemo(
    () => [
      "All articles",
      ...Array.from(
        new Set(
          blogs
            .map((blog) => blog.category?.name)
            .filter((category): category is string => Boolean(category)),
        ),
      ),
    ],
    [blogs],
  );

  const visibleBlogs = useMemo(() => {
    const filtered = blogs.filter((blog) => {
      const matchesCategory =
        activeCategory === "All articles" ||
        blog.category?.name === activeCategory;
      const searchText = `${blog.title} ${blog.excerpt || ""} ${blog.author?.name || ""}`;
      return (
        matchesCategory &&
        searchText.toLowerCase().includes(query.trim().toLowerCase())
      );
    });

    return [...filtered].sort((first, second) => {
      if (sortOrder === "oldest") {
        return Date.parse(first.publishedAt || "") - Date.parse(second.publishedAt || "");
      }
      if (sortOrder === "shortest") {
        return (first.readingTime || 0) - (second.readingTime || 0);
      }
      if (sortOrder === "title") return first.title.localeCompare(second.title);
      return Date.parse(second.publishedAt || "") - Date.parse(first.publishedAt || "");
    });
  }, [activeCategory, blogs, query, sortOrder]);

  const featuredBlog = visibleBlogs[0];
  const remainingBlogs = visibleBlogs.slice(1);

  return (
    <>
      <section className="blog-hero">
        <div className="blog-hero-content">
          <span className="eyebrow">Blog</span>
          <h1>All Articles</h1>
          <p>
            Explore insights, guides and perspectives on investing, personal
            finance and more.
          </p>
        </div>
        <blockquote className="blog-hero-quote">
          <span aria-hidden="true">“</span>
          <p>A disciplined mind builds a wealthier future.</p>
          <cite>— Warren Buffett</cite>
        </blockquote>
      </section>

      <div className="blog-listing-layout section-wrap">
        <aside className="blog-sidebar" aria-label="Article filters">
          <section className="sidebar-feature">
            <span className="eyebrow">This week&apos;s macro brief</span>
            <h2>Three signals worth watching</h2>
            <p>
              Explore this week&apos;s market perspectives and practical
              investing guidance.
            </p>
            <Link href="#article-grid" className="button button-orange">
              Browse this week&apos;s insights <span aria-hidden="true"><ArrowIcon /></span>
            </Link>
          </section>

          <section className="sidebar-filter" id="categories">
            <h2>Categories</h2>
            <ul>
              {categories.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    className={activeCategory === category ? "active" : ""}
                    aria-pressed={activeCategory === category}
                    onClick={() => setActiveCategory(category)}
                  >
                    <span>{category}</span>
                    <span className="filter-count" aria-hidden="true">
                      {category === "All articles"
                        ? blogs.length
                        : blogs.filter((blog) => blog.category?.name === category).length}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>

          <section className="sidebar-note">
            <span className="eyebrow">Thoughtful perspectives</span>
            <p>Clear ideas for every step of your financial journey.</p>
            <Link href="/#tools" className="text-link">
              Explore financial tools <span aria-hidden="true"><ArrowIcon /></span>
            </Link>
          </section>
        </aside>

        <section className="blog-results" aria-labelledby="blog-results-title">
          <div className="blog-toolbar">
            <p id="blog-results-title" aria-live="polite">
              Showing {visibleBlogs.length} {visibleBlogs.length === 1 ? "article" : "articles"}
            </p>
            <div className="blog-toolbar-controls">
              <label className="blog-search">
                <span className="sr-only">Search articles</span>
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search articles"
                />
              </label>
              <label className="sort-control">
                <span>Sort by</span>
                <select
                  value={sortOrder}
                  onChange={(event) => setSortOrder(event.target.value)}
                >
                  <option value="latest">Latest</option>
                  <option value="oldest">Oldest</option>
                  <option value="shortest">Quick reads</option>
                  <option value="title">Title</option>
                </select>
              </label>
              <div className="view-switch" aria-label="Article layout">
                <button
                  type="button"
                  aria-label="Grid view"
                  aria-pressed={gridView}
                  onClick={() => setGridView(true)}
                >
                  ▦
                </button>
                <button
                  type="button"
                  aria-label="List view"
                  aria-pressed={!gridView}
                  onClick={() => setGridView(false)}
                >
                  ☰
                </button>
              </div>
            </div>
          </div>

          {!visibleBlogs.length ? (
            <p className="blog-empty-state" role="status">
              No articles match those filters. Try another search or category.
            </p>
          ) : (
            <div id="article-grid" className="blog-feed">
              {featuredBlog && (
                <Link
                  className="blog-featured-card"
                  href={`/blog/${featuredBlog.slug}`}
                >
                  <div className="blog-featured-copy">
                    <span className="article-tag">
                      {featuredBlog.category?.name || "Featured insight"}
                    </span>
                    <h2>{featuredBlog.title}</h2>
                    <p>
                      {featuredBlog.excerpt ||
                        "Explore a fresh perspective and practical guidance for your financial journey."}
                    </p>
                    <span className="blog-card-byline">
                      {featuredBlog.author?.name || "Sundaram Mutual"} ·{" "}
                      {featuredBlog.readingTime || 5} min read
                    </span>
                    <span className="blog-card-action">
                      Read analysis <span aria-hidden="true"><ArrowIcon /></span>
                    </span>
                  </div>
                  <Image
                    src={imageUrl(featuredBlog, 0, STRAPI_PUBLIC_URL)}
                    alt=""
                    width={1200}
                    height={800}
                    unoptimized
                  />
                </Link>
              )}

              {remainingBlogs.length > 0 && (
                <div className={`blog-card-grid${gridView ? "" : " blog-list-view"}`}>
                  {remainingBlogs.map((blog, index) => (
                    <Link
                      className="blog-card"
                      href={`/blog/${blog.slug}`}
                      key={blog.documentId}
                    >
                      <div className="blog-card-image">
                        <Image
                          src={imageUrl(blog, index + 1, STRAPI_PUBLIC_URL)}
                          alt=""
                          width={900}
                          height={600}
                          unoptimized
                        />
                        <span className="article-tag">
                          {blog.category?.name || "Perspectives"}
                        </span>
                      </div>
                      <div className="blog-card-content">
                        <span className="blog-card-date">
                          {formattedDate(blog.publishedAt)} · {blog.readingTime || 5} min read
                        </span>
                        <h3>{blog.title}</h3>
                        <p>
                          {blog.excerpt ||
                            "Thoughtful perspectives and practical guidance for your financial decisions."}
                        </p>
                        <div className="blog-card-footer">
                          <span>{blog.author?.name || "Sundaram Mutual"}</span>
                          <span aria-hidden="true"><ArrowIcon /></span>
                        </div>
                      </div>
                    </Link>
                  ))}
                  <aside className="blog-quote-card">
                    <span className="eyebrow">A note on investing</span>
                    <blockquote>
                      “Financial freedom is a journey, not a destination.”
                    </blockquote>
                    <cite>Warren Buffett</cite>
                    <Link href="/#articles" className="text-link">
                      Explore more perspectives <span aria-hidden="true"><ArrowIcon /></span>
                    </Link>
                  </aside>
                </div>
              )}
            </div>
          )}
        </section>
      </div>

      <section className="blog-newsletter" aria-labelledby="newsletter-title">
        <span className="eyebrow">Weekly dispatch</span>
        <h2 id="newsletter-title">Get institutional perspectives before the market opens.</h2>
        <p>
          Explore fresh perspectives on investing, markets and personal finance.
        </p>
        <Link href="mailto:hello@sundarammutual.com" className="button button-orange">
          Get in touch <span aria-hidden="true"><ArrowIcon /></span>
        </Link>
      </section>
    </>
  );
}
