import { Phone, Mail, MapPin, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-[var(--footer-bg)] text-[#CBD5E1] overflow-hidden">
      {/* Background image like competitor */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-[0.12] dark:opacity-[0.08]"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=1600&q=60')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--footer-bg)] via-[var(--footer-bg)]/90 to-[var(--footer-bg)]/70" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-14 pb-9">
        <div className="grid md:grid-cols-12 gap-x-9 gap-y-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <img 
                src="/logo-white.png" 
                alt="Bright Steps" 
                className="h-9 w-auto object-contain brightness-0 invert" 
              />
              <div className="font-semibold text-white text-2xl tracking-tight">Bright Steps</div>
            </div>
            <p className="max-w-sm text-[#94A3B8] pr-1 leading-relaxed text-[15px]">
              Child Development &amp; Speech Therapy Centre dedicated to helping children reach their full potential through personalized, compassionate therapy.
            </p>

            <div className="flex gap-3 mt-7">
              {[
                { href: "https://www.instagram.com", label: "Instagram", path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.849.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" },
                { href: "https://www.facebook.com", label: "Facebook", path: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" },
                { href: "https://www.linkedin.com", label: "LinkedIn", path: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" },
              ].map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                   className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/15 flex items-center justify-center transition text-white/90">
                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.1">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3">
            <div className="font-semibold tracking-[1.5px] text-xs text-white/70 mb-5">EXPLORE</div>
            <div className="space-y-2.5 text-[14.5px]">
              {["About", "Services", "Team", "Teletherapy", "Resources", "Blog", "Gallery", "Contact"].map((l, i) => {
                const href = l === "About" ? "/about" : l === "Services" ? "/services" : l === "Team" ? "/team" : l === "Teletherapy" ? "/teletherapy" : l === "Resources" ? "/resources" : l === "Blog" ? "/blog" : l === "Gallery" ? "/gallery" : "/contact";
                return <a key={i} href={href} className="block hover:text-white transition text-[#94A3B8]">{l}</a>;
              })}
            </div>
          </div>

          {/* Contact + Hours */}
          <div className="md:col-span-4">
            <div className="font-semibold tracking-[1.5px] text-xs text-white/70 mb-5">VISIT US</div>
            <div className="space-y-[13px] text-sm">
              <div className="flex gap-3">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-[var(--primary)]" />
                <div className="leading-tight">A-1127, Sector A, Bapu Nagar<br />Bhilwara, Rajasthan 311001</div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[var(--primary)]" />
                <div>
                  <a href="tel:+919636173005" className="hover:text-white transition">+91 96361 73005</a>
                  <span className="mx-1 text-white/40">•</span>
                  <a href="tel:+919588093005" className="hover:text-white transition">+91 95880 93005</a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[var(--primary)]" />
                <a href="mailto:brightsteps3005@gmail.com" className="hover:text-white transition">brightsteps3005@gmail.com</a>
              </div>
            </div>

            <div className="mt-7 inline-flex items-center gap-2 text-xs px-3 py-1 rounded-full border border-white/10 bg-white/[0.025]">
              <span className="text-emerald-400">●</span> Open Mon–Sat • 8:30 AM – 6:30 PM
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-y-2 text-xs text-[#64748B]">
          <div>© {new Date().getFullYear()} Bright Steps Child Development &amp; Speech Therapy Centre. All rights reserved.</div>
          <div className="flex items-center gap-1.5">Made with <Heart className="w-3 h-3 text-red-400/70" /> for every child and family.</div>
        </div>
      </div>
    </footer>
  );
}
