import Link from "next/link";

const links = [
  {
    href: "/?category=document-templates",
    label: "Document Templates",
    description: "Pre-formatted layouts for briefs, reports, and internal docs.",
    iconBg: "bg-brand-tint",
    iconColor: "text-brand",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <line x1="10" y1="9" x2="8" y2="9" />
      </svg>
    ),
  },
  {
    href: "/?category=pitch-decks",
    label: "Pitch Decks",
    description: "Branded slide templates for client and internal presentations.",
    iconBg: "bg-secondary-tint",
    iconColor: "text-secondary",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
  },
  {
    href: "/?category=campaign-assets",
    label: "Campaign Assets",
    description: "Ready-to-use social, digital, and print campaign materials.",
    iconBg: "bg-accent-tint",
    iconColor: "text-accent-dark",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
        <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
      </svg>
    ),
  },
];

export default function QuickLinks() {
  return (
    <section className="mb-12">
      <h2 className="mb-5 text-lg font-bold text-gray-900">Quick Links</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="group flex items-start gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-brand hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${link.iconBg} ${link.iconColor} transition-transform group-hover:scale-110`}>
              {link.icon}
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-gray-900 transition-colors group-hover:text-brand">
                {link.label}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-gray-500">
                {link.description}
              </p>
            </div>
            <svg viewBox="0 0 24 24" className="ml-auto mt-0.5 h-4 w-4 shrink-0 text-gray-300 transition-colors group-hover:text-brand" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </Link>
        ))}
      </div>
    </section>
  );
}
