"use client";

import React, { useState } from "react";
import { services } from "@/lib/data";
import ServiceModal from "@/components/ServiceModal";

type Service = typeof services[0];

const categories = ["All", "Communication", "Behavior & Learning", "Motor & Sensory", "Hearing & Audiology", "Early Years", "Special Needs"];

function getCategory(service: Service): string {
  const title = service.title.toLowerCase();
  if (title.includes("speech") || title.includes("oral") || title.includes("language")) return "Communication";
  if (title.includes("aba") || title.includes("behaviour") || title.includes("behavior") || title.includes("psychology") || title.includes("autism") || title.includes("adhd")) return "Behavior & Learning";
  if (title.includes("occupational") || title.includes("physio") || title.includes("sensory") || title.includes("motor")) return "Motor & Sensory";
  if (title.includes("audiometric") || title.includes("hearing") || title.includes("auditory") || title.includes("newborn")) return "Hearing & Audiology";
  if (title.includes("early") || title.includes("development")) return "Early Years";
  if (title.includes("down") || title.includes("cerebral") || title.includes("disability") || title.includes("swallowing") || title.includes("feeding")) return "Special Needs";
  return "Behavior & Learning";
}

export default function ServicesPage() {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState<Service | null>(null);
  const [activeCat, setActiveCat] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = services.filter((s) => {
    const matchesCat = activeCat === "All" || getCategory(s) === activeCat;
    const q = search.toLowerCase();
    const matchesSearch = !q || s.title.toLowerCase().includes(q) || s.short.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const open = (s: Service) => {
    setSelected(s);
    setIsOpen(true);
  };

  const book = () => {
    setIsOpen(false);
    setTimeout(() => {
      const ev = new CustomEvent("open-booking");
      window.dispatchEvent(ev);
    }, 150);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-8">
        <div className="text-[var(--primary)] text-xs tracking-[2px]">OUR SERVICES</div>
        <h1 className="section-title tracking-[-1.2px]">Specialized therapies for every stage of your child’s growth</h1>
        <p className="mt-2 max-w-xl text-[var(--text)]">Comprehensive child development support — from speech and hearing to ABA, sensory, motor, and more. All under one roof in Bhilwara.</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-3 md:items-center mb-8">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              className={`px-4 py-1.5 rounded-full text-sm border transition ${activeCat === cat ? "bg-[var(--primary)] text-white border-[var(--primary)]" : "border-[var(--border)] hover:bg-[var(--bg-alt)]"}`}
            >
              {cat}
            </button>
          ))}
        </div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search services (e.g. autism, hearing, OT)"
          className="form-input md:ml-auto w-full md:w-80 border border-[var(--border)] rounded-2xl px-4 py-2 text-sm"
        />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.length > 0 ? (
          filtered.map((service) => (
            <div 
              key={service.id} 
              onClick={() => open(service)}
              className="group rounded-3xl overflow-hidden border border-[var(--border)] bg-[var(--card)] cursor-pointer hover:border-[var(--primary)] transition flex flex-col"
            >
              {service.image && (
                <div className="h-40 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition duration-500" 
                  />
                </div>
              )}
              <div className="p-7 flex-1 flex flex-col">
                <div className="text-[var(--primary)] mb-4">{service.icon}</div>
                <h3 className="font-semibold text-xl tracking-tight mb-2 group-hover:text-[var(--primary)]">{service.title}</h3>
                <p className="text-sm text-[var(--text)]/90 flex-1">{service.short}</p>
                {service.age && <div className="text-xs mt-4 text-[var(--text-light)]">Ages: {service.age}</div>}
                <div className="text-[10px] mt-2 text-[var(--primary)] font-medium tracking-wider">{getCategory(service)}</div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-12 text-[var(--text-light)]">No services match your filter. Try clearing search.</div>
        )}
      </div>

      <div className="text-center text-xs mt-10 text-[var(--text-light)]">
        Most services available in-person and via Tele-Rehab. 22 specialized programs in total.
      </div>

      <ServiceModal 
        isOpen={isOpen} 
        service={selected} 
        onClose={() => setIsOpen(false)} 
        onBook={book} 
      />
    </div>
  );
}
