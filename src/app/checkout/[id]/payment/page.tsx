import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import PaymentSimulator from "./PaymentSimulator";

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

type PaymentSearchParams = {
  orderId?: string | string[];
  status?: string | string[];
};

const callbackStatuses = ["success", "failed", "cancelled", "verification-failed"] as const;

export default async function PaymentPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<PaymentSearchParams>;
}) {
  const { id } = await params;
  const query = await searchParams;
  const orderId = typeof query.orderId === "string" ? query.orderId : "";
  const statusValue = typeof query.status === "string" ? query.status : "";
  const callbackStatus = callbackStatuses.find((status) => status === statusValue);
  const liveMode = process.env.SSLCOMMERZ_IS_LIVE === "true";
  if (!orderId) redirect(`/checkout/${encodeURIComponent(id)}`);
  const listing = await getListing(id);

  if (!listing) {
    return (
      <section className="bg-[#faf9f5] px-4 py-16 text-center sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-[#20352f]">This item is not available for payment.</h1>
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
        <h1 className="mt-5 text-3xl font-bold tracking-tight text-[#20352f]">
          {liveMode ? "Secure payment" : "Demo payment gateway"}
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          {liveMode
            ? "Payments are processed securely by SSLCommerz."
            : "Sandbox test mode. No real payment will be taken."}
        </p>

        <div className="mt-8 grid items-stretch gap-7 md:grid-cols-[minmax(0,1.8fr)_minmax(290px,1fr)]">
          <PaymentSimulator orderId={orderId} callbackStatus={callbackStatus} liveMode={liveMode} />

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
