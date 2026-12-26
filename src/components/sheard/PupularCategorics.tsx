"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Laptop,
  Armchair,
  Car,
  BookOpen,
  Shirt,
  WashingMachine,
} from "lucide-react";

type Category = { _id: string; name: string; description?: string };

const fallbackCategories = [
  {
    _id: "electronics",
    name: "Electronics",
    description: "Phones, laptops and gadgets",
  },
  {
    _id: "furniture",
    name: "Furniture",
    description: "Tables, chairs and sofas",
  },
  {
    _id: "vehicles",
    name: "Vehicles",
    description: "Cars, bikes and scooters",
  },
  {
    _id: "books",
    name: "Books",
    description: "Study, fiction and collections",
  },
  { _id: "fashion", name: "Fashion", description: "Clothing and accessories" },
  {
    _id: "home-appliances",
    name: "Home Appliances",
    description: "Everyday household essentials",
  },
];

const icons = [Laptop, Armchair, Car, BookOpen, Shirt, WashingMachine];

export default function PupularCategorics() {
  const [categories, setCategories] = useState<Category[]>(fallbackCategories);

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
    fetch(`${apiUrl}/api/categories`)
      .then((response) => (response.ok ? response.json() : fallbackCategories))
      .then((data) =>
        setCategories(
          Array.isArray(data) && data.length ? data : fallbackCategories,
        ),
      )
      .catch(() => setCategories(fallbackCategories));
  }, []);

  return (
    <section className="bg-[#faf9f5] px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-teal-700">
              Browse by category
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#20352f]">
              Popular Categories
            </h2>
          </div>
          <Link
            className="flex shrink-0 items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-900"
            href="/categories"
          >
            View all categories <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {categories.slice(0, 6).map((category, index) => {
            const Icon = icons[index % icons.length];
            return (
              <Link
                className="group flex min-h-44 flex-col items-center justify-center rounded-2xl border border-[#20352f]/8 bg-white p-5 text-center shadow-sm transition hover:-translate-y-1 hover:border-teal-700/30 hover:shadow-md"
                href={`/listings?category=${encodeURIComponent(category._id)}`}
                key={category._id}
              >
                <span className="flex size-12 items-center justify-center rounded-full bg-[#e2eee8] text-teal-800 transition group-hover:bg-teal-700 group-hover:text-white">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-4 text-sm font-bold text-[#20352f]">
                  {category.name}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-5 text-muted-foreground">
                  {category.description}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
