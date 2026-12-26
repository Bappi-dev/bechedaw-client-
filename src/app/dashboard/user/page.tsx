import Link from "next/link";

export default function UserDashboard() {
  return <Dashboard title="Buyer Dashboard" links={[["My Orders","/dashboard/user/orders"],["My Reviews","/dashboard/user/reviews"],["Become a Seller","/dashboard/user/become-seller"],["Profile","/dashboard/user/profile"]]} />;
}

function Dashboard({ title, links }: { title: string; links: string[][] }) {
  return <section className="min-h-[65vh] bg-[#faf9f5] px-4 py-10 sm:px-6 lg:px-8"><div className="mx-auto max-w-7xl"><h1 className="text-3xl font-bold text-[#20352f]">{title}</h1><div className="mt-7 grid gap-4 md:grid-cols-[220px_1fr]"><aside className="rounded-2xl border bg-white p-3">{links.map(([label,href]) => <Link className="block rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-[#e2eee8]" href={href} key={href}>{label}</Link>)}</aside><main className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{["Total orders","Amount spent","Wishlist","Recent reviews"].map((label,index)=><div className="rounded-2xl border bg-white p-5" key={label}><p className="text-sm text-muted-foreground">{label}</p><p className="mt-2 text-3xl font-bold text-teal-800">{index===1?"৳0":"0"}</p></div>)}</main></div></div></section>;
}
