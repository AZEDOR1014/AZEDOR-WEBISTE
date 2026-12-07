import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_POSTS, BLOG_CATEGORIES, BLOG_NICHES, BLOG_NICHE_GUIDES } from "@/lib/blog";
import { CtaBanner } from "@/components/Shared";
import BlogFilters from "@/components/BlogFilters";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://azedor-website.vercel.app";

export const metadata: Metadata = {
  title: "Blog — Marketing, AI and Automation for Service Businesses | AZEDOR",
  description: "Plain, practical guides for all service businesses in the USA — HVAC, salons, spas, home services, beauty, health, real estate and more. Missed calls, AI agents, follow-up, bookings, reviews and lead generation.",
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/blog`,
    title: "Blog — Marketing, AI and Automation for Service Businesses | AZEDOR",
    description: "Plain, practical guides for all service businesses in the USA — HVAC, salons, spas, home services, beauty, health, real estate and more. Missed calls, AI agents, follow-up, bookings, reviews and lead generation.",
    images: [{ url: `${SITE_URL}/images/azedor-og.png`, width: 1200, height: 630, alt: "AZEDOR — Automate. Grow. Scale." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog — Marketing, AI and Automation for Service Businesses | AZEDOR",
    description: "Plain, practical guides for all service businesses in the USA — HVAC, salons, spas, home services, beauty, health, real estate and more. Missed calls, AI agents, follow-up, bookings, reviews and lead generation.",
    images: [`${SITE_URL}/images/azedor-og.png`],
  },
};

export default function BlogPage() {
  return (<>
    <section className="bg-ink bg-grid-dark py-16 text-white lg:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-lime">AZEDOR Blog</p>
        <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl">Practical Guides for Every Service Business.</h1>
        <p className="mt-4 text-lg text-mutedDark">Plain, honest advice on missed calls, AI agents, follow-up, bookings, reviews and lead generation — written for HVAC, salons, spas, home services, beauty, health, real estate and more. No jargon, no fluff. Where an article quotes published research, it names the source — see the Sources note at the end of each research article.</p>
      </div>
    </section>
    <BlogFilters posts={BLOG_POSTS} categories={BLOG_CATEGORIES} niches={BLOG_NICHES} guides={BLOG_NICHE_GUIDES} />
    <section className="bg-paper py-14 sm:py-16 lg:py-20"><div className="mx-auto grid max-w-shell items-start gap-10 px-4 sm:px-6 lg:grid-cols-2">
      <div><h2 className="text-3xl font-extrabold leading-snug sm:text-4xl">Read It. Then Find Your Own Leaks.</h2><p className="mt-4 leading-relaxed text-muted">The guides above show the system. A free audit shows what it would find in your business — your ads, reply speed, booking and follow-up, in writing.</p><p className="mt-6"><Link href="/free-audit" className="btn btn-primary">Get Your Free Audit →</Link></p></div>
      <div className="card"><p className="font-bold">New here? Start with these two.</p><ul className="mt-3 space-y-2 text-muted"><li>→ <Link href="/blog/missed-calls-cost-hvac-companies" className="font-bold text-ink underline">Missed Calls Cost HVAC Companies More Than You Think</Link></li><li>→ <Link href="/blog/how-to-reduce-no-shows-service-businesses" className="font-bold text-ink underline">How to Reduce No-Shows for Service Businesses</Link></li></ul></div>
    </div></section>
    <CtaBanner />
  </>);
}
