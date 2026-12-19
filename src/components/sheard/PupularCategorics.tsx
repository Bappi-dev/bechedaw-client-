import Link from "next/link"
import {
  ArrowUpRight,
  BookOpen,
  CarFront,
  House,
  Refrigerator,
  Shirt,
  Smartphone,
  type LucideIcon,
} from "lucide-react"

import {
  Card,
  CardContent,
  CardTitle,
} from "@/components/ui/card"

const categories: {
  name: string
  description: string
  slug: string
  icon: LucideIcon
  color: string
}[] = [
  {
    name: "Electronics",
    description: "Phones, laptops & more",
    slug: "electronics",
    icon: Smartphone,
    color: "bg-sky-100 text-sky-700",
  },
  {
    name: "Furniture",
    description: "Sofas, tables & decor",
    slug: "furniture",
    icon: House,
    color: "bg-amber-100 text-amber-700",
  },
  {
    name: "Vehicles",
    description: "Cars, bikes & parts",
    slug: "vehicles",
    icon: CarFront,
    color: "bg-violet-100 text-violet-700",
  },
  {
    name: "Books",
    description: "Stories worth sharing",
    slug: "books",
    icon: BookOpen,
    color: "bg-rose-100 text-rose-700",
  },
  {
    name: "Fashion",
    description: "Style for every day",
    slug: "fashion",
    icon: Shirt,
    color: "bg-pink-100 text-pink-700",
  },
  {
    name: "Home Appliances",
    description: "Make home life easier",
    slug: "home-appliances",
    icon: Refrigerator,
    color: "bg-teal-100 text-teal-700",
  },
]

function PupularCategorics() {
  return (
    <section
      aria-labelledby="popular-categories-heading"
      className="bg-[#faf9f5] px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
      id="popular-categories"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-end justify-between gap-4 sm:mb-10">
          <div>
            <p className="text-sm font-semibold tracking-wide text-teal-700">
              Find your next great find
            </p>
            <h2
              className="mt-2 text-3xl font-bold tracking-tight text-[#20352f] sm:text-4xl"
              id="popular-categories-heading"
            >
              Popular categories
            </h2>
          </div>
          <Link
            className="mb-1 inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-teal-700 transition-colors hover:text-teal-900 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700"
            href="/categories"
          >
            View all
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {categories.map(({ name, description, slug, icon: Icon, color }) => (
            <Link
              aria-label={`Browse ${name} listings`}
              className="group rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700"
              href={`/listings?category=${slug}`}
              key={slug}
            >
              <Card className="h-full min-h-44 gap-0 border-0 bg-white p-0 shadow-sm ring-1 ring-[#20352f]/8 transition-all duration-200 group-hover:-translate-y-1 group-hover:shadow-md group-hover:ring-teal-700/25 group-focus-visible:ring-2 group-focus-visible:ring-teal-700">
                <CardContent className="flex h-full flex-1 flex-col items-start p-4 sm:p-5">
                  <span
                    className={`flex size-11 items-center justify-center rounded-xl ${color}`}
                  >
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <CardTitle className="mt-5 text-base font-semibold text-[#20352f]">
                    {name}
                  </CardTitle>
                  <span className="mt-1 text-xs leading-5 text-muted-foreground">
                    {description}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="ml-auto mt-3 size-4 text-muted-foreground transition-colors group-hover:text-teal-700"
                  />
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PupularCategorics
