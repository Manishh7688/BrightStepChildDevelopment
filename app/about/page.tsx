"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Award, Quote, Target, Users, ChevronDown } from "lucide-react";
import PageHero from "@/components/PageHero";
import { stats, whyChoose, team } from "@/lib/data";
import AboutModal from "@/components/AboutModal";

const aboutItems = [
  { 
    id: "mission", 
    label: "Our Mission", 
    short: "Our commitment to compassionate, evidence-based, family-centered care.", 
    icon: <Target className="w-5 h-5" /> 
  },
  { 
    id: "message", 
    label: "Director / Chairman Message", 
    short: "A personal note from Dr. Meera Kothari on our vision.", 
    icon: <Quote className="w-5 h-5" /> 
  },
  { 
    id: "why", 
    label: "Why Choose Us", 
    short: "The reasons families trust Bright Steps for their child’s development.", 
    icon: <Award className="w-5 h-5" /> 
  },
  { 
    id: "team", 
    label: "Our Team", 
    short: "Meet the multidisciplinary experts dedicated to your child.", 
    icon: <Users className="w-5 h-5" /> 
  },
];

export default function About() {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [selectedMember, setSelectedMember] = useState<any>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const openModal = (section: string, member?: any) => {
    setActiveSection(section);
    setSelectedMember(member || null);
    setModalOpen(true);
    setDropdownOpen(false);
  };

  const closeModal = () => {
    setModalOpen(false);
    setActiveSection(null);
    setSelectedMember(null);
  };

  const openBooking = () => {
    closeModal();
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent("open-booking"));
    }, 150);
  };

  return (
    <div>
      <PageHero
        eyebrow="About Bright Steps"
        title="A complete therapy centre built around each child's next step."
        description="Bright Steps Child Development & Speech Therapy Centre supports children with speech, learning, behavior, sensory, motor, and developmental challenges in a calm, encouraging environment."
        image="https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=1200&q=80"
        primaryLabel="Explore Services"
        primaryHref="/services"
        secondaryLabel="Meet the Team"
        secondaryHref="/team"
      />

      {/* Dropdown like Services + attractive items that open popups */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="text-center mb-10">
          <div className="text-xs font-bold uppercase tracking-[2px] text-[var(--accent)]">EXPLORE OUR FOUNDATION</div>
          <h2 className="mt-2 text-4xl font-semibold tracking-[-0.03em]">Our Mission, Values &amp; People</h2>
          <p className="mt-3 max-w-md mx-auto text-[var(--text-light)]">
            Use the dropdown below — items open detailed popups just like our Services.
          </p>
        </div>

        {/* Services-style Dropdown for About items */}
        <div className="flex justify-center mb-10">
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="inline-flex items-center gap-3 px-7 py-3.5 text-lg font-semibold rounded-2xl border border-[var(--border)] bg-[var(--card)] hover:border-[var(--primary)] transition shadow-sm"
            >
              Browse About Topics
              <ChevronDown className={`w-4 h-4 transition ${dropdownOpen ? "rotate-180" : ""}`} />
            </button>

            {dropdownOpen && (
              <div
                className="absolute left-1/2 -translate-x-1/2 mt-3 w-[92vw] max-w-[620px] bg-[var(--card)] border border-[var(--border)] shadow-xl rounded-2xl p-5 md:p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 z-[200]"
                onMouseLeave={() => setDropdownOpen(false)}
              >
                {aboutItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => openModal(item.id)}
                    className="group text-left p-4 rounded-xl border border-transparent hover:border-[var(--primary)] hover:bg-[var(--bg-alt)] transition flex gap-4"
                  >
                    <div className="mt-1 text-[var(--primary)]">{item.icon}</div>
                    <div>
                      <div className="font-semibold tracking-tight text-lg group-hover:text-[var(--primary)]">{item.label}</div>
                      <p className="text-sm text-[var(--text-light)] mt-1">{item.short}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Teaser cards - also open popups like service cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {aboutItems.map((item) => (
            <button
              key={item.id}
              onClick={() => openModal(item.id)}
              className="group text-left rounded-3xl border border-[var(--border)] bg-[var(--card)] p-7 hover:border-[var(--primary)] hover:shadow-lg transition flex flex-col h-full"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#E8F4F2] flex items-center justify-center mb-6 text-[var(--primary)] group-hover:bg-[var(--primary)] group-hover:text-white transition">
                {item.icon}
              </div>
              <div className="font-semibold text-xl tracking-tight">{item.label}</div>
              <p className="mt-2 text-sm text-[var(--text-light)] flex-1">{item.short}</p>
              <div className="mt-auto pt-5 text-sm font-semibold text-[var(--primary)] group-hover:underline">
                Open details →
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Additional attractive static elements */}
      <section className="border-t border-[var(--border)] bg-[var(--card)] py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="uppercase text-xs tracking-[2px] font-semibold text-[var(--accent)]">HOW WE WORK</div>
              <h3 className="text-3xl font-semibold tracking-tight mt-2 mb-5">A clear, supportive journey for every family.</h3>
              <div className="space-y-3 text-[var(--text)]">
                {[
                  "Free consultation and parent discussion",
                  "Developmental screening and therapy recommendation",
                  "Personalized weekly or intensive therapy plan",
                  "Progress tracking with practical home strategies",
                ].map((step, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="mt-1 shrink-0 w-6 h-6 rounded-full bg-[var(--primary)] text-white flex items-center justify-center text-xs font-bold">{idx + 1}</div>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[var(--bg-alt)] rounded-3xl p-8 border border-[var(--border)]">
              <div className="text-[var(--primary)] text-sm font-semibold tracking-widest mb-2">THE BRIGHT STEPS DIFFERENCE</div>
              <div className="text-2xl font-semibold mb-6">One centre. Every therapy your child may need.</div>
              <ul className="space-y-2 text-sm">
                {[
                  "Full multidisciplinary team (Speech + OT + ABA + Physio + Audiology + Psych)",
                  "Advanced hearing diagnostics for children",
                  "Dedicated tele-rehab program",
                  "Parent coaching built into every plan",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">• {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--card)]">
              <div className="text-4xl font-semibold tracking-tighter text-[var(--primary)]">{stat.number}</div>
              <div className="text-xs uppercase tracking-[1.5px] mt-1 text-[var(--text-light)]">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <div className="bg-[var(--primary)] text-white">
        <div className="mx-auto max-w-7xl px-6 py-12 text-center">
          <h3 className="text-2xl md:text-3xl font-semibold">Ready to take the next step for your child?</h3>
          <p className="mt-2 text-white/80">Book a free consultation or speak with our team today.</p>
          <div className="mt-6 flex justify-center gap-4">
            <button 
              onClick={openBooking}
              className="bg-[var(--card)] text-[var(--primary)] px-8 py-3 rounded-2xl font-semibold inline-flex items-center gap-2"
            >
              Book Appointment
            </button>
            <Link href="/team" className="border border-white/60 hover:bg-[var(--card)]/10 px-7 py-3 rounded-2xl font-semibold inline-flex items-center gap-2">
              Meet Our Team
            </Link>
          </div>
        </div>
      </div>

      {/* Popup Modal — About items open like Service popups */}
      <AboutModal
        isOpen={modalOpen}
        section={activeSection}
        onClose={closeModal}
        onBook={openBooking}
        selectedTeamMember={selectedMember}
      />
    </div>
  );
}
