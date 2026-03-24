import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllAssets, getAssetById } from "@/lib/assets";
import AssetDetail from "@/components/asset/AssetDetail";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return getAllAssets().map((a) => ({ id: a.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const asset = getAssetById(id);
  return { title: asset?.name ?? "Asset" };
}

export default async function AssetPage({ params }: Props) {
  const { id } = await params;
  const asset = getAssetById(id);

  if (!asset) notFound();

  return <AssetDetail asset={asset} />;
}
