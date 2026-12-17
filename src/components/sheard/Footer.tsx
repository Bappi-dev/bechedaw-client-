import Link from "next/link"
import {
  ArrowRight,
  Mail,
  MapPin,
  ShoppingBag,
  X as XIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Browse listings", href: "/listings" },
  { label: "Categories", href: "/categories" },
]

const companyLinks = [
  { label: "About us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Terms & conditions", href: "/terms" },
  { label: "Privacy policy", href: "/privacy" },
]

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "Facebook", href: "https://www.facebook.com/" },
  { label: "X", href: "https://x.com/" },
]

function SocialMark({ name }: { name: string }) {
  if (name === "X") {
    return <XIcon aria-hidden="true" className="size-4" />
  }

  if (name === "Facebook") {
    return (
      <svg aria-hidden="true" className="size-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M13.4 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V4.1c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5V10H7v3h2.8v8h3.6Z" />
      </svg>
    )
  }

  return (
    <svg
      aria-hidden="true"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      <rect height="17" rx="5" width="17" x="3.5" y="3.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.7" cy="6.5" fill="currentColor" r="1" stroke="none" />
    </svg>
  )
}

async function getCopyrightYear() {
  "use cache"
  return new Date().getFullYear()
}

async function Footer() {
  const copyrightYear = await getCopyrightYear()

  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-12 border-b border-background/10 pb-12 md:grid-cols-2 lg:grid-cols-[1.25fr_0.75fr_0.75fr_1.25fr] lg:gap-10">
          <div className="max-w-sm">
            <Link
              aria-label="Bechedaw.com home"
              className="inline-flex items-center gap-2.5"
              href="/"
            >
              <span className="flex bg-green-600 size-10 items-center justify-center rounded-xl bg-background text-foreground">
                <ShoppingBag aria-hidden="true" className="size-5 text-white" />
              </span>
              <span className="text-xl font-bold tracking-tight">Bechedaw.com</span>
            </Link>
            <p className="mt-5 text-sm leading-6 text-background/65">
              Discover great finds and give pre-loved goods a new home with
              Bechedaw.com.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {socialLinks.map(({ label, href }) => (
                <a
                  aria-label={label}
                  className="flex size-9 items-center justify-center rounded-full border border-background/15 text-background/75 transition-colors hover:border-background/35 hover:bg-background/10 hover:text-background"
                  href={href}
                  key={label}
                  rel="noreferrer"
                  target="_blank"
                >
                  <SocialMark name={label} />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Quick links">
            <h2 className="text-sm font-semibold">Quick links</h2>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    className="text-sm text-background/65 transition-colors hover:text-background"
                    href={link.href}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company information">
            <h2 className="text-sm font-semibold">Company</h2>
            <ul className="mt-5 space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    className="text-sm text-background/65 transition-colors hover:text-background"
                    href={link.href}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold">Get in touch</h2>
            <div className="mt-5 space-y-3">
              <a
                className="flex items-center gap-2.5 text-sm text-background/65 transition-colors hover:text-background"
                href="mailto:hello@bechedaw.com"
              >
                <Mail aria-hidden="true" className="size-4 shrink-0" />
                hello@bechedaw.com
              </a>
              <Link
                className="flex items-center gap-2.5 text-sm text-background/65 transition-colors hover:text-background"
                href="/contact"
              >
                <MapPin aria-hidden="true" className="size-4 shrink-0" />
                Contact our team
              </Link>
            </div>
            <div className="mt-8">
              <h3 className="text-sm font-semibold">Get updates in your inbox</h3>
              <p className="mt-2 text-sm leading-5 text-background/65">
                Subscribe for fresh finds and marketplace news.
              </p>
              <div aria-label="Newsletter subscription" className="mt-4 flex gap-2" role="group">
                <Input
                  aria-label="Email address for newsletter"
                  className="h-10 min-w-0 rounded-full border-background/15 bg-background/5 px-4 text-sm text-background placeholder:text-background/45 focus-visible:border-background/30 focus-visible:ring-background/10"
                  name="email"
                  placeholder="Your email address"
                  type="email"
                />
                <Button
                  aria-label="Subscribe to newsletter"
                  className="size-10 shrink-0 text-white rounded-full bg-green-600"
                  size="icon"
                  type="button"
                >
                  <ArrowRight aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6 text-xs text-background/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {copyrightYear} Bechedaw.com. All rights reserved.</p>
          <p>Buy better. Sell smarter. Reuse more.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
