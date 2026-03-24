import { connection } from "next/server";
import { getSalesCollateralSections, getAssetsBySalesSection } from "@/lib/assets";
import AssetCard from "@/components/gallery/AssetCard";
import CollapsibleSection from "@/components/sales-collateral/CollapsibleSection";

export const metadata = {
  title: "Sales Collateral",
};

export default async function SalesCollateralPage() {
  await connection();
  const sections = getSalesCollateralSections();

  return (
    <div className="flex gap-10">
      {/* Sidebar */}
      <aside className="hidden w-44 shrink-0 lg:block">
        <nav className="sticky top-8 flex flex-col gap-1">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-gray-400">
            Sections
          </p>
          {sections.map((section) => (
            <a
              key={section.slug}
              href={`#${section.slug}`}
              className="rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-brand-tint hover:text-brand transition-colors"
            >
              {section.label}
            </a>
          ))}
        </nav>
      </aside>

      {/* Main content */}
      <div className="min-w-0 flex-1">
        <div className="mb-10">
          <h1 className="text-3xl font-light tracking-tight text-gray-900">
            Sales Collateral
          </h1>
          <p className="mt-2 text-gray-500">
            Presentation templates and sales materials for client-facing work.
          </p>
        </div>

        <div className="flex flex-col gap-14">
          {sections.map((section) => {
            const assets = getAssetsBySalesSection(section.slug);
            return (
              <CollapsibleSection
                key={section.slug}
                id={section.slug}
                label={section.label}
                description={section.description}
              >
                {assets.length > 0 ? (
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {assets.map((asset) => (
                      <AssetCard key={asset.id} asset={asset} />
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-400">No templates added yet.</p>
                )}
              </CollapsibleSection>
            );
          })}
        </div>
      </div>
    </div>
  );
}
