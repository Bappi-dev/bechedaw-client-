import Link from "next/link";

type Category = {
  _id: string;
  name: string;
  description?: string;
};

async function getCategories(): Promise<Category[]> {
  "use cache";
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  try {
    const response = await fetch(`${apiUrl}/api/categories`);
    return response.ok ? response.json() : [];
  } catch {
    return [];
  }
}

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <section className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-3xl font-bold text-[#20352f]">Categories</h1>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link
              className="rounded-2xl border bg-white p-6 hover:border-teal-700"
              href={`/listings?category=${encodeURIComponent(category._id)}`}
              key={category._id}
            >
              <h2 className="font-bold text-[#20352f]">{category.name}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{category.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
