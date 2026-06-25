"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Minus, Plus, RotateCw, ShoppingBag, Star } from "lucide-react";
import type { Product } from "@/lib/data";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { ThreeBottle } from "@/components/three-bottle";
import { useCart } from "@/lib/use-cart";
import { trackPixelEvent } from "@/lib/meta-pixel";

type ProductPageProps = {
  product: Product;
};

export function ProductPage({ product }: ProductPageProps) {
  const [imageIndex, setImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [rotation, setRotation] = useState(0);
  const { addItem } = useCart();
  const price = product.discountPrice ?? product.price;
  const related = products
    .filter((item) => item.id !== product.id && item.category === product.category)
    .concat(products.filter((item) => item.id !== product.id))
    .slice(0, 3);

  return (
    <main className="min-h-screen bg-white text-black">
      <div className="container-shell flex items-center justify-between py-8">
        <Link href="/" className="font-display text-2xl tracking-[0.12em]">
          YOUR SCENTS LAB
        </Link>
        <Link href="/cart" className="rounded-full bg-black px-5 py-3 text-sm text-white">
          Cart
        </Link>
      </div>
      <section className="container-shell grid gap-10 pb-16 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <motion.div
            className="relative aspect-[4/5] overflow-hidden rounded-lg bg-[#f6f3ee]"
            style={{ rotateY: `${rotation}deg` }}
          >
            <Image
              src={product.images[imageIndex]}
              alt={`${product.name} product image`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition duration-500"
            />
          </motion.div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {product.images.map((image, index) => (
              <button
                key={image}
                onClick={() => setImageIndex(index)}
                className={`relative aspect-square overflow-hidden rounded-lg border ${
                  imageIndex === index ? "border-black" : "border-neutral-200"
                }`}
                aria-label={`View image ${index + 1}`}
              >
                <Image src={image} alt="" fill sizes="160px" className="object-cover" />
              </button>
            ))}
          </div>
        </div>
        <div className="py-4">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-neutral-500">
            {product.category}
          </p>
          <h1 className="font-display mt-4 text-6xl leading-none">{product.name}</h1>
          <div className="mt-5 flex items-center gap-2">
            <Star size={18} className="fill-black" />
            <span className="font-semibold">{product.rating}</span>
            <span className="text-neutral-400">({product.reviews} reviews)</span>
          </div>
          <p className="mt-6 text-lg leading-8 text-neutral-700">{product.description}</p>
          <div className="mt-7 flex items-baseline gap-3">
            <span className="text-4xl font-semibold">${price}</span>
            {product.discountPrice ? (
              <span className="text-lg text-neutral-400 line-through">${product.price}</span>
            ) : null}
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-neutral-200 px-4 py-2 text-sm text-neutral-600"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <InfoPill label="Stock Status" value={`${product.stock} in stock`} />
            <InfoPill label="SKU" value={product.sku} />
            <InfoPill label="Gender" value={product.gender} />
            <InfoPill label="Concentration" value="Extrait style" />
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <div className="flex h-13 w-fit items-center rounded-full border border-neutral-300">
              <button
                onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                className="grid h-13 w-13 place-items-center"
                aria-label="Decrease quantity"
                title="Decrease"
              >
                <Minus size={17} />
              </button>
              <span className="min-w-10 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity((current) => current + 1)}
                className="grid h-13 w-13 place-items-center"
                aria-label="Increase quantity"
                title="Increase"
              >
                <Plus size={17} />
              </button>
            </div>
            <button
              onClick={() => {
                addItem(product, quantity);
                trackPixelEvent("AddToCart", {
                  content_name: product.name,
                  value: price * quantity,
                  currency: "USD"
                });
              }}
              className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-black px-7 text-sm font-semibold uppercase tracking-[0.16em] text-white"
            >
              <ShoppingBag size={18} />
              Add To Cart
            </button>
            <Link
              href="/checkout"
              onClick={() => addItem(product, quantity)}
              className="inline-flex h-13 items-center justify-center rounded-full border border-black px-7 text-sm font-semibold uppercase tracking-[0.16em]"
            >
              Buy Now
            </Link>
          </div>
          <label className="mt-8 flex items-center gap-3 text-sm text-neutral-600">
            <RotateCw size={18} />
            <span>360 view</span>
            <input
              type="range"
              min="0"
              max="360"
              value={rotation}
              onChange={(event) => setRotation(Number(event.target.value))}
              className="w-full accent-black"
              aria-label="360 product rotation"
            />
          </label>
        </div>
      </section>

      <section className="bg-black py-16 text-white">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="h-[420px] rounded-lg border border-white/10 bg-white/[0.03]">
            <ThreeBottle dark />
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-neutral-500">
              Fragrance Notes
            </p>
            <div className="mt-7 grid gap-4 md:grid-cols-3">
              <NoteBlock title="Top" notes={product.fragranceNotes.top} />
              <NoteBlock title="Heart" notes={product.fragranceNotes.heart} />
              <NoteBlock title="Base" notes={product.fragranceNotes.base} />
            </div>
            <div className="mt-8 rounded-lg border border-white/10 bg-white/[0.04] p-6">
              <video
                autoPlay
                muted
                loop
                playsInline
                poster={product.images[0]}
                className="h-56 w-full rounded-lg object-cover opacity-80"
              >
                <source src={product.video} type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </section>

      <section className="container-shell py-16">
        <div className="grid gap-5 md:grid-cols-3">
          {["Secure checkout", "Fast fulfillment", "Premium gift packaging"].map((item) => (
            <div key={item} className="luxury-card rounded-lg p-6">
              <Check className="mb-5" />
              <p className="font-semibold">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-shell pb-20">
        <h2 className="font-display text-5xl">Related Products</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </main>
  );
}

function InfoPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-neutral-200 p-4">
      <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">{label}</p>
      <p className="mt-2 font-semibold">{value}</p>
    </div>
  );
}

function NoteBlock({ title, notes }: { title: string; notes: string[] }) {
  return (
    <div className="dark-card rounded-lg p-6">
      <h3 className="font-display text-3xl">{title}</h3>
      <div className="mt-5 space-y-3 text-sm text-neutral-300">
        {notes.map((note) => (
          <p key={note}>{note}</p>
        ))}
      </div>
    </div>
  );
}

