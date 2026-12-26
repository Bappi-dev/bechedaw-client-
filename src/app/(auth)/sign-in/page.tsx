"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState, type FormEvent } from "react"
import { ArrowRight, Eye, EyeOff, LoaderCircle, LockKeyhole } from "lucide-react"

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
import { signIn } from "@/lib/auth-client"

function SignInPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()


    setErrorMessage("")

    const normalizedEmail = email.trim().toLowerCase()
    if (!normalizedEmail || !password) {
      setErrorMessage("Enter both your email address and password.")
      return
    }

    setIsSubmitting(true)

    try {
      const { error } = await signIn.email({
        email: normalizedEmail,
        password,
      })

      if (error) {
        const apiMessage = error.message ?? ""
        setErrorMessage(
          /invalid|credential/i.test(apiMessage)
            ? "Invalid email or password. Check your details and try again."
            : apiMessage || "We couldn't sign you in. Please try again."
        )
        return
      }

      router.replace("/")
      router.refresh()
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "We couldn't connect to the sign-in service. Please try again."
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="bg-[#faf9f5] px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-lg">
        <div className="mb-7 text-center">
          <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-teal-700 text-white shadow-sm">
            <LockKeyhole aria-hidden="true" className="size-5" />
          </span>
          <p className="mt-4 text-sm font-semibold tracking-wide text-teal-700">
            Welcome back
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#20352f] sm:text-4xl">
            Sign in to Bechedaw
          </h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Pick up where you left off in your community marketplace.
          </p>
        </div>

        <Card className="gap-0 border-0 bg-white p-0 shadow-sm ring-1 ring-[#20352f]/10">
          <CardHeader className="px-6 pt-6 sm:px-8 sm:pt-8">
            <CardTitle className="text-xl font-semibold text-[#20352f]">
              Sign in
            </CardTitle>
            <CardDescription>
              Enter the email and password associated with your account.
            </CardDescription>
          </CardHeader>
          <CardContent className="px-6 pb-6 sm:px-8 sm:pb-8">
            <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <Label htmlFor="signin-email">Email address</Label>
                <Input
                  autoComplete="email"
                  id="signin-email"
                  name="email"
                  onChange={(event) => setEmail(event.currentTarget.value)}
                  placeholder="you@example.com"
                  required
                  type="email"
                  value={email}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="signin-password">Password</Label>
                <div className="relative">
                  <Input
                    autoComplete="current-password"
                    className="pr-11"
                    id="signin-password"
                    name="password"
                    onChange={(event) => setPassword(event.currentTarget.value)}
                    placeholder="Your password"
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
              </div>

              {errorMessage ? (
                <p
                  className="rounded-lg border border-destructive/20 bg-destructive/5 px-3 py-2.5 text-sm text-destructive"
                  role="alert"
                >
                  {errorMessage}
                </p>
              ) : null}

              <Button
                className="h-11 w-full rounded-lg bg-teal-700 font-semibold text-white hover:bg-teal-800"
                disabled={isSubmitting}
                type="submit"
              >
                {isSubmitting ? (
                  <>
                    <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign in
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </>
                )}
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              New to Bechedaw?{" "}
              <Link
                className="font-semibold text-teal-700 underline-offset-4 hover:underline"
                href="/sign-up"
              >
                Create an account
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

export default SignInPage