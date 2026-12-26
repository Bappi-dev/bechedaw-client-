import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import CheckoutForm from "./CheckoutForm";

export const instant = false;

type Listing = {
  _id: string;
  title: string;
  price: number;
  images?: string[];
};

async function getListing(id: string): Promise<Listing | null> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  try {
    const response = await fetch(`${apiUrl}/api/listings/${encodeURIComponent(id)}`, { cache: "no-store" });
    return response.ok ? response.json() : null;
  } catch {
    return null;
  }
}

export default async function CheckoutPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const listing = await getListing(id);

  if (!listing) {
    return (
      <section className="bg-[#faf9f5] px-4 py-16 text-center sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-[#20352f]">This item is not available for checkout.</h1>
        <Link className="mt-5 inline-flex font-semibold text-teal-700" href="/listings">Browse listings</Link>
      </section>
    );
  }

  return (
    <section className="min-h-[70vh] bg-[#faf9f5] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Link className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-teal-700" href={`/listings/${listing._id}`}>
          <ArrowLeft className="size-4" /> Back to item
        </Link>
        <h1 className="mt-5 text-3xl font-bold tracking-tight text-[#20352f]">Checkout</h1>
        <p className="mt-2 text-sm text-slate-500">Almost there! Where should we send your order?</p>

        <div className="mt-8 grid items-start gap-7 md:grid-cols-[minmax(0,1.8fr)_minmax(290px,1fr)]">
          <CheckoutForm listingId={listing._id} />

          <aside className="rounded-2xl border border-[#e1e7df] bg-white p-5">
            <h2 className="font-semibold text-[#20352f]">Order summary</h2>
            <div className="relative mt-4 aspect-[4/3] overflow-hidden rounded-xl bg-[#e8eee8]">
              {listing.images?.[0] ? (
                <Image
                  alt={listing.title}
                  className="object-cover"
                  fill
                  src={listing.images[0]}
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 290px"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-slate-500">No image available</div>
              )}
            </div>
            <h3 className="mt-4 font-semibold text-[#20352f]">{listing.title}</h3>
            <div className="mt-4 flex items-center justify-between border-t border-[#e5e9e3] pt-4 text-sm">
              <span className="font-semibold text-[#20352f]">Total</span>
              <span className="font-bold text-teal-700">৳{Number(listing.price).toLocaleString("en-BD")}</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
