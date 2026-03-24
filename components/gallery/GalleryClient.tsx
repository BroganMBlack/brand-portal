"use client";
import { useSearchParams } from "next/navigation";
import CategoryFilter from "./CategoryFilter";
import AssetGrid from "./AssetGrid";
import type { Asset, Category } from "@/lib/types";

interface GalleryClientProps {
  assets: Asset[];
  categories: Category[];
}

export default function GalleryClient({ assets, categories }: GalleryClientProps) {
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category") ?? "all";

  const filtered =
    activeCategory === "all"
      ? assets
      : assets.filter((a) => a.category === activeCategory);

  return (
    <>
      <CategoryFilter categories={categories} />
      <AssetGrid assets={filtered} />
    </>
  );
}
