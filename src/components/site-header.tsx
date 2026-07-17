"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useCart } from "@/lib/use-cart";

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

export function SiteHeader() {
  const { count } = useCart();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = search.trim();

    if (query) {
      router.push(`/shop?q=${encodeURIComponent(query)}`);
    } else {
      router.push("/shop");
    }

    setMobileOpen(false);
  };

  return (
    <header className="nav-blur fixed inset-x-0 top-0 z-50">
      <div className="container-shell flex min-h-16 items-center justify-between gap-3 py-2 lg:min-h-18">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="font-display max-w-[190px] text-lg font-semibold leading-none tracking-normal sm:max-w-none sm:text-2xl"
        >
          YOUR SCENTS LAB
        </Link>
        <div className="hidden items-center gap-3 lg:flex">
          <form
            onSubmit={handleSearch}
            className="hidden h-11 w-[180px] items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 text-sm text-neutral-500 xl:flex"
          >
            <Search size={16} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search fragrances"
              className="w-full bg-transparent outline-none"
              placeholder="Search scents"
            />
          </form>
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
        <div className="flex items-center gap-2 lg:hidden">
          <IconLink href="/cart" label="Cart">
            <ShoppingBag size={18} />
            {count > 0 ? (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-black px-1 text-[10px] text-white">
                {count}
              </span>
            ) : null}
          </IconLink>
          <button
            className="grid h-11 w-11 place-items-center rounded-full border border-neutral-200 bg-white"
            onClick={() => setMobileOpen((current) => !current)}
            aria-label="Toggle menu"
            title="Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <nav className="hidden border-t border-neutral-200/80 sm:block">
        <div className="container-shell luxury-scrollbar flex gap-2 overflow-x-auto py-2 text-[11px] font-semibold uppercase tracking-normal text-neutral-700 xl:justify-center xl:tracking-[0.12em]">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="shrink-0 rounded-full px-3 py-2 transition hover:bg-black hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
      {mobileOpen ? (
        <div className="border-t border-neutral-200 bg-white px-5 py-5 shadow-xl lg:hidden">
          <form
            onSubmit={handleSearch}
            className="mb-5 flex h-12 items-center gap-3 rounded-full border border-neutral-200 px-4 text-sm text-neutral-500"
          >
            <Search size={17} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search fragrances"
              className="w-full bg-transparent outline-none"
              placeholder="Search scents"
            />
          </form>
          <div className="grid gap-3 text-sm uppercase tracking-normal">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2 py-2 hover:bg-neutral-100"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 grid grid-cols-3 gap-2 border-t border-neutral-200 pt-4">
              <IconLink href="/shop" label="Wishlist">
                <Heart size={18} />
              </IconLink>
              <IconLink href="/cart" label="Cart">
                <ShoppingBag size={18} />
              </IconLink>
              <IconLink href="/admin" label="Account">
                <User size={18} />
              </IconLink>
            </div>
          </div>
        </div>
      ) : null}
    </header>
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
