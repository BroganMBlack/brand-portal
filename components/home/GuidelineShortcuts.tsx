import Link from "next/link";

const shortcuts = [
  {
    href: "/?category=logos",
    label: "Logo",
    description: "Logomarks, lockups, clear space, and misuse rules.",
    visual: (
      <div className="flex h-full w-full items-center justify-center bg-gray-900">
        {/* Abstract logomark: horizontal bar + detached dot */}
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-20 rounded-md bg-white" />
          <div className="h-5 w-5 rounded-full bg-white/40" />
        </div>
      </div>
    ),
  },
  {
    href: "/?category=colors",
    label: "Colour",
    description: "Official palette with HEX, RGB, CMYK, and Pantone values.",
    visual: (
      <div className="flex h-full w-full items-center justify-center gap-3 bg-white px-6">
        {/* Live brand colour swatches */}
        <div className="flex flex-col items-center gap-1.5">
          <div className="h-12 w-12 rounded-full shadow-sm ring-1 ring-black/5" style={{ backgroundColor: "#1EB6C8" }} />
          <span className="text-[10px] font-mono text-gray-400">#1EB6C8</span>
        </div>
        <div className="flex flex-col items-center gap-1.5">
          <div className="h-12 w-12 rounded-full shadow-sm ring-1 ring-black/5" style={{ backgroundColor: "#FFAF00" }} />
          <span className="text-[10px] font-mono text-gray-400">#FFAF00</span>
        </div>
        <div className="flex flex-col items-center gap-1.5">
          <div className="h-12 w-12 rounded-full shadow-sm ring-1 ring-black/5" style={{ backgroundColor: "#F83F78" }} />
          <span className="text-[10px] font-mono text-gray-400">#F83F78</span>
        </div>
      </div>
    ),
  },
  {
    href: "/?category=typography",
    label: "Typography",
    description: "Brand typefaces, sizing scale, and layout guidelines.",
    visual: (
      <div className="flex h-full w-full flex-col items-center justify-center gap-1 bg-brand px-6">
        <span className="select-none text-5xl font-bold leading-none tracking-tighter text-white">
          Aa
        </span>
        <span className="select-none text-xs font-medium tracking-widest text-white/60 uppercase">
          Montserrat
        </span>
      </div>
    ),
  },
  {
    href: "/?category=images",
    label: "Photography",
    description: "Approved imagery, photography style, and shot guidance.",
    visual: (
      <div className="flex h-full w-full items-center justify-center bg-slate-700">
        {/* Camera aperture icon */}
        <svg
          viewBox="0 0 56 56"
          className="h-16 w-16 text-white/80"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="4" y="12" width="48" height="34" rx="4" />
          <circle cx="28" cy="29" r="10" />
          <circle cx="28" cy="29" r="4" className="opacity-40" fill="currentColor" stroke="none" />
          <path d="M18 12V9a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v3" />
          <circle cx="44" cy="20" r="2" fill="currentColor" stroke="none" className="opacity-60" />
        </svg>
      </div>
    ),
  },
];

export default function GuidelineShortcuts() {
  return (
    <section className="mb-12">
      <h2 className="mb-5 text-lg font-bold text-gray-900">Guideline Shortcuts</h2>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {shortcuts.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className="group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:border-brand hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <div className="h-36 overflow-hidden transition-opacity group-hover:opacity-90">
              {s.visual}
            </div>
            <div className="flex items-start justify-between gap-2 p-4">
              <div className="min-w-0">
                <p className="font-semibold text-gray-900 transition-colors group-hover:text-brand">
                  {s.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-gray-500">
                  {s.description}
                </p>
              </div>
              <svg
                viewBox="0 0 24 24"
                className="mt-0.5 h-4 w-4 shrink-0 text-gray-300 transition-colors group-hover:text-brand"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
