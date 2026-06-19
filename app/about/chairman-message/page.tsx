"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";

export default function ChairmanMessage() {
  return (
    <div>
      <PageHero
        eyebrow="Our Story"
        title="Chairman's Message"
        description="A personal note from our founder on our vision and commitment to every child and family."
        image="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=1200&q=80"
        primaryLabel="Book Appointment"
        primaryHref="#book"
        secondaryLabel="Back to About"
        secondaryHref="/about"
      />

      <section className="mx-auto max-w-4xl px-6 py-16">
        <div className="flex flex-col md:flex-row gap-10 items-start">
          <div className="md:w-2/5">
            <img 
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=80" 
              alt="Dr. Meera Kothari" 
              className="rounded-3xl w-full shadow-lg" 
            />
            <div className="mt-4">
              <div className="font-semibold text-xl">Dr. Meera Kothari</div>
              <div className="text-[var(--primary)]">Clinical Director &amp; Founder</div>
              <div className="text-sm text-[var(--text-light)]">Ph.D, CCC-SLP • 14+ years</div>
            </div>
          </div>

          <div className="md:w-3/5 prose prose-lg text-[var(--text)]">
            <p className="text-xl italic">“When I founded Bright Steps, my vision was simple: create a place where children and families feel truly supported — not just during sessions, but in their everyday lives.”</p>
            
            <p>We believe progress happens when therapy is warm, consistent, and collaborative. Our team works hand-in-hand with parents because real change continues at home.</p>
            
            <p>Whether your child is just starting their journey or has been working on skills for years, we are here with expertise, patience, and hope.</p>

            <div className="mt-8 p-6 bg-[var(--bg-alt)] rounded-2xl border border-[var(--border)]">
              <p className="font-medium">Every child deserves the chance to be heard and understood.</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex gap-4">
          <Link href="/about/mission" className="btn-primary px-6 py-3 rounded-2xl inline-flex items-center gap-2">
            Read Our Mission <ArrowRight className="w-4 h-4" />
          </Link>
          <Link href="/about" className="px-6 py-3 rounded-2xl border inline-flex items-center gap-2">
            Back to Overview
          </Link>
        </div>
      </section>

      <div id="book" className="bg-[var(--primary)] text-white text-center py-12 md:py-16">
        <h2 className="text-3xl font-semibold">Let's support your child together.</h2>
        <button onClick={() => window.dispatchEvent(new CustomEvent("open-booking"))} className="mt-6 bg-white text-[var(--primary)] px-8 py-3 rounded-2xl font-semibold">
          Book Free Consultation
        </button>
      </div>
    </div>
  );
}
