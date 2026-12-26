"use client";

import Link from "next/link";
import { useState } from "react";
import type { FormEvent } from "react";
import { Send } from "lucide-react";

type Recommendation = {
  id: string;
  title: string;
  price: number;
  location: string;
  condition: string;
};

type AssistantResponse = {
  reply: string;
  listings: Recommendation[];
};

export default function MarketplaceAssistant() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [listings, setListings] = useState<Recommendation[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function askAssistant(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const question = message.trim();
    if (!question || loading) return;

    setLoading(true);
    setError("");
    setReply("");
    setListings([]);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
      const response = await fetch(`${apiUrl}/api/ai/chat`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ message: question }),
      });
      const data = await response.json() as Partial<AssistantResponse> & { message?: string };
      if (!response.ok) throw new Error(data.message || "The assistant could not respond.");
      if (typeof data.reply !== "string" || !Array.isArray(data.listings)) {
        throw new Error("The assistant returned an invalid response.");
      }
      setReply(data.reply);
      setListings(data.listings);
      setMessage("");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "The assistant could not respond.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="bg-[#f3f6f1] px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl rounded-3xl border border-[#dfe7dd] bg-white p-6 shadow-sm sm:p-9">
        <p className="text-sm font-semibold text-teal-700">Bechedaw AI assistant</p>
        <h2 className="mt-2 text-2xl font-bold text-[#20352f]">Tell us what you’re looking for</h2>
        <p className="mt-2 text-sm text-slate-500">Get shopping suggestions based on currently approved listings.</p>
        <form className="mt-5 flex flex-col gap-3 sm:flex-row" onSubmit={askAssistant}>
          <label className="sr-only" htmlFor="marketplace-question">What are you looking for?</label>
          <input
            className="h-12 min-w-0 flex-1 rounded-xl border border-[#dfe5dc] px-4 text-sm outline-none focus:border-teal-700"
            id="marketplace-question"
            maxLength={1000}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="e.g. A used laptop under ৳60,000 in Dhaka"
            value={message}
          />
          <button className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 text-sm font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60" disabled={loading || !message.trim()} type="submit">
            <Send className="size-4" />
            {loading ? "Thinking…" : "Ask"}
          </button>
        </form>

        {error ? <p className="mt-4 text-sm text-red-700" role="alert">{error}</p> : null}
        {reply ? (
          <div className="mt-6 rounded-2xl bg-[#f7f9f6] p-5">
            <p className="whitespace-pre-wrap text-sm leading-6 text-[#20352f]">{reply}</p>
            {listings.length ? (
              <ul className="mt-4 divide-y divide-[#e1e7df]">
                {listings.map((listing) => (
                  <li className="flex flex-wrap items-center justify-between gap-2 py-3 first:pt-0 last:pb-0" key={listing.id}>
                    <div>
                      <Link className="font-semibold text-[#20352f] hover:text-teal-700" href={`/listings/${listing.id}`}>{listing.title}</Link>
                      <p className="mt-1 text-xs text-slate-500">{listing.condition} · {listing.location}</p>
                    </div>
                    <span className="font-bold text-teal-700">৳{Number(listing.price).toLocaleString("en-BD")}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
