export const STRAPI_PUBLIC_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL ||
  (process.env.NODE_ENV === "development" ? "http://localhost:1337" : "");

export const STRAPI_SERVER_URL =
  process.env.STRAPI_INTERNAL_URL ||
  STRAPI_PUBLIC_URL ||
  "http://localhost:1337";

type CategoryResponse = {
  data: { name: string }[];
};

export async function getBlogs() {
  const response = await fetch(
    `${STRAPI_SERVER_URL}/api/blogs?populate=*`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch blogs");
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