"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { Category } from "@/lib/types";

interface CategoryFilterProps {
  categories: Category[];
}

export default function CategoryFilter({ categories }: CategoryFilterProps) {
  const searchParams = useSearchParams();
  const active = searchParams.get("category") ?? "all";

  const allItem = { slug: "all", label: "All Assets", description: "" };
  const items = [allItem, ...categories];

  return (
    <div className="mb-8 flex flex-wrap gap-2">
      {items.map((cat) => {
        const isActive = active === cat.slug;
        const href = cat.slug === "all" ? "/" : `/?category=${cat.slug}`;
        return (
          <Link
            key={cat.slug}
            href={href}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              isActive
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {cat.label}
          </Link>
        );
      })}
    </div>
  );
}
