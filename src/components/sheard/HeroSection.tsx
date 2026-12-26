import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, Sparkles, UserRound } from "lucide-react"

import { Button } from "@/components/ui/button"

function CommunityAvatars() {
  return (
    <div aria-hidden="true" className="flex -space-x-2">
      <span className="flex size-8 items-center justify-center rounded-full border-2 border-[#e2eee8] bg-[#d6b99f] text-[#263b35]">
        <UserRound className="size-4" />
      </span>
      <span className="flex size-8 items-center justify-center rounded-full border-2 border-[#e2eee8] bg-[#b8d4c7] text-[#263b35]">
        <UserRound className="size-4" />
      </span>
      <span className="flex size-8 items-center justify-center rounded-full border-2 border-[#e2eee8] bg-[#f0ca82] text-[#263b35]">
        <UserRound className="size-4" />
      </span>
    </div>
  )
}

function HeroSection() {
  return (
    <section aria-labelledby="hero-heading" className="bg-[#faf9f5] px-4 py-4 sm:px-6 lg:px-8">
      <div className="relative isolate mx-auto min-h-[620px] max-w-7xl overflow-hidden rounded-[1.5rem] bg-[#e2eee8] sm:min-h-[640px] lg:min-h-[510px]">
        <div className="absolute inset-x-0 bottom-0 top-[48%] sm:top-[45%] lg:inset-y-0 lg:left-[40%] lg:right-0">
          <Image
            alt="Warm living room with second-hand furniture and home decor"
            className="object-cover object-[center_55%] animate-in fade-in zoom-in-95 duration-1000 motion-reduce:animate-none"
            fill
            priority
            sizes="(min-width: 1024px) 60vw, 100vw"
            src="/marketplace-living-room.jpg"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#e2eee8] via-[#e2eee8]/60 to-transparent lg:bg-gradient-to-r lg:from-[#e2eee8] lg:via-[#e2eee8]/75 lg:to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 flex min-h-[620px] flex-col justify-start px-6 py-10 sm:min-h-[640px] sm:px-10 sm:py-12 lg:min-h-[510px] lg:justify-center lg:px-16 lg:py-14">
          <div className="max-w-[510px]">
            <div className="inline-flex animate-in fade-in slide-in-from-bottom-2 items-center gap-2 rounded-full border border-white/80 bg-white/75 px-3 py-2 text-[10px] font-semibold tracking-[0.12em] text-teal-800 uppercase shadow-sm backdrop-blur-sm duration-500 ease-out motion-reduce:animate-none sm:text-xs">
              <Sparkles aria-hidden="true" className="size-3.5" />
              Bangladesh&apos;s community marketplace
            </div>

            <h1
              className="mt-6 max-w-[470px] animate-in fade-in slide-in-from-bottom-3 text-5xl leading-[0.99] font-bold tracking-[-0.055em] text-[#20352f] delay-100 duration-700 ease-out motion-reduce:animate-none sm:text-6xl lg:text-[3.75rem]"
              id="hero-heading"
            >
              Good finds.
              <br />
              <span className="text-teal-700">Better stories.</span>
            </h1>

            <p className="mt-6 max-w-[440px] animate-in fade-in slide-in-from-bottom-3 text-sm leading-6 text-slate-600 delay-200 duration-700 ease-out motion-reduce:animate-none sm:text-base sm:leading-7">
              A little pre-loved, a lot to love. Discover unique finds and give
              the things you love a second life.
            </p>

            <div className="mt-7 flex animate-in fade-in slide-in-from-bottom-3 flex-wrap gap-3 delay-300 duration-700 ease-out motion-reduce:animate-none">
              <Button
                className="group h-12 rounded-lg bg-teal-700 px-5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-teal-800 hover:shadow-md"
                render={<Link href="/listings" />}
              >
                Explore listings
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                />
              </Button>
              <Button
                className="group h-12 rounded-lg border-slate-300 bg-white px-5 text-sm font-semibold text-slate-900 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/80 hover:shadow-md"
                render={<Link href="/sell" />}
                variant="outline"
              >
                Start selling
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Button>
            </div>

            <div className="mt-8 flex animate-in fade-in slide-in-from-bottom-3 items-center gap-3 text-xs text-slate-700 delay-500 duration-700 ease-out motion-reduce:animate-none sm:text-sm">
              <CommunityAvatars />
              <span>Made for our community, by our community.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
