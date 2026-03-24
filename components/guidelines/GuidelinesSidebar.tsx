"use client";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

const groups = [
  {
    label: "Intro",
    items: [
      { id: "introduction", href: "/guidelines#introduction", label: "Introduction", isAnchor: true },
    ],
  },
  {
    label: "Core Components",
    items: [
      { id: "logotype",     href: "/guidelines/logotype",     label: "Logotype",     isAnchor: false },
      { id: "colours",      href: "/guidelines/colours",      label: "Colours",      isAnchor: false },
      { id: "typography",   href: "/guidelines/typography",   label: "Typography",   isAnchor: false },
      { id: "illustration", href: "/guidelines/illustration", label: "Illustration", isAnchor: false },
      { id: "iconography",  href: "/guidelines/iconography",  label: "Iconography",  isAnchor: false },
      { id: "photography",  href: "/guidelines/photography",  label: "Photography",  isAnchor: false },
    ],
  },
  {
    label: "Writing",
    items: [
      { id: "writing-introduction", href: "/guidelines/writing/introduction",  label: "Introduction",                    isAnchor: false },
      { id: "softwire-voice",       href: "/guidelines/writing/softwire-voice", label: "The Softwire voice",              isAnchor: false },
      { id: "grammar",              href: "/guidelines/writing/grammar",        label: "Grammar and editorial guidelines", isAnchor: false },
    ],
  },
];

const anchorIds = groups
  .flatMap((g) => g.items)
  .filter((i) => i.isAnchor)
  .map((i) => i.id);

export default function GuidelinesSidebar() {
  const pathname = usePathname();
  const onMainPage = pathname === "/guidelines";
  const [activeAnchor, setActiveAnchor] = useState("introduction");

  useEffect(() => {
    if (!onMainPage) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) setActiveAnchor(visible[0].target.id);
      },
      { rootMargin: "-10% 0% -60% 0%", threshold: 0 }
    );

    anchorIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [onMainPage]);

  function isActive(item: (typeof groups)[0]["items"][0]): boolean {
    if (!item.isAnchor) return pathname === item.href;
    return onMainPage && activeAnchor === item.id;
  }

  return (
    <nav className="sticky top-8 py-12">
      {groups.map((group) => (
        <div key={group.label} className="mb-8">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-gray-400">
            {group.label}
          </p>
          <ul className="flex flex-col gap-0.5">
            {group.items.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className={`block rounded-md px-3 py-1.5 text-sm transition-colors ${
                    isActive(item)
                      ? "bg-brand-tint font-semibold text-brand"
                      : "text-gray-500 hover:text-gray-900"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
