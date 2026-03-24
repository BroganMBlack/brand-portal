import { connection } from "next/server";
import Link from "next/link";
import { getAllAssets } from "@/lib/assets";
import AssetCard from "@/components/gallery/AssetCard";
import GuidelineShortcuts from "@/components/home/GuidelineShortcuts";
import QuickLinks from "@/components/home/QuickLinks";

export default async function HomePage() {
  await connection();
  const assets = getAllAssets();
  const featured = assets.filter((a) => a.featured);

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="border-b border-gray-100 pb-20 pt-16 lg:pb-28 lg:pt-24">
        <div className="grid items-end gap-12 lg:grid-cols-[3fr_2fr] lg:gap-24">
          <div>
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              Softwire
            </p>
            <h1 className="text-5xl font-bold leading-[1.06] tracking-tight text-gray-900 lg:text-7xl">
              Welcome to the<br />Brand Portal
            </h1>
          </div>

          <div className="flex flex-col justify-end lg:pb-1">
            <p className="text-base leading-relaxed text-gray-500 lg:text-lg">
              One place for every official Softwire asset — logos, colours,
              typography, and sales collateral.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/assets"
                className="inline-flex items-center gap-2 rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gray-700"
              >
                Browse all assets
                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
              <Link
                href="/sales-collateral"
                className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600 transition-colors hover:border-gray-900 hover:text-gray-900"
              >
                Sales Collateral
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Brand guidelines ─────────────────────────────────── */}
      <section className="py-16 lg:py-20">
        <p className="mb-8 text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
          Brand Guidelines
        </p>
        <GuidelineShortcuts />
      </section>

      {/* ── Quick links ──────────────────────────────────────── */}
      <section className="border-t border-gray-100 py-16 lg:py-20">
        <p className="mb-8 text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
          Quick Links
        </p>
        <QuickLinks />
      </section>

      {/* ── Popular assets ───────────────────────────────────── */}
      {featured.length > 0 && (
        <section className="border-t border-gray-100 py-16 lg:py-20">
          <p className="mb-8 text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
            Popular Assets
          </p>
          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            {featured.map((asset) => (
              <AssetCard key={asset.id} asset={asset} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
