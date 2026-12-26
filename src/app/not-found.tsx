import Link from "next/link";
export default function NotFound() {
  return <section className="flex min-h-[60vh] items-center justify-center px-4 text-center"><div><p className="text-6xl font-black text-teal-700">404</p><h1 className="mt-4 text-2xl font-bold text-[#20352f]">Page not found</h1><Link className="mt-6 inline-flex h-11 items-center rounded-lg bg-teal-700 px-5 font-bold text-white" href="/">Return home</Link></div></section>;
}
