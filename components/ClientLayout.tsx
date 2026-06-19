"use client";

import { useState, useEffect } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import dynamic from "next/dynamic";
import BackToTop from "./BackToTop";
import { Phone } from "lucide-react";

const BookingModal = dynamic(() => import("./BookingModal"), { ssr: false });
const CallbackModal = dynamic(() => import("./CallbackModal"), { ssr: false });

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isCallbackOpen, setIsCallbackOpen] = useState(false);

  const openBooking = () => setIsBookingOpen(true);
  const closeBooking = () => setIsBookingOpen(false);

  const openCallback = () => setIsCallbackOpen(true);
  const closeCallback = () => setIsCallbackOpen(false);

  // Listen for global booking events from any page
  useEffect(() => {
    const handleOpenBooking = () => setIsBookingOpen(true);
    window.addEventListener("open-booking", handleOpenBooking);
    return () => window.removeEventListener("open-booking", handleOpenBooking);
  }, []);

  return (
    <>
      <Navbar onBookClick={openBooking} />
      <main className="flex-1">{children}</main>
      <Footer />
      <BookingModal isOpen={isBookingOpen} onClose={closeBooking} />
      <CallbackModal isOpen={isCallbackOpen} onClose={closeCallback} />

      {/* Always-visible WhatsApp Floating Button */}
      <a
        href="https://wa.me/919636173005?text=Hi%20Bright%20Steps%2C%20I%27d%20like%20to%20book%20a%20consultation%20for%20my%20child"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-[150] flex items-center gap-2 bg-[#25D366] hover:bg-[#20BA5A] text-white px-5 py-3 rounded-full shadow-xl text-sm font-semibold transition active:scale-[0.985]"
        aria-label="Chat on WhatsApp"
      >
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
          <img
            src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/whatsapp.svg"
            alt="WhatsApp"
            className="h-6 w-6"
            loading="lazy"
            decoding="async"
          />
        </span>
        WhatsApp Us
      </a>

      {/* Request a Callback button - middle-right vertically (like previous / Asha style) */}
      <button
        onClick={openCallback}
        aria-label="Request Callback"
        className="
    fixed right-0 top-1/2 -translate-y-1/2
    z-[145] hidden lg:flex
    flex-col items-center
    bg-gradient-to-b from-[#0D9488] to-[#0c2523]
    hover:from-[#0D9488] hover:to-[#0D5F59]
    text-white
    rounded-l-2xl
    shadow-[0_10px_30px_rgba(0,0,0,0.25)]
    px-3 py-4
    transition-all duration-300
    hover:pr-4
  "
      >
        <Phone className="h-5 w-5 mb-3" />

        <span
          className="
      [writing-mode:vertical-rl]
      rotate-360
      text-[10px]
      font-bold
      tracking-[3px]
      uppercase
    "
        >
          Request Callback
        </span>
      </button>

      {/* Tap to Top button - on all pages */}
      <BackToTop />
    </>
  );
}
