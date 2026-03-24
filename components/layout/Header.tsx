import Link from "next/link";
import AssetsDropdown from "./AssetsDropdown";
import SalesCollateralDropdown from "./SalesCollateralDropdown";
import type { Category, SalesCollateralSection } from "@/lib/types";

interface HeaderProps {
  siteName: string;
  categories: Category[];
  salesSections: SalesCollateralSection[];
}

export default function Header({ siteName, categories, salesSections }: HeaderProps) {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="text-xl font-bold text-gray-900 hover:text-brand transition-colors"
        >
          {siteName}
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-gray-600">
          <SalesCollateralDropdown sections={salesSections} />
          <AssetsDropdown categories={categories} />
        </nav>
      </div>
    </header>
  );
}
