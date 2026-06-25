"use client";

import { useState } from "react";
import Link from "next/link";
import { Banknote, CreditCard, Landmark, ShieldCheck } from "lucide-react";
import { useCart } from "@/lib/use-cart";
import { trackPixelEvent } from "@/lib/meta-pixel";

const paymentMethods = [
  { label: "Cash On Delivery", icon: Banknote },
  { label: "Bank Transfer", icon: Landmark },
  { label: "Stripe", icon: CreditCard },
  { label: "PayPal", icon: ShieldCheck }
];

export function CheckoutPage() {
  const { subtotal, items, clearCart } = useCart();
  const [payment, setPayment] = useState(paymentMethods[0].label);
  const [placed, setPlaced] = useState(false);
  const total = subtotal ? subtotal + 18 + subtotal * 0.082 : 354.6;

  return (
    <main className="min-h-screen bg-white text-black">
      <div className="container-shell flex items-center justify-between py-8">
        <Link href="/" className="font-display text-2xl tracking-[0.12em]">
          YOUR SCENTS LAB
        </Link>
        <Link href="/cart" className="rounded-full border border-black px-5 py-3 text-sm">
          Cart
        </Link>
      </div>
      <section className="container-shell grid gap-8 pb-20 lg:grid-cols-[1fr_380px]">
        <form
          className="rounded-lg border border-neutral-200 p-6 md:p-8"
          onSubmit={(event) => {
            event.preventDefault();
            trackPixelEvent("Purchase", { value: total, currency: "USD" });
            clearCart();
            setPlaced(true);
          }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-neutral-500">
            Professional Checkout
          </p>
          <h1 className="font-display mt-3 text-6xl">Complete your order.</h1>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {["Name", "Phone", "Email", "Address", "City", "Country"].map((field) => (
              <label key={field} className={field === "Address" ? "md:col-span-2" : ""}>
                <span className="text-sm text-neutral-500">{field}</span>
                <input
                  required
                  type={field === "Email" ? "email" : "text"}
                  className="mt-2 h-13 w-full rounded-full border border-neutral-300 px-5 outline-none focus:border-black"
                />
              </label>
            ))}
          </div>
          <div className="mt-8">
            <p className="mb-3 text-sm text-neutral-500">Payment Method</p>
            <div className="grid gap-3 md:grid-cols-2">
              {paymentMethods.map(({ label, icon: Icon }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setPayment(label)}
                  className={`flex h-14 items-center gap-3 rounded-full border px-5 text-left ${
                    payment === label ? "border-black bg-black text-white" : "border-neutral-300"
                  }`}
                >
                  <Icon size={18} />
                  {label}
                </button>
              ))}
            </div>
          </div>
          <button className="mt-8 h-13 rounded-full bg-black px-8 text-sm font-semibold uppercase tracking-[0.16em] text-white">
            Place Order
          </button>
          {placed ? (
            <p className="mt-5 rounded-lg bg-[#f4f4ef] p-4 text-sm">
              Order placed. Admin dashboard now has a purchase event ready to process.
            </p>
          ) : null}
        </form>
        <aside className="h-fit rounded-lg bg-black p-6 text-white">
          <h2 className="font-display text-4xl">Order</h2>
          <div className="mt-6 space-y-4 text-sm text-neutral-300">
            <div className="flex justify-between">
              <span>Items</span>
              <span>{items.length || 2}</span>
            </div>
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${(subtotal || 300).toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>$18.00</span>
            </div>
            <div className="flex justify-between">
              <span>Estimated tax</span>
              <span>${((subtotal || 300) * 0.082).toFixed(2)}</span>
            </div>
            <div className="border-t border-white/10 pt-5 text-lg font-semibold text-white">
              <div className="flex justify-between">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}

