export interface SiteConfig {
  name: string;
  description: string;
  version: string;
  lastUpdated: string;
}

export interface Category {
  slug: string;
  label: string;
  description: string;
}

export interface AssetFile {
  format: string;
  path: string;
}

export interface ColorValue {
  hex: string;
  rgb: string;
  cmyk?: string;
  pantone?: string;
}

export interface Asset {
  id: string;
  name: string;
  category: string;
  section?: string;
  description: string;
  tags: string[];
  files: AssetFile[];
  previewFile: string | null;
  color?: ColorValue;
  usage?: string;
  featured?: boolean;
}

export interface SalesCollateralSection {
  slug: string;
  label: string;
  description: string;
}

export interface BrandConfig {
  site: SiteConfig;
  categories: Category[];
  salesCollateralSections: SalesCollateralSection[];
  assets: Asset[];
}
