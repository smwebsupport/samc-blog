import type { Metadata } from "next";
import BlogListing from "@/components/BlogListing";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { getBlogs } from "@/lib/strapi";

export const metadata: Metadata = {
  title: "All Articles | Sundaram Mutual",
  description:
    "Explore investing insights, market perspectives and practical personal finance guides from Sundaram Mutual.",
};

export default async function BlogPage() {
  const result = await getBlogs();

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <BlogListing blogs={result.data || []} />
      </main>
      <SiteFooter />
    </>
  );
}
