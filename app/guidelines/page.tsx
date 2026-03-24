import Link from "next/link";

export const metadata = {
  title: "Brand Guidelines",
};

const componentCards = [
  {
    slug: "logotype",
    label: "Logotype",
    visual: (
      <div className="flex h-full w-full items-center justify-center bg-gray-900">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-[4.5rem] rounded bg-white" />
          <div className="h-4 w-4 rounded-full bg-white/40" />
        </div>
      </div>
    ),
  },
  {
    slug: "colours",
    label: "Colours",
    visual: (
      <div className="flex h-full w-full items-center justify-center gap-2.5 bg-white px-6">
        {(["#1EB6C8", "#FFAF00", "#F83F78", "#111827"] as const).map((c) => (
          <div
            key={c}
            className="h-10 w-10 rounded-full shadow-sm ring-1 ring-black/5"
            style={{ backgroundColor: c }}
          />
        ))}
      </div>
    ),
  },
  {
    slug: "typography",
    label: "Typography",
    visual: (
      <div className="flex h-full w-full flex-col items-center justify-center gap-1 bg-brand">
        <span className="select-none text-5xl font-bold leading-none tracking-tighter text-white">
          Aa
        </span>
        <span className="select-none text-[10px] font-semibold uppercase tracking-widest text-white/60">
          Montserrat
        </span>
      </div>
    ),
  },
  {
    slug: "illustration",
    label: "Illustration",
    visual: (
      <div className="flex h-full w-full items-center justify-center bg-accent-tint">
        <div className="relative h-20 w-20">
          <div className="absolute inset-0 rounded-full bg-accent/20" />
          <div className="absolute left-7 top-1 h-12 w-12 rounded-full bg-accent/35" />
          <div className="absolute bottom-2 left-2 h-8 w-8 rounded-full bg-accent/50" />
          <div className="absolute right-1 top-3 h-5 w-5 rounded-full bg-accent" />
        </div>
      </div>
    ),
  },
  {
    slug: "iconography",
    label: "Iconography",
    visual: (
      <div className="flex h-full w-full items-center justify-center gap-5 bg-gray-50">
        <svg className="h-6 w-6 text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
        </svg>
        <svg className="h-6 w-6 text-gray-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="20 6 9 17 4 12" />
        </svg>
        <svg className="h-6 w-6 text-gray-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      </div>
    ),
  },
  {
    slug: "photography",
    label: "Photography",
    visual: (
      <div className="flex h-full w-full items-center justify-center bg-slate-700">
        <svg className="h-14 w-14 text-white/70" viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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

const writingCards = [
  {
    slug: "introduction",
    label: "Introduction",
    visual: (
      <div className="flex h-full w-full items-center justify-center bg-brand">
        <span className="select-none text-4xl font-light leading-none text-white/80">&ldquo;&rdquo;</span>
      </div>
    ),
  },
  {
    slug: "softwire-voice",
    label: "The Softwire voice",
    visual: (
      <div className="flex h-full w-full items-center justify-center bg-secondary-tint">
        <svg className="h-10 w-10 text-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      </div>
    ),
  },
  {
    slug: "grammar",
    label: "Grammar and editorial",
    visual: (
      <div className="flex h-full w-full items-center justify-center gap-3 bg-gray-900">
        <span className="select-none font-mono text-2xl font-bold text-white/80">A,</span>
        <span className="select-none font-mono text-2xl font-bold text-white/50">a–z</span>
        <span className="select-none font-mono text-2xl font-bold text-white/30">.</span>
      </div>
    ),
  },
];

function SectionDivider() {
  return <div className="my-16 border-t border-gray-100 lg:my-20" />;
}

export default function GuidelinesPage() {
  return (
    <>
      {/* Introduction */}
      <section id="introduction" className="scroll-mt-8">
        <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-brand">
          Softwire Brand Guidelines
        </p>
        <h1 className="text-4xl font-bold leading-tight tracking-tight text-gray-900 lg:text-5xl">
          Introduction
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-500">
          Welcome to the Softwire brand portal. This is your single source of
          truth for everything brand — from logos and colours to tone of voice
          and sales collateral. Use these guidelines to ensure everything we
          produce looks, sounds, and feels like Softwire.
        </p>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-400">
          If you can't find what you need, or you'd like something created, use
          the design request form at the bottom of this page.
        </p>
      </section>

      <SectionDivider />

      {/* Components overview */}
      <section id="components" className="scroll-mt-8">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900">
          Components
        </h2>
        <p className="mt-3 text-base text-gray-500">
          The core building blocks of the Softwire brand.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {componentCards.map((card) => (
            <Link
              key={card.slug}
              href={`/guidelines/${card.slug}`}
              className="group overflow-hidden rounded-xl border border-gray-100 bg-white transition hover:border-gray-300 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <div className="h-32 overflow-hidden">{card.visual}</div>
              <div className="flex items-center justify-between px-4 py-3">
                <p className="text-sm font-semibold text-gray-900 transition-colors group-hover:text-brand">
                  {card.label}
                </p>
                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5 text-gray-300 transition-colors group-hover:text-brand"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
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

      <SectionDivider />

      {/* Writing overview */}
      <section id="writing" className="scroll-mt-8">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900">
          Writing
        </h2>
        <p className="mt-3 text-base text-gray-500">
          How we write is as important as how we look.
        </p>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {writingCards.map((card) => (
            <Link
              key={card.slug}
              href={`/guidelines/writing/${card.slug}`}
              className="group overflow-hidden rounded-xl border border-gray-100 bg-white transition hover:border-gray-300 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <div className="h-24 overflow-hidden">{card.visual}</div>
              <div className="flex items-center justify-between px-4 py-3">
                <p className="text-sm font-semibold text-gray-900 transition-colors group-hover:text-brand">
                  {card.label}
                </p>
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-gray-300 transition-colors group-hover:text-brand" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <SectionDivider />

      {/* Design team requests */}
      <section id="design-requests" className="scroll-mt-8">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900">
          Design team requests
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-gray-500">
          Need something created or adapted? The design team can help with
          bespoke assets, template updates, and brand guidance. Submit a
          request and we'll be in touch.
        </p>
        <a
          href="https://forms.office.com"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gray-700"
        >
          Submit a design request
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
          </svg>
        </a>
      </section>
    </>
  );
}
