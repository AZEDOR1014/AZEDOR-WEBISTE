"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { BlogNicheGuide, BlogPost } from "@/lib/blog";

type Props = {
  posts: BlogPost[];
  categories: string[];
  niches: string[];
  guides: BlogNicheGuide[];
};

// Per-niche categories map to the general categories used by the existing
// posts, so older posts stay visible under their niche's own categories.
// Future posts use the per-niche category directly (exact match first).
const CATEGORY_MATCH: Record<string, string[]> = {
  "Missed Emergency Calls": ["Missed Calls"],
  "AI Receptionist": ["AI Agents"],
  "Estimate Follow-up": ["Follow-up & CRM"],
  "Maintenance Reminders": ["Follow-up & CRM", "Booking & No-Shows"],
  "Reviews": ["Reviews & Google"],
  "Missed Patient Calls": ["Missed Calls"],
  "Empty Chairs": ["Lead Generation"],
  "Instagram DMs": ["Follow-up & CRM"],
  "Rebooking": ["Follow-up & CRM", "Lead Generation", "Booking & No-Shows"],
  "No-Shows": ["Booking & No-Shows"],
  "Empty Rooms": ["Lead Generation", "Booking & No-Shows"],
  "Packages & Memberships": ["Lead Generation", "Follow-up & CRM"],
  "Consultation Follow-up": ["Follow-up & CRM"],
  "Qualification": ["Follow-up & CRM", "Lead Generation"],
  "High-Value Treatments": ["Lead Generation"],
  "Appointment Reminders": ["Booking & No-Shows"],
  "Unqualified Leads": ["Lead Generation", "Follow-up & CRM"],
  "Slow Replies": ["Missed Calls", "Follow-up & CRM"],
  "Missed Viewings": ["Booking & No-Shows"],
  "Follow-up": ["Follow-up & CRM"],
  "Repeat Work": ["Follow-up & CRM", "Lead Generation"],
  "Empty Bays": ["Lead Generation"],
  "Service Reminders": ["Booking & No-Shows", "Follow-up & CRM"],
  "Quote Follow-up": ["Follow-up & CRM"],
  "Trial Follow-up": ["Follow-up & CRM", "Lead Generation"],
  "Member Churn": ["Follow-up & CRM"],
  "Inactive Members": ["Follow-up & CRM"],
  "Class Reminders": ["Booking & No-Shows"],
  "Unqualified Calls": ["Lead Generation", "Follow-up & CRM"],
  "Prospect Follow-up": ["Follow-up & CRM"],
  "Onboarding": ["Follow-up & CRM"],
  "Low Enrolment": ["Lead Generation"],
  "Slow Admissions": ["Follow-up & CRM"],
  "Student Follow-up": ["Follow-up & CRM"],
  "Slow Quotes": ["Missed Calls", "Follow-up & CRM"],
  "One-off Jobs": ["Lead Generation"],
  "Repeat Bookings": ["Follow-up & CRM", "Lead Generation"],
  "Unqualified Inquiries": ["Lead Generation", "Follow-up & CRM"],
  "Slow Booking": ["Booking & No-Shows"],
  "Intake & Follow-up": ["Follow-up & CRM"],
  "Seasonal Pipeline": ["Lead Generation", "Follow-up & CRM"],
  "Retention": ["Follow-up & CRM"],
};

function matchesCategory(post: BlogPost, category: string): boolean {
  if (category === "All") return true;
  if (post.category === category) return true;
  return (CATEGORY_MATCH[category] ?? []).includes(post.category);
}

export default function BlogFilters({ posts, categories, niches, guides }: Props) {
  const [category, setCategory] = useState("All");
  const [niche, setNiche] = useState("All");

  const nicheCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const n of niches) counts[n] = 0;
    for (const p of posts) counts[p.niche] = (counts[p.niche] ?? 0) + 1;
    return counts;
  }, [posts, niches]);

  // When a niche is selected, show ONLY that niche's categories.
  // When All is selected, show all categories.
  const visibleCategories = useMemo(() => {
    if (niche === "All") return categories;
    return guides.find((g) => g.niche === niche)?.categories ?? [];
  }, [niche, categories, guides]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const c of visibleCategories) {
      counts[c] = posts.filter(
        (p) => (niche === "All" || p.niche === niche) && matchesCategory(p, c)
      ).length;
    }
    return counts;
  }, [posts, visibleCategories, niche]);

  const filtered = posts.filter(
    (p) =>
      (niche === "All" || p.niche === niche) && matchesCategory(p, category)
  );

  const selectNiche = (n: string) => {
    setNiche(n);
    setCategory("All");
  };

  const pill = (active: boolean) =>
    `rounded-full border px-3 py-1.5 text-sm font-bold ${
      active
        ? "border-ink bg-ink text-white"
        : "border-line bg-white text-ink hover:border-ink"
    }`;

  return (
    <section className="py-14 sm:py-16 lg:py-20">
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
          <p className="text-sm font-bold">Browse by business</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" aria-pressed={niche === "All"} onClick={() => selectNiche("All")} className={pill(niche === "All")}>
              All businesses ({posts.length})
            </button>
            {niches.map((n) => (
              <button key={n} type="button" aria-pressed={niche === n} onClick={() => selectNiche(n)} className={pill(niche === n)}>
                {n} ({nicheCounts[n] ?? 0})
              </button>
            ))}
          </div>

          <p className="mt-5 text-sm font-bold">
            {niche === "All" ? "Browse by topic" : `Topics for ${niche}`}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" aria-pressed={category === "All"} onClick={() => setCategory("All")} className={pill(category === "All")}>
              All topics ({niche === "All" ? posts.length : (nicheCounts[niche] ?? 0)})
            </button>
            {visibleCategories.map((c) => (
              <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)} className={pill(category === c)}>
                {c} ({categoryCounts[c] ?? 0})
              </button>
            ))}
          </div>

          <p className="mt-4 text-sm text-muted">
            Showing {filtered.length} of {posts.length} guides
            {category !== "All" ? ` in ${category}` : ""}
            {niche !== "All" ? ` for ${niche}` : ""}.
          </p>
        </div>

        <div className="mt-10">
          <h2 className="text-2xl font-extrabold">Browse by niche</h2>
          <p className="mt-2 text-muted">Every niche has different problems, so every niche has different topics. Pick your business to see its guides.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((g) => {
              const count = nicheCounts[g.niche] ?? 0;
              const active = niche === g.niche;
              return (
                <button
                  key={g.niche}
                  type="button"
                  onClick={() => selectNiche(g.niche)}
                  aria-pressed={active}
                  className={`card text-left ${active ? "ring-2 ring-ink" : ""}`}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="min-w-0 text-lg font-bold">{g.niche}</span>
                    <span className="whitespace-nowrap text-sm font-bold text-muted">
                      {count === 0 ? "Coming soon" : count === 1 ? "1 guide" : `${count} guides`}
                    </span>
                  </span>
                  <span className="mt-2 block text-sm leading-relaxed text-muted">{g.blurb}</span>
                  <span className="mt-3 flex flex-wrap gap-1.5">
                    {g.categories.map((c) => (
                      <span key={c} className="rounded-full bg-paper px-2.5 py-1 text-xs font-bold text-ink">{c}</span>
                    ))}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="card mt-8">
            <p className="font-bold">
              {niche !== "All" && (nicheCounts[niche] ?? 0) === 0
                ? `No guides for ${niche} yet — new guides are added every day.`
                : "No guides in this combination yet."}
            </p>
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
