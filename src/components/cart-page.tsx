"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { products } from "@/lib/data";
import { useCart } from "@/lib/use-cart";

export function CartPage() {
  const { items, subtotal, updateQuantity, removeItem, addItem } = useCart();
  const [coupon, setCoupon] = useState("");
  const [country, setCountry] = useState("US");
  const discount = coupon.trim().toUpperCase() === "LAB10" ? subtotal * 0.1 : 0;
  const shipping = country === "US" ? 12 : 28;
  const tax = useMemo(() => Math.max(subtotal - discount, 0) * 0.082, [discount, subtotal]);
  const total = Math.max(subtotal - discount, 0) + shipping + tax;
  const displayItems = items.length ? items : products.slice(0, 2).map((product) => ({
    id: product.id,
    slug: product.slug,
    name: product.name,
    price: product.discountPrice ?? product.price,
    image: product.images[0],
    quantity: 1
  }));

  return (
    <main className="min-h-screen bg-white text-black">
      <div className="container-shell flex items-center justify-between py-8">
        <Link href="/" className="font-display text-2xl tracking-[0.12em]">
          YOUR SCENTS LAB
        </Link>
        <Link href="/shop" className="rounded-full border border-black px-5 py-3 text-sm">
          Continue Shopping
        </Link>
      </div>
      <section className="container-shell grid gap-8 pb-20 lg:grid-cols-[1fr_380px]">
        <div>
          <h1 className="font-display text-6xl">Shopping Cart</h1>
          <div className="mt-8 space-y-4">
            {displayItems.map((item) => (
              <article key={item.id} className="luxury-card grid gap-4 rounded-lg p-4 sm:grid-cols-[120px_1fr_auto]">
                <div className="relative aspect-square overflow-hidden rounded-lg bg-[#f5f3ee]">
                  <Image src={item.image} alt={item.name} fill sizes="120px" className="object-cover" />
                </div>
                <div>
                  <Link href={`/product/${item.slug}`} className="font-display text-3xl">
                    {item.name}
                  </Link>
                  <p className="mt-2 text-sm text-neutral-500">${item.price} each</p>
                  <div className="mt-5 flex h-11 w-fit items-center rounded-full border border-neutral-300">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="grid h-11 w-11 place-items-center"
                      aria-label="Decrease quantity"
                      title="Decrease"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="min-w-9 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="grid h-11 w-11 place-items-center"
                      aria-label="Increase quantity"
                      title="Increase"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
                <div className="flex items-start justify-between gap-4 sm:flex-col sm:items-end">
                  <p className="text-lg font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="rounded-full border border-neutral-200 p-3"
                    aria-label="Remove item"
                    title="Remove"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </article>
            ))}
          </div>
          {items.length === 0 ? (
            <button
              onClick={() => products.slice(0, 2).forEach((product) => addItem(product))}
              className="mt-5 rounded-full bg-black px-5 py-3 text-sm text-white"
            >
              Add curated selection
            </button>
          ) : null}
        </div>

        <aside className="h-fit rounded-lg border border-neutral-200 bg-[#f8f8f5] p-6">
          <h2 className="font-display text-4xl">Order Summary</h2>
          <div className="mt-6 space-y-4 text-sm">
            <label className="block">
              <span className="text-neutral-500">Coupon</span>
              <input
                value={coupon}
                onChange={(event) => setCoupon(event.target.value)}
                placeholder="LAB10"
                className="mt-2 h-12 w-full rounded-full border border-neutral-300 px-4 outline-none focus:border-black"
              />
            </label>
            <label className="block">
              <span className="text-neutral-500">Shipping Country</span>
              <select
                value={country}
                onChange={(event) => setCountry(event.target.value)}
                className="mt-2 h-12 w-full rounded-full border border-neutral-300 px-4 outline-none focus:border-black"
              >
                <option value="US">United States</option>
                <option value="PK">Pakistan</option>
                <option value="AE">United Arab Emirates</option>
                <option value="GB">United Kingdom</option>
              </select>
            </label>
            <SummaryRow label="Subtotal" value={subtotal || 300} />
            <SummaryRow label="Discount" value={discount} />
            <SummaryRow label="Shipping" value={shipping} />
            <SummaryRow label="Tax" value={tax || 24.6} />
            <div className="border-t border-neutral-300 pt-4">
              <SummaryRow label="Total" value={items.length ? total : 336.6} strong />
            </div>
          </div>
          <Link
            href="/checkout"
            className="mt-7 inline-flex h-13 w-full items-center justify-center rounded-full bg-black px-6 text-sm font-semibold uppercase tracking-[0.16em] text-white"
          >
            Checkout
          </Link>
        </aside>
      </section>
    </main>
  );
}

function SummaryRow({
  label,
  value,
  strong = false
}: {
  label: string;
  value: number;
  strong?: boolean;
}) {
  return (
    <div className={`flex justify-between ${strong ? "text-lg font-semibold" : ""}`}>
      <span>{label}</span>
      <span>${value.toFixed(2)}</span>
    </div>
  );
}

