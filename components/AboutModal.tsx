"use client";

import React, { useState } from "react";
import { X, Quote } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { team } from "@/lib/data";

interface AboutModalProps {
  isOpen: boolean;
  section: string | null;
  onClose: () => void;
  onBook: () => void;
  selectedTeamMember?: any;
}

export default function AboutModal({ isOpen, section, onClose, onBook, selectedTeamMember }: AboutModalProps) {
  const [currentTeamMember, setCurrentTeamMember] = useState<any>(selectedTeamMember || null);

  // Reset when modal closes or section changes
  React.useEffect(() => {
    if (!isOpen) setCurrentTeamMember(null);
  }, [isOpen]);

  if (!isOpen || !section) return null;

  const renderContent = () => {
    if (section === "mission") {
      return (
        <>
          <div className="p-8 pb-0">
            <div className="flex items-start justify-between">
              <div>
                <div className="uppercase tracking-[1.5px] text-xs font-medium text-[var(--primary)]">OUR PURPOSE</div>
                <h3 className="font-semibold text-3xl tracking-tight mt-1">Our Mission</h3>
              </div>
              <button onClick={onClose} className="text-[var(--text-light)] hover:text-[var(--text)]"><X size={22} /></button>
            </div>
          </div>
          <div className="p-8 space-y-6 text-[var(--text)]">
            <p className="text-lg leading-relaxed">
              Our mission is to provide compassionate, evidence-based, and family-centered therapy that helps children overcome developmental challenges. 
              We are committed to early intervention, personalized care, and empowering parents with the tools they need to support their child’s growth at home and beyond.
            </p>
            <div className="bg-[var(--bg-alt)] p-6 rounded-2xl">
              <p className="font-medium">We believe every child deserves the chance to be heard, understood, and supported as they take their next step toward independence and confidence.</p>
            </div>
            <div>
              <div className="text-xs tracking-widest text-[var(--primary)] mb-2 font-semibold">CORE VALUES</div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                {["Family-centered care", "Individualized goals", "Evidence-based methods", "Transparent progress tracking"].map((v, i) => (
                  <li key={i} className="flex items-center gap-2">• {v}</li>
                ))}
              </ul>
            </div>
          </div>
        </>
      );
    }

    if (section === "message") {
      return (
        <>
          <div className="p-8 pb-0">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <Quote className="w-7 h-7 text-[var(--primary)]" />
                <div>
                  <div className="uppercase tracking-[1.5px] text-xs font-medium text-[var(--primary)]">FROM THE DIRECTOR</div>
                  <h3 className="font-semibold text-3xl tracking-tight">Message from Dr. Meera Kothari</h3>
                </div>
              </div>
              <button onClick={onClose} className="text-[var(--text-light)] hover:text-[var(--text)]"><X size={22} /></button>
            </div>
          </div>
          <div className="p-8">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="md:w-2/5">
                <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=80" alt="Dr. Meera Kothari" className="rounded-2xl w-full object-cover aspect-[4/3]" />
                <div className="mt-4">
                  <div className="font-semibold">Dr. Meera Kothari</div>
                  <div className="text-sm text-[var(--primary)]">Clinical Director &amp; Founder</div>
                  <div className="text-xs text-[var(--text-light)]">Ph.D, CCC-SLP • 14+ years</div>
                </div>
              </div>
              <div className="md:w-3/5 space-y-4 text-[var(--text)]">
                <p className="italic">“When I founded Bright Steps, my vision was simple: create a place where children and families feel truly supported — not just during sessions, but in their everyday lives.”</p>
                <p>We believe progress happens when therapy is warm, consistent, and collaborative. Our team works hand-in-hand with parents because real change continues at home.</p>
                <p>Whether your child is just starting their journey or has been working on skills for years, we are here with expertise, patience, and hope.</p>
                <button onClick={onBook} className="btn-primary px-6 py-2.5 rounded-2xl text-sm font-semibold mt-4">Book Appointment</button>
              </div>
            </div>
          </div>
        </>
      );
    }

    if (section === "why") {
      return (
        <>
          <div className="p-8 pb-0">
            <div className="flex items-start justify-between">
              <div>
                <div className="uppercase tracking-[1.5px] text-xs font-medium text-[var(--primary)]">OUR COMMITMENT</div>
                <h3 className="font-semibold text-3xl tracking-tight mt-1">Why Choose Bright Steps</h3>
              </div>
              <button onClick={onClose} className="text-[var(--text-light)] hover:text-[var(--text)]"><X size={22} /></button>
            </div>
          </div>
          <div className="p-8 space-y-4">
            {[
              { title: "True Multidisciplinary Care", desc: "Speech, OT, ABA, Physio, Psychology, Audiology and more — coordinated for your child by a single team." },
              { title: "Clear Development Goals", desc: "We set age-appropriate and achievable goals, carefully tracking progress to support steady growth and confidence." },
              { title: "Advanced Diagnostics", desc: "Hearing tests, newborn screening, APD evaluations and full developmental assessments under one roof." },
              { title: "Family-First Approach", desc: "Parent coaching, home programs, and transparent reviews so progress continues beyond the clinic walls." },
            ].map((item, idx) => (
              <div key={idx} className="border border-[var(--border)] rounded-2xl p-5">
                <div className="font-semibold text-lg">{item.title}</div>
                <p className="mt-1 text-sm text-[var(--text-light)]">{item.desc}</p>
              </div>
            ))}
            <div className="pt-4 text-center">
              <button onClick={onBook} className="btn-primary px-8 py-3 rounded-2xl font-semibold">Schedule a Free Consultation</button>
            </div>
          </div>
        </>
      );
    }

    if (section === "team") {
      const member = currentTeamMember;
      if (member) {
        // Individual team member detail screen
        return (
          <>
            <div className="p-8 pb-0">
              <div className="flex items-start justify-between">
                <div>
                  <div className="uppercase tracking-[1.5px] text-xs font-medium text-[var(--primary)]">OUR EXPERTS</div>
                  <h3 className="font-semibold text-3xl tracking-tight mt-1">{member.name}</h3>
                  <div className="text-[var(--primary)] mt-1">{member.role}</div>
                  <div className="text-xs text-[var(--text-light)]">{member.credentials}</div>
                </div>
                <button onClick={onClose} className="text-[var(--text-light)] hover:text-[var(--text)]"><X size={22} /></button>
              </div>
            </div>
            <div className="p-8">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="md:w-2/5">
                  <img src={member.image} alt={member.name} className="rounded-2xl w-full object-cover" />
                </div>
                <div className="md:w-3/5">
                  <p className="text-[var(--text)] leading-relaxed">{member.bio}</p>
                  <div className="mt-5">
                    <div className="text-xs uppercase tracking-widest font-medium text-[var(--primary)] mb-2">Specialties</div>
                    <div className="flex flex-wrap gap-2">
                      {member.specialties.map((s: string, i: number) => (
                        <span key={i} className="px-3 py-1 text-sm bg-[var(--bg-alt)] text-[var(--primary)] rounded-full">{s}</span>
                      ))}
                    </div>
                  </div>
                  <button onClick={() => { onClose(); onBook(); }} className="btn-primary w-full mt-8 py-3 rounded-2xl text-sm font-semibold">Book with {member.name.split(" ")[0]}</button>
                </div>
              </div>
              <button 
                onClick={() => setCurrentTeamMember(null)} 
                className="mt-6 text-sm text-[var(--primary)] underline"
              >
                ← Back to full team
              </button>
            </div>
          </>
        );
      }

      // Team overview screen (list of members)
      return (
        <>
          <div className="p-8 pb-0">
            <div className="flex items-start justify-between">
              <div>
                <div className="uppercase tracking-[1.5px] text-xs font-medium text-[var(--primary)]">OUR EXPERTS</div>
                <h3 className="font-semibold text-3xl tracking-tight mt-1">Our Team</h3>
              </div>
              <button onClick={onClose} className="text-[var(--text-light)] hover:text-[var(--text)]"><X size={22} /></button>
            </div>
          </div>
          <div className="p-8">
            <p className="text-[var(--text-light)] mb-6">Click any team member for full details.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {team.map((m, i) => (
                <button 
                  key={i}
                  onClick={() => setCurrentTeamMember(m)}
                  className="text-left p-4 rounded-2xl border border-[var(--border)] hover:border-[var(--primary)] hover:bg-[var(--bg-alt)] transition"
                >
                  <div className="font-semibold">{m.name}</div>
                  <div className="text-sm text-[var(--primary)]">{m.role}</div>
                  <div className="text-xs text-[var(--text-light)]">{m.credentials}</div>
                </button>
              ))}
            </div>
          </div>
        </>
      );
    }

    return null;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/70" onClick={onClose}>
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 20 }}
            transition={{ ease: [0.32, 0.72, 0, 1] }}
            className="bg-[var(--card)] rounded-3xl max-w-3xl w-full overflow-hidden border border-[var(--border)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {renderContent()}
            <div className="border-t border-[var(--border)] p-6 flex justify-end gap-3 bg-[var(--bg-alt)]">
              <button onClick={onClose} className="px-6 py-2.5 rounded-2xl border text-sm font-semibold">Close</button>
              <button onClick={() => { onClose(); onBook(); }} className="btn-primary px-6 py-2.5 rounded-2xl text-sm font-semibold">Book Appointment</button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
