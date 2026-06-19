"use client";

import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Service {
  icon: React.ReactNode;
  title: string;
  short: string;
  description: string;
  benefits?: string[];
  age?: string;
}

interface ServiceModalProps {
  isOpen: boolean;
  service: Service | null;
  onClose: () => void;
  onBook: () => void;
}

export default function ServiceModal({ isOpen, service, onClose, onBook }: ServiceModalProps) {
  if (!service) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/70" onClick={onClose}>
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 20 }}
            transition={{ ease: [0.32, 0.72, 0, 1] }}
            className="bg-[var(--card)] rounded-3xl max-w-2xl w-full overflow-hidden modal border border-[var(--border)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-8 pb-0">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="text-[var(--primary)] w-12 h-12 flex items-center justify-center bg-[var(--bg-alt)] rounded-2xl">
                    {service.icon}
                  </div>
                  <div>
                    <div className="uppercase tracking-[1.5px] text-xs font-medium text-[var(--primary)]">SPECIALIZED THERAPY</div>
                    <h3 className="font-semibold text-3xl tracking-tight mt-1 pr-6">{service.title}</h3>
                  </div>
                </div>
                <button onClick={onClose} className="text-[var(--text-light)] hover:text-[var(--text)]">
                  <X size={22} />
                </button>
              </div>
            </div>

            <div className="p-8 pt-7 space-y-6">
              <p className="text-lg text-[var(--text)]/90 leading-relaxed">{service.description}</p>

              {service.benefits && service.benefits.length > 0 && (
                <div>
                  <div className="font-semibold mb-3 text-sm tracking-wider text-[var(--primary)]">KEY BENEFITS</div>
                  <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                    {service.benefits.map((b, i) => (
                      <li key={i} className="flex items-start gap-2 text-[var(--text)]">
                        <span className="mt-1.5 text-[var(--primary)] text-lg">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="bg-[var(--bg-alt)] rounded-2xl px-5 py-4 flex justify-between text-sm">
                <div>
                  <span className="font-medium text-[var(--text-light)]">Recommended Age</span>
                  <div className="font-semibold text-[var(--text)]">{service.age || "All ages"}</div>
                </div>
                <div className="text-right">
                  <span className="font-medium text-[var(--text-light)]">Format</span>
                  <div className="font-semibold text-[var(--text)]">1:1 • Small Groups • Telehealth</div>
                </div>
              </div>
            </div>

            <div className="border-t border-[var(--border)] p-8 pt-6 flex flex-col sm:flex-row gap-3 bg-[var(--bg-alt)]">
              <button
                onClick={onBook}
                className="btn-primary flex-1 py-3.5 rounded-2xl font-semibold text-[15px]"
              >
                Book Appointment
              </button>
              <button
                onClick={onClose}
                className="flex-1 py-3.5 rounded-2xl font-semibold text-[var(--text)] border border-[var(--border)] hover:bg-[var(--bg)] transition"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
