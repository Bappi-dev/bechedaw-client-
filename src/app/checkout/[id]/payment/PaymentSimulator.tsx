"use client";

import { useState } from "react";
import { ShieldCheck } from "lucide-react";

type SimulationResult = "success" | "failure";
type CallbackStatus = "success" | "failed" | "cancelled" | "verification-failed";

export default function PaymentSimulator({
  orderId,
  callbackStatus,
  liveMode,
}: {
  orderId: string;
  callbackStatus?: CallbackStatus;
  liveMode: boolean;
}) {
  const [cardNumber, setCardNumber] = useState("");
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [error, setError] = useState("");
  const [isStartingPayment, setIsStartingPayment] = useState(false);

  async function startSslcommerzPayment() {
    setError("");
    setIsStartingPayment(true);
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
    try {
      const response = await fetch(`${apiUrl}/api/payments/sslcommerz/initiate`, {
        method: "POST",
        credentials: "include",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ orderId }),
      });
      const data = await response.json() as { gatewayUrl?: string; message?: string };
      if (!response.ok || !data.gatewayUrl) {
        setError(data.message || "Could not start the SSLCommerz payment.");
        return;
      }

      window.location.assign(data.gatewayUrl);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not connect to the payment service.");
    } finally {
      setIsStartingPayment(false);
    }
  }

  function simulatePayment(outcome: SimulationResult) {
    if (cardNumber.replace(/\D/g, "").length !== 16) {
      setError("Enter the 16-digit test card number to continue.");
      setResult(null);
      return;
    }

    setError("");
    setResult(outcome);
  }

  return (
    <section className="rounded-2xl border border-[#e1e7df] bg-white p-6 sm:p-8">
      <div className="flex items-center gap-2 font-semibold text-teal-800">
        <ShieldCheck aria-hidden="true" className="size-5" />
        {liveMode ? "Secure payment via SSLCommerz" : "SSLCommerz sandbox payment"}
      </div>

      {!liveMode ? (
        <p className="mt-2 text-sm text-slate-500">Sandbox test only. No real payment will be taken.</p>
      ) : null}

      {callbackStatus ? (
        <p className={`mt-4 rounded-lg border px-3 py-2.5 text-sm ${callbackStatus === "success" ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-amber-200 bg-amber-50 text-amber-900"}`} role="status">
          {callbackStatus === "success"
            ? "SSLCommerz verified the payment. Your order is confirmed."
            : callbackStatus === "verification-failed"
              ? "The payment could not be verified. Your order has not been marked paid."
              : `Payment ${callbackStatus}. Your order has not been marked paid.`}
        </p>
      ) : null}

      {error ? <p className="mt-3 text-sm text-red-700" role="alert">{error}</p> : null}

      <button
        className="mt-5 h-12 rounded-lg bg-teal-700 px-5 font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60"
        disabled={isStartingPayment || callbackStatus === "success" || callbackStatus === "failed" || callbackStatus === "cancelled"}
        onClick={() => void startSslcommerzPayment()}
        type="button"
      >
        {isStartingPayment ? "Connecting to SSLCommerz..." : "Continue with SSLCommerz"}
      </button>

      {!liveMode ? (
        <>
          <div className="my-6 border-t border-[#e5e9e3]" />
          <p className="text-sm font-semibold text-[#20352f]">Local UI simulation</p>
          <label className="mt-3 block text-sm font-medium text-[#20352f]" htmlFor="test-card-number">
            Test card number
            <input
              autoComplete="off"
              className="mt-2 h-12 w-full rounded-xl border border-[#dfe5dc] px-4 font-normal tracking-wide outline-none transition focus:border-teal-700"
              id="test-card-number"
              inputMode="numeric"
              maxLength={19}
              onChange={(event) => {
                const digits = event.target.value.replace(/\D/g, "").slice(0, 16);
                setCardNumber(digits.replace(/(\d{4})(?=\d)/g, "$1 "));
                setError("");
                setResult(null);
              }}
              placeholder="4242 4242 4242 4242"
              value={cardNumber}
            />
          </label>
          {result ? (
            <p className={`mt-4 rounded-lg border px-3 py-2.5 text-sm ${result === "success" ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-red-200 bg-red-50 text-red-800"}`} role="status">
              {result === "success"
                ? "Local simulation succeeded. No order or payment record was changed."
                : "Local simulation failed. No order or payment record was changed."}
            </p>
          ) : null}
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              className="h-11 rounded-lg border border-[#cbd8d0] px-4 font-semibold text-[#20352f] transition hover:bg-[#f4f7f4]"
              onClick={() => simulatePayment("success")}
              type="button"
            >
              Simulate success
            </button>
            <button
              className="h-11 rounded-lg border border-[#cbd8d0] px-4 font-semibold text-[#20352f] transition hover:bg-[#f4f7f4]"
              onClick={() => simulatePayment("failure")}
              type="button"
            >
              Simulate failure
            </button>
          </div>
        </>
      ) : null}
    </section>
  );
}
