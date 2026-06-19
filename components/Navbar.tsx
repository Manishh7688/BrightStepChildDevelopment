"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Calendar, Phone, Mail, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "./Logo";

interface NavbarProps {
  onBookClick: () => void;
}

// Top-level nav tabs (structured similar to competitor clinic headers: fewer items, Services grouped as dropdown)
const navLinks = [
  { label: "Gallery", href: "/gallery" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
];

// About dropdown groups (like Services dropdown)
const aboutGroups = [
  {
    title: "Our Story",
    items: [
      { label: "Our Mission", href: "/about/mission" },
      { label: "Chairman's Message", href: "/about/chairman-message" },
    ],
  },
  {
    title: "Our Approach",
    items: [
      { label: "Why Choose Us", href: "/about/why-choose-us" },
      { label: "How We Work", href: "/about" },
    ],
  },
  {
    title: "Our People",
    items: [
      { label: "Meet the Team", href: "/team" },
      { label: "About Overview", href: "/about" },
    ],
  },
];

// Services dropdown grouped like the competitors (Audiology/Speech/Hearing Aids categories + broader child dev)
const serviceGroups = [
  {
    title: "Speech & Language",
    items: [
      { label: "Speech Therapy", href: "/services" },
      { label: "Oral Motor & Feeding", href: "/services" },
      { label: "Swallowing Therapy", href: "/services" },
    ],
  },
  {
    title: "Hearing & Audiology",
    items: [
      { label: "Audiometric Test", href: "/services" },
      { label: "Newborn Hearing Screening", href: "/services" },
      { label: "Pediatric Hearing Aids", href: "/services" },
      { label: "Auditory Processing (APD)", href: "/services" },
    ],
  },
  {
    title: "Development & Therapy",
    items: [
      { label: "Occupational Therapy", href: "/services" },
      { label: "ABA Therapy", href: "/services" },
      { label: "Physiotherapy", href: "/services" },
      { label: "Early Intervention", href: "/services" },
    ],
  },
  {
    title: "Specialized Support",
    items: [
      { label: "Autism / ASD / ADHD", href: "/services" },
      { label: "Sensory & Behavioral", href: "/services" },
      { label: "Learning Disabilities", href: "/services" },
      { label: "View All Services", href: "/services" },
    ],
  },
];

export default function Navbar({ onBookClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const pathname = usePathname();

  // Close mobile menu on nav
  const closeMobile = () => setIsOpen(false);

  // Social icons for header (added per request)
  const socials = [
    {
      name: "Instagram",
      href: "https://instagram.com",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
    },
    {
      name: "Facebook",
      href: "https://facebook.com",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" /></svg>
    },
    {
      name: "LinkedIn",
      href: "https://linkedin.com",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></svg>
    },
  ];

  return (
    <div className="sticky top-0 z-[100]">
      {/* Top Contact Bar */}
      <div className="bg-[var(--primary)] text-white text-[10px] sm:text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-1 sm:py-1.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-0.5">
          <div className="flex items-center gap-3 sm:gap-5 text-[10px] sm:text-[11.5px]">
            <div className="flex items-center gap-1.5">
              <Phone className="w-3 h-3" />
              <a href="tel:+919636173005" className="hover:underline">+91 96361 73005</a>
              <span className="opacity-50 hidden sm:inline">•</span>
              <a href="tel:+919588093005" className="hover:underline hidden sm:inline">+91 95880 93005</a>
            </div>
            <div className="hidden md:flex items-center gap-1.5">
              <Mail className="w-3 h-3" />
              <a href="mailto:brightsteps3005@gmail.com" className="hover:underline">brightsteps3005@gmail.com</a>
            </div>
            <div className="hidden lg:block text-white/75 text-[10px]">A-1127, Sector A, Bapu Nagar, Bhilwara, Rajasthan 311001</div>
          </div>

          {/* Social Media Icons (added in header top bar) */}
          <div className="flex items-center gap-3 text-white/90">
            {socials.map((social, idx) => (
              <a
                key={idx}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="hover:text-white transition p-1"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="border-b border-[var(--border)] bg-[var(--header-bg)] backdrop-blur-xl shadow-sm">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-[72px]">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Logo />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-[-0.1px]">
            {/* About Dropdown with groups like Services */}
            <div
              className="relative"
              onMouseEnter={() => setAboutOpen(true)}
              onMouseLeave={() => setAboutOpen(false)}
            >
              <Link
                href="/about"
                className={`flex items-center gap-1 relative transition-all hover:text-[var(--primary)] ${pathname === "/about" || pathname.startsWith("/about/") ? "text-[var(--primary)] font-semibold" : "text-[var(--text)]/90"
                  }`}
              >
                About
                <ChevronDown className={`w-3.5 h-3.5 transition ${aboutOpen ? "rotate-180" : ""}`} />
              </Link>

              <AnimatePresence>
                {aboutOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.12 }}
                    className="absolute left-0 top-full mt-2 w-[95vw] max-w-[620px] bg-[var(--card)] border border-[var(--border)] shadow-xl rounded-2xl p-5 md:p-6 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5 z-[200]"
                  >
                    {aboutGroups.map((group, idx) => (
                      <div key={idx}>
                        <div className="text-xs font-bold uppercase tracking-[1.5px] text-[var(--primary)] mb-2">{group.title}</div>
                        <div className="space-y-1.5">
                          {group.items.map((item, i) => (
                            <Link
                              key={i}
                              href={item.href}
                              className="block text-sm text-[var(--text)] hover:text-[var(--primary)] hover:underline py-0.5"
                              onClick={() => setAboutOpen(false)}
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                className={`flex items-center gap-1 relative transition-all hover:text-[var(--primary)] ${pathname === "/services" ? "text-[var(--primary)] font-semibold" : "text-[var(--text)]/90"
                  }`}
                onClick={() => setServicesOpen(!servicesOpen)}
                aria-expanded={servicesOpen}
              >
                Services
                <ChevronDown className={`w-3.5 h-3.5 transition ${servicesOpen ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.12 }}
                    className="absolute left-0 top-full mt-2 w-[95vw] max-w-[620px] bg-[var(--card)] border border-[var(--border)] shadow-xl rounded-2xl p-5 md:p-6 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5 z-[200]"
                  >
                    {serviceGroups.map((group, idx) => (
                      <div key={idx}>
                        <div className="text-xs font-bold uppercase tracking-[1.5px] text-[var(--primary)] mb-2">{group.title}</div>
                        <div className="space-y-1.5">
                          {group.items.map((item, i) => (
                            <Link
                              key={i}
                              href={item.href}
                              className="block text-sm text-[var(--text)] hover:text-[var(--primary)] hover:underline py-0.5"
                              onClick={() => setServicesOpen(false)}
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`relative transition-all hover:text-[var(--primary)] ${pathname === link.href
                  ? "text-[var(--primary)] font-semibold after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-full after:bg-[var(--primary)]"
                  : "text-[var(--text)]/90"
                  }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA only (theme toggle removed) */}
          <div className="hidden md:flex items-center gap-2.5">
            <button
              onClick={onBookClick}
              className="btn-primary flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold shadow-sm"
            >
              <Calendar className="w-4 h-4" />
              Book Appointment
            </button>
          </div>

          {/* Mobile controls (no theme toggle) */}
          <div className="md:hidden flex items-center gap-1">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-10 h-10 flex items-center justify-center text-[var(--text)]"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-[var(--border)] bg-[var(--bg)]"
            >
              <div className="px-6 py-6 flex flex-col gap-1 text-base font-medium">
                <div className="py-1">
                  <div className="text-xs uppercase tracking-widest text-[var(--primary)] mb-1.5 font-semibold">Services</div>
                  {serviceGroups.flatMap(g => g.items).map((item, idx) => (
                    <Link
                      key={idx}
                      href={item.href}
                      onClick={closeMobile}
                      className="block py-1.5 pl-1 text-sm text-[var(--text)]/90"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>

                <Link href="/about" onClick={closeMobile} className="py-2 text-[var(--text)]">About</Link>
                <Link href="/about/mission" onClick={closeMobile} className="py-1 pl-4 text-sm text-[var(--text)]/90">— Mission</Link>
                <Link href="/about/chairman-message" onClick={closeMobile} className="py-1 pl-4 text-sm text-[var(--text)]/90">— Chairman's Message</Link>
                <Link href="/about/why-choose-us" onClick={closeMobile} className="py-1 pl-4 text-sm text-[var(--text)]/90">— Why Choose Us</Link>
                <Link href="/team" onClick={closeMobile} className="py-1 pl-4 text-sm text-[var(--text)]/90">— Meet the Team</Link>
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={closeMobile}
                    className="py-2 text-[var(--text)]"
                  >
                    {link.label}
                  </Link>
                ))}

                <button
                  onClick={() => { closeMobile(); onBookClick(); }}
                  className="btn-primary w-full py-3 rounded-full font-semibold mt-3"
                >
                  Book Appointment
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </div>
  );
}
