import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, BookOpen, Cpu, Layers, Sparkles } from "lucide-react";
import { DomainDiagram } from "@/components/universe/domain-diagram";
import { TECH_UNIVERSE, getDomainBySlug } from "@/data/universe";

export function generateStaticParams() {
  return TECH_UNIVERSE.map((d) => ({ slug: d.slug }));
}

export default async function UniverseDomainPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const domain = getDomainBySlug(slug);
  if (!domain) notFound();

  const related = domain.relatedSlugs
    .map((s) => getDomainBySlug(s))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  const accentBadge =
    domain.accent === "amber"
      ? "border-os-amber/40 bg-os-amber/10 text-os-amber"
      : domain.accent === "coral"
      ? "border-os-coral/40 bg-os-coral/10 text-os-coral"
      : "border-os-cyan/40 bg-os-cyan/10 text-os-cyan";

  return (
    <div>
      {/* Header */}
      <div className="border-b border-os-border bg-[#070a0e]/80">
        <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/universe"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-os-text-dim hover:text-os-cyan"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Universe ({TECH_UNIVERSE.length})</span>
            </Link>
            <span className={`border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] ${accentBadge}`}>
              {domain.code} {"//"} {domain.cluster}
            </span>
          </div>

          <h1 className="mt-5 font-sans text-3xl font-bold tracking-tight text-os-text sm:text-5xl">
            {domain.title}
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-os-text-dim sm:text-base">
            {domain.summary}
          </p>

          <div className="mt-5 inline-flex border border-os-amber/40 bg-os-amber/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-os-amber">
            Global Knowledge Map Entry — Not Claimed as Personal Skill
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-[1440px] space-y-10 px-4 py-10 sm:px-6">
        {/* Interactive Architecture Diagram */}
        <DomainDiagram
          nodes={domain.nodes}
          edges={domain.edges}
          accent={domain.accent}
        />

        {/* Explanation + Examples */}
        <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
          <section className="border border-os-border bg-os-surface p-6 sm:p-7">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-os-cyan">
              <Cpu className="h-4 w-4" />
              <span>How It Works</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-os-text-dim sm:text-base">
              {domain.explanation}
            </p>

            <div className="mt-8">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-os-cyan">
                <Layers className="h-4 w-4" />
                <span>Practical Applications</span>
              </div>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {domain.applications.map((app) => (
                  <li
                    key={app}
                    className="border border-os-border bg-os-bg px-3.5 py-3 text-xs leading-relaxed text-os-text-dim"
                  >
                    {app}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <aside className="space-y-6">
            <div className="border border-os-border bg-os-surface p-6">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-os-amber">
                <Sparkles className="h-4 w-4" />
                <span>Representative Technologies</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {domain.examples.map((ex) => (
                  <span
                    key={ex}
                    className="border border-os-border-strong bg-os-bg px-2.5 py-1.5 font-mono text-xs text-os-text"
                  >
                    {ex}
                  </span>
                ))}
              </div>
            </div>

            <div className="border border-os-border bg-os-surface p-6">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-os-cyan">
                <BookOpen className="h-4 w-4" />
                <span>Suggested Learning Path</span>
              </div>
              <ol className="mt-4 space-y-3">
                {domain.learningPath.map((step, i) => (
                  <li key={step} className="flex gap-3 text-xs leading-relaxed text-os-text-dim">
                    <span className="shrink-0 font-mono text-os-cyan">
                      0{i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>

        {/* Related Cross-Links */}
        {related.length > 0 && (
          <section className="space-y-4 border-t border-os-border pt-8">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-os-text-muted">
              Connected Nodes in the Universe
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/universe/${rel.slug}`}
                  className="group border border-os-border bg-os-surface p-4 transition-colors hover:border-os-cyan/60 hover:bg-os-panel"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] text-os-cyan">
                    <span>{rel.code}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-os-text-muted group-hover:text-os-cyan" />
                  </div>
                  <div className="mt-2 font-sans text-base font-semibold text-os-text group-hover:text-os-cyan">
                    {rel.shortTitle}
                  </div>
                  <div className="mt-1 text-xs text-os-text-muted line-clamp-2">
                    {rel.summary}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
