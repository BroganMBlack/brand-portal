import Link from "next/link";
import Badge from "@/components/ui/Badge";
import type { Asset } from "@/lib/types";

interface AssetCardProps {
  asset: Asset;
}

export default function AssetCard({ asset }: AssetCardProps) {
  return (
    <Link
      href={`/asset/${asset.id}`}
      className="group flex flex-col rounded-xl border border-gray-200 bg-white shadow-sm transition hover:border-blue-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
    >
      <div className="flex h-40 items-center justify-center overflow-hidden rounded-t-xl bg-gray-50">
        {asset.color ? (
          <div
            className="h-full w-full"
            style={{ backgroundColor: asset.color.hex }}
          />
        ) : asset.previewFile ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={asset.previewFile}
            alt={asset.name}
            className="max-h-28 max-w-full object-contain p-4"
          />
        ) : (
          <span className="text-sm text-gray-400">No preview</span>
        )}
      </div>
      <div className="flex flex-col gap-2 p-4">
        <p className="truncate font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
          {asset.name}
        </p>
        <Badge>{asset.category}</Badge>
      </div>
    </Link>
  );
}
