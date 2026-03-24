import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";

type Props = { params: Promise<{ section: string }> };

const sections: Record<
  string,
  {
    title: string;
    tagline: string;
    description: string;
    sections: { title: string; body: string }[];
  }
> = {
  introduction: {
    title: "Introduction",
    tagline: "How we write is as important as how we look.",
    description:
      "Our writing style reflects our values: clear thinking, human connection, and quiet confidence. These guidelines apply to everything we produce — website copy, proposals, emails, social posts, and internal communications.",
    sections: [
      { title: "Why it matters", body: "Inconsistent writing undermines trust. When our words are clear and consistent, they reinforce our brand and make it easier for people to understand what we do and why it matters." },
      { title: "Who this is for", body: "Everyone at Softwire who writes anything client-facing or public. This includes project managers, engineers writing documentation, and anyone producing marketing or sales content." },
      { title: "Principles", body: "Be clear. Be concise. Be human. Every piece of writing should pass the 'so what?' test — if you can't explain why a sentence is there, cut it." },
      { title: "Getting help", body: "The marketing team reviews external copy on request. For high-stakes content like proposals or press releases, always involve a second pair of eyes before publishing." },
    ],
  },
  "softwire-voice": {
    title: "The Softwire voice",
    tagline: "Expert, human, and direct.",
    description:
      "We're experts without being pompous. Friendly without being casual. We speak plainly, get to the point, and always put the reader first. Our voice should feel like a confident, knowledgeable colleague — not a corporate press release.",
    sections: [
      { title: "Confident, not arrogant", body: "We know our stuff and we're proud of it — but we let the work speak. Avoid hyperbole like 'world-class' or 'cutting-edge'. Specific, honest claims are always more persuasive." },
      { title: "Human, not corporate", body: "Write like a person, not a committee. Use contractions (we're, you'll, it's). Avoid passive voice. Talk to the reader directly using 'you' and 'we'." },
      { title: "Clear, not clever", body: "Clarity always beats cleverness. If a sentence requires re-reading, simplify it. Plain language is not dumbing down — it's respect for the reader's time." },
      { title: "What to avoid", body: "Jargon, buzzwords, and acronyms without explanation. Sentences over 25 words. Paragraphs over 4 sentences. Anything that sounds like it was written by a committee." },
    ],
  },
  grammar: {
    title: "Grammar and editorial guidelines",
    tagline: "Consistency builds credibility.",
    description:
      "These rules keep our writing consistent across every piece of content, regardless of who wrote it. When in doubt, favour clarity over convention.",
    sections: [
      { title: "Spelling", body: "British English throughout. Favour: colour, centre, organise, programme, licence (noun) / license (verb). Use a spellchecker set to en-GB for all external content." },
      { title: "Headings and capitalisation", body: "Sentence case for all headings — only capitalise the first word and proper nouns. Do not use title case. Never write headings in ALL CAPS." },
      { title: "Punctuation", body: "Oxford comma always (A, B, and C). En dashes (–) for ranges and parenthetical clauses. Em dashes (—) sparingly. Single spaces after full stops. Avoid exclamation marks in professional copy." },
      { title: "Numbers and dates", body: "Spell out numbers one to nine; use numerals for 10 and above. Dates as: 24 March 2026 (no ordinals, no commas). Percentages: 5% not 5 per cent in body copy." },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(sections).map((section) => ({ section }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section } = await params;
  const data = sections[section];
  return { title: data ? `${data.title} — Writing` : "Writing" };
}

export default async function WritingSectionPage({ params }: Props) {
  const { section } = await params;
  const data = sections[section];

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
          Writing
        </p>
        <h1 className="text-4xl font-bold leading-tight tracking-tight text-gray-900 lg:text-5xl">
          {data.title}
        </h1>
        <p className="mt-4 text-lg text-gray-400">{data.tagline}</p>
      </div>

      {/* Description */}
      <p className="mb-16 max-w-2xl text-base leading-relaxed text-gray-500">
        {data.description}
      </p>

      {/* Sections */}
      <div className="grid gap-8 sm:grid-cols-2">
        {data.sections.map((s) => (
          <div
            key={s.title}
            className="rounded-xl border border-gray-100 bg-white p-6"
          >
            <h3 className="mb-2 text-sm font-bold text-gray-900">{s.title}</h3>
            <p className="text-sm leading-relaxed text-gray-500">{s.body}</p>
          </div>
        ))}
      </div>

      {/* Footer CTA */}
      <div className="mt-16 border-t border-gray-100 pt-12">
        <p className="text-sm text-gray-400">
          Questions about our writing style?{" "}
          <a
            href="https://forms.office.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-brand hover:underline"
          >
            Contact the marketing team →
          </a>
        </p>
      </div>
    </>
  );
}
