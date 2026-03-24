import { readFileSync } from "fs";
import path from "path";
import type { BrandConfig } from "./types";

let cached: BrandConfig | null = null;

export function getBrandConfig(): BrandConfig {
  if (cached) return cached;

  const filePath = path.join(process.cwd(), "brand.config.json");
  const raw = readFileSync(filePath, "utf-8");

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error(
      "brand.config.json is not valid JSON. Check for trailing commas or missing quotes."
    );
  }

  const config = parsed as BrandConfig;
  if (!Array.isArray(config.assets)) {
    throw new Error('brand.config.json must have an "assets" array.');
  }
  if (!Array.isArray(config.categories)) {
    throw new Error('brand.config.json must have a "categories" array.');
  }

  cached = config;
  return config;
}
