import { Suspense } from "react";
import { connection } from "next/server";
import { getAllAssets, getAllCategories } from "@/lib/assets";
import GalleryClient from "@/components/gallery/GalleryClient";

export default async function AssetsPage() {
  await connection();
  const assets = getAllAssets();
  const categories = getAllCategories();

  return (
    <>
      <div className="mb-10">
        <h1 className="text-3xl font-light tracking-tight text-gray-900">
          All Assets
        </h1>
      </div>
      <Suspense fallback={<div className="text-sm text-gray-500">Loading…</div>}>
        <GalleryClient assets={assets} categories={categories} />
      </Suspense>
    </>
  );
}
