import Link from "next/link";
import AssetPreview from "./AssetPreview";
import DownloadButton from "./DownloadButton";
import Badge from "@/components/ui/Badge";
import type { Asset } from "@/lib/types";

interface AssetDetailProps {
  asset: Asset;
}

export default function AssetDetail({ asset }: AssetDetailProps) {
  return (
    <div>
      <div className="mb-6">
        <Link
          href="/"
          className="text-sm text-blue-600 hover:underline"
        >
          ← Back to all assets
        </Link>
      </div>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="flex min-h-64 items-center justify-center rounded-2xl border border-gray-200 bg-white p-8">
          <AssetPreview asset={asset} />
        </div>

        <div className="space-y-6">
          <div>
            <div className="mb-2">
              <Badge>{asset.category}</Badge>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">{asset.name}</h1>
            <p className="mt-2 text-gray-600">{asset.description}</p>
          </div>

          {asset.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {asset.tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          {asset.usage && (
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
              <p className="text-sm text-amber-800">
                <span className="font-semibold">Usage guidelines: </span>
                {asset.usage}
              </p>
            </div>
          )}

          {asset.files.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-700">
                Available formats:
              </p>
              <div className="flex flex-wrap gap-2 text-sm text-gray-600">
                {asset.files.map((f) => (
                  <span
                    key={f.format}
                    className="rounded bg-gray-100 px-2 py-0.5 font-mono"
                  >
                    {f.format}
                  </span>
                ))}
              </div>
            </div>
          )}

          <DownloadButton files={asset.files} />
        </div>
      </div>
    </div>
  );
}
