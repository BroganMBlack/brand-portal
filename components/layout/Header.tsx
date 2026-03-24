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
    <header className="border-b border-gray-100 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="text-sm font-bold uppercase tracking-[0.15em] text-gray-900 transition-colors hover:text-brand"
        >
          {siteName}
        </Link>
        <nav className="flex items-center gap-7 text-sm font-medium text-gray-500">
          <Link href="/" className="hover:text-brand transition-colors">
            Home
          </Link>
          <Link href="/guidelines" className="hover:text-brand transition-colors">
            Guidelines
          </Link>
          <SalesCollateralDropdown sections={salesSections} />
          <AssetsDropdown categories={categories} />
        </nav>
      </div>
    </header>
  );
}
