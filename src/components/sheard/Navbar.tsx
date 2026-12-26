"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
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
import { authClient } from "@/lib/auth-client"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

type NavbarUser = {
  name: string
  email?: string
  imageUrl?: string
  role?: "admin" | "user" | "seller"
  sellerStatus?: "pending" | "approved" | "rejected"
}

type NavbarProps = {
  user?: NavbarUser | null
  onLogout?: () => void | Promise<void>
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
  isLoggingOut,
  logoutError,
}: {
  user: NavbarUser
  onLogout: () => void
  isLoggingOut: boolean
  logoutError: string
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const initials = user.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

  const dashboardHref =
    user.role === "admin"
      ? "/dashboard/admin"
      : user.role === "seller"
        ? "/dashboard/seller"
        : "/dashboard/user"

  return (
    <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
      <DropdownMenuTrigger
        aria-label={`Open ${user.name}'s account menu`}
        className="flex items-center gap-2 rounded-full p-1 pr-2 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        nativeButton
        type="button"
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
      <DropdownMenuContent align="end" sideOffset={8} className="w-56 bg-white">
        <DropdownMenuGroup>
          <DropdownMenuLabel>
            <span className="block truncate">{user.name}</span>
            {user.email ? (
              <span className="mt-1 block truncate text-xs font-normal text-muted-foreground">
                {user.email}
              </span>
            ) : null}
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem render={<Link href={dashboardHref} />}>
          <CircleUserRound aria-hidden="true" />
          Dashboard
        </DropdownMenuItem>
        {user.role === "seller" && user.sellerStatus === "approved" ? (
          <DropdownMenuItem render={<Link href="/dashboard/seller/listings" />}>
            <ShoppingBag aria-hidden="true" />
            My listings
          </DropdownMenuItem>
        ) : null}
        <DropdownMenuItem render={<Link href="/profile" />}>
          <CircleUserRound aria-hidden="true" />
          My profile
        </DropdownMenuItem>
        <DropdownMenuItem render={<Link href="/settings" />}>
          <Settings aria-hidden="true" />
          Account settings
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          disabled={isLoggingOut}
          onClick={onLogout}
          variant="destructive"
        >
          <LogOut aria-hidden="true" />
          {isLoggingOut ? "Logging out..." : "Log out"}
        </DropdownMenuItem>
        {logoutError ? (
          <p className="px-2 py-1 text-xs text-destructive" role="alert">
            {logoutError}
          </p>
        ) : null}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function Navbar({ user, onLogout }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const [logoutError, setLogoutError] = useState("")
  const router = useRouter()
  const { data: session, isPending: isSessionPending } = authClient.useSession()
  const sessionUser = session?.user
    ? {
        name: session.user.name,
        email: session.user.email,
        imageUrl: session.user.image ?? undefined,
        role:
          "role" in session.user &&
          (session.user.role === "admin" ||
            session.user.role === "seller" ||
            session.user.role === "user")
            ? session.user.role === "admin"
              ? ("admin" as const)
              : session.user.role === "seller"
                ? ("seller" as const)
                : ("user" as const)
            : "user",
        sellerStatus:
          "sellerStatus" in session.user &&
          (session.user.sellerStatus === "pending" ||
            session.user.sellerStatus === "approved" ||
            session.user.sellerStatus === "rejected")
            ? session.user.sellerStatus === "pending"
              ? ("pending" as const)
              : session.user.sellerStatus === "approved"
                ? ("approved" as const)
                : ("rejected" as const)
            : "approved",
      }
    : null
  const currentUser = user === undefined ? sessionUser : user

  async function handleLogout() {
    setLogoutError("")
    setIsLoggingOut(true)

    try {
      if (onLogout) {
        await onLogout()
      } else {
        const { error } = await authClient.signOut()
        if (error) {
          setLogoutError(error.message || "We couldn't log you out. Please try again.")
          return
        }
      }

      setMobileMenuOpen(false)
      router.refresh()
    } catch (error) {
      setLogoutError(
        error instanceof Error
          ? error.message
          : "We couldn't log you out. Please try again."
      )
    } finally {
      setIsLoggingOut(false)
    }
  }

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
          {isSessionPending && user === undefined ? null : currentUser ? (
            <UserMenu
              isLoggingOut={isLoggingOut}
              logoutError={logoutError}
              onLogout={() => void handleLogout()}
              user={currentUser}
            />
          ) : (
            <>
              <Button className="font-bold text-md" render={<Link href="/sign-in" />} variant="ghost">
                Log in
              </Button>
              <Button className="rounded-full text-md bg-green-600 font-bold py-2 px-5" render={<Link href="/sign-up" />}>
                Register
              </Button>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          {currentUser ? (
            <UserMenu
              isLoggingOut={isLoggingOut}
              logoutError={logoutError}
              onLogout={() => void handleLogout()}
              user={currentUser}
            />
          ) : null}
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
            {!currentUser && !(isSessionPending && user === undefined) ? (
              <div className="grid grid-cols-2 gap-2 border-t pt-4">
                <Button
                  className="rounded-full"
                  onClick={() => setMobileMenuOpen(false)}
                  render={<Link href="/sign-in" />}
                  variant="outline"
                >
                  Log in
                </Button>
                <Button
                  className="rounded-full "
                  onClick={() => setMobileMenuOpen(false)}
                  render={<Link href="/sign-up" />}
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
