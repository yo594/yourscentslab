import { Suspense } from "react";
import { ShopPage } from "@/components/shop-page";
import { categories } from "@/lib/data";

export const metadata = {
  title: "Shop | Your Scents Lab"
};

type ShopRouteProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

function readParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function Shop({ searchParams }: ShopRouteProps) {
  const params = searchParams ? await searchParams : {};
  const query = readParam(params.q) ?? "";
  const categoryParam = readParam(params.category);
  const genderParam = readParam(params.gender);
  const category = categoryParam && categories.includes(categoryParam) ? categoryParam : "All";
  const gender =
    genderParam && ["Men", "Women", "Unisex"].includes(genderParam) ? genderParam : "All";
  const filterKey = `${query}-${category}-${gender}`;

  return (
    <Suspense fallback={<div className="min-h-screen bg-white pt-28" />}>
      <ShopPage key={filterKey} initialQuery={query} initialCategory={category} initialGender={gender} />
    </Suspense>
  );
}
