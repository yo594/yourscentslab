"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Star } from "lucide-react";
import type { Product } from "@/lib/data";
import { useCart } from "@/lib/use-cart";
import { trackPixelEvent } from "@/lib/meta-pixel";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const price = product.discountPrice ?? product.price;

  return (
    <motion.article
      whileHover={{ y: -8 }}
      className="luxury-card group overflow-hidden rounded-lg"
    >
      <Link
        href={`/product/${product.slug}`}
        className="relative block aspect-[4/5] overflow-hidden bg-[#f5f3ee]"
        onClick={() => trackPixelEvent("ViewContent", { content_name: product.name })}
      >
        <Image
          src={product.images[0]}
          alt={`${product.name} bottle`}
          fill
          sizes="(max-width: 768px) 92vw, 360px"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute left-4 top-4 rounded-full bg-white/88 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-black">
          {product.category}
        </div>
      </Link>
      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <Link href={`/product/${product.slug}`}>
              <h3 className="font-display text-2xl leading-none">{product.name}</h3>
            </Link>
            <p className="mt-2 line-clamp-2 text-sm leading-6 text-neutral-600">
              {product.description}
            </p>
          </div>
          <button
            className="rounded-full border border-neutral-200 p-2 transition hover:border-black"
            aria-label={`Add ${product.name} to wishlist`}
            title="Wishlist"
          >
            <Heart size={18} />
          </button>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Star size={16} className="fill-black" />
          <span>{product.rating}</span>
          <span className="text-neutral-400">({product.reviews})</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-semibold">${price}</span>
            {product.discountPrice ? (
              <span className="text-sm text-neutral-400 line-through">${product.price}</span>
            ) : null}
          </div>
          <button
            className="inline-flex h-11 items-center gap-2 rounded-full bg-black px-4 text-sm font-semibold text-white transition hover:bg-neutral-800"
            onClick={() => {
              addItem(product);
              trackPixelEvent("AddToCart", {
                content_name: product.name,
                value: price,
                currency: "USD"
              });
            }}
          >
            <ShoppingBag size={17} />
            Add
          </button>
        </div>
      </div>
    </motion.article>
  );
}

