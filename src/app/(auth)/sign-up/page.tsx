"use client"

import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState, type FormEvent, type ChangeEvent } from "react"
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  LoaderCircle,
  ShoppingBag,
  Store,
  UserRound,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { authClient } from "@/lib/auth-client"

type AccountRole = "user" | "seller"

const MAX_PROFILE_IMAGE_SIZE = 2 * 1024 * 1024

function readImageAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()

    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result)
      } else {
        reject(new Error("Could not read the selected profile image."))
      }
    }

    reader.onerror = () => reject(new Error("Could not read the selected profile image."))
    reader.readAsDataURL(file)
  })
}

function SignUpPage() {
  const router = useRouter()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState<AccountRole | "">("")
  const [profileImage, setProfileImage] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [successMessage, setSuccessMessage] = useState("")

  useEffect(() => {
    return () => {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview)
      }
    }
  }, [imagePreview])




  function handleProfileImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0] ?? null
    setErrorMessage("")

    if (!file) {
      setProfileImage(null)
      setImagePreview(null)
      return
    }

    if (!file.type.startsWith("image/")) {
      event.currentTarget.value = ""
      setProfileImage(null)
      setImagePreview(null)
      setErrorMessage("Choose a valid image file for your profile photo.")
      return
    }

    if (file.size > MAX_PROFILE_IMAGE_SIZE) {
      event.currentTarget.value = ""
      setProfileImage(null)
      setImagePreview(null)
      setErrorMessage("Your profile image must be 2 MB or smaller.")
      return
    }

    setProfileImage(file)
    setImagePreview(URL.createObjectURL(file))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    

    setErrorMessage("")
    setSuccessMessage("")

    const normalizedEmail = email.trim().toLowerCase()

    if (!name.trim()) {
      setErrorMessage("Enter your name.")
      return
    }

    if (!normalizedEmail) {
      setErrorMessage("Enter your email address.")
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setErrorMessage("Enter a valid email address.")
      return
    }

    if (password.length < 6) {
      setErrorMessage("Your password must be at least 6 characters.")
      return
    }

    if (!/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
      setErrorMessage("Your password must include at least one uppercase and one lowercase letter.")
      return
    }

    if (!profileImage) {
      setErrorMessage("Choose a profile image.")
      return
    }

    if (!role) {
      setErrorMessage("Choose whether you want to buy or sell.")
      return
    }

    setIsSubmitting(true)

    try {
      const image = await readImageAsDataUrl(profileImage)
      const signUpInput = {
        name: name.trim(),
        email: normalizedEmail,
        password,
        image,
        role,
      }
      const { error } = await authClient.signUp.email(signUpInput)

      if (error) {
        const apiMessage = error.message || "We couldn't create your account."
        setErrorMessage(
          /already exists|already registered|user exists/i.test(apiMessage)
            ? "An account with this email already exists. Try signing in instead."
            : apiMessage
        )
        return
      }

      setSuccessMessage(
        role === "seller"
          ? "Your account is ready. Seller access is pending admin approval; you can log in, but you cannot create listings until approved."
          : "Your account is active and ready. You can now log in."
      )
      setPassword("")
      router.replace("/")
      router.refresh()
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "We couldn't connect to the registration service. Please try again."
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="bg-[#faf9f5] px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-2xl">
        <div className="mb-7 animate-in fade-in slide-in-from-bottom-3 text-center duration-700 ease-out motion-reduce:animate-none">
          <span className="mx-auto flex size-12 animate-in zoom-in-95 items-center justify-center rounded-2xl bg-teal-700 text-white shadow-sm delay-100 duration-500 motion-reduce:animate-none">
            <ShoppingBag aria-hidden="true" className="size-6" />
          </span>
          <p className="mt-4 text-sm font-semibold tracking-wide text-teal-700">
            Join the community marketplace
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#20352f] sm:text-4xl">
            Create your account
          </h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Find something you love, or give your pre-loved items a new home.
          </p>
        </div>

        <Card className="animate-in fade-in slide-in-from-bottom-4 gap-0 border-0 bg-white p-0 shadow-sm ring-1 ring-[#20352f]/10 delay-150 duration-700 ease-out motion-reduce:animate-none">
          <CardHeader className="px-6 pt-6 sm:px-8 sm:pt-8">
            <CardTitle className="text-xl font-semibold text-[#20352f]">
              Sign up
            </CardTitle>
            <CardDescription>
              All fields are required to create your account.
            </CardDescription>
          </CardHeader>

          <CardContent className="px-6 pb-6 sm:px-8 sm:pb-8">
            <form className="mt-6 space-y-5" noValidate onSubmit={handleSubmit}>
              <fieldset
                className="space-y-2 disabled:opacity-60"
                disabled={isSubmitting || Boolean(successMessage)}
              >
                <legend className="mb-2 text-sm font-medium">
                  I want to
                </legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm focus-within:ring-2 focus-within:ring-teal-700 ${
                      role === "user"
                        ? "border-teal-700 bg-teal-50"
                        : "border-border hover:border-teal-700/50"
                    }`}
                  >
                    <input
                      checked={role === "user"}
                      className="sr-only"
                      name="role"
                      onChange={() => setRole("user")}
                      required
                      type="radio"
                      value="user"
                    />
                    <UserRound aria-hidden="true" className="mt-0.5 size-5 text-teal-700" />
                    <span>
                      <span className="block text-sm font-semibold">Buy</span>
                      <span className="mt-1 block text-xs leading-5 text-muted-foreground">
                        Browse listings and find great deals.
                      </span>
                    </span>
                  </label>
                  <label
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm focus-within:ring-2 focus-within:ring-teal-700 ${
                      role === "seller"
                        ? "border-teal-700 bg-teal-50"
                        : "border-border hover:border-teal-700/50"
                    }`}
                  >
                    <input
                      checked={role === "seller"}
                      className="sr-only"
                      name="role"
                      onChange={() => setRole("seller")}
                      required
                      type="radio"
                      value="seller"
                    />
                    <Store aria-hidden="true" className="mt-0.5 size-5 text-teal-700" />
                    <span>
                      <span className="block text-sm font-semibold">Sell</span>
                      <span className="mt-1 block text-xs leading-5 text-muted-foreground">
                        Seller access starts after admin approval.
                      </span>
                    </span>
                  </label>
                </div>
              </fieldset>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="signup-name">Full name</Label>
                  <Input
                    autoComplete="name"
                    id="signup-name"
                    name="name"
                    onChange={(event) => setName(event.currentTarget.value)}
                    placeholder="Your name"
                    required
                    value={name}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-email">Email address</Label>
                  <Input
                    autoComplete="email"
                    id="signup-email"
                    name="email"
                    onChange={(event) => setEmail(event.currentTarget.value)}
                    placeholder="you@example.com"
                    required
                    type="email"
                    value={email}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="signup-password">Password</Label>
                <div className="relative">
                  <Input
                    autoComplete="new-password"
                    className="pr-11"
                    id="signup-password"
                    minLength={6}
                    name="password"
                    onChange={(event) => setPassword(event.currentTarget.value)}
                    placeholder="Create a password"
                    required
                    type={showPassword ? "text" : "password"}
                    value={password}
                  />
                  <button
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    aria-pressed={showPassword}
                    className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                    onClick={() => setShowPassword((isVisible) => !isVisible)}
                    type="button"
                  >
                    {showPassword ? (
                      <EyeOff aria-hidden="true" className="size-4" />
                    ) : (
                      <Eye aria-hidden="true" className="size-4" />
                    )}
                  </button>
                </div>
                <p className="text-xs leading-5 text-muted-foreground">
                  Use at least 6 characters, including one uppercase and one lowercase letter.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="signup-profile-image">Profile image</Label>
                <input
                  accept="image/*"
                  className="sr-only"
                  id="signup-profile-image"
                  name="profileImage"
                  onChange={handleProfileImageChange}
                  required
                  type="file"
                />
                <label
                  className="flex min-h-20 cursor-pointer items-center gap-4 rounded-xl border border-dashed border-border px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-700/60 hover:bg-teal-50/50 hover:shadow-sm focus-within:ring-2 focus-within:ring-teal-700"
                  htmlFor="signup-profile-image"
                >
                  {imagePreview ? (
                    <Image
                      alt="Selected profile image preview"
                      height={56}
                      src={imagePreview}
                      unoptimized
                      width={56}
                      className="size-14 animate-in fade-in zoom-in-90 rounded-full object-cover duration-300 motion-reduce:animate-none"
                    />
                  ) : (
                    <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                      <UserRound aria-hidden="true" className="size-6" />
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 text-sm font-medium">
                      <span className="truncate">
                        {profileImage ? profileImage.name : "Choose a profile image"}
                      </span>
                      <span className="shrink-0 rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground">
                        Browse
                      </span>
                    </span>
                    <span className="mt-1 block text-xs text-muted-foreground">
                      Image files up to 2 MB
                    </span>
                  </span>
                </label>
              </div>

              {errorMessage ? (
                <p
                  className="animate-in fade-in slide-in-from-top-2 rounded-lg border border-destructive/20 bg-destructive/5 px-3 py-2.5 text-sm text-destructive duration-300 motion-reduce:animate-none"
                  role="alert"
                >
                  {errorMessage}
                </p>
              ) : null}

              {successMessage ? (
                <div
                  className="flex animate-in fade-in slide-in-from-top-2 gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-3 text-sm leading-5 text-emerald-900 duration-300 motion-reduce:animate-none"
                  role="status"
                >
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                  <p>{successMessage}</p>
                </div>
              ) : null}

              <Button
                className="h-11 w-full rounded-lg bg-teal-700 font-semibold text-white hover:bg-teal-800"
                disabled={isSubmitting || Boolean(successMessage)}
                type="submit"
              >
                {isSubmitting ? (
                  <>
                    <LoaderCircle
                      aria-hidden="true"
                      className="size-4 animate-spin motion-reduce:animate-none"
                    />
                    Creating your account...
                  </>
                ) : (
                  <>
                    Create account
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </>
                )}
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link
                className="font-semibold text-teal-700 underline-offset-4 hover:underline"
                href="/sign-in"
              >
                Sign in
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

export default SignUpPage
