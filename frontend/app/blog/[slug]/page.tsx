import RichText from "@/components/RichText";
import { notFound } from "next/navigation";

const STRAPI_URL =
    process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";

async function getBlog(slug: string) {
    const response = await fetch(
        `${STRAPI_URL}/api/blogs?filters[slug][$eq]=${encodeURIComponent(
            slug
        )}&populate=*`,
        {
            cache: "no-store",
        }
    );

    if (!response.ok) {
        return null;
    }

    const result = await response.json();

    return result.data?.[0] || null;
}

export default async function BlogDetailPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;

    const blog = await getBlog(slug);
    // console.log("CONTENT:", blog?.content);
    // console.log("CONTENT TYPE:", typeof blog?.content);
    // console.log("IS ARRAY:", Array.isArray(blog?.content));

    if (!blog) {
        notFound();
    }
    return (
        <main className="mx-auto max-w-4xl px-6 py-12">
            <article>
                <p className="mb-3 text-sm text-gray-500">
                    {blog.category?.name}
                </p>
                {blog.featuredImage?.url && (
                    <img
                        src={`${STRAPI_URL}${blog.featuredImage.url}`}
                        alt={blog.title}
                        className="mb-8 h-auto w-full rounded-xl"
                    />
                )}
                <h1 className="mb-6 text-4xl font-bold">
                    {blog.title}
                </h1>

                <p className="mb-8 text-lg text-gray-600">
                    {blog.excerpt}
                </p>

                <div className="mb-8 text-sm text-gray-500">
                    By {blog.author?.name} · {blog.readingTime} min read
                </div>

                <div className="mt-10">
                    <RichText content={blog.content} />
                </div>
            </article>
        </main>
    );
}