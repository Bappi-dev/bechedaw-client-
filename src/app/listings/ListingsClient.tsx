"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Heart, MapPin, Search } from "lucide-react";

type Listing = {
  _id: string;
  title: string;
  description: string;
  price: number;
  condition: string;
  location: string;
  categoryId: string;
  images?: string[];
};

type ListingResponse = {
  items: Listing[];
  total: number;
  page: number;
  pages: number;
};

type Category = {
  _id: string;
  name: string;
};

type Filters = {
  search: string;
  category: string;
  condition: string;
  location: string;
  minPrice: string;
  maxPrice: string;
  sort: string;
};

const emptyFilters: Filters = {
  search: "",
  category: "",
  condition: "",
  location: "",
  minPrice: "",
  maxPrice: "",
  sort: "newest",
};

function getInitialFilters(queryString: string): Filters {
  const params = new URLSearchParams(queryString);
  const filters = { ...emptyFilters };
  for (const key of Object.keys(filters) as Array<keyof Filters>) {
    const value = params.get(key);
    if (value !== null) filters[key] = value;
  }
  return filters;
}

export default function ListingsClient({ queryString }: { queryString: string }) {
  const [listings, setListings] = useState<Listing[]>([]);
  const [total, setTotal] = useState(0);
  const [pageCount, setPageCount] = useState(1);
  const [currentPage, setCurrentPage] = useState(() => {
    const page = Number(new URLSearchParams(queryString).get("page"));
    return Number.isInteger(page) && page > 0 ? page : 1;
  });
  const [categories, setCategories] = useState<Category[]>([]);
  const [filters, setFilters] = useState<Filters>(() => getInitialFilters(queryString));
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const query = new URLSearchParams(queryString);
    query.set("limit", "3");

    async function loadListings() {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
      try {
        const [listingsResponse, categoriesResponse] = await Promise.all([
          fetch(`${apiUrl}/api/listings?${query}`),
          fetch(`${apiUrl}/api/categories`),
        ]);
        if (!listingsResponse.ok || !categoriesResponse.ok) {
          throw new Error("The server could not load listings. Please try again.");
        }

        const [listingData, categoryData] = await Promise.all([
          listingsResponse.json() as Promise<ListingResponse>,
          categoriesResponse.json() as Promise<Category[]>,
        ]);
        if (
          !Array.isArray(listingData.items) ||
          typeof listingData.total !== "number" ||
          !Number.isInteger(listingData.page) ||
          !Number.isInteger(listingData.pages) ||
          !Array.isArray(categoryData)
        ) {
          throw new Error("The server returned invalid listing data.");
        }

        if (active) {
          setListings(listingData.items);
          setTotal(listingData.total);
          setCurrentPage(listingData.page);
          setPageCount(listingData.pages);
          setCategories(categoryData);
          setError("");
        }
      } catch (cause) {
        if (active) {
          setError(cause instanceof Error ? cause.message : "Unable to load listings.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadListings();
    return () => {
      active = false;
    };
  }, [queryString]);

  const categoryNames = new Map(categories.map((category) => [category._id, category.name]));
  const updateFilter = (key: keyof Filters, value: string) => {
    setFilters((current) => ({ ...current, [key]: value }));
  };
  const pageHref = (page: number) => {
    const params = new URLSearchParams(queryString);
    if (page === 1) params.delete("page");
    else params.set("page", String(page));
    const query = params.toString();
    return query ? `/listings?${query}` : "/listings";
  };

  return (
    <section className="min-h-[70vh] bg-[#faf9f5] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-3xl font-bold tracking-tight text-[#20352f]">Browse listings</h1>
        <p className="mt-2 text-sm text-slate-500">Find your next favorite, already loved and ready for more.</p>

        <form action="/listings" method="get" className="mt-8 grid items-start gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
          <aside className="rounded-2xl border border-[#e1e7df] bg-white p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-[#20352f]">Filters</h2>
              <Link className="text-xs font-semibold text-teal-700 hover:text-teal-900" href="/listings">Clear all</Link>
            </div>

            <div className="mt-5 space-y-4">
              <label className="block text-sm font-medium text-[#20352f]">
                Search
                <span className="relative mt-2 block">
                  <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                  <input
                    className="h-11 w-full rounded-xl border border-[#dfe5dc] bg-white pl-9 pr-3 text-sm font-normal outline-none transition focus:border-teal-700"
                    name="search"
                    value={filters.search}
                    onChange={(event) => updateFilter("search", event.target.value)}
                    placeholder="What are you looking for?"
                  />
                </span>
              </label>

              <label className="block text-sm font-medium text-[#20352f]">
                Category
                <select className="mt-2 h-11 w-full rounded-xl border border-[#dfe5dc] bg-white px-3 text-sm font-normal outline-none focus:border-teal-700" name="category" value={filters.category} onChange={(event) => updateFilter("category", event.target.value)}>
                  <option value="">All categories</option>
                  {categories.map((category) => <option key={category._id} value={category._id}>{category.name}</option>)}
                </select>
              </label>

              <label className="block text-sm font-medium text-[#20352f]">
                Condition
                <select className="mt-2 h-11 w-full rounded-xl border border-[#dfe5dc] bg-white px-3 text-sm font-normal outline-none focus:border-teal-700" name="condition" value={filters.condition} onChange={(event) => updateFilter("condition", event.target.value)}>
                  <option value="">Any condition</option>
                  <option value="New">New</option>
                  <option value="Used">Used</option>
                  <option value="Refurbished">Refurbished</option>
                </select>
              </label>

              <label className="block text-sm font-medium text-[#20352f]">
                Location
                <input
                  className="mt-2 h-11 w-full rounded-xl border border-[#dfe5dc] bg-white px-3 text-sm font-normal outline-none transition placeholder:text-slate-400 focus:border-teal-700"
                  name="location"
                  value={filters.location}
                  onChange={(event) => updateFilter("location", event.target.value)}
                  placeholder="All locations"
                />
              </label>

              <fieldset>
                <legend className="text-sm font-medium text-[#20352f]">Price range (৳)</legend>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <input className="h-11 min-w-0 rounded-xl border border-[#dfe5dc] px-3 text-sm outline-none focus:border-teal-700" type="number" min="0" name="minPrice" value={filters.minPrice} onChange={(event) => updateFilter("minPrice", event.target.value)} placeholder="Min" aria-label="Minimum price" />
                  <input className="h-11 min-w-0 rounded-xl border border-[#dfe5dc] px-3 text-sm outline-none focus:border-teal-700" type="number" min="0" name="maxPrice" value={filters.maxPrice} onChange={(event) => updateFilter("maxPrice", event.target.value)} placeholder="Max" aria-label="Maximum price" />
                </div>
              </fieldset>

              <button className="h-11 w-full rounded-xl bg-teal-700 text-sm font-semibold text-white transition hover:bg-teal-800" type="submit">Apply filters</button>
            </div>
          </aside>

          <div className="min-w-0">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-slate-500"><span className="font-medium text-[#20352f]">{total}</span> listings found</p>
              <label className="sr-only" htmlFor="listing-sort">Sort listings</label>
              <select id="listing-sort" className="h-11 min-w-48 rounded-xl border border-[#dfe5dc] bg-white px-4 text-sm text-[#20352f] outline-none focus:border-teal-700" name="sort" value={filters.sort} onChange={(event) => updateFilter("sort", event.target.value)}>
                <option value="newest">Newest first</option>
                <option value="price-low">Price: Low to high</option>
                <option value="price-high">Price: High to low</option>
                <option value="popular">Most popular</option>
              </select>
            </div>

            {error ? (
              <div className="rounded-2xl border border-red-200 bg-white px-6 py-12 text-center text-sm text-red-700" role="alert">{error}</div>
            ) : loading ? (
              <div className="rounded-2xl border border-[#e1e7df] bg-white px-6 py-12 text-center text-sm text-slate-500" role="status">Loading listings…</div>
            ) : listings.length ? (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {listings.map((listing) => (
                  <article className="overflow-hidden rounded-[20px] border border-[#e1e7df] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md" key={listing._id}>
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#e8eee8]">
                      {listing.images?.[0] ? (
                        <Image className="object-cover transition duration-300 hover:scale-[1.03]" src={listing.images[0]} alt={listing.title} fill unoptimized sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw" />
                      ) : (
                        <div className="flex h-full items-center justify-center text-sm text-slate-500">No image available</div>
                      )}
                      <span className="absolute left-3 top-3 rounded-lg bg-white/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-teal-800 shadow-sm">{listing.condition}</span>
                      <span aria-hidden="true" className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-white text-[#20352f] shadow-sm">
                        <Heart className="size-[18px]" />
                      </span>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between gap-3">
                        <span className="truncate text-[11px] font-bold uppercase tracking-wide text-teal-800">{categoryNames.get(listing.categoryId) || "Marketplace"}</span>
                        <span className="flex shrink-0 items-center gap-1 text-xs text-slate-500"><MapPin className="size-3.5" />{listing.location}</span>
                      </div>
                      <h2 className="mt-2 truncate font-bold text-[#20352f]">{listing.title}</h2>
                      <p className="mt-1.5 line-clamp-2 min-h-10 text-[13px] leading-5 text-slate-500">{listing.description}</p>
                      <div className="mt-4 flex items-center justify-between border-t border-[#e5e9e3] pt-3">
                        <span className="font-bold text-teal-700">৳{Number(listing.price).toLocaleString("en-BD")}</span>
                        <Link className="inline-flex items-center gap-1.5 text-xs font-bold text-[#20352f] hover:text-teal-700" href={`/listings/${listing._id}`}>
                          View details <ArrowRight className="size-4" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-[#d5ddd4] bg-white px-6 py-16 text-center">
                <h2 className="font-semibold text-[#20352f]">No listings found</h2>
                <p className="mt-2 text-sm text-slate-500">Try changing your filters to find more items.</p>
              </div>
            )}

            {!error && pageCount > 1 ? (
              <nav aria-label="Listing pages" className="mt-7 flex items-center justify-between border-t border-[#e1e7df] pt-5">
                {currentPage > 1 ? (
                  <Link className="rounded-lg border border-[#dfe5dc] bg-white px-4 py-2 text-sm font-semibold text-[#20352f] hover:border-teal-700" href={pageHref(currentPage - 1)}>
                    Previous
                  </Link>
                ) : <span />}
                <span aria-current="page" className="text-sm text-slate-600">Page {currentPage} of {pageCount}</span>
                {currentPage < pageCount ? (
                  <Link className="rounded-lg border border-[#dfe5dc] bg-white px-4 py-2 text-sm font-semibold text-[#20352f] hover:border-teal-700" href={pageHref(currentPage + 1)}>
                    Next
                  </Link>
                ) : <span />}
              </nav>
            ) : null}
          </div>
        </form>
      </div>
    </section>
  );
}
