"use client";

import { BookOpen, Users, Heart, Target, ArrowRight } from "lucide-react";
import Link from "next/link";

const resources = [
  {
    icon: BookOpen,
    title: "Understanding Speech Delays",
    desc: "Common signs of speech and language delays in young children and when to seek professional help.",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&q=80",
  },
  {
    icon: Target,
    title: "What is Occupational Therapy for Kids?",
    desc: "How OT helps children with sensory processing, fine motor skills, and daily activities.",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1609220136736-443140cffec6?w=800&q=80",
  },
  {
    icon: Heart,
    title: "Supporting Your Child with Autism at Home",
    desc: "Practical strategies and routines parents can use to reinforce therapy at home.",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1544776193-352d25ca82cd?w=800&q=80",
  },
  {
    icon: Users,
    title: "ABA Therapy Explained for Parents",
    desc: "A simple guide to Applied Behavior Analysis and what to expect during sessions.",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800&q=80",
  },
  {
    icon: Target,
    title: "Early Intervention: Why It Matters",
    desc: "The benefits of starting therapy early and how it impacts long-term development.",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1587654780291-39c9f46a8c9c?w=800&q=80",
  },
  {
    icon: BookOpen,
    title: "Creating a Sensory-Friendly Home",
    desc: "Simple adjustments you can make to support children with sensory processing challenges.",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80",
  },
];

const faqs = [
  {
    q: "How do I know if my child needs therapy?",
    a: "If your child is missing milestones in speech, motor skills, social interaction, or shows signs of difficulty with daily activities, a free consultation can help identify the right support.",
  },
  {
    q: "Is teletherapy as effective as in-person sessions?",
    a: "For many children, tele-rehab is highly effective, especially when parents actively participate. We adapt sessions to be engaging and interactive online.",
  },
  {
    q: "How long does therapy usually last?",
    a: "Every child is different. Some see progress in a few months, while others benefit from longer-term support. We regularly review goals together with parents.",
  },
];

export default function Resources() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-10 md:py-14">
      <div className="max-w-2xl mb-10">
        <div className="text-[var(--primary)] dark:text-[var(--primary)] text-xs tracking-[2px] font-medium">PARENT RESOURCES</div>
        <h1 className="section-title tracking-[-1.1px] mt-2">Helpful Guides for Parents</h1>
        <p className="mt-3 text-[var(--text-light)]">
          Practical information to support your child’s development at home and understand the therapies we offer.
        </p>
      </div>

      {/* Resources Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
        {resources.map((res, index) => {
          const Icon = res.icon;
          return (
            <div key={index} className="group border border-[var(--border)] bg-[var(--card)] rounded-3xl overflow-hidden hover:border-[var(--primary)] transition flex flex-col">
              {res.image && (
                <div className="h-44 overflow-hidden border-b border-[var(--border)]">
                  <img src={res.image} alt={res.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                </div>
              )}
              <div className="p-7 flex flex-col flex-1">
                <div className="w-11 h-11 rounded-2xl bg-[var(--bg-alt)] flex items-center justify-center text-[var(--primary)] mb-5">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-xl tracking-tight mb-2 group-hover:text-[var(--primary)]">{res.title}</h3>
                <p className="text-sm text-[var(--text-light)] flex-1">{res.desc}</p>
                <div className="mt-4 flex items-center text-xs text-[var(--text-light)]">
                  {res.readTime} <ArrowRight className="ml-2 w-3 h-3" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* FAQ Section */}
      <div className="max-w-3xl">
        <div className="text-xs font-medium tracking-[2px] text-[var(--primary)] mb-3">COMMON QUESTIONS</div>
        <h2 className="text-3xl font-semibold tracking-tight mb-6">Frequently Asked Questions</h2>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-[var(--border)] bg-[var(--card)] rounded-2xl p-6">
              <div className="font-semibold text-lg">{faq.q}</div>
              <p className="mt-2 text-[var(--text-light)]">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="mt-12 bg-[var(--bg-alt)] border border-[var(--border)] rounded-3xl p-8 text-center">
        <h3 className="font-semibold text-xl mb-2">Still have questions?</h3>
        <p className="text-[var(--text-light)] mb-5">Read our latest guides on the Blog or book a free consultation and speak directly with our therapists.</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a href="/blog" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl border border-[var(--primary)] text-[var(--primary)] font-semibold">Visit the Blog</a>
          <button
            onClick={() => window.dispatchEvent(new CustomEvent("open-booking"))}
            className="btn-primary px-8 py-3 rounded-2xl font-semibold inline-flex items-center gap-2"
          >
            Book Appointment <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
