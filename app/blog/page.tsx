"use client";

import React, { useState } from "react";
import { blogPosts } from "@/lib/data";
import { ArrowRight, Calendar, Tag } from "lucide-react";

export default function BlogPage() {
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);
  const openBooking = () => window.dispatchEvent(new CustomEvent("open-booking"));

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 md:py-14">
      <div className="max-w-2xl mb-10">
        <div className="text-[var(--primary)] text-xs tracking-[2px] font-medium">PARENT RESOURCES &amp; INSIGHTS</div>
        <h1 className="section-title tracking-[-1.1px] mt-2">Guides, News &amp; Advice from Our Therapists</h1>
        <p className="mt-3 text-[var(--text-light)] max-w-lg">
          Practical, evidence-based articles to help you understand your child’s development and know what to do next. Updated regularly.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {blogPosts.map((post) => {
          const isOpen = expandedSlug === post.slug;
          return (
            <article key={post.slug} className="border border-[var(--border)] bg-[var(--card)] rounded-3xl overflow-hidden flex flex-col">
              <div className="p-8 flex-1">
                <div className="flex items-center gap-3 text-xs text-[var(--text-light)]">
                  <span className="inline-flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {post.date}</span>
                  <span className="inline-flex items-center gap-1"><Tag className="w-3.5 h-3.5" /> {post.category}</span>
                  <span>{post.readTime}</span>
                </div>

                <h2 className="mt-3 text-2xl font-semibold tracking-tight leading-tight">{post.title}</h2>
                <p className="mt-3 text-[var(--text-light)]">{post.excerpt}</p>

                {isOpen && (
                  <div className="mt-6 text-[15px] leading-relaxed text-[var(--text)] border-t border-[var(--border)] pt-6">
                    {post.content}
                    <div className="mt-4 text-sm">If this resonates with your situation, book a free consultation with our clinical team.</div>
                  </div>
                )}
              </div>

              <div className="border-t border-[var(--border)] px-8 py-5 bg-[var(--bg-alt)] flex gap-3 items-center">
                <button 
                  onClick={() => setExpandedSlug(isOpen ? null : post.slug)}
                  className="font-medium text-sm inline-flex items-center gap-1 text-[var(--primary)]"
                >
                  {isOpen ? "Show less" : "Read full article"} <ArrowRight className="w-4 h-4" />
                </button>
                <button onClick={openBooking} className="ml-auto text-sm px-5 py-2 rounded-full border border-[var(--primary)] hover:bg-[var(--card)] transition font-semibold">
                  Book Consultation
                </button>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-12 rounded-3xl bg-[var(--primary)] text-white p-10 text-center">
        <div className="font-semibold text-2xl">Still have questions about your child?</div>
        <p className="mt-2 opacity-80 max-w-md mx-auto">Speak with one of our therapists. Free consultations available this week.</p>
        <button onClick={openBooking} className="mt-6 inline-flex items-center gap-2 bg-white text-[var(--primary)] font-semibold px-8 py-3 rounded-2xl">
          Schedule Free Consultation <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <p className="text-xs text-center mt-8 text-[var(--text-light)]">All content is for informational purposes and does not replace professional evaluation.</p>
    </div>
  );
}
