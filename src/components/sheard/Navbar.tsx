"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ChevronDown,
  CircleUserRound,
  LogOut,
  Menu,
  Search,
  Settings,
  ShoppingBag,
  X,
} from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

type NavbarUser = {
  name: string
  email?: string
  imageUrl?: string
}

type NavbarProps = {
  user?: NavbarUser | null
  onLogout?: () => void
}

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Browse Listings", href: "/listings" },
  { label: "Categories", href: "/categories" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
]

function SearchBar() {
  return (
    <form
      action="/search"
      className="flex h-10 w-full items-center rounded-full border border-border bg-muted/50 p-1 transition-colors focus-within:border-primary/50 focus-within:bg-background focus-within:ring-2 focus-within:ring-primary/10"
      role="search"
    >
      <Search aria-hidden="true" className="ml-3 size-4 shrink-0 text-muted-foreground" />
      <input
        aria-label="Search products"
        className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm outline-none placeholder:text-muted-foreground"
        name="q"
        placeholder="Search products..."
        type="search"
      />
      <Button
        aria-label="Submit search"
        className="size-8 rounded-full"
        size="icon"
        type="submit"
      >
        <Search aria-hidden="true" />
      </Button>
    </form>
  )
}

function UserMenu({
  user,
  onLogout,
}: {
  user: NavbarUser
  onLogout?: () => void
}) {
  const initials = user.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Open ${user.name}'s account menu`}
        className="flex items-center gap-2 rounded-full p-1 pr-2 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Avatar>
          {user.imageUrl ? <AvatarImage alt={user.name} src={user.imageUrl} /> : null}
          <AvatarFallback>{initials || <CircleUserRound aria-hidden="true" />}</AvatarFallback>
        </Avatar>
        <span className="hidden max-w-28 truncate text-sm font-medium sm:block">
          {user.name}
        </span>
        <ChevronDown aria-hidden="true" className="hidden size-4 text-muted-foreground sm:block" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>
          <span className="block truncate">{user.name}</span>
          {user.email ? (
            <span className="mt-1 block truncate text-xs font-normal text-muted-foreground">
              {user.email}
            </span>
          ) : null}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem render={<Link href="/profile" />}>
          <CircleUserRound aria-hidden="true" />
          My profile
        </DropdownMenuItem>
        <DropdownMenuItem render={<Link href="/settings" />}>
          <Settings aria-hidden="true" />
          Account settings
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={onLogout} variant="destructive">
          <LogOut aria-hidden="true" />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function Navbar({ user = null, onLogout }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          aria-label="Bechedaw.com home"
          className="flex shrink-0 items-center gap-2.5"
          href="/"
          onClick={() => setMobileMenuOpen(false)}
        >
          <span className="flex size-10 bg-green-600 items-center justify-center rounded-xl  text-primary-foreground shadow-sm">
            <ShoppingBag aria-hidden="true" className="size-5" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-xl font-bold tracking-tight">Bechedaw.</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 xl:flex">
          {navigationLinks.map((link) => (
            <Link
              className="rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              href={link.href}
              key={link.label}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden min-w-52 flex-1 xl:block xl:max-w-sm">
          <SearchBar />
        </div>

        <div className="hidden items-center gap-2 xl:flex">
          {user ? (
            <UserMenu onLogout={onLogout} user={user} />
          ) : (
            <>
              <Button className="font-bold text-md" render={<Link href="/login" />} variant="ghost">
                Log in
              </Button>
              <Button className="rounded-full text-md bg-green-600 font-bold py-2 px-5" render={<Link href="/register" />}>
                Register
              </Button>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          {user ? <UserMenu onLogout={onLogout} user={user} /> : null}
          <Button
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="rounded-full"
            onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
            size="icon"
            variant="outline"
          >
            {mobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>

        {mobileMenuOpen ? (
          <div className="basis-full space-y-4 border-t pt-4 xl:hidden">
            <SearchBar />
            <nav aria-label="Mobile navigation" className="grid gap-1">
              {navigationLinks.map((link) => (
                <Link
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  href={link.href}
                  key={link.label}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            {!user ? (
              <div className="grid grid-cols-2 gap-2 border-t pt-4">
                <Button
                  className="rounded-full"
                  onClick={() => setMobileMenuOpen(false)}
                  render={<Link href="/login" />}
                  variant="outline"
                >
                  Log in
                </Button>
                <Button
                  className="rounded-full "
                  onClick={() => setMobileMenuOpen(false)}
                  render={<Link href="/register" />}
                >
                  Register
                </Button>
              </div>
            ) : null}
          </div>
        ) : null}

        <div className="hidden w-full xl:hidden md:block">
          <SearchBar />
        </div>
      </div>
    </header>
  )
}

export { Navbar }
export default Navbar
