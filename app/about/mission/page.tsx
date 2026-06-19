"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";

export default function OurMission() {
  return (
    <div>
      <PageHero
        eyebrow="Our Story"
        title="Our Mission"
        description="Empowering every child to communicate, learn, and thrive through compassionate, evidence-based care."
        image="https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=1200&q=80"
        primaryLabel="Book Appointment"
        primaryHref="#book"
        secondaryLabel="Back to About"
        secondaryHref="/about"
      />

      <section className="mx-auto max-w-4xl px-6 py-16">
        <div className="prose prose-lg max-w-none text-[var(--text)]">
          <p className="text-xl">
            Our mission is to provide compassionate, evidence-based, and family-centered therapy that helps children overcome developmental challenges.
          </p>
          <p>
            We are committed to early intervention, personalized care, and empowering parents with the tools they need to support their child’s growth at home and beyond.
          </p>

          <h3 className="mt-10">Core Values</h3>
          <ul>
            <li><strong>Family-centered care</strong> — Parents are included in goal setting, home practice, and progress reviews.</li>
            <li><strong>Individual goals</strong> — Every child receives a plan based on their unique needs.</li>
            <li><strong>Evidence-based methods</strong> — Sessions combine structured clinical practice with play and measurable milestones.</li>
            <li><strong>Transparent progress tracking</strong> — Clear communication and regular updates for families.</li>
          </ul>

          <div className="mt-10 p-8 bg-[var(--bg-alt)] rounded-3xl border border-[var(--border)]">
            <p className="italic text-lg">“We believe every child deserves the chance to be heard, understood, and supported as they take their next step toward independence and confidence.”</p>
            <p className="mt-4 text-sm font-medium">— Bright Steps Team</p>
          </div>
        </div>

        <div className="mt-12 flex gap-4">
          <Link href="/about/chairman-message" className="btn-primary px-6 py-3 rounded-2xl inline-flex items-center gap-2">
            Read Chairman's Message <ArrowRight className="w-4 h-4" />
          </Link>
          <Link href="/about" className="px-6 py-3 rounded-2xl border inline-flex items-center gap-2">
            Back to Overview
          </Link>
        </div>
      </section>

      <div id="book" className="bg-[var(--primary)] text-white text-center py-12 md:py-16">
        <h2 className="text-3xl font-semibold">Ready to begin your child's journey?</h2>
        <button onClick={() => window.dispatchEvent(new CustomEvent("open-booking"))} className="mt-6 bg-white text-[var(--primary)] px-8 py-3 rounded-2xl font-semibold">
          Book Free Consultation
        </button>
      </div>
    </div>
  );
}
