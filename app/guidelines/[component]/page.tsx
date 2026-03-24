import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";

type Props = { params: Promise<{ component: string }> };

const components: Record<
  string,
  {
    title: string;
    tagline: string;
    description: string;
    visual: React.ReactNode;
    sections: { title: string; body: string }[];
  }
> = {
  logotype: {
    title: "Logotype",
    tagline: "The most visible expression of our brand.",
    description:
      "The Softwire logo should always be used from approved source files. Never recreate, modify, or distort the logo. Maintain clear space at all times and follow the minimum size guidelines.",
    visual: (
      <div className="flex h-full w-full items-center justify-center bg-gray-900">
        <div className="flex items-center gap-3">
          <div className="h-10 w-24 rounded bg-white" />
          <div className="h-6 w-6 rounded-full bg-white/40" />
        </div>
      </div>
    ),
    sections: [
      { title: "Primary logo", body: "Use the full-colour primary logo on white or light backgrounds. It is the preferred version for most applications." },
      { title: "Clear space", body: "Always maintain a minimum clear space equal to the height of the logo mark around all sides of the logo." },
      { title: "Minimum size", body: "Never reproduce the logo smaller than 80 px wide in digital or 25 mm wide in print to ensure legibility." },
      { title: "Incorrect usage", body: "Do not stretch, recolour, rotate, add effects to, or place the logo on busy backgrounds that reduce contrast." },
    ],
  },
  colours: {
    title: "Colours",
    tagline: "A palette that's distinctive and considered.",
    description:
      "Our colour palette underpins everything we produce. Teal is the primary brand colour, supported by amber, pink, and neutrals. Always use the approved values for print and digital.",
    visual: (
      <div className="flex h-full w-full items-center justify-center gap-4 bg-white px-8">
        {(["#1EB6C8", "#FFAF00", "#F83F78", "#111827", "#F9FAFB"] as const).map((c) => (
          <div
            key={c}
            className="h-14 w-14 rounded-full shadow ring-1 ring-black/5"
            style={{ backgroundColor: c }}
          />
        ))}
      </div>
    ),
    sections: [
      { title: "Primary — Teal", body: "Hex #1EB6C8. Used for CTAs, key UI elements, and brand highlights. Ensure a minimum 4.5:1 contrast ratio when placing text on this colour." },
      { title: "Accent — Amber", body: "Hex #FFAF00. Used sparingly for warmth and energy. Best suited to supporting graphics and illustration." },
      { title: "Secondary — Pink", body: "Hex #F83F78. A vibrant secondary colour for highlights and accents. Use with care to avoid visual noise." },
      { title: "Neutrals", body: "Dark #111827 for primary text. Light #F9FAFB for backgrounds and subtle UI surfaces. Never use light neutrals for body text." },
    ],
  },
  typography: {
    title: "Typography",
    tagline: "One typeface, used with confidence.",
    description:
      "Montserrat is our brand typeface across all digital and print applications. Its geometric forms communicate modernity and clarity. Use the weight system consistently to build a clear hierarchy.",
    visual: (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-brand">
        <span className="select-none text-6xl font-bold leading-none tracking-tighter text-white">Aa</span>
        <span className="select-none text-xs font-semibold uppercase tracking-[0.2em] text-white/60">Montserrat</span>
      </div>
    ),
    sections: [
      { title: "Weights", body: "Light (300) for large display headings. Regular (400) for body copy and UI. SemiBold (600) for sub-headings. Bold (700) for strong emphasis and labels." },
      { title: "Sizing scale", body: "Minimum body size is 16 px. Display headings may be used from 32 px upwards. Avoid using more than three sizes on a single layout." },
      { title: "Line height", body: "Use 1.5× line height for body copy and 1.1× for large display headings. Tight line heights on body text reduce readability." },
      { title: "Colour", body: "Set body copy in Neutral Dark (#111827). Use brand teal sparingly for links and interactive labels only." },
    ],
  },
  illustration: {
    title: "Illustration",
    tagline: "Geometric, warm, and distinctly Softwire.",
    description:
      "Illustration adds personality to our brand communications. Our style is clean, geometric, and uses the core brand palette. Always request illustration from the design team rather than sourcing externally.",
    visual: (
      <div className="flex h-full w-full items-center justify-center bg-accent-tint">
        <div className="relative h-24 w-24">
          <div className="absolute inset-0 rounded-full bg-accent/20" />
          <div className="absolute left-8 top-1 h-14 w-14 rounded-full bg-accent/35" />
          <div className="absolute bottom-2 left-2 h-10 w-10 rounded-full bg-accent/50" />
          <div className="absolute right-0 top-3 h-6 w-6 rounded-full bg-accent" />
        </div>
      </div>
    ),
    sections: [
      { title: "Style", body: "Flat, geometric shapes. No gradients or drop shadows. Compositions should feel balanced and purposeful, not decorative for its own sake." },
      { title: "Colour usage", body: "Use the brand palette only. Teal, amber, and pink can be combined at reduced opacity to create layered depth within shapes." },
      { title: "When to use", body: "Illustration works best in editorial contexts, landing pages, and empty states. Avoid mixing illustration with photography on the same plane." },
      { title: "Requesting illustration", body: "All new illustration should be requested through the design team. Do not commission external illustration without brand team approval." },
    ],
  },
  iconography: {
    title: "Iconography",
    tagline: "Clear, consistent, and purposeful.",
    description:
      "Icons communicate quickly and reduce cognitive load. Our icon set is simple and line-based, designed to complement Montserrat. Use icons at standard sizes and never repurpose them to mean something different.",
    visual: (
      <div className="flex h-full w-full items-center justify-center gap-6 bg-gray-50">
        <svg className="h-8 w-8 text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
        </svg>
        <svg className="h-8 w-8 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="20 6 9 17 4 12" />
        </svg>
        <svg className="h-8 w-8 text-gray-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      </div>
    ),
    sections: [
      { title: "Sizes", body: "20×20 px for inline UI contexts. 24×24 px for standalone icons. 32×32 px or larger for decorative or feature contexts." },
      { title: "Stroke weight", body: "Use 1.75 px stroke weight at 24 px. Scale the stroke proportionally when using icons at other sizes." },
      { title: "Colour", body: "Default to Neutral Dark or brand teal. Use gray tones for secondary or disabled states. Never use more than two icon colours in one component." },
      { title: "Accessibility", body: "Always pair icons with a visible text label or provide an aria-label attribute. Do not rely on icons alone to communicate meaning." },
    ],
  },
  photography: {
    title: "Photography",
    tagline: "Authentic, human, and technically confident.",
    description:
      "Photography should reflect the real Softwire — the people, the work, and the culture. We favour natural light, genuine moments, and diverse representation. Avoid generic stock imagery.",
    visual: (
      <div className="flex h-full w-full items-center justify-center bg-slate-700">
        <svg className="h-16 w-16 text-white/70" viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="4" y="12" width="48" height="34" rx="4" />
          <circle cx="28" cy="29" r="10" />
          <circle cx="28" cy="29" r="4" className="opacity-40" fill="currentColor" stroke="none" />
          <path d="M18 12V9a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v3" />
          <circle cx="44" cy="20" r="2" fill="currentColor" stroke="none" className="opacity-60" />
        </svg>
      </div>
    ),
    sections: [
      { title: "People photography", body: "Natural, unposed moments are preferred. Subjects should look engaged and confident, not stiff or overly staged. Shoot in real Softwire environments where possible." },
      { title: "Lighting", body: "Natural light is always preferred. Avoid harsh flash or overly processed HDR looks. Aim for a clean, editorial feel with good shadow detail." },
      { title: "Composition", body: "Use generous white space within the frame. Rule of thirds applies. Leave room for text overlays when shooting for editorial or marketing use." },
      { title: "What to avoid", body: "Generic stock imagery, excessive filters, lens flare effects, and any imagery that doesn't reflect our culture of inclusion and technical excellence." },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(components).map((component) => ({ component }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { component } = await params;
  const data = components[component];
  return { title: data ? `${data.title} — Guidelines` : "Guidelines" };
}

export default async function ComponentGuidelinePage({ params }: Props) {
  const { component } = await params;
  const data = components[component];

  if (!data) notFound();

  return (
    <>
      {/* Header */}
      <div className="mb-12">
        <Link
          href="/guidelines"
          className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-gray-400 hover:text-brand transition-colors"
        >
          <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          Guidelines
        </Link>
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand">
          Core Components
        </p>
        <h1 className="text-4xl font-bold leading-tight tracking-tight text-gray-900 lg:text-5xl">
          {data.title}
        </h1>
        <p className="mt-4 text-lg text-gray-400">{data.tagline}</p>
      </div>

      {/* Visual */}
      <div className="mb-12 h-52 overflow-hidden rounded-2xl">
        {data.visual}
      </div>

      {/* Description */}
      <p className="mb-16 max-w-2xl text-base leading-relaxed text-gray-500">
        {data.description}
      </p>

      {/* Sections */}
      <div className="grid gap-8 sm:grid-cols-2">
        {data.sections.map((section) => (
          <div
            key={section.title}
            className="rounded-xl border border-gray-100 bg-white p-6"
          >
            <h3 className="mb-2 text-sm font-bold text-gray-900">
              {section.title}
            </h3>
            <p className="text-sm leading-relaxed text-gray-500">{section.body}</p>
          </div>
        ))}
      </div>

      {/* Footer CTA */}
      <div className="mt-16 border-t border-gray-100 pt-12">
        <p className="text-sm text-gray-400">
          Need something specific?{" "}
          <a
            href="https://forms.office.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-brand hover:underline"
          >
            Submit a design request →
          </a>
        </p>
      </div>
    </>
  );
}
