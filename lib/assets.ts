import { getBrandConfig } from "./config";
import type { Asset, Category, SiteConfig } from "./types";

export function getAllAssets(): Asset[] {
  return getBrandConfig().assets;
}

export function getAllCategories(): Category[] {
  return getBrandConfig().categories;
}

export function getAssetById(id: string): Asset | undefined {
  return getBrandConfig().assets.find((a) => a.id === id);
}

export function getAssetsByCategory(categorySlug: string): Asset[] {
  return getBrandConfig().assets.filter((a) => a.category === categorySlug);
}

export function getSiteConfig(): SiteConfig {
  return getBrandConfig().site;
}
