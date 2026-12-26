import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const instant = false;

async function getListing(id: string) {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  try {
    const response = await fetch(`${apiUrl}/api/listings/${encodeURIComponent(id)}`, { cache: "no-store" });
    return response.ok ? response.json() : null;
  } catch {
    return null;
  }
}

export default async function ListingDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const listing = await getListing(id);
  if (!listing) return <section className="p-10 text-center"><h1 className="text-2xl font-bold">Listing not found</h1><Link className="mt-4 inline-flex text-teal-700" href="/listings">Browse listings</Link></section>;
  return (
    <section className="bg-[#faf9f5] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <Link className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700" href="/listings"><ArrowLeft className="size-4" /> Back to listings</Link>
        <div className="mt-6 grid gap-8 rounded-3xl border bg-white p-5 md:grid-cols-2 md:p-8">
          <div className="relative min-h-96 overflow-hidden rounded-2xl bg-[#e2eee8]">
            {listing.images?.[0] ? <Image className="object-cover" src={listing.images[0]} alt={listing.title} fill unoptimized sizes="(max-width: 768px) 100vw, 50vw" /> : <div className="flex h-96 items-center justify-center">No image</div>}
          </div>
          <div>
            <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800">{listing.condition}</span>
            <h1 className="mt-4 text-3xl font-bold text-[#20352f]">{listing.title}</h1>
            <p className="mt-4 text-2xl font-bold text-teal-700">BDT {Number(listing.price).toLocaleString()}</p>
            <p className="mt-2 text-sm text-muted-foreground">{listing.location}</p>
            <p className="mt-6 leading-7 text-slate-600">{listing.description}</p>
            {listing.status === "sold" ? (
              <p className="mt-8 rounded-lg bg-slate-100 px-4 py-3 text-center font-semibold text-slate-600">This item has been sold.</p>
            ) : (
              <Link className="mt-8 flex h-12 w-full items-center justify-center rounded-lg bg-teal-700 font-bold text-white transition hover:bg-teal-800" href={`/checkout/${listing._id}`}>
                Buy now
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
