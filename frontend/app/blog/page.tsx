import Link from "next/link";
import { getBlogs } from "@/lib/strapi";

export default async function BlogPage() {
  const result = await getBlogs();
  const blogs = result.data;

const STRAPI_URL =
    process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="mb-8 text-4xl font-bold">Blog</h1>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {blogs.map((blog: any) => (
          <Link
            key={blog.documentId}
            href={`/blog/${blog.slug}`}
            className="block"
          >
            <article className="rounded-xl border p-6 shadow-sm transition hover:shadow-md">
                 {blog.featuredImage?.url && (
                    <img
                        src={`${STRAPI_URL}${blog.featuredImage.url}`}
                        alt={blog.title}
                        className="mb-8 h-auto w-full rounded-xl"
                    />
                )}
              <h2 className="mb-3 text-2xl font-semibold">
                {blog.title}
              </h2>

              <p className="mb-4 text-gray-600">
                {blog.excerpt}
              </p>

              <p className="text-sm text-gray-500">
                {blog.readingTime} min read
              </p>
            </article>
          </Link>
        ))}
      </div>
    </main>
  );
}