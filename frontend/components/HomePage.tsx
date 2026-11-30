"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import ArrowIcon from "@/components/ArrowIcon";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { STRAPI_PUBLIC_URL } from "@/lib/strapi";

type Blog = {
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

type HomePageProps = {
  blogs: Blog[];
  categories: string[];
};

const fallbackImages = [
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85",
];


const personas = [
  {
    title: "The Steady Compounder",
    description:
      "You prefer a measured approach, building wealth steadily over time.",
    icon: "up-right",
  },
  {
    title: "The Tactical Navigator",
    description:
      "You look for timely opportunities and adapt as markets evolve.",
    icon: "◉",
  },
  {
    title: "The Capital Preserver",
    description:
      "You value stability, thoughtful decisions, and protecting what you build.",
    icon: "▣",
  },
];

const demoVideoSource =
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";

const videos = [
  {
    title: "Understanding the moments that move markets",
    category: "Market insights",
    duration: "08:24",
    image:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1000&q=85",
    description: "Clear context for the questions investors are asking now.",
  },
  {
    title: "Making sense of long-term market trends",
    category: "Market outlook",
    duration: "06:12",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=500&q=80",
    description: "A closer look at the forces shaping long-term investing.",
  },
  {
    title: "Building a confident investing habit",
    category: "Personal finance",
    duration: "04:43",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=500&q=80",
    description: "Simple ways to make consistency part of your plan.",
  },
  {
    title: "Planning for the milestones ahead",
    category: "Planning",
    duration: "05:18",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=500&q=80",
    description: "Turn your future goals into practical next steps.",
  },
];

function getImageUrl(blog: Blog, index: number, strapiUrl: string) {
  const image = blog.featuredImage?.url;
  return image ? `${strapiUrl}${image}` : fallbackImages[index % fallbackImages.length];
}

function formatDate(date?: string | null) {
  if (!date) return "Latest insight";

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

export default function HomePage({ blogs, categories }: HomePageProps) {
const strapiUrl = STRAPI_PUBLIC_URL;
  const [activeCategory, setActiveCategory] = useState("All articles");
  const [activeStory, setActiveStory] = useState(0);
  const [activePersona, setActivePersona] = useState<number | null>(null);
  const [activeVideo, setActiveVideo] = useState<(typeof videos)[number] | null>(
    null,
  );
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    if (!activeVideo) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveVideo(null);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [activeVideo]);

  const playVideo = (video: (typeof videos)[number]) => {
    setVideoError(false);
    setActiveVideo(video);
  };

  const availableCategories = useMemo(
    () => [
      "All articles",
      ...new Set(categories.filter((category) => Boolean(category))),
    ],
    [categories],
  );

  const filteredBlogs = useMemo(
    () =>
      activeCategory === "All articles"
        ? blogs
        : blogs.filter(
            (blog) =>
              blog.category?.name?.toLowerCase() === activeCategory.toLowerCase(),
          ),
    [activeCategory, blogs],
  );

  const stories = filteredBlogs;
  const featuredStory = stories[activeStory % Math.max(stories.length, 1)];

  const changeStory = (direction: number) => {
    if (!stories.length) return;
    setActiveStory((current) => (current + direction + stories.length) % stories.length);
  };

  return (
    <>
      <SiteHeader variant="overlay" />

      <main id="main-content">
        <section className="hero">
          <div className="hero-image" />
          <div className="hero-content">
            <span className="eyebrow hero-eyebrow">Insights that matter</span>
            <h1>Ideas for a brighter financial tomorrow.</h1>
            <p>
              Explore expert insights, market perspectives and practical guides
              to help you make informed decisions.
            </p>
            <div className="hero-actions">
              <a className="button button-orange" href="#articles">
                Explore all articles <span aria-hidden="true"><ArrowIcon /></span>
              </a>
              <span className="hero-note">Your next read starts here</span>
            </div>
          </div>
          <div className="hero-caption">A clearer view of what comes next</div>
        </section>

        <section className="discovery section-wrap" id="categories">
          <div className="section-heading centered-heading">
            <span className="eyebrow">Find your perspective</span>
            <h2>Explore by category</h2>
            <p>Ideas and guidance for every step of your financial journey.</p>
          </div>

          <div className="category-pills" aria-label="Filter articles by category">
            {availableCategories.map((category) => (
              <button
                className={`category-pill${activeCategory === category ? " selected" : ""}`}
                key={category}
                onClick={() => {
                  setActiveCategory(category);
                  setActiveStory(0);
                }}
                type="button"
              >
                {category}
              </button>
            ))}
          </div>

          {featuredStory ? (
            <div className="story-carousel">
              <button
                className="carousel-arrow previous"
                onClick={() => changeStory(-1)}
                type="button"
                aria-label="Previous article"
              >
                <ArrowIcon direction="left" />
              </button>
              <div className="story-stack" aria-live="polite">
                {stories.length > 1 && (
                  <article className="stack-card stack-left">
                    <Image
                      src={getImageUrl(
                        stories[(activeStory + stories.length - 1) % stories.length],
                        activeStory + 1,
                        strapiUrl,
                      )}
                      alt=""
                      width={1000}
                      height={600}
                      unoptimized
                    />
                    <div>
                      <span className="eyebrow">
                        {stories[(activeStory + stories.length - 1) % stories.length]
                          .category?.name || "Investing"}
                      </span>
                      <h3>
                        {
                          stories[(activeStory + stories.length - 1) % stories.length]
                            .title
                        }
                      </h3>
                    </div>
                  </article>
                )}
                <Link
                  className="stack-card stack-featured"
                  href={`/blog/${featuredStory.slug}`}
                >
                  <Image
                    src={getImageUrl(featuredStory, activeStory, strapiUrl)}
                    alt={featuredStory.title}
                    width={1000}
                    height={600}
                    unoptimized
                  />
                  <div className="stack-featured-copy">
                    <span className="eyebrow">
                      {featuredStory.category?.name || "Featured insight"}
                    </span>
                    <h3>{featuredStory.title}</h3>
                    <p>
                      {featuredStory.excerpt ||
                        "Fresh perspectives and practical ideas to help you make confident financial decisions."}
                    </p>
                    <span className="card-link">
                      Read the story <span aria-hidden="true"><ArrowIcon direction="up-right" /></span>
                    </span>
                  </div>
                </Link>
                {stories.length > 2 && (
                  <article className="stack-card stack-right">
                    <Image
                      src={getImageUrl(
                        stories[(activeStory + 1) % stories.length],
                        activeStory + 1,
                        strapiUrl,
                      )}
                      alt=""
                      width={1000}
                      height={600}
                      unoptimized
                    />
                    <div>
                      <span className="eyebrow">
                        {stories[(activeStory + 1) % stories.length].category
                          ?.name || "Markets"}
                      </span>
                      <h3>{stories[(activeStory + 1) % stories.length].title}</h3>
                    </div>
                  </article>
                )}
              </div>
              <button
                className="carousel-arrow next"
                onClick={() => changeStory(1)}
                type="button"
                aria-label="Next article"
              >
                <ArrowIcon />
              </button>
              <div className="carousel-dots" aria-label="Choose featured article">
                {stories.slice(0, 5).map((story, index) => (
                  <button
                    aria-label={`Show article ${index + 1}: ${story.title}`}
                    aria-current={activeStory === index ? "true" : undefined}
                    className={activeStory === index ? "active" : ""}
                    key={story.documentId}
                    onClick={() => setActiveStory(index)}
                    type="button"
                  />
                ))}
              </div>
            </div>
          ) : (
            <p className="empty-state">
              No articles have been published yet. Check back soon for new
              insights.
            </p>
          )}
        </section>

        <section className="articles-section section-wrap" id="articles">
          <div className="section-title-row">
            <div>
              <span className="eyebrow">Fresh from our editors</span>
              <h2>Recent articles</h2>
            </div>
            <Link className="text-link" href="/blog">
              View All <span aria-hidden="true"><ArrowIcon /></span>
            </Link>
          </div>
          {filteredBlogs.length ? (
            <div className="article-list">
              {filteredBlogs.slice(0, 4).map((blog, index) => (
                <Link
                  className="article-row"
                  href={`/blog/${blog.slug}`}
                  key={blog.documentId}
                >
                  <Image
                    className="article-thumbnail"
                    src={getImageUrl(blog, index, strapiUrl)}
                    alt=""
                    width={1000}
                    height={600}
                    unoptimized
                  />
                  <div className="article-copy">
                    <div className="article-meta">
                      <span>{blog.category?.name || "Perspectives"}</span>
                      <span>{blog.readingTime || 5} min read</span>
                    </div>
                    <h3>{blog.title}</h3>
                    <p>
                      {blog.excerpt ||
                        "Thoughtful perspectives and practical guidance to help you make informed financial decisions."}
                    </p>
                    <div className="article-byline">
                      <span>{blog.author?.name || "Sundaram Mutual"}</span>
                      <span>{formatDate(blog.publishedAt)}</span>
                    </div>
                  </div>
                  <span className="article-arrow"><ArrowIcon direction="up-right" /></span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="empty-state">There are no articles in this category yet.</p>
          )}
        </section>

        <section className="quiz-section section-wrap" id="discovery-tool">
          <div className="quiz-card">
            <div className="quiz-topline">
              <span className="eyebrow">Your money, your way</span>
              <span className="quiz-status">
                <span /> Interactive discovery guide
              </span>
            </div>
            <div className="quiz-intro">
              <div>
                <h2>Find your next insight in 60 seconds</h2>
                <p>
                  A quick guide to the perspectives and strategies that could
                  suit your financial outlook.
                </p>
              </div>
              <span className="quiz-step">Step 1 of 1</span>
            </div>
            <div className="quiz-progress">
              <span />
            </div>
            <div className="quiz-question">
              <span className="eyebrow">Choose the outlook that feels like you</span>
              <h3>How do you approach investing?</h3>
            </div>
            <div className="persona-grid">
              {personas.map((persona, index) => (
                <button
                  aria-pressed={activePersona === index}
                  className={`persona-card${activePersona === index ? " persona-selected" : ""}`}
                  key={persona.title}
                  onClick={() => setActivePersona(index)}
                  type="button"
                >
                  <span className="persona-icon">
                    {persona.icon === "up-right" ? (
                      <ArrowIcon direction="up-right" />
                    ) : (
                      persona.icon
                    )}
                  </span>
                  <strong>{persona.title}</strong>
                  <span className="persona-description">{persona.description}</span>
                  <span className="persona-action">
                    {activePersona === index ? "Selected" : "Choose this outlook"}
                    <span aria-hidden="true"><ArrowIcon /></span>
                  </span>
                </button>
              ))}
            </div>
            {activePersona !== null && (
              <p className="persona-feedback" role="status">
                {personas[activePersona].title} — explore related ideas in our
                latest articles above.
              </p>
            )}
          </div>
        </section>

        <section className="media-section section-wrap" id="videos">
          <div className="section-title-row compact-title-row">
            <div>
              <span className="eyebrow">Watch &amp; learn</span>
              <h2>Ideas worth your time</h2>
            </div>
            <span className="muted-label">Perspectives in motion</span>
          </div>
          <div className="media-grid">
            <article className="video-feature">
              <button
                aria-label={`Play video: ${videos[0].title}`}
                className="video-image"
                onClick={() => playVideo(videos[0])}
                style={{
                  backgroundImage: `linear-gradient(0deg, rgb(10 24 39 / 35%), transparent 55%), url("${videos[0].image}")`,
                }}
                type="button"
              >
                <span className="video-label">{videos[0].category}</span>
                <span className="play-button" aria-hidden="true">▶</span>
                <span className="video-duration">{videos[0].duration}</span>
              </button>
              <div className="video-copy">
                <span className="eyebrow">The big picture</span>
                <h3>{videos[0].title}</h3>
                <p>{videos[0].description}</p>
                <a href="#articles" className="text-link">
                  Explore market articles <span aria-hidden="true"><ArrowIcon /></span>
                </a>
              </div>
            </article>
            <div className="trending-list">
              <span className="eyebrow">Trending perspectives</span>
              {videos.slice(1).map((video, index) => (
                <button
                  aria-label={`Play video: ${video.title}`}
                  className="trending-item"
                  key={video.title}
                  onClick={() => playVideo(video)}
                  type="button"
                >
                  <span className="trending-number">0{index + 1}</span>
                  <span
                    className={`trending-image trending-image-${index + 1}`}
                    style={{ backgroundImage: `url("${video.image}")` }}
                    aria-hidden="true"
                  />
                  <span className="trending-copy">
                    <strong>{video.title}</strong>
                    <small>{video.duration} · Play video</small>
                  </span>
                  <span className="trending-arrow" aria-hidden="true">▶</span>
                </button>
              ))}
            </div>
          </div>
        </section>
        {activeVideo && (
          <div
            className="video-modal-backdrop"
            onClick={() => setActiveVideo(null)}
          >
            <section
              aria-labelledby="video-modal-title"
              aria-modal="true"
              className="video-modal"
              onClick={(event) => event.stopPropagation()}
              role="dialog"
            >
              <div className="video-modal-heading">
                <h2 id="video-modal-title">{activeVideo.title}</h2>
                <button
                  aria-label="Close video"
                  className="video-modal-close"
                  onClick={() => setActiveVideo(null)}
                  type="button"
                >
                  ×
                </button>
              </div>
              {videoError ? (
                <p className="video-error" role="status">
                  This demo video could not be loaded. Please try again later.
                </p>
              ) : (
                <video
                  autoPlay
                  className="video-player"
                  controls
                  onError={() => setVideoError(true)}
                  playsInline
                  src={demoVideoSource}
                >
                  Your browser does not support HTML video.
                </video>
              )}
            </section>
          </div>
        )}

        <section className="tools-section section-wrap" id="tools">
          <div className="section-title-row compact-title-row">
            <div>
              <span className="eyebrow">Make your next move</span>
              <h2>Essential financial tools</h2>
            </div>
            <span className="muted-label">Practical planning, made clearer</span>
          </div>
          <div className="tools-grid">
            {[
              {
                category: "Calculator",
                title: "SIP growth calculator",
                copy: "Explore how regular investing could grow over time.",
              },
              {
                category: "Planning",
                title: "Retirement corpus planner",
                copy: "Start thinking about the future you want to build.",
              },
              {
                category: "Understand risk",
                title: "Risk tolerance guide",
                copy: "Discover the investing approach that feels right for you.",
              },
            ].map((tool) => (
              <a className="tool-card" href="#discovery-tool" key={tool.title}>
                <span className="eyebrow">{tool.category}</span>
                <h3>{tool.title}</h3>
                <p>{tool.copy}</p>
                <span className="text-link">
                  Explore the guide <span aria-hidden="true"><ArrowIcon /></span>
                </span>
              </a>
            ))}
          </div>
        </section>

        <section className="closing-section section-wrap">
          <div className="learn-card">
            <div>
              <span className="eyebrow">A little knowledge goes a long way</span>
              <h2>Learn. Invest. Grow.</h2>
              <p>
                Explore expert-led ideas on investing, personal finance and
                everything in between.
              </p>
              <Link className="button button-light mt-4" href="/blog">
                Browse all articles <span aria-hidden="true"><ArrowIcon /></span>
              </Link>
            </div>
            <ul>
              <li>Expert insights</li>
              <li>Practical guidance</li>
              <li>Fresh perspectives</li>
            </ul>
          </div>
          <div className="newsletter-card">
            <span className="eyebrow">A brighter inbox</span>
            <h3>Stay in the know.</h3>
            <p>Thoughtful ideas and fresh perspectives, delivered occasionally.</p>
            <a className="button button-orange" href="mailto:hello@sundarammutual.com">
              Get in touch <span aria-hidden="true"><ArrowIcon /></span>
            </a>
          </div>
        </section>

        <section className="quote-section section-wrap">
          <div className="quote-copy">
            <span className="quote-mark" aria-hidden="true">“</span>
            <blockquote>
              The best investment you can make is in your own financial
              knowledge.
            </blockquote>
            <span className="quote-attribution">A thought to grow with</span>
          </div>
          <div className="quote-image" role="img" aria-label="Sunlight over a mountain lake" />
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
