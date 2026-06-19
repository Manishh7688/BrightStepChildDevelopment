"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import { whyChoose, stats } from "@/lib/data";

export default function WhyChooseUs() {
  return (
    <div>
      <PageHero
        eyebrow="Our Approach"
        title="Why Choose Bright Steps"
        description="Comprehensive, expert, and family-first care that delivers real results."
        image="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&q=80"
        primaryLabel="Book Appointment"
        primaryHref="#book"
        secondaryLabel="Back to About"
        secondaryHref="/about"
      />

      <section className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <div className="grid md:grid-cols-2 gap-6">
          {whyChoose.map((item, idx) => (
            <div key={idx} className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-8 hover:border-[var(--primary)] transition">
              <h3 className="font-semibold text-2xl tracking-tight mb-3">{item.title}</h3>
              <p className="text-[var(--text-light)] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-[var(--border)] pt-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-semibold tracking-tighter text-[var(--primary)]">{stat.number}</div>
              <div className="text-sm mt-1 uppercase tracking-[1.5px] text-[var(--text-light)]">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="/about/mission" className="inline-flex items-center gap-2 text-[var(--primary)] font-semibold">
            Learn about our Mission <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <div id="book" className="bg-[var(--primary)] text-white text-center py-12 md:py-16">
        <h2 className="text-3xl font-semibold">Experience the Bright Steps difference.</h2>
        <button onClick={() => window.dispatchEvent(new CustomEvent("open-booking"))} className="mt-6 bg-white text-[var(--primary)] px-8 py-3 rounded-2xl font-semibold">
          Book Free Consultation
        </button>
      </div>
    </div>
  );
}
