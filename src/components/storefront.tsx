"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  Sparkles,
  User,
  X
} from "lucide-react";
import {
  atelierImage,
  categories,
  collectionImage,
  heroImage,
  heroVideo,
  products,
  reviews
} from "@/lib/data";
import { useCart } from "@/lib/use-cart";
import { ProductCard } from "@/components/product-card";
import { ThreeBottle } from "@/components/three-bottle";
import { trackPixelEvent } from "@/lib/meta-pixel";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Best Sellers", href: "/shop?category=Best%20Sellers" },
  { label: "Men's Perfumes", href: "/shop?gender=Men" },
  { label: "Women's Perfumes", href: "/shop?gender=Women" },
  { label: "New Arrivals", href: "/shop?category=New%20Arrivals" },
  { label: "About Us", href: "/#about" },
  { label: "Contact Us", href: "/#contact" }
];

export function Storefront() {
  const { count } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    trackPixelEvent("PageView");
  }, []);

  const bestSellers = products.slice(0, 4);
  const arrivals = [...products].reverse().slice(0, 3);

  return (
    <main className="bg-white text-black">
      <header className="nav-blur fixed inset-x-0 top-0 z-50">
        <div className="container-shell flex min-h-20 items-center justify-between gap-5">
          <Link href="/" className="font-display text-2xl font-semibold tracking-[0.12em]">
            YOUR SCENTS LAB
          </Link>
          <nav className="hidden items-center gap-5 text-[13px] font-medium uppercase tracking-[0.18em] text-neutral-700 xl:flex">
            {navItems.map((item) => (
              <Link key={item.label} href={item.href} className="transition hover:text-black">
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <label className="flex h-11 min-w-[220px] items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 text-sm text-neutral-500">
              <Search size={16} />
              <input
                aria-label="Search fragrances"
                className="w-full bg-transparent outline-none"
                placeholder="Search scents"
              />
            </label>
            <IconLink href="/shop" label="Wishlist">
              <Heart size={18} />
            </IconLink>
            <IconLink href="/cart" label="Cart">
              <ShoppingBag size={18} />
              {count > 0 ? (
                <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-black px-1 text-[10px] text-white">
                  {count}
                </span>
              ) : null}
            </IconLink>
            <IconLink href="/admin" label="Account">
              <User size={18} />
            </IconLink>
          </div>
          <button
            className="rounded-full border border-neutral-200 p-3 lg:hidden"
            onClick={() => setMobileOpen((current) => !current)}
            aria-label="Toggle menu"
            title="Menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {mobileOpen ? (
          <div className="border-t border-neutral-200 bg-white px-5 py-5 lg:hidden">
            <div className="grid gap-3 text-sm uppercase tracking-[0.18em]">
              {navItems.map((item) => (
                <Link key={item.label} href={item.href} onClick={() => setMobileOpen(false)}>
                  {item.label}
                </Link>
              ))}
              <Link href="/cart">Cart</Link>
              <Link href="/admin">Account</Link>
            </div>
          </div>
        ) : null}
      </header>

      <section className="hero-sheen grain relative min-h-[92vh] overflow-hidden pt-24">
        <div className="absolute inset-0">
          <Image
            src={heroImage}
            alt="Luxury perfume bottle in cinematic light"
            fill
            priority
            sizes="100vw"
            className="slow-pan object-cover opacity-28"
          />
          {!videoError ? (
            <video
              className="absolute inset-0 h-full w-full object-cover opacity-35 mix-blend-multiply"
              autoPlay
              muted
              loop
              playsInline
              poster={heroImage}
              onError={() => setVideoError(true)}
            >
              <source src={heroVideo} type="video/mp4" />
            </video>
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-white/35" />
        </div>
        {Array.from({ length: 12 }).map((_, index) => (
          <span
            key={index}
            className="floating-particle"
            style={{
              left: `${12 + index * 7}%`,
              top: `${18 + (index % 5) * 13}%`,
              animationDelay: `${index * 0.45}s`
            }}
          />
        ))}
        <div className="container-shell relative grid min-h-[calc(92vh-6rem)] items-center gap-10 py-12 lg:grid-cols-[1fr_520px]">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em]">
              <Sparkles size={15} />
              Luxury perfume house
            </div>
            <h1 className="font-display text-6xl leading-[0.92] tracking-normal sm:text-7xl lg:text-8xl">
              YOUR SCENTS LAB
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-8 text-neutral-700 sm:text-2xl">
              Crafted For Those Who Leave A Lasting Impression
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/shop"
                className="inline-flex h-13 items-center justify-center rounded-full bg-black px-7 text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-neutral-800"
              >
                Shop Now
              </Link>
              <Link
                href="#collection"
                className="inline-flex h-13 items-center justify-center rounded-full border border-black px-7 text-sm font-semibold uppercase tracking-[0.18em] transition hover:bg-black hover:text-white"
              >
                Explore Collection
              </Link>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="relative h-[440px] lg:h-[590px]"
          >
            <ThreeBottle />
          </motion.div>
        </div>
      </section>

      <section id="collection" className="container-shell py-20">
        <SectionHeader
          eyebrow="Best Sellers"
          title="High-retention scents built for memory"
          actionHref="/shop"
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="bg-black py-20 text-white">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative min-h-[520px] overflow-hidden rounded-lg">
            <Image
              src={collectionImage}
              alt="Luxury fragrance bottle with shadow and glass highlights"
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover opacity-82"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-neutral-400">
              Featured Collection
            </p>
            <h2 className="font-display mt-4 text-5xl leading-tight sm:text-6xl">
              Arabian depth, modern restraint.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-300">
              Saffron, oud, rose, amber, and mineral musk are composed with a clean
              contemporary signature for long wear and quiet projection.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {["48h maceration", "28% extrait style", "Vegan formula"].map((item) => (
                <div key={item} className="dark-card rounded-lg p-5">
                  <p className="text-sm uppercase tracking-[0.2em] text-neutral-400">{item}</p>
                </div>
              ))}
            </div>
            <Link
              href="/shop?category=Arabian%20Collection"
              className="mt-10 inline-flex w-fit rounded-full bg-white px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-black"
            >
              View Arabian Collection
            </Link>
          </div>
        </div>
      </section>

      <section className="container-shell py-20">
        <SectionHeader eyebrow="New Arrivals" title="Fresh drops from the lab" actionHref="/shop" />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {arrivals.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-[#f7f7f4] py-20">
        <div className="container-shell grid gap-7 lg:grid-cols-2">
          <CollectionPanel
            title="Men's Collection"
            text="Cedar, tea, vetiver, and polished woods for tailored presence."
            href="/shop?gender=Men"
            image={atelierImage}
          />
          <CollectionPanel
            title="Women's Collection"
            text="Rose, iris, white amber, and luminous musks for elegant softness."
            href="/shop?gender=Women"
            image={collectionImage}
          />
        </div>
      </section>

      <section id="about" className="container-shell py-20">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-neutral-500">
              Fragrance Architecture
            </p>
            <h2 className="font-display mt-4 text-5xl leading-tight">Designed like atmosphere.</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {categories.slice(0, 6).map((category, index) => (
              <Link
                key={category}
                href={`/shop?category=${encodeURIComponent(category)}`}
                className="luxury-card rounded-lg p-6"
              >
                <span className="font-display text-4xl text-neutral-300">0{index + 1}</span>
                <h3 className="mt-6 text-lg font-semibold">{category}</h3>
                <p className="mt-3 text-sm leading-6 text-neutral-600">
                  Curated for a precise mood, season, and signature trail.
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-black py-20 text-white">
        <div className="container-shell">
          <SectionHeader
            eyebrow="Customer Reviews"
            title="A scent trail people remember"
            inverted
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {reviews.map((review, index) => (
              <motion.article
                key={review.name}
                initial={{ opacity: 0, rotateX: 12, y: 20 }}
                whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="dark-card rounded-lg p-7"
              >
                <div className="mb-7 flex gap-1">
                  {Array.from({ length: review.rating }).map((_, starIndex) => (
                    <span key={starIndex}>*</span>
                  ))}
                </div>
                <h3 className="font-display text-3xl">{review.title}</h3>
                <p className="mt-4 text-sm leading-7 text-neutral-300">{review.text}</p>
                <p className="mt-6 text-xs uppercase tracking-[0.24em] text-neutral-500">
                  {review.name}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="container-shell py-20">
        <div className="light-glass grid gap-8 rounded-lg p-6 md:p-10 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-500">
              Newsletter
            </p>
            <h2 className="font-display mt-4 text-5xl">Lab notes, launches, private drops.</h2>
          </div>
          <form className="flex flex-col justify-center gap-3 sm:flex-row">
            <label className="sr-only" htmlFor="newsletter-email">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              placeholder="Email address"
              className="h-13 flex-1 rounded-full border border-neutral-300 px-5 outline-none focus:border-black"
            />
            <button className="h-13 rounded-full bg-black px-7 text-sm font-semibold uppercase tracking-[0.18em] text-white">
              Subscribe
            </button>
          </form>
        </div>
      </section>

      <footer className="border-t border-neutral-200 py-10">
        <div className="container-shell flex flex-col gap-4 text-sm text-neutral-600 md:flex-row md:items-center md:justify-between">
          <p className="font-display text-xl text-black">YOUR SCENTS LAB</p>
          <p>Luxury perfume commerce, analytics, and brand operations.</p>
        </div>
      </footer>
    </main>
  );
}

function IconLink({
  href,
  label,
  children
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="relative grid h-11 w-11 place-items-center rounded-full border border-neutral-200 bg-white transition hover:border-black"
      aria-label={label}
      title={label}
    >
      {children}
    </Link>
  );
}

function SectionHeader({
  eyebrow,
  title,
  actionHref,
  inverted = false
}: {
  eyebrow: string;
  title: string;
  actionHref?: string;
  inverted?: boolean;
}) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <p
          className={`text-xs font-semibold uppercase tracking-[0.32em] ${
            inverted ? "text-neutral-500" : "text-neutral-500"
          }`}
        >
          {eyebrow}
        </p>
        <h2 className="font-display mt-3 max-w-2xl text-5xl leading-tight">{title}</h2>
      </div>
      {actionHref ? (
        <Link
          href={actionHref}
          className={`inline-flex w-fit rounded-full border px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] ${
            inverted
              ? "border-white/30 text-white hover:bg-white hover:text-black"
              : "border-black text-black hover:bg-black hover:text-white"
          }`}
        >
          View all
        </Link>
      ) : null}
    </div>
  );
}

function CollectionPanel({
  title,
  text,
  href,
  image
}: {
  title: string;
  text: string;
  href: string;
  image: string;
}) {
  return (
    <Link href={href} className="group relative min-h-[420px] overflow-hidden rounded-lg">
      <Image
        src={image}
        alt={title}
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-cover transition duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-8 text-white">
        <h3 className="font-display text-5xl">{title}</h3>
        <p className="mt-4 max-w-md text-sm leading-7 text-neutral-200">{text}</p>
      </div>
    </Link>
  );
}
