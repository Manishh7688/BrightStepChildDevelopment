"use client";

import React, { useState } from "react";
import { CheckCircle2, ArrowRight, Calendar } from "lucide-react";

const ageGroups = [
  { label: "12-18 months", value: "12-18" },
  { label: "18-24 months", value: "18-24" },
  { label: "2-3 years", value: "2-3" },
  { label: "3-4 years", value: "3-4" },
  { label: "4-6 years", value: "4-6" },
];

const milestonesByAge: Record<string, string[]> = {
  "12-18": [
    "Says 5-10 words",
    "Points to show things to others",
    "Follows simple commands (give me toy)",
    "Walks independently",
    "Shows affection to familiar people",
  ],
  "18-24": [
    "Says 50+ words and 2-word phrases",
    "Points to body parts when named",
    "Copies others, especially adults/older kids",
    "Walks up stairs holding rail",
    "Begins to play simple pretend",
  ],
  "2-3": [
    "Speaks in 2-4 word sentences",
    "Follows 2-step instructions",
    "Names most familiar things",
    "Runs, kicks a ball, climbs",
    "Copies adults and friends",
  ],
  "3-4": [
    "Says sentences of 4+ words",
    "Can tell a simple story",
    "Understands 'same' and 'different'",
    "Dresses and undresses with help",
    "Plays cooperatively with other children",
  ],
  "4-6": [
    "Speaks clearly and tells longer stories",
    "Uses future and past tense correctly",
    "Can count 10+ objects and name colors",
    "Hops, skips, catches a bounced ball",
    "Shows empathy and follows rules in games",
  ],
};

interface Result {
  score: number;
  total: number;
  recommendation: string;
  services: string[];
}

export default function MilestoneChecker() {
  const [selectedAge, setSelectedAge] = useState("2-3");
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [result, setResult] = useState<Result | null>(null);

  const milestones = milestonesByAge[selectedAge] || [];

  const toggle = (m: string) => {
    setChecked(prev => ({ ...prev, [m]: !prev[m] }));
    setResult(null);
  };

  const reset = () => {
    setChecked({});
    setResult(null);
  };

  const checkMilestones = () => {
    const total = milestones.length;
    const completed = milestones.filter(m => checked[m]).length;
    const pct = Math.round((completed / total) * 100);

    let recommendation = "";
    let services: string[] = [];

    if (pct >= 85) {
      recommendation = "Great job! Your child appears to be meeting most age-expected milestones. Continue monitoring and enriching play at home. We recommend a wellness check if you have any concerns.";
      services = ["Early Interventional Therapy", "Speech Therapy"];
    } else if (pct >= 60) {
      recommendation = "Some areas need attention. Many children catch up beautifully with targeted support. A free consultation can clarify the next best steps.";
      services = ["Speech Therapy", "Occupational Therapy", "Early Interventional Therapy"];
    } else {
      recommendation = "Several milestones are not yet emerging. Early assessment and therapy are highly effective. Please book a free consultation today – the earlier, the better the outcome.";
      services = ["Speech Therapy", "ABA Therapy", "Occupational Therapy", "Developmental Delay"];
    }

    setResult({ score: completed, total, recommendation, services });
  };

  const openBooking = () => {
    window.dispatchEvent(new CustomEvent("open-booking"));
  };

  return (
    <div className="bg-[var(--card)] border border-[var(--border)] rounded-3xl p-8 md:p-10 shadow-sm">
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <div className="uppercase tracking-[1.5px] text-xs font-bold text-[var(--primary)]">FREE PARENT TOOL</div>
          <h3 className="text-3xl font-semibold tracking-tight mt-1">Developmental Milestone Checker</h3>
          <p className="text-[var(--text-light)] mt-1.5 max-w-md">Select your child’s age group and check off what they can do. Get instant guidance + recommended next steps.</p>
        </div>
        <button onClick={reset} className="text-sm text-[var(--primary)] underline">Reset</button>
      </div>

      {/* Age selector */}
      <div className="flex flex-wrap gap-2 mb-6">
        {ageGroups.map(g => (
          <button
            key={g.value}
            onClick={() => { setSelectedAge(g.value); setChecked({}); setResult(null); }}
            className={`px-4 py-1.5 text-sm rounded-full border transition ${selectedAge === g.value ? "bg-[var(--primary)] text-white border-[var(--primary)]" : "border-[var(--border)] hover:bg-[var(--bg-alt)]"}`}
          >
            {g.label}
          </button>
        ))}
      </div>

      {/* Checklist */}
      <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2.5 mb-6">
        {milestones.map((m, idx) => (
          <label key={idx} className="flex items-start gap-3 cursor-pointer select-none p-1 rounded-lg hover:bg-[var(--bg-alt)]">
            <input 
              type="checkbox" 
              checked={!!checked[m]} 
              onChange={() => toggle(m)} 
              className="mt-1 accent-[var(--primary)] w-4 h-4" 
            />
            <span className="text-sm leading-snug text-[var(--text)]">{m}</span>
          </label>
        ))}
      </div>

      <button 
        onClick={checkMilestones} 
        className="btn-primary w-full sm:w-auto px-8 py-3 rounded-2xl font-semibold flex items-center justify-center gap-2"
      >
        Check My Child’s Progress <ArrowRight className="w-4 h-4" />
      </button>

      {result && (
        <div className="mt-8 rounded-2xl bg-[var(--bg-alt)] p-7 border border-[var(--border)]">
          <div className="flex items-center gap-2 text-[var(--primary)] font-semibold">
            <CheckCircle2 className="w-5 h-5" /> Results for {selectedAge} months
          </div>
          <div className="mt-1 text-4xl font-semibold tracking-tighter">{result.score} / {result.total} <span className="text-base font-medium text-[var(--text-light)]">milestones met</span></div>
          
          <p className="mt-4 leading-relaxed text-[var(--text)]">{result.recommendation}</p>

          <div className="mt-5">
            <div className="text-xs tracking-widest text-[var(--primary)] mb-2 font-medium">RECOMMENDED SERVICES</div>
            <div className="flex flex-wrap gap-2">
              {result.services.map((s, i) => (
                <span key={i} className="px-3 py-1 text-xs rounded-full bg-[var(--card)] border border-[var(--border)]">{s}</span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <button onClick={openBooking} className="btn-primary flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl font-semibold">
              <Calendar className="w-4 h-4" /> Book Free Consultation
            </button>
            <a href="/resources" className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl font-semibold border border-[var(--primary)] text-[var(--primary)]">
              Read Parent Guides
            </a>
          </div>
          <p className="text-xs text-center text-[var(--text-light)] mt-3">This is a screening guide, not a diagnosis. A therapist will provide a full professional assessment.</p>
        </div>
      )}
    </div>
  );
}
