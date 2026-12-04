// ✅ Added this missing type definition
type CategoryResponse = {
  data: { name: string }[];
};

export const STRAPI_PUBLIC_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "http://smonstod0593:8077/blog";
export const STRAPI_SERVER_URL = process.env.STRAPI_INTERNAL_URL || "http://127.0.0.1:1337";

export async function getBlogs() {
  // ✅ Strapi 5 Populate Syntax
  const url = `${STRAPI_SERVER_URL}/api/blogs?populate[0]=featuredImage&populate[1]=category&populate[2]=author&populate[3]=faqs`;
  
  const response = await fetch(url, { cache: "no-store" });

  if (!response.ok) {
    const errorText = await response.text();
    console.error(`STRAPI ERROR (${response.status}):`, errorText);
    throw new Error(`Failed to fetch blogs: ${response.status}`);
  }

  return response.json();
}

export async function getCategories(): Promise<CategoryResponse> {
  const response = await fetch(`${STRAPI_SERVER_URL}/api/collection-types`, {
    cache: "no-store",
  });

  if (!response.ok) {
    const message =
      response.status === 403
        ? "Failed to fetch categories (403 Forbidden). Enable the collection-type find permission for the Public role in Strapi."
        : `Failed to fetch categories (${response.status} ${response.statusText})`;
    throw new Error(message);
  }

  return response.json() as Promise<CategoryResponse>;
}