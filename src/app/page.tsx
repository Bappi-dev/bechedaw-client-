import HeroSection from "@/components/sheard/HeroSection";
import PupularCategorics from "@/components/sheard/PupularCategorics";
import MarketplaceAssistant from "@/components/sheard/MarketplaceAssistant";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Search, CreditCard, MessageSquare } from "lucide-react";

export default function Home() {
  return (
    <div>
        <HeroSection/>
        <PupularCategorics />
        <MarketplaceAssistant />
        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <p className="text-sm font-semibold text-teal-700">Simple and secure</p>
              <h2 className="mt-2 text-3xl font-bold text-[#20352f]">How Bechedaw works</h2>
            </div>
            <div className="mt-9 grid gap-4 md:grid-cols-4">
              {[
                [BadgeCheck, "Create your account", "Join as a buyer or seller."],
                [Search, "List or browse", "Find approved local pre-loved goods."],
                [CreditCard, "Complete payment", "Pay through a secure payment flow."],
                [MessageSquare, "Receive and review", "Confirm delivery and share a review."],
              ].map(([Icon, title, text]) => {
                const StepIcon = Icon as typeof BadgeCheck;
                return (
                  <div className="rounded-2xl border bg-white p-6 text-center" key={String(title)}>
                    <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#e2eee8] text-teal-800"><StepIcon className="size-5" /></span>
                    <h3 className="mt-4 font-bold text-[#20352f]">{String(title)}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{String(text)}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
        <section className="bg-teal-800 px-4 py-12 text-white sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h2 className="text-3xl font-bold">Ready to give your items a second life?</h2>
              <p className="mt-2 text-teal-100">Sell safely with a moderated and verified marketplace.</p>
            </div>
            <Link className="flex h-12 items-center gap-2 rounded-lg bg-white px-5 text-sm font-bold text-teal-800" href="/sell">
              Start selling <ArrowRight className="size-4" />
            </Link>
          </div>
        </section>
    </div>
  );
}
