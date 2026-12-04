"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { BlogPost } from "@/lib/blog";

type Props = {
  posts: BlogPost[];
  categories: string[];
  niches: string[];
};

export default function BlogFilters({ posts, categories, niches }: Props) {
  const [category, setCategory] = useState("All");
  const [niche, setNiche] = useState("All");

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const p of posts) counts[p.category] = (counts[p.category] ?? 0) + 1;
    return counts;
  }, [posts]);

  const nicheCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const p of posts) counts[p.niche] = (counts[p.niche] ?? 0) + 1;
    return counts;
  }, [posts]);

  const filtered = posts.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      (niche === "All" || p.niche === niche)
  );

  const pill = (active: boolean) =>
    `rounded-full border px-3 py-1.5 text-sm font-bold ${
      active
        ? "border-ink bg-ink text-white"
        : "border-line bg-white text-ink hover:border-ink"
    }`;

  return (
    <section className="py-20">
      <div className="mx-auto max-w-shell px-4 sm:px-6">
        <div className="mb-10 grid gap-4 sm:grid-cols-3">
          {[
            ["Missed calls", "What unanswered calls cost, and how to work out your own number."],
            ["Follow-up & no-shows", "Reminders, rebooking and CRM follow-up that bring customers back."],
            ["Reviews & reputation", "Asking every customer for a review — the right way."],
          ].map(([t, d]) => (
            <div key={t} className="card"><h2 className="text-lg font-bold">{t}</h2><p className="mt-1 text-sm leading-relaxed text-muted">{d}</p></div>
          ))}
        </div>

        <div className="rounded-card border border-line bg-paper p-5">
          <p className="text-sm font-bold">Browse by topic</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" aria-pressed={category === "All"} onClick={() => setCategory("All")} className={pill(category === "All")}>
              All topics ({posts.length})
            </button>
            {categories.map((c) => (
              <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)} className={pill(category === c)}>
                {c} ({categoryCounts[c] ?? 0})
              </button>
            ))}
          </div>

          <p className="mt-5 text-sm font-bold">Browse by business</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" aria-pressed={niche === "All"} onClick={() => setNiche("All")} className={pill(niche === "All")}>
              All businesses ({posts.length})
            </button>
            {niches.map((n) => (
              <button key={n} type="button" aria-pressed={niche === n} onClick={() => setNiche(n)} className={pill(niche === n)}>
                {n} ({nicheCounts[n] ?? 0})
              </button>
            ))}
          </div>

          <p className="mt-4 text-sm text-muted">
            Showing {filtered.length} of {posts.length} guides
            {category !== "All" ? ` in ${category}` : ""}
            {niche !== "All" ? ` for ${niche}` : ""}.
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="card mt-8">
            <p className="font-bold">No guides in this combination yet.</p>
            <p className="mt-1 text-sm text-muted">Try another topic or business. New guides are added every day.</p>
            <p className="mt-4">
              <button
                type="button"
                onClick={() => { setCategory("All"); setNiche("All"); }}
                className="btn btn-secondary btn-sm"
              >
                Clear filters
              </button>
            </p>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {filtered.map((p) => (
              <article key={p.slug} className="flex flex-col rounded-card border border-line bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
                  <span className="rounded-full bg-tintLime px-3 py-1 text-xs font-bold text-ink">{p.category}</span>
                  <span className="rounded-full border border-line bg-paper px-3 py-1 text-xs font-bold text-ink">{p.niche}</span>
                  <span>{p.dateLabel}</span>
                  <span>·</span>
                  <span>{p.readTime}</span>
                </div>
                <h2 className="mt-4 text-2xl font-bold leading-snug">
                  <Link href={`/blog/${p.slug}`} className="hover:text-ink/70">{p.title}</Link>
                </h2>
                <p className="mt-3 flex-1 leading-relaxed text-muted">{p.summary}</p>
                <Link href={`/blog/${p.slug}`} className="mt-5 font-bold text-ink hover:text-limeDeep">Read the article →</Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
