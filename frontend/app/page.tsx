import HomePage from "@/components/HomePage";
import { getBlogs, getCategories } from "@/lib/strapi";

export default async function Home() {
  const [blogsResult, categoriesResult] = await Promise.all([
    getBlogs(),
    getCategories(),
  ]);

  return (
    <HomePage
      blogs={blogsResult.data}
      categories={categoriesResult.data.map((category) => category.name)}
    />
  );
}
