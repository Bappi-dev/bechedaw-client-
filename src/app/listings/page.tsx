import ListingsClient from "./ListingsClient";

export const instant = false;

type SearchParams = Record<string, string | string[] | undefined>;

const filterKeys = ["search", "category", "minPrice", "maxPrice", "condition", "location", "sort", "page"];

export default async function ListingsPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const query = new URLSearchParams();
  for (const key of filterKeys) {
    const value = params[key];
    if (typeof value === "string" && value) query.set(key, value);
  }
  return <ListingsClient key={query.toString()} queryString={query.toString()} />;
}
