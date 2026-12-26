"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState, type FormEvent } from "react";

export default function CheckoutForm({ listingId }: { listingId: string }) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
    try {
      const response = await fetch(`${apiUrl}/api/orders`, {
        method: "POST",
        credentials: "include",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          listingId,
          fullName: formData.get("fullName"),
          shippingAddress: formData.get("shippingAddress"),
          city: formData.get("city"),
          postalCode: formData.get("postalCode"),
          phone: formData.get("phone"),
        }),
      });
      const result = await response.json() as { orderId?: string; message?: string };
      if (!response.ok || !result.orderId) {
        setErrorMessage(result.message || "Could not start checkout. Please try again.");
        return;
      }

      router.push(`/checkout/${encodeURIComponent(listingId)}/payment?orderId=${encodeURIComponent(result.orderId)}`);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Could not connect to the checkout service.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="rounded-2xl border border-[#e1e7df] bg-white p-6 sm:p-8" onSubmit={handleSubmit}>
      <div className="space-y-5">
        <label className="block text-sm font-semibold text-[#20352f]" htmlFor="checkout-name">
          Full name
          <input
            autoComplete="name"
            className="mt-2 h-12 w-full rounded-xl border border-[#dfe5dc] px-4 font-normal outline-none transition focus:border-teal-700"
            id="checkout-name"
            name="fullName"
            placeholder="Your full name"
            required
          />
        </label>

        <label className="block text-sm font-semibold text-[#20352f]" htmlFor="checkout-address">
          Shipping address
          <textarea
            autoComplete="street-address"
            className="mt-2 min-h-20 w-full rounded-xl border border-[#dfe5dc] px-4 py-3 font-normal outline-none transition placeholder:text-slate-400 focus:border-teal-700"
            id="checkout-address"
            name="shippingAddress"
            placeholder="Street address, city and postal code"
            required
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-semibold text-[#20352f]" htmlFor="checkout-city">
            City
            <input
              autoComplete="address-level2"
              className="mt-2 h-12 w-full rounded-xl border border-[#dfe5dc] px-4 font-normal outline-none transition focus:border-teal-700"
              id="checkout-city"
              name="city"
              placeholder="Dhaka"
              required
            />
          </label>
          <label className="block text-sm font-semibold text-[#20352f]" htmlFor="checkout-postal-code">
            Postal code
            <input
              autoComplete="postal-code"
              className="mt-2 h-12 w-full rounded-xl border border-[#dfe5dc] px-4 font-normal outline-none transition focus:border-teal-700"
              id="checkout-postal-code"
              maxLength={12}
              name="postalCode"
              pattern="[\w -]{3,12}"
              placeholder="1207"
              required
            />
          </label>
        </div>

        <label className="block text-sm font-semibold text-[#20352f]" htmlFor="checkout-phone">
          Phone number
          <input
            autoComplete="tel"
            className="mt-2 h-12 w-full rounded-xl border border-[#dfe5dc] px-4 font-normal outline-none transition placeholder:text-slate-400 focus:border-teal-700"
            id="checkout-phone"
            name="phone"
            placeholder="01XXXXXXXXX"
            required
            pattern="[0-9+()\-\s]{8,20}"
            type="tel"
          />
        </label>

        {errorMessage ? (
          <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-800" role="alert">
            <p>{errorMessage}</p>
            {errorMessage.includes("Sign in") ? <Link className="mt-1 inline-block font-semibold underline" href="/sign-in">Sign in to continue</Link> : null}
          </div>
        ) : null}

        <button className="h-12 w-full rounded-xl bg-teal-700 font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60" disabled={isSubmitting} type="submit">
          {isSubmitting ? "Preparing checkout..." : "Continue to payment"}
        </button>
      </div>
    </form>
  );
}
