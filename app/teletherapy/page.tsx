"use client";

import Link from "next/link";

export default function TeleRehab() {
  const openBooking = () => {
    const ev = new CustomEvent("open-booking");
    window.dispatchEvent(ev);
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="max-w-2xl">
        <div className="uppercase text-xs tracking-widest text-[var(--primary)]">TELE REHABILITATION</div>
        <h1 className="section-title tracking-tight mt-2">Quality Therapy from the Comfort of Your Home</h1>
        <p className="mt-3 text-[var(--text-light)]">Our tele-rehab services provide personalized therapy sessions online, helping children improve communication, learning, and social skills without leaving home.</p>
      </div>

      <div className="mt-10 grid md:grid-cols-2 gap-6">
        {[
          {
            title: "How Tele-Rehab Works",
            image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=800&q=80",
            items: [
              "Schedule a session with our expert therapists online",
              "Receive guidance on setting up a safe and distraction-free space at home",
              "Interactive video therapy sessions tailored to your child’s needs",
              "Regular progress tracking and feedback for parents/caregivers"
            ]
          },
          {
            title: "Benefits of Tele-Rehab",
            image: "https://images.unsplash.com/photo-1609220136736-443140cffec6?w=800&q=80",
            items: [
              "Convenient therapy sessions from anywhere",
              "Access to specialized therapists without geographical limits",
              "Flexible scheduling to fit your routine",
              "Continuous support and guidance for parents at home",
              "Cost-effective and time-saving alternative to in-person visits"
            ]
          },
        ].map((section, idx) => (
          <div key={idx} className="bg-[var(--card)] border border-[var(--border)] rounded-3xl overflow-hidden">
            <img 
              src={section.image} 
              alt={section.title} 
              className="w-full h-40 object-cover" 
            />
            <div className="p-8">
              <div className="font-semibold mb-4 text-lg">{section.title}</div>
              <ul className="space-y-2 text-[var(--text)]/90">
                {section.items.map((it, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-[var(--primary)] mt-1">•</span> 
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <button onClick={openBooking} className="btn-primary px-9 py-3 rounded-2xl font-semibold">
          Book Appointment
        </button>
      </div>
    </div>
  );
}
