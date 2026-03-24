import { connection } from "next/server";
import { getAllAssets, getSiteConfig } from "@/lib/assets";
import AssetCard from "@/components/gallery/AssetCard";
import QuickLinks from "@/components/home/QuickLinks";
import GuidelineShortcuts from "@/components/home/GuidelineShortcuts";

export default async function HomePage() {
  await connection();
  const assets = getAllAssets();
  const site = getSiteConfig();
  const featured = assets.filter((a) => a.featured);

  return (
    <>
      <div className="mb-10">
        <h1 className="text-3xl font-light tracking-tight text-gray-900">
          Brand Assets
        </h1>
        <p className="mt-2 text-gray-500">{site.description}</p>
      </div>

      {featured.length > 0 && (
        <section className="mb-12">
          <h2 className="mb-5 text-lg font-bold text-gray-900">Popular Assets</h2>
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {featured.map((asset) => (
              <AssetCard key={asset.id} asset={asset} />
            ))}
          </div>
        </section>
      )}

      <QuickLinks />

      <GuidelineShortcuts />
    </>
  );
}
