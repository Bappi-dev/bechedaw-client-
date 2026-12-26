import Link from "next/link";
export default function UnauthorizedPage() {
  return <section className="flex min-h-[60vh] items-center justify-center px-4 text-center"><div><h1 className="text-3xl font-bold text-[#20352f]">Unauthorized access</h1><p className="mt-3 text-muted-foreground">Your account does not have permission to view this page.</p><Link className="mt-6 inline-flex h-11 items-center rounded-lg bg-teal-700 px-5 font-bold text-white" href="/">Return home</Link></div></section>;
}
