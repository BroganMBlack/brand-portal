import ColorSwatch from "@/components/ui/ColorSwatch";
import type { Asset } from "@/lib/types";

interface AssetPreviewProps {
  asset: Asset;
}

export default function AssetPreview({ asset }: AssetPreviewProps) {
  if (asset.color) {
    return <ColorSwatch color={asset.color} large />;
  }

  if (!asset.previewFile) {
    return (
      <span className="text-sm text-gray-400">No preview available</span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset.previewFile}
      alt={asset.name}
      className="max-h-64 max-w-full object-contain"
    />
  );
}
