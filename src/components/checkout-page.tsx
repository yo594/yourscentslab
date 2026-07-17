"use client";

import { useState } from "react";
import Link from "next/link";
import { Banknote, CreditCard, Landmark, ShieldCheck } from "lucide-react";
import { useCart } from "@/lib/use-cart";
import { trackPixelEvent } from "@/lib/meta-pixel";
import { ThreeBottle } from "@/components/three-bottle";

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
  const hasItems = items.length > 0;
  const shipping = hasItems ? 18 : 0;
  const tax = subtotal * 0.082;
  const total = subtotal + shipping + tax;

  return (
    <main className="min-h-screen bg-white text-black">
      <section className="container-shell grid gap-8 pt-28 pb-20 sm:pt-32 lg:grid-cols-[1fr_380px]">
        <form
          className="rounded-lg border border-neutral-200 p-6 md:p-8"
          onSubmit={(event) => {
            event.preventDefault();
            if (!hasItems) {
              return;
            }
            trackPixelEvent("Purchase", { value: total, currency: "USD" });
            clearCart();
            setPlaced(true);
          }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-neutral-500">
            Professional Checkout
          </p>
          <h1 className="font-display mt-3 text-5xl sm:text-6xl">Complete your order.</h1>
          {!hasItems ? (
            <div className="mt-6 rounded-lg border border-neutral-200 bg-[#f7f7f4] p-5 text-sm text-neutral-700">
              Your cart is empty. Add a fragrance before placing an order.
              <Link href="/shop" className="ml-2 font-semibold text-black underline">
                Shop now
              </Link>
            </div>
          ) : null}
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
          <button
            disabled={!hasItems}
            className="mt-8 h-13 rounded-full bg-black px-8 text-sm font-semibold uppercase tracking-[0.16em] text-white disabled:cursor-not-allowed disabled:bg-neutral-300 disabled:text-neutral-500"
          >
            Place Order
          </button>
          {placed ? (
            <p className="mt-5 rounded-lg bg-[#f4f4ef] p-4 text-sm">
              Order placed. Admin dashboard now has a purchase event ready to process.
            </p>
          ) : null}
        </form>
        <aside className="h-fit rounded-lg bg-black p-6 text-white">
          <div className="mb-6 h-56 overflow-hidden rounded-lg border border-white/10 bg-white/[0.03]">
            <ThreeBottle dark />
          </div>
          <h2 className="font-display text-4xl">Order</h2>
          <div className="mt-6 space-y-4 text-sm text-neutral-300">
            <div className="flex justify-between">
              <span>Items</span>
              <span>{items.length}</span>
            </div>
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>${shipping.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Estimated tax</span>
              <span>${tax.toFixed(2)}</span>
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
