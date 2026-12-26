import Link from "next/link";
export default function SellPage() {
  return <section className="px-4 py-16 sm:px-6 lg:px-8"><div className="mx-auto max-w-3xl text-center"><h1 className="text-4xl font-bold text-[#20352f]">Sell with confidence</h1><p className="mt-4 text-slate-600">Create a seller account or apply to become a seller. Admin approval is required before listings go live.</p><Link className="mt-7 inline-flex h-12 items-center rounded-lg bg-teal-700 px-6 font-bold text-white" href="/sign-up">Get started</Link></div></section>;
}
