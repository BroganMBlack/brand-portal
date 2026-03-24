"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import type { SalesCollateralSection } from "@/lib/types";

interface SalesCollateralDropdownProps {
  sections: SalesCollateralSection[];
}

export default function SalesCollateralDropdown({
  sections,
}: SalesCollateralDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1 hover:text-brand transition-colors"
        aria-expanded={open}
      >
        Sales Collateral
        <svg
          viewBox="0 0 24 24"
          className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 w-52 rounded-xl border border-gray-200 bg-white py-1.5 shadow-lg">
          <Link
            href="/sales-collateral"
            onClick={() => setOpen(false)}
            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-brand transition-colors"
          >
            All Sales Collateral
          </Link>
          <div className="my-1 border-t border-gray-100" />
          {sections.map((section) => (
            <Link
              key={section.slug}
              href={`/sales-collateral#${section.slug}`}
              onClick={() => setOpen(false)}
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-brand transition-colors"
            >
              {section.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
