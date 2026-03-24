import { Suspense } from "react";
import { getAllAssets, getAllCategories, getSiteConfig } from "@/lib/assets";
import GalleryClient from "@/components/gallery/GalleryClient";

export default function HomePage() {
  const assets = getAllAssets();
  const categories = getAllCategories();
  const site = getSiteConfig();

  return (
    <>
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
          Brand Assets
        </h1>
        <p className="mt-2 text-gray-500">{site.description}</p>
      </div>

      <Suspense fallback={<div className="text-sm text-gray-500">Loading…</div>}>
        <GalleryClient assets={assets} categories={categories} />
      </Suspense>
    </>
  );
}
