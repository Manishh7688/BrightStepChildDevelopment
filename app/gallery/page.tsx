"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { galleryItems } from "@/lib/data";

export default function GalleryPage() {
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 md:py-14">
      <div className="max-w-2xl mb-9">
        <div className="text-[var(--primary)] text-xs tracking-[2px] font-medium">OUR SPACE</div>
        <h1 className="section-title tracking-[-1.1px] mt-1">A bright, safe, and joyful place for children.</h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {galleryItems.map((item, idx) => (
          <div
            key={idx}
            onClick={() => setGalleryIndex(idx)}
            className="aspect-video rounded-3xl overflow-hidden cursor-pointer shadow-sm border border-[var(--border)] relative group bg-black"
          >
            {item.type === "image" ? (
              <img src={item.src} alt={item.alt} className="w-full h-full object-cover group-hover:scale-[1.03] transition" />
            ) : (
              <>
                <img src={item.poster} alt={item.alt} className="w-full h-full object-cover group-hover:scale-[1.03] transition" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-black/60 rounded-full p-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </>
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-black/5 to-black/20" />
            {item.type === "video" && (
              <div className="absolute bottom-2 right-2 bg-black/70 text-[10px] px-1.5 py-0.5 rounded text-white">VIDEO</div>
            )}
          </div>
        ))}
      </div>

      <p className="text-center text-xs mt-6 text-[var(--text-light)]">All photographs are used with permission from families.</p>

      <AnimatePresence>
        {galleryIndex !== null && (
          <div className="fixed inset-0 z-[110] bg-black/95 flex items-center justify-center p-4 md:p-10" onClick={() => setGalleryIndex(null)}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }} 
              exit={{ opacity: 0, scale: 0.95 }} 
              className="relative max-w-5xl w-full flex flex-col items-center" 
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setGalleryIndex(null)}
                className="absolute -top-12 right-0 md:-right-12 text-white/80 hover:text-white text-4xl bg-white/10 hover:bg-white/20 rounded-full w-10 h-10 flex items-center justify-center transition backdrop-blur-sm"
                aria-label="Close"
              >
                ×
              </button>
              
              <div className="w-full bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                {galleryItems[galleryIndex].type === "image" ? (
                  <img
                    src={galleryItems[galleryIndex].src}
                    alt={galleryItems[galleryIndex].alt}
                    className="mx-auto max-h-[80vh] w-full object-contain"
                  />
                ) : (
                  <video
                    src={galleryItems[galleryIndex].src}
                    controls
                    autoPlay
                    className="mx-auto max-h-[80vh] w-full aspect-video object-contain"
                    poster={galleryItems[galleryIndex].poster}
                  />
                )}
              </div>
              <p className="text-white/80 text-center mt-5 text-base font-medium">{galleryItems[galleryIndex].alt}</p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
