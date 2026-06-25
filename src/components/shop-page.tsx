"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, SlidersHorizontal } from "lucide-react";
import { categories, products } from "@/lib/data";
import { ProductCard } from "@/components/product-card";

export function ShopPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [gender, setGender] = useState("All");

  const filtered = useMemo(() => {
    return products.filter((product) => {
      const matchesQuery = `${product.name} ${product.description} ${product.tags.join(" ")}`
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesCategory = category === "All" || product.category === category;
      const matchesGender = gender === "All" || product.gender === gender;

      return matchesQuery && matchesCategory && matchesGender && product.enabled;
    });
  }, [category, gender, query]);

  return (
    <main className="min-h-screen bg-white text-black">
      <div className="container-shell py-8">
        <Link href="/" className="font-display text-2xl tracking-[0.12em]">
          YOUR SCENTS LAB
        </Link>
      </div>
      <section className="border-y border-neutral-200 bg-[#f7f7f4] py-14">
        <div className="container-shell">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-neutral-500">
            Shop
          </p>
          <h1 className="font-display mt-3 text-6xl leading-tight">Discover your next signature.</h1>
          <div className="mt-9 grid gap-3 lg:grid-cols-[1fr_260px_220px]">
            <label className="flex h-13 items-center gap-3 rounded-full border border-neutral-300 bg-white px-5">
              <Search size={18} />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="w-full bg-transparent outline-none"
                placeholder="Search by note, mood, or scent"
              />
            </label>
            <label className="flex h-13 items-center gap-3 rounded-full border border-neutral-300 bg-white px-5">
              <SlidersHorizontal size={18} />
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="w-full bg-transparent outline-none"
                aria-label="Category"
              >
                <option>All</option>
                {categories.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <select
              value={gender}
              onChange={(event) => setGender(event.target.value)}
              className="h-13 rounded-full border border-neutral-300 bg-white px-5 outline-none"
              aria-label="Gender"
            >
              <option>All</option>
              <option>Men</option>
              <option>Women</option>
              <option>Unisex</option>
            </select>
          </div>
        </div>
      </section>
      <section className="container-shell py-14">
        <div className="mb-8 flex items-center justify-between">
          <p className="text-sm text-neutral-600">{filtered.length} products</p>
          <Link href="/cart" className="rounded-full bg-black px-5 py-3 text-sm text-white">
            View Cart
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}

