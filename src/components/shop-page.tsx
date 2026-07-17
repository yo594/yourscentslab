"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, SlidersHorizontal } from "lucide-react";
import { categories, products } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { ThreeBottle } from "@/components/three-bottle";

type ShopPageProps = {
  initialQuery?: string;
  initialCategory?: string;
  initialGender?: string;
};

export function ShopPage({
  initialQuery = "",
  initialCategory = "All",
  initialGender = "All"
}: ShopPageProps) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [gender, setGender] = useState(initialGender);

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
      <section className="border-b border-neutral-200 bg-[#f7f7f4] pt-28 pb-14 sm:pt-32">
        <div className="container-shell grid items-center gap-8 lg:grid-cols-[1fr_380px]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-neutral-500">
              Shop
            </p>
            <h1 className="font-display mt-3 text-5xl leading-tight sm:text-6xl">
              Discover your next signature.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-neutral-600">
              Filter every collection from the same page, then open any scent for a full
              product experience.
            </p>
          </div>
          <div className="h-[340px]">
            <ThreeBottle />
          </div>
          <div className="lg:col-span-2">
            <div className="grid gap-3 lg:grid-cols-[1fr_260px_220px]">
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
        </div>
      </section>
      <section className="container-shell py-14">
        <div className="mb-8 flex items-center justify-between">
          <p className="text-sm text-neutral-600">{filtered.length} products</p>
          <Link href="/cart" className="rounded-full bg-black px-5 py-3 text-sm text-white">
            View Cart
          </Link>
        </div>
        {filtered.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-neutral-200 bg-[#f7f7f4] p-8 text-center">
            <p className="font-display text-3xl">No scents found</p>
            <button
              className="mt-5 rounded-full bg-black px-5 py-3 text-sm text-white"
              onClick={() => {
                setQuery("");
                setCategory("All");
                setGender("All");
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
